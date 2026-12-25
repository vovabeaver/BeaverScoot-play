import {byId,mass,starter,slots,PARK_BOUNDS,trampStarter,trampMass,TRAMP_BOUNDS,legacyMinimumMass,legacyTrampMinimumMass,physicsMass,trampPhysicsMass,physicsMaxMass,trampPhysicsMaxMass,previousMinimumPhysicsMass,previousTrampMinimumPhysicsMass,minimumPhysicsMass,minimumTrampPhysicsMass} from './catalog.js';
// The game is an original stylized virtual skatepark, not a simulator for performing stunts in real life.
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), TAU=Math.PI*2;
export const weights=[{name:'Stock',kg:5.1,speed:13.8,jump:0.9,turn:1.04,trick:1.40,window:.105,color:'#8b9db4'},{name:'Park',kg:3.4,speed:15.2,jump:1.0,turn:1.2,trick:1,window:.135,color:'#4dd4c7'},{name:'Pro',kg:2.4,speed:16.5,jump:1.12,turn:1.42,trick:.78,window:.165,color:'#c8f057'}];
// Coordinates: u is width, v is travel direction; yaw 0 points toward -Z.
export const stats=p=>p.customStats||(p.park==='trampoline'?{kg:trampMass(trampStarter)/1000,speed:5.2,jump:.90,turn:1.4,trick:1.60,window:.105}:weights[p.weight]);
// Preserve the established starter and maximum-build handling formulas; catalog inertia now follows the upgrade ladder.
export function handlingStats(equipped=starter,park='street'){
 if(park==='trampoline'){
  const grams=trampPhysicsMass(equipped),t=clamp((trampPhysicsMaxMass-grams)/(trampPhysicsMaxMass-legacyTrampMinimumMass),0,1),extra=clamp((legacyTrampMinimumMass-grams)/(legacyTrampMinimumMass-previousTrampMinimumPhysicsMass),0,1),future=clamp((previousTrampMinimumPhysicsMass-grams)/(previousTrampMinimumPhysicsMass-minimumTrampPhysicsMass),0,1);
  return {weight:t<.30?0:t<.74?1:2,kg:trampMass(equipped)/1000,speed:5.2+2.6*t+.6*extra+.10*future,jump:.90+.34*t+.08*extra+.015*future,turn:1.4+.3*t,trick:1.6-.99*t-.12*extra-.012*future,window:.105+.08*t};
 }
 const grams=physicsMass(equipped),t=clamp((physicsMaxMass-grams)/(physicsMaxMass-2050),0,1),ultra=clamp((2050-grams)/(2050-legacyMinimumMass),0,1),extra=clamp((legacyMinimumMass-grams)/(legacyMinimumMass-previousMinimumPhysicsMass),0,1),future=clamp((previousMinimumPhysicsMass-grams)/(previousMinimumPhysicsMass-minimumPhysicsMass),0,1);
 return {weight:t<.30?0:t<.74?1:2,name:'Custom',kg:mass(equipped)/1000,speed:13.8+2.7*t+1.6*ultra+.7*extra+.15*future,jump:.84+.30*t+.12*ultra+.06*extra+.025*future,turn:1.04+.38*t+.12*ultra,trick:1.75-1.0*t-.23*ultra-.09*extra-.015*future,window:.105+.06*t+.015*ultra,color:byId[equipped.deck]?.color};
}
export function upgradeImpact(part,equipped){
 const park=part.slot.startsWith('tramp-')?'trampoline':'street',old=handlingStats(equipped,park),next=handlingStats({...equipped,[part.slot]:part.id},park);
 return {rotation:(old.trick/next.trick-1)*100,jump:(next.jump/old.jump-1)*100};
}
export function applyLoadout(p,equipped=starter){
 const {weight,...customStats}=handlingStats(equipped,p.park);p.weight=weight;p.customStats=customStats;
 if(p.park==='trampoline'){const d=byId[equipped['tramp-deck']]||byId[trampStarter['tramp-deck']],b=byId[equipped['tramp-bar']]||byId[trampStarter['tramp-bar']];p.customColors={deck:d.color,bar:b.color,trampoline:true,...(d.art?{deckArt:d.art}:{}),...(b.art?{barArt:b.art}:{})};return p}
 p.customColors=Object.fromEntries(slots.map(s=>[s,byId[equipped[s]]?.color||byId[starter[s]].color]));
 for(const slot of slots){const art=byId[equipped[slot]]?.art;if(art)p.customColors[slot+'Art']=art}
 return p
}
export function districtAt(x,z){if(z< -30)return 'MEGA PARK';if(z>30)return 'FLOW PARK';if(x< -30)return 'FOREST PARK';if(x>30)return 'STREET PARK';return 'CENTRAL PARK'}
export const ramps=[
 {id:'mini',name:'MINI RAMP',x:-15,z:12,angle:0,w:8,l:9,h:1.3,type:'quarter',color:'#b8d7c6'},
 {id:'bank',name:'BANK',x:13,z:11,angle:-Math.PI/2,w:8,l:7,h:1.85,type:'bank',color:'#d9b06d'},
 {id:'quarter',name:'BIG QUARTER',x:-15,z:-16,angle:0,w:11,l:9,h:4.6,type:'quarter',color:'#8bcbd9'},
 {id:'half',name:'HALFPIPE',x:12,z:-15,angle:0,w:13,l:16,h:3.35,type:'half',color:'#96b7d1'},
 {id:'box',name:'FUNBOX',x:0,z:-2,angle:Math.PI/2,w:6,l:10,h:1.8,type:'box',color:'#b6c4ac'},
 {id:'spine',name:'SPINE',x:-16,z:-1.5,angle:Math.PI/2,w:6,l:7,h:2.4,type:'spine',color:'#d0a6c3'},
 // Northern mega park: long approaches, high ramps and wide transitions.
 {id:'mega-quarter',name:'MEGA QUARTER',x:-19,z:-45,angle:0,w:14,l:16,h:6.4,type:'quarter',color:'#9abbd8'},
 {id:'mega-half',name:'MEGA HALFPIPE',x:3,z:-44,angle:0,w:18,l:19,h:5.2,type:'half',color:'#849dcf'},
 {id:'north-bank',name:'SKY BANK',x:24,z:-43,angle:0,w:12,l:13,h:3.2,type:'bank',color:'#c7b5df'},
 // Forest district: accessible low and mid-level training areas.
 {id:'forest-half',name:'FOREST HALFPIPE',x:-44,z:-37,angle:0,w:13,l:13,h:2.5,type:'half',color:'#a7c7a1'},
 {id:'forest-mini',name:'FOREST MINI',x:-44,z:-16,angle:Math.PI/2,w:9,l:10,h:1.2,type:'quarter',color:'#a5c9b0'},
 {id:'forest-wave',name:'GREEN WAVE',x:-44,z:6,angle:0,w:10,l:17,h:1.65,type:'roller',color:'#91bfa7'},
 {id:'forest-spine',name:'FOREST SPINE',x:-44,z:26,angle:Math.PI/2,w:8,l:9,h:2.1,type:'spine',color:'#aaccc1'},
 // East street district: varied virtual wedge ramps and boxes.
 {id:'street-quarter',name:'STREET QUARTER',x:44,z:-37,angle:Math.PI/2,w:10,l:12,h:3.6,type:'quarter',color:'#dfb091'},
 {id:'street-box',name:'STREET BOX',x:44,z:-14,angle:0,w:8,l:12,h:1.3,type:'box',color:'#d4b68a'},
 {id:'street-bank',name:'STREET BANK',x:44,z:6,angle:-Math.PI/2,w:11,l:12,h:2.4,type:'bank',color:'#d5b896'},
 {id:'street-half',name:'STREET HALFPIPE',x:44,z:27,angle:0,w:12,l:14,h:3.2,type:'half',color:'#c0b9a7'},
 // Flow district: linked rollers, wide spines, and a long practice ramp.
 {id:'flow-wave',name:'DOUBLE ROLLER',x:-39,z:46,angle:Math.PI/2,w:10,l:17,h:1.55,type:'roller',color:'#9ec6d5'},
 {id:'flow-spine',name:'FLOW SPINE',x:-17,z:45,angle:0,w:12,l:13,h:2.8,type:'spine',color:'#a5c4db'},
 {id:'flow-half',name:'FLOW HALFPIPE',x:7,z:45,angle:Math.PI/2,w:12,l:19,h:3.8,type:'half',color:'#8eb7cb'},
 {id:'flow-quarter',name:'FLOW QUARTER',x:28,z:45,angle:0,w:11,l:13,h:2.8,type:'quarter',color:'#98c9d2'},
 {id:'flow-mini',name:'EASY BANK',x:47,z:46,angle:0,w:9,l:10,h:.95,type:'bank',color:'#aed2ce'}

];
export function local(r,x,z){const dx=x-r.x,dz=z-r.z,c=Math.cos(r.angle),s=Math.sin(r.angle);return [dx*c+dz*s,dx*s-dz*c]}
export function world(r,u,v,y){const c=Math.cos(r.angle),s=Math.sin(r.angle);return [r.x+u*c+v*s,y,r.z+u*s-v*c]}
export function profile(r,v){let t=clamp(v/r.l+.5,0,1);if(r.type==='quarter')return r.h*t*t*t;if(r.type==='bank')return r.h*t;if(r.type==='half')return r.h*Math.pow(Math.abs(2*t-1),3.0);if(r.type==='box')return r.h*Math.min(1,t*3.1,(1-t)*3.1);if(r.type==='spine')return r.h*Math.pow(Math.min(t,1-t)*2,1.6);if(r.type==='roller')return r.h*Math.pow(Math.sin(t*Math.PI*2),2);return 0}
const rampBounds=ramps.map(r=>{const c=Math.cos(r.angle),s=Math.sin(r.angle);return {r,c,s,dx:Math.abs(c)*r.w/2+Math.abs(s)*r.l/2,dz:Math.abs(s)*r.w/2+Math.abs(c)*r.l/2}});
export const trampolines=Array.from({length:9},(_,i)=>({id:'bounce-'+i,name:i===4?'BOUNCE CENTRAL':['SOFT','AIR','PRO'][i%3]+' '+(Math.floor(i/3)+1),x:(i%3-1)*13,z:(Math.floor(i/3)-1)*13,w:10,l:10,h:.42,power:i===4?8.45:[7.45,8.95,10.55][i%3],color:['#79c8cc','#a6a7ef','#e1bc6e'][i%3]}));
export function trampolineAt(x,z){return trampolines.find(r=>Math.abs(x-r.x)<=r.w/2-.48&&Math.abs(z-r.z)<=r.l/2-.48)||null}
export function terrain(x,z,park='street'){if(park==='trampoline'){const zone=trampolineAt(x,z);return {y:zone?.h||0,zone}}let y=0,zone=null;for(const {r,c,s,dx,dz} of rampBounds){let a=x-r.x,b=z-r.z;if(Math.abs(a)>dx||Math.abs(b)>dz)continue;const u=a*c+b*s,v=a*s-b*c;if(Math.abs(u)<=r.w/2&&Math.abs(v)<=r.l/2){let h=profile(r,v);if(h>y){y=h;zone=r}}}return {y,zone}}
export const tricks=[
 {id:'whip',name:'Tailwhip',keys:['L','R'],time:.48,score:4},
 {id:'bar',name:'Barspin',keys:['R','U'],time:.38,score:3},
 {id:'heel',name:'Heelwhip',keys:['R','L'],time:.48,score:4},
 {id:'spin',name:'360°',keys:['R','R','D'],time:.57,score:6},
 {id:'bri',name:'Bri Flip',keys:['U','R','D'],time:.76,score:10},
 {id:'kickless',name:'Kickless',keys:['L','D','L'],time:.72,score:10},
 {id:'backflip',name:'Backflip',keys:['D','U','D'],time:.79,score:10},
 {id:'frontflip',name:'Frontflip',keys:['U','D','U'],time:.79,score:10},
 {id:'flair',name:'Flair',keys:['D','R','U','R'],time:1,score:16},
 {id:'buttercup',name:'Buttercup',keys:['U','L','D','R'],time:1.08,score:19},
 {id:'double',name:'Double Whip',keys:['L','L','R'],time:.85,score:9}
];
export const trickBy=Object.fromEntries(tricks.map(t=>[t.id,t]));
export function newPlayer(weight=0,park='street'){const bounce=park==='trampoline';return {park,x:bounce?0:-15,z:bounce?0:20,y:bounce?.42:0,vx:0,vz:0,bounceActive:false,bounceDelay:0,bounceBoost:0,yaw:0,speed:0,vy:0,air:false,charge:0,weight,score:0,best:0,combo:[],attempt:null,queue:[],inputBuffer:[],inputAge:0,lastRecognized:'',wheelAngle:0,groundPitch:0,lean:0,steer:0,pushPhase:0,pushPower:0,last:bounce?'Нажми прыжок на батуте':'Выбери рампу и разгонись',lastTime:0,fail:false,groundY:0,flight:0,landed:0};}
export function resetPlayer(p,weight=p.weight){let old={score:p.score,best:p.best,landed:p.landed};Object.assign(p,newPlayer(weight,p.park),old)}
function takeOff(p,impulse){if(p.air)return;p.air=true;p.vy=impulse;p.flight=0;p.combo=[];p.attempt=null;p.queue=[];p.inputBuffer=[];p.inputAge=0;p.lastRecognized='';p.fail=false;p.last='В воздухе: введи комбинацию';p.lastTime=0}
export function jump(p){if(p.park==='trampoline'){const pad=trampolineAt(p.x,p.z);if(p.air){p.bounceBoost=Math.max(p.bounceBoost||0,p.charge);p.charge=0;return true}if(!pad){p.last='Переместись на игровой батут';return false}p.bounceActive=true;p.bounceDelay=0;takeOff(p,(pad.power+p.charge*2.1)*stats(p).jump);p.charge=0;return true}if(!p.air&&Math.abs(p.speed)>1){const w=stats(p);takeOff(p,(4.1+p.charge*3.3+Math.abs(p.speed)*.065)*w.jump);p.charge=0;return true}return false}
// Prefix-free sequences allow live recognition with no selected trick or manual catch.
export function recognize(keys){return {exact:tricks.find(t=>t.keys.length===keys.length&&keys.every((k,i)=>t.keys[i]===k))||null,prefix:tricks.some(t=>keys.length<t.keys.length&&keys.every((k,i)=>t.keys[i]===k))}}
function land(p){
 const unfinished=!!p.attempt||p.queue.length>0;
 let n=p.combo.reduce((n,t)=>n+t.score,0)+Math.max(0,p.combo.length-1)*3;
 if(p.combo.length){p.last=p.combo.map(t=>t.name).join(' + ')+'  ·  +'+n+' BT'+(unfinished?' · не хватило времени на остальные':'');p.landed++}
 else p.last=unfinished?'Не хватило времени завершить трюк':'Приземление без трюка';
 p.fail=unfinished&&!p.combo.length;p.score+=n;p.best=Math.max(p.best,n);p.air=false;p.vy=0;p.charge=0;p.combo=[];p.attempt=null;p.queue=[];p.inputBuffer=[];p.inputAge=0;p.lastTime=2.8;
}
function startNext(p){
 if(!p.air||p.attempt||!p.queue.length)return;
 const t=trickBy[p.queue.shift()];p.attempt={id:t.id,progress:0,elapsed:0,completed:true};
 p.last='Трюк: '+t.name;
}
export function tap(p,key){
 if(!p.air||!['U','D','L','R'].includes(key))return false;
 p.inputAge=0;p.inputBuffer.push(key);
 let found=recognize(p.inputBuffer);
 if(!found.exact&&!found.prefix){
  // Wrong input does not destroy a completed chain; keep any meaningful suffix.
  while(p.inputBuffer.length&&!found.exact&&!found.prefix){p.inputBuffer.shift();found=recognize(p.inputBuffer)}
  p.last='Попробуй другую комбинацию';
 }
 if(found.exact){
  const t=found.exact;p.inputBuffer=[];
  if(p.queue.length>=12){p.last='Очередь трюков заполнена';return false}
  p.queue.push(t.id);p.lastRecognized=t.name;p.last='Добавлен: '+t.name;startNext(p);return true;
 }
 return false;
}
function finishTrick(p){
 const a=p.attempt;if(!a)return;
 p.combo.push(trickBy[a.id]);p.last='Выполнено: '+trickBy[a.id].name;
 // A 180° rotation in a Flair changes the actual heading, not just the animation.
 if(a.id==='flair')p.yaw=Math.atan2(Math.sin(p.yaw+Math.PI),Math.cos(p.yaw+Math.PI));
 p.attempt=null;startNext(p);
}
function stepTrampoline(p,input,dt){const w=stats(p);p.lastTime=Math.max(0,p.lastTime-dt);const ax=clamp(input.turn||0,-1,1),az=-clamp(input.throttle||0,-1,1),norm=Math.max(1,Math.hypot(ax,az)),gain=1-Math.exp(-dt*(p.air?3.7:8));p.vx+=(ax/norm*w.speed-p.vx)*gain;p.vz+=(az/norm*w.speed-p.vz)*gain;p.speed=Math.hypot(p.vx,p.vz);if(Math.hypot(ax,az)>.12){const yaw=Math.atan2(ax,-az),d=Math.atan2(Math.sin(yaw-p.yaw),Math.cos(yaw-p.yaw));p.yaw=Math.atan2(Math.sin(p.yaw+d*Math.min(1,dt*8)),Math.cos(p.yaw+d*Math.min(1,dt*8)))}p.x=clamp(p.x+p.vx*dt,-TRAMP_BOUNDS.x,TRAMP_BOUNDS.x);p.z=clamp(p.z+p.vz*dt,-TRAMP_BOUNDS.z,TRAMP_BOUNDS.z);const below=terrain(p.x,p.z,'trampoline'),pad=below.zone;p.charge=input.charge?clamp(p.charge+dt/.6,0,1):p.air?p.charge:0;p.groundPitch=p.lean=p.steer=p.pushPower=p.wheelAngle=0;
 if(p.air){p.flight+=dt;p.vy-=11.5*dt;p.y+=p.vy*dt;if(p.inputBuffer.length&&(p.inputAge+=dt)>1.5)p.inputBuffer=[];let rem=dt;while(rem>1e-6&&p.attempt){const a=p.attempt,t=trickBy[a.id],duration=t.time*w.trick,used=Math.min((1-a.progress)*duration,rem);a.elapsed+=used;a.progress+=used/duration;rem-=used;if(a.progress>=1-1e-6)finishTrick(p);else break}if(p.y<=below.y&&p.vy<0&&p.flight>.08){p.y=below.y;land(p);p.bounceDelay=.23;if(!pad)p.bounceActive=false}}else{p.y=below.y;if(!pad){p.bounceActive=false;p.bounceDelay=p.bounceBoost=0}else if(p.bounceActive){p.bounceDelay=Math.max(0,p.bounceDelay-dt);if(p.bounceDelay===0){const boost=p.bounceBoost||0;takeOff(p,(pad.power+boost*2.1)*w.jump);p.bounceBoost=p.charge=0}}}}
