import { mass, agility, airtime, trickById } from './catalog.js?v=3';
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const TAU=Math.PI*2;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const wrap=a=>(a+Math.PI*3)%TAU-Math.PI;
const empty=(name='No trick')=>({name,reward:0,points:0,quality:0,moves:[],missed:0,lastFailure:null});
function resample(points,count=48){
 const lengths=[0];for(let i=1;i<points.length;i++)lengths.push(lengths.at(-1)+dist(points[i-1],points[i]));const total=lengths.at(-1);if(total<1e-8)return Array.from({length:count},()=>[...points[0]]);let j=1;
 return Array.from({length:count},(_,i)=>{const a=total*i/(count-1);while(j<lengths.length-1&&lengths[j]<a)j++;const t=(a-lengths[j-1])/(lengths[j]-lengths[j-1]||1);return [points[j-1][0]+(points[j][0]-points[j-1][0])*t,points[j-1][1]+(points[j][1]-points[j-1][1])*t];});
}
function bounds(p){let xs=p.map(a=>a[0]),ys=p.map(a=>a[1]);return {x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};}
function normalized(p){const b=bounds(p),w=b.x1-b.x0,h=b.y1-b.y0;return p.map(a=>[(a[0]-b.x0)/Math.max(w,.0001),(a[1]-b.y0)/Math.max(h,.0001)]);}
const normTemplate=pts=>normalized(resample(pts));
const templates={
 bri:normTemplate([[0,0],[.5,1],[1,0]]),
 inward:normTemplate([[0,1],[.5,0],[1,1]]),
 kickless:normTemplate([[0,0],[1,0],[0,1],[1,1]]),
 scooterflip:normTemplate(Array.from({length:35},(_,i)=>{let a=Math.PI-i/34*Math.PI;return [.5+.5*Math.cos(a),Math.sin(a)];})),
 buttercup:normTemplate(Array.from({length:97},(_,i)=>{let t=TAU*i/96;return [.5+.5*Math.sin(t),.5+.45*Math.sin(2*t)];}))
};
function difference(p,q){return p.reduce((n,a,i)=>n+dist(a,q[i]),0)/p.length;}
function templateError(p,id){const t=templates[id];if(id==='buttercup'){
 const ring=p.slice(0,-1),sample=t.slice(0,-1);let best=1;for(let shift=0;shift<sample.length;shift+=2){for(const dir of [1,-1]){let rotated=sample.map((_,i)=>sample[(shift+dir*i+sample.length*2)%sample.length]);best=Math.min(best,difference(ring,rotated));}}return best;
 }
 return Math.min(difference(p,t),difference(p,[...t].reverse()));
}
function pathInfo(points){const p=resample(points);const b=bounds(p),w=b.x1-b.x0,h=b.y1-b.y0;let length=0;for(let i=1;i<points.length;i++)length+=dist(points[i],points[i-1]);const dx=p.at(-1)[0]-p[0][0],dy=p.at(-1)[1]-p[0][1];return {p,b,w,h,length,dx,dy,chord:Math.hypot(dx,dy)};}
// Returns a screen-gesture shape. It knows nothing about performing tricks in the real world.
export function assessStroke(points,grams){
 const fail=(reason,id=null)=>({move:null,reason,id});
 if(!Array.isArray(points)||points.length<3||points.length>550)return fail('shape');
 const elapsed=points.at(-1)[2]-points[0][2],f=pathInfo(points),{p,b,w,h,length,dx,dy,chord}=f;if(!Number.isFinite(elapsed)||elapsed<60||length<.22)return fail('shape');
 let id=null,count=1,quality=0;const ag=agility(grams)/100;
 // A nearly straight stroke is one of eight directions. More difficult diagonals/verticals require longer, cleaner strokes.
 const straight=chord/length;
 if(straight>.87&&chord>.29){
  const sector=(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8;
  id=['barspin','flair','frontflip','spin540','xbar','spin180','backflip','spin360'][sector];
  const hard=['flair','frontflip','backflip','spin540'].includes(id);if(chord<(hard ? .68-ag*.16 : .34-ag*.06))return fail('size',id);
  quality=Math.round(clamp(straight*75+chord*25,0,100));
 }else if(w>.20&&h>.20){
  let pos=0,neg=0,last=null;const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;let good=0;
  for(const a of p){const x=(a[0]-cx)/(w/2),y=(a[1]-cy)/(h/2);if(Math.hypot(x,y)>.4&&Math.hypot(x,y)<1.5){good++;const angle=Math.atan2(y,x);if(last!==null){const d=wrap(angle-last);if(d>0)pos+=d;else neg-=d;}last=angle;}else last=null;}
  const sweep=Math.max(pos,neg),coherence=sweep/(pos+neg||1),closure=chord/Math.max(w,h);
  if(sweep>5.1&&coherence>.85-ag*.05&&good/p.length>.80-ag*.05&&closure<.48+ag*.1){
   count=Math.min(6,Math.max(1,Math.round(sweep/TAU)));id=pos>=neg?'whip':'heel';quality=Math.round(clamp(coherence*60+good/p.length*25+(1-closure)*15,0,100));
  }else if(length>.70){
   const n=normalized(p);let candidates=Object.keys(templates).map(id=>[id,templateError(n,id)]).sort((a,b)=>a[1]-b[1]);
   const [shape,error]=candidates[0];const cutoff=.16+ag*.02;
   if(error<cutoff){id=shape;quality=Math.round(clamp(100-error*210,0,100));}
  }
 }
 if(!id)return fail('shape');
 const t=trickById[id],difficulty={Easy:0,Medium:1,Hard:2,Expert:3}[t.difficulty],heavy=1-ag;
 // Mass influences gesture accuracy AND the rotation duration. Tiny scribbles are not enough.
 const curved=['whip','heel','bri','inward','kickless','buttercup','scooterflip'].includes(id);
 if(curved){
  const minimum=(difficulty>=2?.56:.41)-ag*.18;
  if(Math.min(w,h)<minimum||Math.max(w,h)/Math.max(.001,Math.min(w,h))>2.25+ag*.6)return fail('size',id);
 }
 const minTime=Math.round(([95,180,285,390][difficulty]+[50,90,100,130][difficulty]*heavy)*count);
 const maxTime=([1100,1450,1550,1800][difficulty]+ag*350)*count;
 if(elapsed<minTime)return fail('too-fast',id);
 if(elapsed>maxTime)return fail('too-slow',id);
 const minQuality=[75,80,89,93][difficulty]-ag*[10,13,16,19][difficulty]+Math.min(5,(count-1)*2);
 if(quality<minQuality)return fail('precision',id);
 const animationMs=rotationTime(id,grams,count);
 const name=count===1?t.name:count===2?'Double '+t.name:count===3?'Triple '+t.name:count+'× '+t.name;
 return {move:{id,name,count,quality,animationMs,reward:Math.round(t.reward*count*(count>1?1.06:1)),firstTime:points[0][2],lastTime:points.at(-1)[2]},reason:null,id};
}
export function rotationTime(id,grams,count=1){
 const t=trickById[id],difficulty={Easy:0,Medium:1,Hard:2,Expert:3}[t.difficulty];
 const heavy=1-agility(grams)/100;
 return Math.round(t.ms*(.88+[1.02,1.25,1.17,1.65][difficulty]*Math.pow(heavy,1.15))*Math.pow(count,1.10));
}
export function recognizeStroke(points,grams){return assessStroke(points,grams).move;}
export const recoveryOverlap=grams=>Math.round(100+agility(grams)*2);
export const landingReserve=grams=>Math.round(65+(100-agility(grams))*.65);

function validate(raw,duration){
 if(!Array.isArray(raw)||!raw.length)return null;
 const strokes=Array.isArray(raw[0])&&typeof raw[0][0]==='number'?[raw]:raw;
 if(strokes.length>24||strokes.some(s=>!Array.isArray(s)||!s.length)||strokes.reduce((n,s)=>n+s.length,0)>1000)return null;
 let last=-1;for(const stroke of strokes){for(const p of stroke){if(!Array.isArray(p)||p.length!==3||!p.every(Number.isFinite)||p[0]<-.05||p[0]>1.05||p[1]<-.05||p[1]>1.05||p[2]<last||p[2]<0||p[2]>duration+40)return null;last=p[2];}}return strokes;
}
export function analyzeGesture(raw,grams,duration=airtime(grams)){
 const strokes=validate(raw,duration);if(!strokes)return empty();let cursor=0,total=0,quality=0,missed=0,lastFailure=null;const moves=[];
 for(const stroke of strokes){
  const assessment=assessStroke(stroke,grams),m=assessment.move;
  if(!m){missed++;lastFailure=assessment.reason;continue;}
  // Link during the end of the preceding animation, not through an unlimited input buffer.
  if(moves.length&&m.firstTime<cursor-recoveryOverlap(grams)){missed++;lastFailure='recover';continue;}
  const start=Math.max(cursor,m.lastTime),end=start+m.animationMs;
  if(end>duration-landingReserve(grams)){missed++;lastFailure='airtime';continue;}
  cursor=end;total+=m.reward;quality+=m.quality;moves.push({...m,start,end});lastFailure=null;
 }
 if(!moves.length)return {...empty(missed?'Unfinished trick':'No trick'),missed,lastFailure};
 const multiplier=Math.min(1.3,1+(moves.length-1)*.08),reward=Math.min(40,Math.floor(total*multiplier));
 return {name:moves.map(m=>m.name).join(' + '),reward,points:Math.round(total*100*multiplier+quality),quality:Math.round(quality/moves.length),moves,missed,lastFailure};
}
export function scooterStats(equipped){const grams=mass(equipped);return {grams,agility:agility(grams),airtime:airtime(grams)};}