export function step(p,input,dt){if(p.park==='trampoline')return stepTrampoline(p,input,dt);
 const w=stats(p);p.lastTime=Math.max(0,p.lastTime-dt);
 const throttle=clamp(input.throttle||0,-1,1),turn=clamp(input.turn||0,-1,1);
 if(!p.air){
  p.speed+=((throttle>0?throttle*w.speed:throttle*4.2)-p.speed)*Math.min(1,dt*(throttle?.97:.52));
  p.charge=input.charge?clamp(p.charge+dt/.6,0,1):0;
 }else p.speed*=Math.exp(-dt*.045);
 p.yaw+=turn*dt*(p.air?.58:w.turn)*(p.air?1:clamp(.65+Math.abs(p.speed)/6,.65,1.5));p.yaw=Math.atan2(Math.sin(p.yaw),Math.cos(p.yaw));
 p.steer+=(turn*.36-p.steer)*Math.min(1,dt*9);p.lean+=(-turn*Math.min(.24,Math.abs(p.speed)*.021)-p.lean)*Math.min(1,dt*7);p.pushPower+=((!p.air&&throttle>.12?clamp(throttle*(1-Math.abs(p.speed)/w.speed*.65),0,1):0)-p.pushPower)*Math.min(1,dt*8);p.pushPhase=(p.pushPhase+dt*(6+Math.abs(p.speed)*.19))%TAU;
 const x0=p.x,z0=p.z,before=terrain(x0,z0),nx=clamp(x0+Math.sin(p.yaw)*p.speed*dt,-PARK_BOUNDS.x,PARK_BOUNDS.x),nz=clamp(z0-Math.cos(p.yaw)*p.speed*dt,-PARK_BOUNDS.z,PARK_BOUNDS.z),after=terrain(nx,nz);
 if(Math.abs(nx)===PARK_BOUNDS.x||Math.abs(nz)===PARK_BOUNDS.z)p.speed*=.965;
 p.x=nx;p.z=nz;
 if(!p.air){
  // At a steep ramp's lip, the virtual rider launches in the direction of travel.
  if(before.y-after.y>.18&&before.y>.65&&Math.abs(p.speed)>3.4){
   p.y=before.y;let h=before.zone?.h||1;takeOff(p,(4.45+h*1.05+Math.abs(p.speed)*.20)*w.jump);
  }else if(after.y-before.y>.42){p.x=x0;p.z=z0;p.speed*=.12;p.y=before.y}
  else {p.y=after.y;p.groundY=after.y}
 }
 if(p.air){
  p.flight+=dt;p.vy-=11.5*dt;p.y+=p.vy*dt;
  if(p.inputBuffer.length&&(p.inputAge+=dt)>1.5)p.inputBuffer=[];
  // Tick the already recognized queue. Repeated tricks rotate independently.
  let remaining=dt;while(remaining>1e-6&&p.attempt){const a=p.attempt,t=trickBy[a.id],duration=t.time*w.trick;
    const available=(1-a.progress)*duration,used=Math.min(available,remaining);a.elapsed+=used;a.progress+=used/duration;remaining-=used;
    if(a.progress>=1-1e-6)finishTrick(p);else break;
  }
  if(p.y<=after.y&&p.vy<0&&p.flight>.08){p.y=after.y;land(p)}
 }
 const distance=Math.hypot(p.x-x0,p.z-z0);
 if(!p.air){p.wheelAngle=(p.wheelAngle-Math.sign(p.speed)*distance/.135)%TAU;
  const dx=Math.sin(p.yaw)*.34,dz=-Math.cos(p.yaw)*.34;
  const front=terrain(p.x+dx,p.z+dz).y,back=terrain(p.x-dx,p.z-dz).y;
  const pitch=clamp(Math.atan2(front-back,.68),-.83,.83);
  p.groundPitch+=(pitch-p.groundPitch)*Math.min(1,dt*13);
 }else{p.wheelAngle=(p.wheelAngle-p.speed*dt/.135*.94)%TAU;p.groundPitch*=Math.exp(-dt*5)}
}

