import {ramps,world,profile,terrain,weights,clamp,TAU,trampolines,bounceArena,trampolinePads,padPoint,newParks,bowlOuter,bowlHeight,parkRails,railHeight} from './world.js';
import {isBouncePark,beaverArt,boundsForPark,sealStickerShapes} from './catalog.js';
const rgb=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
const sub=(a,b)=>a.map((v,i)=>v-b[i]), add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,n)=>a.map(v=>v*n),dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const sun=unit([-.56,.78,.28]);let target=[];
function triangle(a,b,c,col,bright=1){let normal=unit(cross(sub(b,a),sub(c,a))),light=(.56+.44*Math.max(0,dot(normal,sun)))*bright;let color=typeof col==='string'?rgb(col):col;color=mul(color,bright);for(const v of [a,b,c])target.push(...v,...color,...normal)}
function quad(a,b,c,d,col,bright=1){triangle(a,b,c,col,bright);triangle(a,c,d,col,bright)}
const identity=p=>p;
function box(x,y,z,w,h,d,col,tr=identity){let a=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(p=>tr([x+p[0]*w/2,y+p[1]*h/2,z+p[2]*d/2]));for(let f of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]])quad(...f.map(i=>a[i]),col)}
function cylinder(a,b,r,col,tr=identity,sides=10){let axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);for(let i=0;i<sides;i++){const f=j=>add(mul(u,r*Math.cos(j*TAU/sides)),mul(v,r*Math.sin(j*TAU/sides))),p=f(i),q=f(i+1);quad(tr(add(a,p)),tr(add(a,q)),tr(add(b,q)),tr(add(b,p)),col);triangle(tr(a),tr(add(a,q)),tr(add(a,p)),col);triangle(tr(b),tr(add(b,p)),tr(add(b,q)),col)}}
function beam(a,b,width,col,tr=identity){cylinder(a,b,width/2,col,tr,6)}
function circleFloor(x,y,z,r,col){for(let i=0;i<24;i++){let p=i*TAU/24,q=(i+1)*TAU/24;triangle([x,y,z],[x+Math.cos(q)*r,y,z+Math.sin(q)*r],[x+Math.cos(p)*r,y,z+Math.sin(p)*r],col)}}
// A tiled, obstacle-free landing apron around each core park. Long jumps
// continue over actual ground, with flat markings rather than a wall at the lip.
function landingApron(park,core,colors,edge){
 const b=boundsForPark(park).x,outer=b+7,top=(x0,x1,z0,z1,y,col)=>quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],col);
 const tile=(x0,x1,z0,z1)=>{for(let x=x0,i=0;x<x1;x+=24,i++)for(let z=z0,j=0;z<z1;z+=24,j++)top(x,Math.min(x+24,x1),z,Math.min(z+24,z1),-.018,colors[(i+j)%2]);};
 tile(-outer,-core,-outer,outer);tile(core,outer,-outer,outer);
 tile(-core,core,-outer,-core);tile(-core,core,core,outer);
 for(const side of [-1,1]){
  const u=side*(b-2.2);
  for(let n=-b+4;n<b-4;n+=10){top(u-.12,u+.12,n,n+4,.008,edge);top(n,n+4,u-.12,u+.12,.008,edge)}
  // Clear approach and exit lanes with painted arrows back toward the park.
  for(const off of [-core*.48,0,core*.48]){
   const d=side*(b-13);
   triangle([off-1,.012,d+side*.9],[off+1,.012,d+side*.9],[off,.012,d-side*1.5],edge);
   triangle([d+side*.9,.012,off-1],[d+side*.9,.012,off+1],[d-side*1.5,.012,off],edge);
  }
 }
}
// Flat, edge-to-edge mat panels: no coplanar grid overlays and no hidden box faces.
export function makeTrampolinePark(park='trampoline'){
 if(typeof park==='string'&&park!=='trampoline'&&isBouncePark(park))return makeAngledTrampolinePark(park);
 target=[];
 const top=(x0,x1,z0,z1,y,col)=>quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],col);
 const ring=(x0,x1,z0,z1,inset,y,col)=>{
  top(x0,x0+inset,z0,z1,y,col);top(x1-inset,x1,z0,z1,y,col);
  top(x0+inset,x1-inset,z0,z0+inset,y,col);top(x0+inset,x1-inset,z1-inset,z1,y,col);
 };
 const sides=(x0,x1,z0,z1,lo,hi,col)=>{
  quad([x0,lo,z0],[x0,hi,z0],[x1,hi,z0],[x1,lo,z0],col);
  quad([x1,lo,z0],[x1,hi,z0],[x1,hi,z1],[x1,lo,z1],col);
  quad([x1,lo,z1],[x1,hi,z1],[x0,hi,z1],[x0,lo,z1],col);
  quad([x0,lo,z1],[x0,hi,z1],[x0,hi,z0],[x0,lo,z0],col);
 };
 for(let x=-24;x<24;x+=12)for(let z=-24;z<24;z+=12)top(x,x+12,z,z+12,-.015,((x+z)/12)%2?'#47586a':'#506173');
 for(const {x,z,w,l,h,color} of trampolines){
  const x0=x-w/2,x1=x+w/2,z0=z-l/2,z1=z+l/2,edge=.48,seam=.19;
  sides(x0,x1,z0,z1,0,.13,'#1c2d3e');sides(x0,x1,z0,z1,.13,h,color);
  // All faces are adjacent, rather than stacked. The jumping surface matches physics exactly.
  ring(x0,x1,z0,z1,edge,h,color);
  ring(x0+edge,x1-edge,z0+edge,z1-edge,seam,h,'#38475e');
  top(x0+edge+seam,x1-edge-seam,z0+edge+seam,z1-edge-seam,h,'#27354b');
 }
 landingApron('trampoline',24,['#47586a','#506173'],'#9dddde');
 return new Float32Array(target)
}
// Low-poly sloped mats: precise plane, adjacent panels, solid padded sides.
// No coplanar grid or repeated hidden faces; arrow is a tiny lifted painted mark.
function makeAngledTrampolinePark(park){
 target=[];const a=bounceArena(park),core=a.core;
 const floor=(x0,x1,z0,z1,col)=>quad([x0,-.015,z0],[x0,-.015,z1],[x1,-.015,z1],[x1,-.015,z0],col);
 for(let x=-core,i=0;x<core;x+=12,i++)for(let z=-core,j=0;z<core;z+=12,j++)floor(x,Math.min(x+12,core),z,Math.min(z+12,core),a.floor[(i+j)%2]);
 for(const pad of a.pads){
  const u0=-pad.w/2,u1=pad.w/2,v0=-pad.l/2,v1=pad.l/2,point=(u,v,lift=0)=>padPoint(pad,u,v,lift);
  const top=(l,r,b,t,col)=>quad(point(l,b),point(r,b),point(r,t),point(l,t),col);
  const ring=(l,r,b,t,inset,col)=>{top(l,l+inset,b,t,col);top(r-inset,r,b,t,col);top(l+inset,r-inset,b,b+inset,col);top(l+inset,r-inset,t-inset,t,col)};
  const corners=[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
  for(let i=0;i<4;i++){const A=point(...corners[i]),B=point(...corners[(i+1)%4]),a0=[A[0],.04,A[2]],b0=[B[0],.04,B[2]],a1=[A[0],Math.max(.14,A[1]-.23),A[2]],b1=[B[0],Math.max(.14,B[1]-.23),B[2]];quad(a0,b0,b1,a1,'#192a39');quad(a1,b1,B,A,pad.color)}
  const e=.48,d=.19;ring(u0,u1,v0,v1,e,pad.color);ring(u0+e,u1-e,v0+e,v1-e,d,'#46546a');
  top(u0+e+d,u1-e-d,v0+e+d,v1-e-d,'#202d42');
  if(pad.slope){
   const h=.035,ink=pad.color;
   // Two visible arrow chevrons identify the actual direction of rebound.
   for(const v of [-1.4,1.05]){triangle(point(-.90,v+.5,h),point(0,v-.90,h),point(.90,v+.5,h),ink);topArrowStem(point,v,ink)}
  }
 }
 landingApron(park,core,a.floor,a.edge);
 return new Float32Array(target)
}
function topArrowStem(point,v,ink){quad(point(-.28,v+.49,.035),point(.28,v+.49,.035),point(.28,v+1.15,.035),point(-.28,v+1.15,.035),ink)}
// Rail geometry and collision share one definition in world.js.
function makeRails(park,lite){
 for(const r of parkRails(park)){
  const a=world(r,0,-r.l/2,r.h0-.035),b=world(r,0,r.l/2,r.h1-.035);
  cylinder(a,b,.035,'#26303b',identity,lite?5:10);
  if(!lite){const aa=world(r,0,-r.l/2,r.h0-.010),bb=world(r,0,r.l/2,r.h1-.010);beam(aa,bb,.018,'#93a0aa')}
  const count=Math.ceil(r.l/2.5);
  for(let i=0;i<=count;i++){const v=-r.l/2+i*r.l/count,[x,,z]=world(r,0,v,0),y=railHeight(r,v)-.04,gy=terrain(x,z,park).y;if(y<=gy+.04)continue;
   box(x,(gy+y)/2,z,.055,y-gy,.055,'#222b35');box(x,gy+.022,z,.20,.044,.18,'#526071')
  }
 }
}
// Distinct, lightweight open-air parks. Geometry follows the same height fields as physics.
export function makeNewPark(park,lite=false){
 target=[];const m=newParks[park];if(!m)return new Float32Array();
 const top=(x0,x1,z0,z1,y,col)=>quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],col);
 const tile=park==='snow'?21:lite?14:7;
 for(let x=-42;x<42;x+=tile)for(let z=-42;z<42;z+=tile)top(x,x+tile,z,z+tile,-.018,Math.abs((x+z)/tile)%2?m.floor:m.floorAlt);
 for(const side of [-1,1]){
  box(side*41.7,.015,0,.18,.045,83.5,m.edge);box(0,.015,side*41.7,83.5,.045,.18,m.edge);
 }
 landingApron(park,42,[m.ground,m.floorAlt],m.edge);
 for(const r of m.ramps){
  const W=(u,v,h)=>world(r,u,v,h);
  if(r.type==='bowl'){
   const n=lite?28:52,rings=[0,.42,.56,.67,.78,.87,.94,.975,1,1.025,1.10,1.20,bowlOuter];
   const at=(d,t)=>W(Math.cos(t)*r.w*.5*d,Math.sin(t)*r.l*.5*d,bowlHeight(r,d));
   for(let j=0;j<rings.length-1;j++){
    const a=rings[j],b=rings[j+1],col=a>=.975&&b<=1.025?m.edge:a>=1.10?m.side:r.color;
    for(let i=0;i<n;i++){const t=TAU*i/n,u=TAU*(i+1)/n;if(a===0)triangle(at(0,t),at(b,t),at(b,u),col);else quad(at(a,t),at(b,t),at(b,u),at(a,u),col)}
   }continue;
  }
  const u0=-r.w/2,u1=r.w/2,n=lite?14:30,edge=.16;
  const cuts=Array.from({length:n+1},(_,i)=>i/n);if(r.type==='platform')cuts.push(.32,.68);cuts.sort((a,b)=>a-b);
  for(let i=0;i<cuts.length-1;i++){
   const a=(cuts[i]-.5)*r.l,b=(cuts[i+1]-.5)*r.l;if(b-a<.0001)continue;
   const ha=profile(r,a),hb=profile(r,b);
   const band=(l,h,c)=>quad(W(l,a,ha),W(h,a,ha),W(h,b,hb),W(l,b,hb),c);
   if(park==='snow'&&r.type==='snowrun'){
    const bandWidth=.25;band(u0,u0+edge,m.edge);band(u0+edge,-r.w*.22,r.color);band(-r.w*.22,-r.w*.22+bandWidth,'#c6def2');band(-r.w*.22+bandWidth,r.w*.22,r.color);band(r.w*.22,r.w*.22+bandWidth,'#c6def2');band(r.w*.22+bandWidth,u1-edge,r.color);band(u1-edge,u1,m.edge);
   }else{band(u0,u0+edge,m.edge);band(u0+edge,u1-edge,r.color);band(u1-edge,u1,m.edge)}
   if(ha>.005||hb>.005){quad(W(u0,a,0),W(u0,b,0),W(u0,b,hb),W(u0,a,ha),m.side);quad(W(u1,a,0),W(u1,a,ha),W(u1,b,hb),W(u1,b,0),m.side)}
  }
  for(const v of [-r.l/2,r.l/2]){const h=profile(r,v);if(h<=.012)continue;quad(W(u0,v,0),W(u1,v,0),W(u1,v,h),W(u0,v,h),m.side);cylinder(W(u0,v,h+.014),W(u1,v,h+.014),.035,'#30434a',identity,lite?5:9)}
 }
 makeRails(park,lite);
 if(park==='harbor'){
  for(let z=-35;z<39;z+=5){top(-40.5,-39.8,z,z+2.7,.012,'#f1ae41');top(39.8,40.5,z,z+2.7,.012,'#f1ae41')}
  for(let x=-32;x<=32;x+=16){top(x-2,x+2,38,38.3,.012,'#dbe3e1')}
 }
 // Scenic silhouettes are outside the playable boundary, with no collision or texture expense.
 function cone(x,z,y0,y1,radius,col,n=6){for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n;triangle([x+radius*Math.cos(a),y0,z+radius*Math.sin(a)],[x,y1,z],[x+radius*Math.cos(b),y0,z+radius*Math.sin(b)],col)}}
 if(park==='summit'||park==='snow'){
  const snow=park==='snow';
  for(let k=0;k<8;k++){const x=-72+k*20,z=-153-(k%2)*13,h=15+(k%3)*7;cone(x,z,0,h,19,snow?'#8aacc9':'#69856f');cone(x,z,h*.65,h,6.65,snow?'#f0f8ff':'#8ca58a')}
  if(snow)for(let k=0;k<6;k++){const x=-39+k*15,z=132.8;box(x,1.4,z,.15,2.8,.15,'#2c627c');box(x+.8,2.3,z,1.6,.75,.12,k%2?'#f5a550':'#2d8ab8')}
  for(const side of [-1,1])for(let z=-39;z<=39;z+=13){const x=side*139;box(x,1,z,.35,2,.35,'#66584c');cone(x,z,.8,4.7,1.8,snow?'#6c9aa8':'#315d54');cone(x,z,2.4,6.1,1.35,snow?'#e4f2fc':'#477d6b')}
 }else if(park==='harbor'){
  for(const side of [-1,1]){for(let z=-33;z<=36;z+=12){const x=side*138,col=['#477c82','#d5a26c','#b66f4d','#87999e'][Math.abs(Math.round(z/12))%4];box(x,1.65,z,6,3.3,10,col);if(z%3===0)box(x,4.95,z,6,3.3,10,'#45666b')}}
  for(const x of [-27,22]){box(x,7,-140,1.2,14,1.2,'#d6a64c');box(x+6,13.7,-140,15,1,1,'#d6a64c');beam([x,7,-54],[x+11,13.5,-54],.5,'#42636b')}
  box(0,4,-154,32,8,12,'#547477');box(0,8.2,-154,34,.5,14,'#344e5a');
  for(const side of [-1,1])for(let z=-35;z<=35;z+=17){box(side*133.8,3,z,.18,6,.18,'#364c54');box(side*133,6,z,1.8,.22,.7,'#eee8c2')}
  for(const side of [-1,1])for(let z=-60;z<60;z+=9){top(side<0?-153:138,side<0?-138:153,z,z+.3,-.03,'#86adb4')}
 }else{
  for(const side of [-1,1])for(let z=-44;z<=44;z+=19){const x=side*(143+Math.abs(z%5)),h=6+Math.abs(z%7);box(x,h*.32,z,9,h*.64,12,'#a85b3c');box(x,h*.80,z,7,h*.32,9,'#cc8555');box(x,h,z,4.5,h*.14,6,'#e5af78')}
  for(let x=-48;x<=48;x+=24){cone(x,-153,0,17+(x+48)%7,18,'#b67a5f')}
 }
 return new Float32Array(target)
}

function makePark(low=false){
 target=[];
 // Pavement, subtle checker joints and light blue safety boundaries.
 for(let x=-60;x<60;x+=6)for(let z=-60;z<60;z+=6){const y=-.012,colors=z< -30?['#b9c3d0','#c1cbd4']:z>=30?['#b0c9cc','#bad2d2']:x< -30?['#b8c5ae','#c3cdb8']:x>=30?['#cdb7a1','#d5c1ad']:['#c5c1b6','#ccc8bd'];quad([x,y,z],[x,y,z+6],[x+6,y,z+6],[x+6,y,z],colors[Math.abs((x+z)/6)%2])}
 for(let a=-54;a<=54;a+=6){const y=-.007,w=.018;quad([a-w,y,-60],[a-w,y,60],[a+w,y,60],[a+w,y,-60],'#9d9a8f');quad([-60,y,a-w],[-60,y,a+w],[60,y,a+w],[60,y,a-w],'#9d9a8f')}
 for(let a of [-58.8,58.8])box(a,.025,0,.15,.035,118,'#e1efd5');for(let a of [-58.8,58.8])box(0,.026,a,118,.04,.15,'#e1efd5');
 for(const r of ramps){
  let n=low?(r.type==='roller'?24:16):(r.type==='roller'?48:32),u0=-r.w/2,u1=r.w/2;const W=(u,v,h)=>world(r,u,v,h);
  for(let i=0;i<n;i++){let a=-r.l/2+i*r.l/n,b=-r.l/2+(i+1)*r.l/n,ya=profile(r,a),yb=profile(r,b);
   quad(W(u0,a,ya),W(u1,a,ya),W(u1,b,yb),W(u0,b,yb),r.color);
   for(let u of [u0,u1])quad(W(u,a,0),W(u,b,0),W(u,b,yb),W(u,a,ya),(r.id==='quarter'?'#41777c':r.id==='half'?'#526f82':r.id==='box'?'#b47a4e':'#647b76'));
   // Contrasting riding lanes and seams, visible without texture assets.
   for(let u of [u0+.21,u1-.21])quad(W(u-.055,a,ya+.014),W(u+.055,a,ya+.014),W(u+.055,b,yb+.014),W(u-.055,b,yb+.014),'#eedcc0');
   if(i%8===0){let b2=a+.035,yy=profile(r,b2);quad(W(u0,a,ya+.016),W(u1,a,ya+.016),W(u1,b2,yy+.016),W(u0,b2,yy+.016),'#839a9a')}
  }
  for(const v of [-r.l/2,r.l/2]){let y=profile(r,v);quad(W(u0,v,0),W(u1,v,0),W(u1,v,y),W(u0,v,y),'#596b70');if(y>.1){cylinder(W(u0,v,y+.035),W(u1,v,y+.035),.05,'#e1e9e3',identity,8);for(let i=0;i<4;i++){let u=u0+(u1-u0)*i/3;cylinder(W(u,v,0),W(u,v,y),.06,'#546a73',identity,6)}}}
 }
 // Small bolted panels and steel edges on each ramp: original physical-looking details.
 for(const r of ramps){
  const W=(u,v,y)=>world(r,u,v,y);
  for(let side of [-1,1]){
   const u=side*(r.w/2+.011);
   for(let j=0;j<(low?3:5);j++){
    const v=-r.l/2+(j+.5)*r.l/5,top=profile(r,v);
    if(top>.30){
      const inset=u+side*.025;
      quad(W(inset,v-.10,.12),W(inset,v+.10,.12),W(inset,v+.10,top-.10),W(inset,v-.10,top-.10),'#3d5157');
      if(!low)cylinder(W(u,v,top-.16),W(u+side*.055,v,top-.16),.045,'#c7d0cf',identity,6);
    }
   }
  }
 }
 // Contrast panels, expansion seams, coping supports and painted decks.
 for(const r of ramps){
  const W=(u,v,y)=>world(r,u,v,y),n=low?5:12;
  for(let side of [-1,1])for(let i=0;i<n;i++){let a=-r.l/2+i*r.l/n,b=a+r.l/n*.8,ha=profile(r,a),hb=profile(r,b),u=side*(r.w/2+.025);if(Math.min(ha,hb)>.2){quad(W(u,a,.10),W(u,b,.10),W(u,b,Math.min(hb,.42)),W(u,a,Math.min(ha,.42)),'#d08151');quad(W(u,a,ha-.07),W(u,b,hb-.07),W(u,b,hb-.02),W(u,a,ha-.02),'#b2c1bc')}}
 }
 // The park's broad painted concrete strips, original chevrons and perimeter planting.
 for(let x of [-21.5,20.8]){quad([x-1.0,-.006,-27],[x-1.0,-.006,27],[x+1.0,-.006,27],[x+1.0,-.006,-27],'#869e97');for(let z=-24;z<26;z+=3)quad([x-.05,.002,z],[x-.05,.002,z+.8],[x+.05,.002,z+.8],[x+.05,.002,z],'#e6e2c7')}
 for(let z of [-25.8,25.8]){quad([-27,-.005,z-.66],[-27,-.005,z+.66],[27,-.005,z+.66],[27,-.005,z-.66],'#9fb5a4');for(let x=-25;x<25;x+=4)quad([x,.002,z-.065],[x,.002,z+.065],[x+1.6,.002,z+.065],[x+1.6,.002,z-.065],'#e8e5ce')}
 for(let x of [-26,26])for(let z of [-18,-5,13,22]){box(x,.26,z,2.4,.53,2.2,'#9b9f91');box(x,.54,z,2.1,.08,1.9,'#667849');cylinder([x,.52,z],[x,2.75,z],.12,'#745838',identity,8);ellipsoid([x,3.0,z],[1.16,1.35,1.08],'#628b54',identity,low?10:16,low?6:9);ellipsoid([x+.43,3.48,z+.12],[.75,.9,.72],'#86a15b',identity,10,6)}
 // Wide color-coded district paths and chevrons, no collision obstacles.
 for(const x of [-30,30]){quad([x-.48,-.005,-57],[x-.48,-.005,57],[x+.48,-.005,57],[x+.48,-.005,-57],'#e1e4d6');for(let z=-54;z<56;z+=5)quad([x-.12,.008,z],[x-.12,.008,z+1.6],[x+.12,.008,z+1.6],[x+.12,.008,z],'#698781')}
 for(const z of [-30,30]){quad([-57,-.004,z-.48],[-57,-.004,z+.48],[57,-.004,z+.48],[57,-.004,z-.48],'#e1e4d6');for(let x=-54;x<56;x+=5)quad([x,.008,z-.12],[x,.008,z+.12],[x+1.6,.008,z+.12],[x+1.6,.008,z-.12],'#698781')}
 // Ground markings, benches, street rails and planters.
 for(let z of [-8,7]){for(let x of [-7,6]){let y=.012;for(let i=0;i<5;i++)quad([x+i*.75,y,z],[x+i*.75,y,z+.21],[x+i*.75+.42,y,z+.21],[x+i*.75+.42,y,z],'#f4ecce')}}
 for(let x of [-24,23])for(let z of [-10,3]){box(x,.24,z,2.25,.48,1.3,'#9b9f91');box(x,.49,z,2.08,.06,1.15,'#566b46');for(let i=0;i<3;i++){let xx=x+(i-1)*.52;ellipsoid([xx,.72,z],[.43,.34,.47],['#647d4e','#778c56','#486850'][i],identity,8,4)}}
 for(let x of [-24,23]){cylinder([x,.72,-2],[x,.72,3],.042,'#d8dddb',identity,10);for(let z of [-2,3])cylinder([x,0,z],[x,.72,z],.05,'#7e9193',identity,8)}
 // Planted borders moved beyond the new landing area.
 for(let i=0;i<8;i++){const x=-52+i*14;box(x,.16,-153.6,4.8,.33,1.8,'#929d97');box(x,.35,-153.6,4.5,.1,1.58,'#6e875c');if(i%2===0){cylinder([x,.4,-153.6],[x,2.1,-153.6],.14,'#74583c',identity,7);ellipsoid([x,3.0,-153.6],[1.48,1.65,1.35],'#527c55',identity,low?8:14,low?5:9);ellipsoid([x-.67,2.77,-153.2],[.86,.97,.94],'#6c975c',identity,9,5)}}
 for(const x of [-154,154])for(const z of [-47,-22,2,23,48]){box(x,.19,z,1.8,.4,1.8,'#929d97');cylinder([x,.3,z],[x,2.4,z],.13,'#745838',identity,6);ellipsoid([x,3.0,z],[1.35,1.55,1.25],'#648c66',identity,low?8:12,low?5:7)}
 // Practice markers and quarterpipe approach stripes.
 for(let i=0;i<5;i++){box(-15,.028,17+i*.55,2.1,.035,.15,'#ebeedc')}
 landingApron('street',60,['#b1c0b8','#acb9b2'],'#e1efd5');
 for(let i=0;i<23;i++){let x=-75+i*6.8,z=-154-(i%3)*7,h=6+(i*17%20),w=4.8+(i%3);box(x,h/2,z,w,h,7,['#9da8a8','#75878b','#c0b5a2'][i%3]);box(x,h+.16,z,w+.14,.3,7.14,'#5d6e72');if(i%3===0)box(x,h+.6,z,w*.45,1.0,3.4,'#a9b1a9');for(let y=1.6;y<h-1;y+=low?4.4:2.2)for(let k=-1;k<=1;k+=low?2:1)box(x+k*1.25,y,z+3.51,.82,1.12,.045,(i+k+y)%3?'#4c6874':'#e2d9a8')}
 for(let i=0;i<13;i++){let x=-44+i*7,z=154+(i%2)*4;box(x,1.6,z,.4,3.2,.4,'#726955');ellipsoid([x,3.8,z],[1.65,1.48,1.43],'#4e805e',identity,low?8:14,low?5:9);ellipsoid([x+.64,4.3,z-.26],[1.05,1.27,1.16],'#76a36b',identity,10,6)}
 for(let x of [-154,154])for(let z of [-154,154]){cylinder([x,0,z],[x,7,z],.15,'#3f5961',identity,8);box(x,7,z,1.8,.22,.52,'#415962');box(x,6.85,z,1.6,.1,.4,'#eaf3db')}
 for(let i=0;i<5;i++){box(-25,0.2,6+i*3,2.5,.4,1.1,'#798b8e');box(-25,.46,6+i*3,2.5,.15,1.1,'#d7c7a6')}
 if(low){for(const r of ramps){
  const W=(u,v,h)=>world(r,u,v,h);
  const a=W(-r.w/2,-r.l/2,profile(r,-r.l/2)),b=W(r.w/2,-r.l/2,profile(r,-r.l/2)),c=W(r.w/2,r.l/2,profile(r,r.l/2)),d=W(-r.w/2,r.l/2,profile(r,r.l/2));
  const sh=q=>[q[0]+q[1]*.72,-.004,q[2]-q[1]*.36],floor=q=>[q[0],-.004,q[2]];
  const edges=[[a,b],[b,c],[c,d],[d,a]];for(let [q,t] of edges){let u=sh(q),v=sh(t);triangle(floor(q),floor(t),v,'#9b9d91');triangle(floor(q),v,u,'#9b9d91');triangle(v,floor(t),floor(q),'#9b9d91');triangle(u,v,floor(q),'#9b9d91')}
 }}
 makeRails('street',low);
 return new Float32Array(target);
}
const rotZ=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a),p[2]];
const rotY=(p,a)=>[p[0]*Math.cos(a)-p[2]*Math.sin(a),p[1],p[0]*Math.sin(a)+p[2]*Math.cos(a)],rotX=(p,a)=>[p[0],p[1]*Math.cos(a)-p[2]*Math.sin(a),p[1]*Math.sin(a)+p[2]*Math.cos(a)],around=(p,c,fn)=>add(c,fn(sub(p,c)));
export function pose(id,t){const p={deck:0,bar:0,scooter:0,yaw:0,pitch:0,tuck:0,footL:0,footR:0,legPitchL:0,legPitchR:0};t=clamp(t,0,1.1);let a=TAU*t,pulse=Math.sin(Math.PI*clamp(t,0,1));p.tuck=pulse;
 const phase=(from,to)=>{const u=clamp((t-from)/(to-from),0,1);return u*u*(3-2*u)};
 switch(id){case'whip':p.deck=a;break;case'heel':p.deck=-a;break;case'bar':p.bar=a;break;case'spin':p.yaw=a;break;case'bri':p.scooter=a;break;case'kid':case'kickless':p.deck=TAU*.77*Math.sin(Math.PI*t);break;case'backflip':p.pitch=a;break;case'frontflip':p.pitch=-a;break;case'flair':p.pitch=a;p.yaw=Math.PI*t;break;case'buttercup':p.scooter=a;p.deck=a;break;case'double':p.deck=a*2;break;
 case'nofoot':p.footL=-1.24*pulse;p.footR=1.24*pulse;p.legPitchL=p.legPitchR=.38*pulse;break;
 case'onefoot':p.footL=-1.22*pulse;p.legPitchL=-.35*pulse;break;
 case'cancan':p.footL=-.85*pulse;p.footR=-1.1*pulse;p.legPitchR=.73*pulse;break;
 case'nofootwhip':p.deck=a;p.footL=-1.1*pulse;p.footR=1.1*pulse;p.legPitchL=p.legPitchR=.25*pulse;break;
 case'inward':p.scooter=-TAU*phase(0,1);break;
 case'triple-whip':p.deck=3*TAU*phase(0,1);break;
 case'whip-bar':p.deck=TAU*phase(0,.52);p.bar=TAU*phase(.45,1);break;
 case'bri-whip':p.scooter=TAU*phase(0,.58);p.deck=TAU*phase(.47,1);break;
 case'inward-bar':p.scooter=-TAU*phase(0,.58);p.bar=TAU*phase(.45,1);break;
 case'inward-whip':p.scooter=-TAU*phase(0,.58);p.deck=TAU*phase(.47,1);break;
 case'inward-heel':p.scooter=-TAU*phase(0,.58);p.deck=-TAU*phase(.47,1);break;
 case'double-inward':p.scooter=-2*TAU*phase(0,1);break;
 case'inward-double-whip':p.scooter=-TAU*phase(0,.45);p.deck=2*TAU*phase(.38,1);break;
 case'inward-kickless':p.scooter=-TAU*phase(0,.51);p.deck=TAU*.77*Math.sin(Math.PI*phase(.45,1));break;
 case'inward-bri':p.scooter=-TAU*phase(0,.48)+TAU*phase(.52,1);break;
 case'inward-flair':p.scooter=-TAU*phase(0,.6);p.pitch=TAU*phase(.25,1);p.yaw=Math.PI*phase(.25,1);break;
 case'inward-triple-whip':p.scooter=-TAU*phase(0,.38);p.deck=3*TAU*phase(.32,1);break;
 }return p}
// Low-poly rounded forms for the original beaver character.
function ellipsoid(center,scale,col,tr=identity,segments=10,rings=6){
 const point=(i,j)=>{const a=Math.PI*i/rings,b=TAU*j/segments;return tr([center[0]+Math.sin(a)*Math.cos(b)*scale[0],center[1]+Math.cos(a)*scale[1],center[2]+Math.sin(a)*Math.sin(b)*scale[2]])};
 const normal=(i,j)=>{const a=Math.PI*i/rings,b=TAU*j/segments,p=point(i,j),v=unit([Math.sin(a)*Math.cos(b)/scale[0],Math.cos(a)/scale[1],Math.sin(a)*Math.sin(b)/scale[2]]),q=tr([center[0]+Math.sin(a)*Math.cos(b)*scale[0]+v[0],center[1]+Math.cos(a)*scale[1]+v[1],center[2]+Math.sin(a)*Math.sin(b)*scale[2]+v[2]]);return unit(sub(q,p))};
 const vert=(i,j,color)=>target.push(...point(i,j),...(typeof color==='string'?rgb(color):color),...normal(i,j));
 for(let i=0;i<rings;i++)for(let j=0;j<segments;j++){const color=typeof col==='function'?col(i,j):col;if(i!==0){vert(i,j,color);vert(i,j+1,color);vert(i+1,j+1,color)}if(i!==rings-1){vert(i,j,color);vert(i+1,j+1,color);vert(i+1,j,color)}}
}
function rider(p,col,remote=false){
 let trick=p.attempt?.id||p.trick||'',progress=p.attempt?.progress||p.progress||0,po=pose(trick,progress);
 const pitch=p.groundPitch||0,lean=p.lean||0,steer=p.steer||0;
 const root=q=>{let b=around(around(q,[0,.86,0],v=>rotX(v,po.pitch)),[0,.86,0],v=>rotY(v,po.yaw));b=around(b,[0,.13,0],v=>rotX(rotZ(v,lean),pitch));return add([p.x,p.y,p.z],rotY(b,p.yaw))};
 let sc=q=>root(around(q,[0,.92,-.34],v=>rotX(v,po.scooter))),deck=q=>sc(around(q,[0,.18,-.34],v=>rotY(v,po.deck))),bar=q=>sc(around(q,[0,.18,-.34],v=>rotY(v,po.bar+steer)));
 let gear=p.customColors||{},wc=gear.wheels||weights[p.weight]?.color||'#bbbbbb',dc=gear.deck||wc,steel=gear.bar||'#c7d1d1',dark='#293d49';
 // Ground contact shadows; small contrasting inner patch gives depth.
 const gy=terrain(p.x,p.z,p.park).y;circleFloor(p.x+.43,gy+.016,p.z-.14,.54,'#90968b');circleFloor(p.x+.23,gy+.019,p.z-.05,.39,'#838e83');
 const spin=Number.isFinite(p.wheelAngle)?p.wheelAngle:0;
 // Independently rotating wheel meshes with visible rim spokes and asymmetric sidewall marker.
 const wheel=(z,tr)=>{
  cylinder([-.053,.135,z],[.053,.135,z],.135,'#20272b',tr,16);
  cylinder([-.055,.135,z],[.055,.135,z],.101,'#3e4648',tr,14);
  const wp=(side,r,a)=>tr([side*.057,.135+Math.cos(a)*r,z+Math.sin(a)*r]);
  for(let side of [-1,1]){
   const f=(a,b,c,d,co)=>side>0?quad(a,b,c,d,co):quad(d,c,b,a,co);
   for(let j=0;j<16;j++){const a=j*TAU/16,b=(j+1)*TAU/16;f(wp(side,.092,a),wp(side,.105,a),wp(side,.105,b),wp(side,.092,b),wc)}
   for(let j=0;j<5;j++){const a=spin+j*TAU/5;f(wp(side,.023,a-.24),wp(side,.095,a-.08),wp(side,.095,a+.08),wp(side,.023,a+.24),wc)}
   f(wp(side,.111,spin-.15),wp(side,.123,spin-.15),wp(side,.123,spin+.15),wp(side,.111,spin+.15),'#e1e9d8');
  }
  cylinder([-.062,.135,z],[.062,.135,z],.027,steel,tr,8);
  // Tread segments turn with the wheel instead of remaining static.
  for(let i=0;i<12;i++){
   let a=spin+i*TAU/12,b=a+.065,pt=(x,t)=>tr([x,.135+Math.cos(t)*.136,z+Math.sin(t)*.136]);
   quad(pt(-.045,a),pt(.045,a),pt(.045,b),pt(-.045,b),'#394447');
  }
 };
 wheel(.39,deck);wheel(-.46,bar);
 // Sculpted scooter: deck, grip lines, welded neck, compression clamp, fork and grips.
 box(0,.181,.045,.255,.075,.79,dc,deck);box(0,.229,.065,.222,.023,.66,'#2d393d',deck);
 for(let i=0;i<7;i++)box(0,.244,-.22+i*.087,.197,.007,.010,'#667575',deck);
 box(0,.23,.365,.148,.038,.15,'#384a50',deck); // rear fender
 beam([0,.197,-.32],[0,.32,-.4],.118,dc,sc);
 for(let s of [-1,1])beam([s*.07,.137,-.46],[s*.036,.34,-.4],.052,gear.fork||steel,bar);
 cylinder([0,.285,-.39],[0,.38,-.382],.057,gear.clamp||dc,sc,10);
 beam([0,.31,-.4],[0,1.14,-.32],.071,steel,bar);
 cylinder([0,.36,-.395],[0,.46,-.38],.050,'#829595',bar,8);
 beam([-.32,1.14,-.32],[.32,1.14,-.32],.065,steel,bar);
 for(let side of [-1,1]){beam([side*.20,1.14,-.32],[side*.34,1.14,-.32],.094,gear.grips||'#26363a',bar);for(let i=0;i<4;i++){let x=side*(.21+i*.032);cylinder([x-.006,1.14,-.32],[x+.006,1.14,-.32],.049,'#526467',bar,8)}}
 // Beaver: chunky round brown body, rounded ears, tan muzzle, two oversized incisors,
 // a broad flat patterned tail, and a distinct jersey for every rider.
 const fur='#916039',furDark='#583c2a',muzzle='#d2a574',cream='#efcf9b',black='#302827';
 const crouch=(p.air?.10:0)+po.tuck*.20+(p.charge||0)*.20,hip=[0,.79-crouch,.10],shoulder=[0,1.12-crouch,-.045],head=[0,1.43-crouch,-.09];
 // Paddle tail: rounded, broad, behind the board; dark cross-hatched top.
 const tailPivot=[0,.56-crouch,.25],tailTransform=q=>root(around(q,tailPivot,v=>rotX(v,-.22+po.tuck*.52)));
 ellipsoid([0,.53-crouch,.62],[.25,.075,.43],furDark,tailTransform,10,5);
 for(let z of [.43,.57,.71,.83]){let w=.16*Math.sqrt(Math.max(.12,1-((z-.62)/.43)**2));beam([-w,.595-crouch,z],[w,.595-crouch,z+.11],.018,'#805b43',tailTransform);beam([w,.595-crouch,z],[-w,.595-crouch,z+.11],.018,'#805b43',tailTransform)}
 for(let side of [-1,1]){
  const push=side<0&&!p.air?(p.pushPower||0)*Math.max(0,Math.sin(p.pushPhase||0)):0,foot=[side*(.115+push*.14),.24+po.tuck*.22-push*.12,.16+side*.07+push*.34],knee=[side*.13,.54-crouch*.48,-.01-po.tuck*.1+push*.1],h=[side*.13,hip[1],hip[2]];
  beam(h,knee,.18,fur,root);beam(knee,foot,.16,furDark,root);ellipsoid([foot[0],foot[1]+.015,foot[2]-.045],[.125,.085,.20],furDark,root,8,4);
  const sh=[side*.20,shoulder[1],shoulder[2]],elbow=[side*.30,1.02-crouch,-.19];
  beam(sh,elbow,.18,col,root);beam(root(elbow),bar([side*.27,1.14,-.32]),.13,fur);ellipsoid([side*.27,1.14,-.32],[.081,.075,.075],furDark,bar,8,4);
 }
 ellipsoid([0,.91-crouch,.035],[.285,.36,.226],(i)=>i>=1&&i<=4?col:fur,root,18,10);
 // Back patch and lighter belly visible from the side.
 ellipsoid([0,.86-crouch,-.177],[.152,.21,.076],cream,root,8,4);
 ellipsoid(head,[.264,.245,.242],fur,root,22,12);
 for(let side of [-1,1]){
  ellipsoid([side*.185,head[1]+.205,head[2]+.025],[.105,.115,.074],furDark,root,14,8);
  ellipsoid([side*.185,head[1]+.207,head[2]-.034],[.073,.081,.034],muzzle,root,8,4);
  ellipsoid([side*.128,head[1]-.062,head[2]-.181],[.127,.106,.116],muzzle,root,14,8);
  ellipsoid([side*.139,head[1]+.049,head[2]-.199],[.040,.050,.029],black,root,8,4);
  ellipsoid([side*.14-.008,head[1]+.065,head[2]-.222],[.013,.014,.010],'#f4f4e3',root,6,3);
  box(side*.040,head[1]-.153,head[2]-.251,.070,.105,.055,'#fff6d8',root);
 }
 ellipsoid([0,head[1]-.020,head[2]-.282],[.093,.055,.045],black,root,9,4);
 // Safety helmet cap leaves ears and face visible.
 ellipsoid([0,head[1]+.19,head[2]+.03],[.147,.048,.155],col,root,10,4);
 // A marker above other riders, with no user-supplied names.
 if(remote){const h=p.y+2.01;triangle([p.x,h,p.z-.17],[p.x-.12,h+.18,p.z],[p.x+.12,h+.18,p.z],'#eec76a',1.25)}
}
function perspective(fov,aspect,n,f){let s=1/Math.tan(fov/2);return [s/aspect,0,0,0,0,s,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]}
function lookAt(eye,at){let z=unit(sub(eye,at)),x=unit(cross([0,1,0],z)),y=cross(z,x);return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]}
function product(a,b){let out=[];for(let c=0;c<4;c++)for(let r=0;r<4;r++)out[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return out}
// The rider is now a static, articulated mesh. Only small matrices are animated each frame.
// This replaces thousands of CPU-side primitive transforms and per-frame GPU buffer uploads.
const I=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
const translate=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1];
const rx=a=>[1,0,0,0,0,Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,0,0,1];
const ry=a=>[Math.cos(a),0,Math.sin(a),0,0,1,0,0,-Math.sin(a),0,Math.cos(a),0,0,0,0,1];
const rz=a=>[Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,0,0,1,0,0,0,0,1];
const pivot=(m,x,y,z)=>product(translate(x,y,z),product(m,translate(-x,-y,-z)));
const chain=(...ms)=>ms.reduce((a,b)=>product(a,b),I);
const rigCount=11;
export function rigMatrices(p){
 const po=pose(p.attempt?.id||p.trick||'',p.attempt?.progress||p.progress||0);if(p.grind){po.yaw=Math.PI/2;po.tuck=.65}const pitch=p.groundPitch||0,lean=p.lean||0,steer=p.steer||0;
 const root=chain(translate(p.x,p.y-(isBouncePark(p.park)?.12:0),p.z),ry(p.yaw),pivot(chain(rx(pitch),rz(lean)),0,.13,0),pivot(ry(po.yaw),0,.86,0),pivot(rx(po.pitch),0,.86,0));
 const scooter=chain(root,pivot(rx(po.scooter),0,.92,-.34)),deck=chain(scooter,pivot(ry(po.deck),0,.18,-.34)),bar=chain(scooter,pivot(ry(po.bar+steer),0,.18,-.34));
 const spin=p.wheelAngle||0,crouch=(p.air?.10:0)+po.tuck*.20+(p.charge||0)*.20;
 const body=chain(root,translate(0,-crouch,0)),push=!p.air?(p.pushPower||0)*Math.max(0,Math.sin(p.pushPhase||0)):0;
 const kick=chain(root,pivot(chain(rz(po.footL),rx(-push*.95+po.legPitchL)),-.13,.79,.10)),rightLeg=chain(root,pivot(chain(rz(po.footR),rx(po.legPitchR)),.13,.79,.10)),tail=chain(body,pivot(rx(-.22+po.tuck*.52),0,.56,.25));
 return [rightLeg,deck,bar,scooter,chain(deck,pivot(rx(spin),0,.135,.39)),chain(bar,pivot(rx(spin),0,.135,-.46)),body,kick,tail,chain(bar,translate(0,0,0)),chain(root,translate(0,2.1,0))];
}
// Flat miniature beaver emblem uses colored polygon geometry so it follows the actual scooter through tricks.
function decalShapes(key){
 const art=beaverArt[key];if(!art)return [];if(art.species==='seal')return sealStickerShapes(key);
 const shapes=[],circle=(x,y,r,col,n=10)=>{shapes.push({col,points:Array.from({length:n},(_,i)=>[x+Math.cos(i*TAU/n)*r,y+Math.sin(i*TAU/n)*r])})},rect=(x,y,w,h,col)=>shapes.push({col,points:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]});
 circle(0,0,1,art.back,14);circle(-.47,-.43,.28,art.dark);circle(.47,-.43,.28,art.dark);circle(-.47,-.43,.17,art.muzzle);circle(.47,-.43,.17,art.muzzle);circle(0,-.02,.68,art.fur,12);circle(-.25,.12,.32,art.muzzle);circle(.25,.12,.32,art.muzzle);circle(-.28,-.17,.085,art.dark,6);circle(.28,-.17,.085,art.dark,6);circle(0,.02,.17,art.dark,8);rect(-.19,.25,.17,.27,'#fff8df');rect(.02,.25,.17,.27,'#fff8df');if(['gold','royal','glacier','night'].includes(key))shapes.push({col:art.accent,points:[[-.42,-.57],[-.42,-.89],[-.22,-.72],[0,-.96],[.22,-.72],[.42,-.89],[.42,-.57]]});return shapes
}
function geometryDecal(key,project){for(const [layer,{points,col}] of decalShapes(key).entries()){const depth=layer*.00010;for(let i=1;i<points.length-1;i++){const a=project(...points[0],depth),b=project(...points[i],depth),d=project(...points[i+1],depth);triangle(a,b,d,col);triangle(a,d,b,col)}}}
function buildRig(gear={},weight=0,jersey='#c6f05b',low=false){
 const bounce=gear.trampoline===true,snow=gear.snow===true,out=[],wc=gear.wheels||weights[weight]?.color||'#bbbbbb',dc=gear.deck||wc,steel=gear.bar||'#c7d1d1';
 const fur='#916039',furDark='#583c2a',muzzle='#d2a574',cream='#efcf9b',black='#302827';
 function group(bone,fn){target=[];fn();const data=new Float32Array(target.length/9*10);let j=0;for(let i=0;i<target.length;i+=9){for(let k=0;k<9;k++)data[j++]=target[i+k];data[j++]=bone}out.push(data)}
 const ellipse=(c,s,col,n=12,r=7)=>ellipsoid(c,s,col,identity,low?Math.max(5,Math.round(n*.6)):n,low?Math.max(3,Math.round(r*.62)):r);
 group(1,()=>{if(bounce){box(0,.181,.045,.34,.12,.88,dc);box(0,.248,.045,.30,.015,.80,'#39495b');if(gear.deckArt)geometryDecal(gear.deckArt,(x,y,d)=>[x*.13,.258+d,.23+y*.13]);return}box(0,.181,.045,.255,.075,.79,dc);box(0,.229,.065,.222,.023,.66,'#2d393d');for(let i=0;i<(low?3:7);i++)box(0,.244,-.22+i*(low?.20:.087),.197,.007,.010,'#667575');box(0,.23,.365,.148,.038,.15,'#384a50');if(gear.deckArt){geometryDecal(gear.deckArt,(x,y,d)=>[x*.103,.246+d,.22+y*.103]);for(const side of [-1,1])geometryDecal(gear.deckArt,(x,y,d)=>[side*(.1285+d),.18-y*.034,.14+x*.056])}});
 group(2,()=>{if(!bounce)for(let side of [-1,1])beam([side*.07,.137,-.46],[side*.036,.34,-.4],.052,gear.fork||steel);beam([0,bounce?.23:.31,bounce?-.34:-.4],[0,1.14,-.32],.071,steel);if(!bounce)cylinder([0,.36,-.395],[0,.46,-.38],.05,gear.clamp||'#829595');beam([-.32,1.14,-.32],[.32,1.14,-.32],.065,steel);if(gear.barArt)geometryDecal(gear.barArt,(x,y,d)=>[x*.035,.82-y*.045,-.363-d]);if(gear.clampArt)geometryDecal(gear.clampArt,(x,y,d)=>[x*.039,.41-y*.037,-.442-d]);if(gear.forkArt&&beaverArt[gear.forkArt]?.species==='seal')geometryDecal(gear.forkArt,(x,y,d)=>[.053+x*.024,.235-y*.033,-.453-d]);if(gear.gripsArt&&beaverArt[gear.gripsArt]?.species==='seal')for(const side of [-1,1])geometryDecal(gear.gripsArt,(x,y,d)=>[side*.29+x*.032,1.14-y*.032,-.371-d]);for(let side of [-1,1]){beam([side*.20,1.14,-.32],[side*.34,1.14,-.32],.094,gear.grips||'#26363a');ellipse([side*.27,1.14,-.32],[.081,.075,.075],furDark,8,4)}});
 if(!bounce)group(3,()=>{beam([0,.197,-.32],[0,.32,-.4],.118,dc);cylinder([0,.285,-.39],[0,.38,-.382],.057,gear.clamp||dc)});
 if(snow)for(const [bone,z] of [[1,.32],[2,-.54]])group(bone,()=>{
  const col=gear.ski||'#76b9e8',length=bone===1?.92:.72,width=bone===1?.25:.19;
  box(0,.039,z,width,.064,length-.2,col);box(0,.097,z,.12,.12,.23,gear.fork||steel);
  const a=z-length/2,b=a+.13;quad([-width*.32,.13,a],[width*.32,.13,a],[width/2,.067,b],[-width/2,.067,b],col);
  quad([-width/2,.067,b],[width/2,.067,b],[width*.32,.035,a],[-width*.32,.035,a],'#314c67');
  if(gear.skiArt)geometryDecal(gear.skiArt,(x,y,d)=>[x*.074,.074+d,z+y*.11]);
 });
 if(!bounce&&!snow)for(const [bone,z] of [[4,.39],[5,-.46]])group(bone,()=>{
  const sides=low?10:20;cylinder([-.053,.135,z],[.053,.135,z],.135,'#20272b',identity,sides);cylinder([-.055,.135,z],[.055,.135,z],.099,'#3e4648',identity,sides);
  const wp=(side,r,a)=>[side*.058,.135+Math.cos(a)*r,z+Math.sin(a)*r];
  for(let side of [-1,1]){const f=(a,b,c,d,co)=>side>0?quad(a,b,c,d,co):quad(d,c,b,a,co);for(let j=0;j<sides;j++){let a=j*TAU/sides,b=(j+1)*TAU/sides;f(wp(side,.09,a),wp(side,.105,a),wp(side,.105,b),wp(side,.09,b),wc)}
   for(let j=0;j<5;j++){let a=j*TAU/5;f(wp(side,.023,a-.24),wp(side,.095,a-.08),wp(side,.095,a+.08),wp(side,.023,a+.24),wc)}f(wp(side,.111,-.15),wp(side,.123,-.15),wp(side,.123,.15),wp(side,.111,.15),'#e1e9d8')}
  cylinder([-.062,.135,z],[.062,.135,z],.027,steel,identity,8);if(gear.wheelsArt)for(const side of [-1,1])geometryDecal(gear.wheelsArt,(x,y,d)=>[side*(.063+d),.135-y*.042,z+x*.042]);
 });
 for(const [bone,side] of [[7,-1],[0,1]])group(bone,()=>{const foot=[side*.115,.24,.16+side*.07],knee=[side*.13,.54,-.01],hip=[side*.13,.79,.10];beam(hip,knee,.18,fur);beam(knee,foot,.16,furDark);ellipse([foot[0],foot[1]+.015,foot[2]-.045],[.125,.085,.20],furDark,8,4)});
 group(6,()=>{const head=[0,1.43,-.09];ellipse([0,.91,.035],[.285,.36,.226],jersey,18,10);ellipse([0,.86,-.177],[.152,.21,.076],cream,8,5);ellipse(head,[.264,.245,.242],fur,22,12);
  for(let side of [-1,1]){ellipse([side*.185,head[1]+.205,head[2]+.025],[.105,.115,.074],furDark,12,7);ellipse([side*.185,head[1]+.207,head[2]-.034],[.073,.081,.034],muzzle,8,5);ellipse([side*.128,head[1]-.062,head[2]-.181],[.127,.106,.116],muzzle,12,7);ellipse([side*.139,head[1]+.049,head[2]-.199],[.040,.050,.029],black,8,4);ellipse([side*.14-.008,head[1]+.065,head[2]-.222],[.013,.014,.010],'#f4f4e3',6,3);box(side*.040,head[1]-.153,head[2]-.251,.070,.105,.055,'#fff6d8');beam([side*.20,1.12,-.045],[side*.30,1.02,-.19],.18,jersey);beam([side*.30,1.02,-.19],[side*.27,1.14,-.32],.13,fur)}
  ellipse([0,head[1]-.020,head[2]-.282],[.093,.055,.045],black,9,5);ellipse([0,head[1]+.19,head[2]+.03],[.147,.048,.155],jersey,10,5)});
 group(8,()=>{ellipse([0,.53,.62],[.25,.075,.43],furDark,12,6);for(let z of [.43,.57,.71,.83]){let w=.16*Math.sqrt(Math.max(.12,1-((z-.62)/.43)**2));beam([-w,.595,z],[w,.595,z+.11],.018,'#805b43');if(!low)beam([w,.595,z],[-w,.595,z+.11],.018,'#805b43')}});
 const size=out.reduce((sum,a)=>sum+a.length,0),data=new Float32Array(size);let offset=0;for(const a of out){data.set(a,offset);offset+=a.length}return data;
}
export function rigPreview(){const p={x:1,y:0,z:2,yaw:.3,weight:0,wheelAngle:0},a=rigMatrices(p),b=rigMatrices({...p,wheelAngle:.7}),mesh=buildRig({},0,'#c6f05b',true);return {vertices:mesh.length/10,bones:a.length,wheelsMove:a[4].some((v,i)=>Math.abs(v-b[4][i])>.0001)&&a[5].some((v,i)=>Math.abs(v-b[5][i])>.0001),valid:[...mesh,...a.flat()].every(Number.isFinite)}}
export function illustratedRigPreview(){const gear={deck:'#9bbff4',deckArt:'quantum',bar:'#d7ad50',barArt:'gold',wheels:'#926fcd',wheelsArt:'space',clamp:'#b78bd6',clampArt:'royal'};const a=buildRig(gear,2,'#d0f66b',true),b=buildRig({},2,'#d0f66b',true);return {valid:a.every(Number.isFinite),vertices:a.length/10,added:a.length>b.length}}
export function geometryPreview(){const park=makePark();target=[];rider({x:0,y:0,z:0,yaw:0,weight:0,wheelAngle:0},'#c6f05b');const first=new Float32Array(target);target=[];rider({x:0,y:0,z:0,yaw:0,weight:0,wheelAngle:.47},'#c6f05b');return {parkVertices:park.length/9,riderVertices:target.length/9,valid:[...park,...target].every(Number.isFinite),wheelMotion:target.some((v,i)=>Math.abs(v-first[i])>1e-5)}}
export function parkChunks(mesh,size=24){
 const bins=new Map();
 for(let i=0;i<mesh.length;i+=27){const x=(mesh[i]+mesh[i+9]+mesh[i+18])/3,z=(mesh[i+2]+mesh[i+11]+mesh[i+20])/3,cx=Math.floor(x/size)*size+size/2,cz=Math.floor(z/size)*size+size/2,key=cx+','+cz;let b=bins.get(key);if(!b){b={x:cx,z:cz,radius:0,data:[]};bins.set(key,b)}for(let j=0;j<27;j+=9){b.radius=Math.max(b.radius,Math.hypot(mesh[i+j]-cx,mesh[i+j+2]-cz));for(let k=0;k<9;k++)b.data.push(mesh[i+j+k])}}
 const sorted=new Float32Array(mesh.length),chunks=[];let offset=0;for(const b of bins.values()){sorted.set(b.data,offset);chunks.push({x:b.x,z:b.z,radius:b.radius,first:offset/9,count:b.data.length/9});offset+=b.data.length}
 return {mesh:sorted,chunks};
}
// A small soft contact shadow follows the surface instead of intersecting a ramp or mat.
export function contactShadow(r,park='street',segments=12){
 const ground=terrain(r.x,r.z,park),height=Math.max(0,(r.y||0)-ground.y),radius=.48+Math.min(.24,height*.035),opacity=.33/(1+height*.13),lift=.065;
 const center=[r.x,ground.y+lift,r.z],rim=[];
 for(let i=0;i<segments;i++){
  const a=i*TAU/segments,dx=Math.cos(a)*radius,dz=Math.sin(a)*radius;
  let amount=1,t=terrain(r.x+dx,r.z+dz,park);
  const continuous=q=>isBouncePark(park)?q.zone===ground.zone:Math.abs(q.y-ground.y)<.42;
  if(!continuous(t)){let lo=0,hi=1;for(let j=0;j<5;j++){const m=(lo+hi)/2;if(continuous(terrain(r.x+dx*m,r.z+dz*m,park)))lo=m;else hi=m}amount=lo;t=terrain(r.x+dx*amount,r.z+dz*amount,park)}
  rim.push([r.x+dx*amount,t.y+lift,r.z+dz*amount]);
 }
 return {center,rim,opacity};
}
export function shadowBatch(riders,park='street'){
 const out=[];
 for(const rider of riders){const {center,rim,opacity}=contactShadow(rider,park);for(let i=0;i<rim.length;i++)out.push(...center,opacity,...rim[i],0,...rim[(i+1)%rim.length],0)}
 return new Float32Array(out);
}
export function createRenderer(canvas,forceSoftware=false,parkMode='street'){
 if(forceSoftware)return createSoftwareRenderer(canvas,parkMode);
 const gl=canvas.getContext('webgl',{antialias:false,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:false});if(!gl)return createSoftwareRenderer(canvas,parkMode);
 const shader=(type,source)=>{let o=gl.createShader(type);gl.shaderSource(o,source);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const program=(vs,fs)=>{const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vs));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p};
 const prog=program(
 'attribute vec3 aPos,aColor,aNormal;attribute float aBone;uniform mat4 uMatrix,uLight,uBones[11];varying vec3 vColor;varying float vFog;varying vec4 vShadow;uniform vec3 uEye;void main(){mat4 bone=uBones[int(aBone+.5)];vec4 pos=bone*vec4(aPos,1.);vec3 n=normalize(mat3(bone)*aNormal);float diffuse=max(0.,dot(n,normalize(vec3(-.56,.78,.28))));vColor=aColor*(.54+.15*max(n.y,0.)+.47*diffuse);vFog=clamp((distance(uEye,pos.xyz)-24.)/112.,0.,.85);vShadow=uLight*pos;gl_Position=uMatrix*pos;}',
 'precision mediump float;uniform sampler2D uDepth;uniform float uShadows;varying vec3 vColor;varying float vFog;varying vec4 vShadow;void main(){vec3 q=vShadow.xyz/vShadow.w*.5+.5;float shade=1.;if(uShadows>.5&&q.x>0.001&&q.x<.999&&q.y>.001&&q.y<.999){vec2 d=texture2D(uDepth,q.xy).rg;shade=mix(.79,1.,smoothstep(-.002,.002,d.x+d.y/255.-q.z+.004));}gl_FragColor=vec4(mix(vColor*shade,vec3(.69,.80,.83),vFog),1.);}');
 const sp=program('attribute vec3 aPos;uniform mat4 uLight;void main(){gl_Position=uLight*vec4(aPos,1.);}','precision mediump float;void main(){vec2 e=fract(gl_FragCoord.z*vec2(1.,255.));e.x-=e.y/255.;gl_FragColor=vec4(e,0.,1.);}');
 const {mesh:park,chunks}=parkChunks(isBouncePark(parkMode)?makeTrampolinePark(parkMode):newParks[parkMode]?makeNewPark(parkMode,false):makePark(true)),staticBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,staticBuf);gl.bufferData(gl.ARRAY_BUFFER,park,gl.STATIC_DRAW);
 const bouncePark=isBouncePark(parkMode),lite=bouncePark?{mesh:park,chunks}:parkChunks(newParks[parkMode]?makeNewPark(parkMode,true):makeParkLite()),liteBuf=bouncePark?staticBuf:gl.createBuffer();if(!bouncePark){gl.bindBuffer(gl.ARRAY_BUFFER,liteBuf);gl.bufferData(gl.ARRAY_BUFFER,lite.mesh,gl.STATIC_DRAW)}gl.enable(gl.DEPTH_TEST);
 const size=768,tex=gl.createTexture(),fb=gl.createFramebuffer(),depth=gl.createRenderbuffer();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.bindRenderbuffer(gl.RENDERBUFFER,depth);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,size,size);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth);const useShadow=!bouncePark&&gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
 const ortho=(l,r,b,t,n,f)=>[2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1];
 const light=new Float32Array(product(ortho(-86,86,-86,86,1,240),lookAt(mul(sun,115),[0,0,0])));
 const loc=(p,name)=>gl.getAttribLocation(p,name),u=(p,name)=>gl.getUniformLocation(p,name);
 const pos=loc(prog,'aPos'),color=loc(prog,'aColor'),normal=loc(prog,'aNormal'),bone=loc(prog,'aBone'),spos=loc(sp,'aPos');
 const uniforms=Object.fromEntries(['uMatrix','uLight','uEye','uDepth','uShadows','uBones[0]'].map(n=>[n,u(prog,n)]));
 // The shadow map is entirely static and is rendered exactly once. Riders use an inexpensive contact shadow.
 let shadowReady=false;
 function prepareStaticShadow(){
  if(!useShadow||shadowReady)return;
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,size,size);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.useProgram(sp);gl.uniformMatrix4fv(u(sp,'uLight'),false,light);gl.bindBuffer(gl.ARRAY_BUFFER,staticBuf);gl.enableVertexAttribArray(spos);gl.vertexAttribPointer(spos,3,gl.FLOAT,false,36,0);gl.drawArrays(gl.TRIANGLES,0,park.length/9);gl.disableVertexAttribArray(spos);gl.bindFramebuffer(gl.FRAMEBUFFER,null);shadowReady=true;
 }
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 gl.useProgram(prog);gl.uniformMatrix4fv(uniforms.uLight,false,light);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(uniforms.uDepth,0);
 const identityBones=new Float32Array(rigCount*16);for(let i=0;i<rigCount;i++)identityBones.set(I,i*16);
 const packedBones=new Float32Array(rigCount*16);
 function bones(ms){for(let i=0;i<rigCount;i++)packedBones.set(ms[i],i*16);gl.uniformMatrix4fv(uniforms['uBones[0]'],false,packedBones)}
 function bind(buf,count,rig=false,first=0){gl.bindBuffer(gl.ARRAY_BUFFER,buf);const stride=rig?40:36;for(const [a,offset] of [[pos,0],[color,12],[normal,24]]){gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,stride,offset)}if(rig){gl.enableVertexAttribArray(bone);gl.vertexAttribPointer(bone,1,gl.FLOAT,false,stride,36)}else{gl.disableVertexAttribArray(bone);gl.vertexAttrib1f(bone,0)}gl.drawArrays(gl.TRIANGLES,first,count)}
 const cache=new Map();function mesh(p,jersey,low){const gear=p.customColors||{},key=[p.weight,jersey,low,...Object.entries(gear).flat()].join('|');let m=cache.get(key);if(!m){const arr=buildRig(gear,p.weight,jersey,low),buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);m={buf,count:arr.length/10};cache.set(key,m);if(cache.size>24){const oldest=cache.keys().next().value;gl.deleteBuffer(cache.get(oldest).buf);cache.delete(oldest)}}return m}
 const shadowProg=program('attribute vec3 aPos;attribute float aAlpha;uniform mat4 uMatrix;varying float vAlpha;void main(){vAlpha=aAlpha;gl_Position=uMatrix*vec4(aPos,1.);}','precision mediump float;varying float vAlpha;void main(){gl_FragColor=vec4(.055,.078,.115,vAlpha);}'),shadowBuf=gl.createBuffer(),shadowPos=loc(shadowProg,'aPos'),shadowAlpha=loc(shadowProg,'aAlpha'),shadowMatrix=u(shadowProg,'uMatrix');
 function drawContactShadows(riders,matrix){
  const vertices=shadowBatch(riders,parkMode);if(!vertices.length)return;
  gl.useProgram(shadowProg);for(const a of [pos,color,normal,bone])gl.disableVertexAttribArray(a);gl.uniformMatrix4fv(shadowMatrix,false,matrix);
  gl.bindBuffer(gl.ARRAY_BUFFER,shadowBuf);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(shadowPos);gl.vertexAttribPointer(shadowPos,3,gl.FLOAT,false,16,0);
  gl.enableVertexAttribArray(shadowAlpha);gl.vertexAttribPointer(shadowAlpha,1,gl.FLOAT,false,16,12);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,0,vertices.length/4);gl.depthMask(true);gl.disable(gl.BLEND);
  gl.disableVertexAttribArray(shadowPos);gl.disableVertexAttribArray(shadowAlpha);gl.useProgram(prog);
 }

 let vp=null,eye=null,aim=null,quality='auto',scale=.82,ema=.0167,frameCount=0,rectW=0,rectH=0,resizeFrames=0,autoLite=false,slowFrames=0,fastFrames=0;
 function setQuality(q){quality=q;scale=q==='fast'?.57:q==='high'?1.18:.78;autoLite=false;slowFrames=fastFrames=0;resizeFrames=0}
 function draw(p,players,dt){
  ema=ema*.87+Math.min(.1,dt)*.13;if(quality==='auto'){slowFrames=ema>.047?slowFrames+1:0;fastFrames=ema<.021?fastFrames+1:0;if(slowFrames>=7)autoLite=true;if(fastFrames>=120)autoLite=false;if(++frameCount%12===0){scale=clamp(scale+(ema>.028?-.11:ema<.019?.024:0),.40,1.04);resizeFrames=0}}const renderingLite=quality==='fast'||(quality==='auto'&&autoLite);
  if(!resizeFrames--){rectW=canvas.clientWidth;rectH=canvas.clientHeight;resizeFrames=30}const dpr=Math.min(window.devicePixelRatio||1,1.45),width=Math.max(2,Math.floor(rectW*dpr*scale)),height=Math.max(2,Math.floor(rectH*dpr*scale));if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
  const wide=isBouncePark(parkMode)&&parkMode!=='trampoline',camYaw=isBouncePark(parkMode)?0:p.yaw,ahead=[Math.sin(camYaw),0,-Math.cos(camYaw)],wantEye=[p.x-ahead[0]*(wide?6.7:4.1)+Math.cos(camYaw)*(wide?5.0:3.9),Math.max(p.y+(wide?5.25:2.85),terrain(p.x-ahead[0]*5.1,p.z-ahead[2]*5.1,parkMode).y+1.6),p.z-ahead[2]*(wide?6.7:4.1)+Math.sin(camYaw)*(wide?5.0:3.9)],wantAim=[p.x+ahead[0]*1.3,p.y+.85,p.z+ahead[2]*1.3];
  if(!eye||Math.hypot(...sub(eye,wantEye))>17){eye=wantEye;aim=wantAim}else{const k=1-Math.exp(-dt*7);eye=mix(eye,wantEye,k);aim=mix(aim,wantAim,k)}
  if(quality==='high')prepareStaticShadow();gl.viewport(0,0,width,height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(prog);vp=product(perspective(Math.PI*.39,width/height,.13,160),lookAt(eye,aim));gl.uniformMatrix4fv(uniforms.uMatrix,false,new Float32Array(vp));gl.uniform3fv(uniforms.uEye,new Float32Array(eye));gl.uniform1f(uniforms.uShadows,useShadow&&shadowReady&&quality==='high'?1:0);gl.uniformMatrix4fv(uniforms['uBones[0]'],false,identityBones);const forward=unit([aim[0]-eye[0],0,aim[2]-eye[2]]),side=[-forward[2],0,forward[0]],extent=Math.tan(Math.PI*.39/2)*width/height,cut=renderingLite?78:108;for(const ch of (renderingLite?lite.chunks:chunks)){const v=[ch.x-eye[0],0,ch.z-eye[2]],d=dot(forward,v);if(d+ch.radius< -5||d-ch.radius>cut||Math.abs(dot(side,v))>Math.max(0,d)*extent+ch.radius*(1+extent))continue;bind(renderingLite?liteBuf:staticBuf,ch.count,false,ch.first)}
  const others=players.filter(r=>Math.hypot(r.x-p.x,r.z-p.z)<45).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z)).slice(0,quality==='fast'?8:12),riders=[p,...others];
  drawContactShadows(riders,new Float32Array(vp));
  for(const [i,r] of riders.entries()){const isLocal=r===p,near=i<=2&&Math.hypot(r.x-p.x,r.z-p.z)<15,m=mesh(r,isLocal?'#c6f05b':r.color||'#e3ad60',renderingLite||(!isLocal&&!near));bones(rigMatrices(r));bind(m.buf,m.count,true)}
  return true;
 }
 function project(x,y,z){if(!vp)return null;const a=vp[0]*x+vp[4]*y+vp[8]*z+vp[12],b=vp[1]*x+vp[5]*y+vp[9]*z+vp[13],w=vp[3]*x+vp[7]*y+vp[11]*z+vp[15];if(w<.15)return null;return [.5+a/w*.5,.5-b/w*.5]}
 return {draw,project,setQuality,dispose:()=>gl.getExtension('WEBGL_lose_context')?.loseContext(),mode:'WebGL'};
}
function makeParkLite(){
 target=[];
 // Low-end Canvas renderer still uses perspective geometry for all playable ramps.
 for(let x=-60;x<60;x+=10)for(let z=-60;z<60;z+=10){const col=z< -30?'#b9c3d0':z>=30?'#b0c9cc':x< -30?'#b8c5ae':x>=30?'#cdb7a1':'#ccc8bd';quad([x,-.015,z],[x,-.015,z+10],[x+10,-.015,z+10],[x+10,-.015,z],col)}
 for(let i=-50;i<=50;i+=10){quad([i-.025,-.008,-60],[i-.025,-.008,60],[i+.025,-.008,60],[i+.025,-.008,-60],'#9c9b8e');quad([-60,-.007,i-.025],[-60,-.007,i+.025],[60,-.007,i+.025],[60,-.007,i-.025],'#9c9b8e')}
 for(const r of ramps){
  const W=(u,v,y)=>world(r,u,v,y),n=r.type==='roller'?22:r.type==='half'?16:12,l=-r.w/2,h=r.w/2;
  for(let i=0;i<n;i++){const a=-r.l/2+i*r.l/n,b=a+r.l/n,ya=profile(r,a),yb=profile(r,b);quad(W(l,a,ya),W(h,a,ya),W(h,b,yb),W(l,b,yb),r.color);quad(W(l,a,0),W(l,b,0),W(l,b,yb),W(l,a,ya),'#647b76');quad(W(h,a,ya),W(h,b,yb),W(h,b,0),W(h,a,0),'#647b76');for(const u of [l+.15,h-.15])quad(W(u-.07,a,ya+.016),W(u+.07,a,ya+.016),W(u+.07,b,yb+.016),W(u-.07,b,yb+.016),'#eee0c2')}
  for(const z of [-r.l/2,r.l/2]){const y=profile(r,z);if(y>.1){quad(W(l,z,y),W(h,z,y),W(h,z,0),W(l,z,0),'#637679');quad(W(l,z,0),W(h,z,0),W(h,z,y),W(l,z,y),'#637679')}}
 }
 landingApron('street',60,['#b1c0b8','#acb9b2'],'#e1efd5');
 for(let x of [-154,154,-25,25])for(let z of [-40,-18,5,28,47]){box(x,.23,z,1.7,.45,1.7,'#8e998a');box(x,1.4,z,.22,2.4,.22,'#745838');const a=[x,4.2,z],b=[x,2.2,z],points=[[x-1.25,3,z],[x,3,z-1.25],[x+1.25,3,z],[x,3,z+1.25]];for(let i=0;i<4;i++){triangle(a,points[i],points[(i+1)%4],'#72985f');triangle(b,points[(i+1)%4],points[i],'#4f7950')}}
 for(let x=-60;x<=60;x+=8){const h=6+Math.abs(x*13%19),z=-154-(Math.abs(x)%3)*4;box(x,h/2,z,6,h,7,['#9da8a8','#75878b','#c0b5a2'][Math.floor(Math.abs(x)/8)%3]);for(let y=2;y<h-1;y+=5)quad([x-1.9,y,z+3.51],[x+1.9,y,z+3.51],[x+1.9,y+1.2,z+3.51],[x-1.9,y+1.2,z+3.51],'#587481')}

 for(let z=17;z<20;z+=.55)quad([-16,.02,z],[-16,.02,z+.14],[-14,.02,z+.14],[-14,.02,z],'#f4ecce');
 makeRails('street',true);
 return new Float32Array(target);
}
function createSoftwareRenderer(canvas,parkMode='street'){
 const c=canvas.getContext('2d',{alpha:false});if(!c)throw new Error('Графический контекст недоступен');
 const park=isBouncePark(parkMode)?makeTrampolinePark(parkMode):newParks[parkMode]?makeNewPark(parkMode,true):makeParkLite();let eye=null,aim=null,projectPoint=null;
 const unpack=arr=>{const out=[],same=(i,j,n)=>{for(let k=0;k<n;k++)if(arr[i+k]!==arr[j+k])return false;return true};
  for(let i=0;i<arr.length;i+=27){
   const polygon=[[arr[i],arr[i+1],arr[i+2]],[arr[i+9],arr[i+10],arr[i+11]],[arr[i+18],arr[i+19],arr[i+20]]];
   const n=cross(sub(polygon[1],polygon[0]),sub(polygon[2],polygon[0])),col=mul([arr[i+3],arr[i+4],arr[i+5]],.57+.5*Math.max(0,dot([arr[i+6],arr[i+7],arr[i+8]],sun)));
   if(parkMode!=='street'&&i+53<arr.length&&same(i,i+27,6)&&same(i+18,i+36,6)&&dot([arr[i+6],arr[i+7],arr[i+8]],[arr[i+33],arr[i+34],arr[i+35]])>.999){polygon.push([arr[i+45],arr[i+46],arr[i+47]]);i+=27}
   const mid=mul(polygon.reduce(add),1/polygon.length),xs=polygon.map(p=>p[0]),zs=polygon.map(p=>p[2]),bounds=[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)];
   let layer=3;
   out.push({polygon,mid,n,col,bounds,layer,solid:'rgb('+col.map(v=>Math.round(clamp(v,0,1)*255)).join(',')+')'});
  }return out};

 const staticFaces=unpack(park);let lastFrame=0,quality='auto',renderScale=.58;
 const bins=new Map(),big=[];for(const face of staticFaces){const radius=Math.max(...face.polygon.map(pt=>Math.hypot(...sub(pt,face.mid))));face.radius=radius;face.floor=(face.mid[1]<-.003||(parkMode==='trampoline'&&Math.abs(face.mid[1]-.42)<.001))&&face.n[1]>0;if(radius>8){big.push(face);continue}const x=Math.floor(face.mid[0]/10),z=Math.floor(face.mid[2]/10),key=x+','+z;if(!bins.has(key))bins.set(key,{x:x*10+5,z:z*10+5,faces:[]});bins.get(key).faces.push(face)}
 const transform=(m,v)=>[m[0]*v[0]+m[4]*v[1]+m[8]*v[2]+m[12],m[1]*v[0]+m[5]*v[1]+m[9]*v[2]+m[13],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]+m[14]];
 function setQuality(q){quality=q;renderScale=q==='high'?.85:q==='fast'?.48:.58;}
 function draw(p,players,dt){
  const now=performance.now();if(now-lastFrame<1000/(quality==='fast'?30:40)-1)return false;if(lastFrame&&quality==='auto'){const elapsed=now-lastFrame;renderScale=clamp(renderScale+(elapsed>65?-.025:elapsed<30?.004:0),.38,.75)}lastFrame=now;
  const r=canvas.getBoundingClientRect(),ratio=Math.min(renderScale,900/r.width),w=Math.max(2,Math.floor(r.width*ratio)),h=Math.max(2,Math.floor(r.height*ratio));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const wide=isBouncePark(parkMode)&&parkMode!=='trampoline',camYaw=isBouncePark(parkMode)?0:p.yaw,ahead=[Math.sin(camYaw),0,-Math.cos(camYaw)],wantEye=[p.x-ahead[0]*(wide?6.7:4.1)+Math.cos(camYaw)*(wide?5.0:3.9),Math.max(p.y+(wide?5.25:2.85),terrain(p.x-ahead[0]*6.3,p.z-ahead[2]*6.3,parkMode).y+1.9),p.z-ahead[2]*(wide?6.7:4.1)+Math.sin(camYaw)*(wide?5.0:3.9)],wantAim=[p.x+ahead[0]*1.3,p.y+.85,p.z+ahead[2]*1.3];
  if(!eye||Math.hypot(...sub(eye,wantEye))>17){eye=wantEye;aim=wantAim}else{const k=1-Math.exp(-Math.max(dt,.028)*7);eye=mix(eye,wantEye,k);aim=mix(aim,wantAim,k)}
  const forward=unit(sub(aim,eye)),right=unit(cross(forward,[0,1,0])),up=cross(right,forward),f=h/(2*Math.tan(Math.PI*.39/2)),near=.18;
  const view=p=>{const x=p[0]-eye[0],y=p[1]-eye[1],z=p[2]-eye[2];return [x*right[0]+y*right[1]+z*right[2],x*up[0]+y*up[1]+z*up[2],x*forward[0]+y*forward[1]+z*forward[2]]};projectPoint=(x,y,z)=>{const a=view([x,y,z]);return a[2]<near?null:[.5+a[0]*f/a[2]/w,.5-a[1]*f/a[2]/h]};
  function clip(poly){let out=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],ina=a[2]>=near,inb=b[2]>=near;if(ina)out.push(a);if(ina!==inb)out.push(mix(a,b,(near-a[2])/(b[2]-a[2])))}return out}
  const projected=[],sky=newParks[parkMode]?rgb(newParks[parkMode].sky):[.62,.77,.81];
  function consider(face,dynamic=false){
   const vx=face.mid[0]-eye[0],vy=face.mid[1]-eye[1],vz=face.mid[2]-eye[2],depth=vx*forward[0]+vy*forward[1]+vz*forward[2],radius=face.radius||1;
   if(depth>110||depth< -radius||face.n[0]*vx+face.n[1]*vy+face.n[2]*vz>=0)return;
   const across=vx*right[0]+vy*right[1]+vz*right[2],vertical=vx*up[0]+vy*up[1]+vz*up[2];
   if(Math.abs(across)>Math.max(0,depth)*w/(2*f)+radius*2||Math.abs(vertical)>Math.max(0,depth)*h/(2*f)+radius*2)return;
   const poly=face.polygon.map(view);if(poly.every(a=>a[2]<near))return;
   let points=(poly.every(a=>a[2]>=near)?poly:clip(poly)).map(q=>[w/2+q[0]/q[2]*f,h/2-q[1]/q[2]*f]);if(points.length<3||points.every(q=>q[0]<0)||points.every(q=>q[0]>w)||points.every(q=>q[1]<0)||points.every(q=>q[1]>h))return;
   let fog=clamp((depth-25)/100,0,.9),color='rgb('+face.col.map((v,i)=>Math.round(clamp(v*(1-fog)+sky[i]*fog,0,1)*255)).join(',')+')';
   // Seal subpixel cracks between adjacent ramp polygons in Canvas mode.
   if(newParks[parkMode]&&!dynamic&&face.layer===3&&!face.floor&&face.n[1]>0&&face.mid[1]<10){
    let cx=0,cy=0;for(const q of points){cx+=q[0];cy+=q[1]}cx/=points.length;cy/=points.length;
    for(const q of points){q[0]+=Math.sign(q[0]-cx)*.38;q[1]+=Math.sign(q[1]-cy)*.38}
   }
   projected.push({points,z:depth,floor:!dynamic&&face.floor,floorY:face.mid[1],layer:face.floor?0:face.layer,color});

  }
  for(const face of big)consider(face);for(const bin of bins.values()){const x=bin.x-eye[0],z=bin.z-eye[2],d=x*forward[0]+z*forward[2],side=x*right[0]+z*right[2];if(d< -17||d>(quality==='fast'?82:112)||Math.abs(side)>Math.max(0,d)*w/(2*f)+19)continue;for(const face of bin.faces)consider(face)}
  const others=players.filter(r=>Math.hypot(r.x-p.x,r.z-p.z)<45).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z)).slice(0,8);
  // Very light software skin: actual projected 3D joints, wheels and parts with depth sorting.
  function drawRider(r,jersey){
   const matrices=rigMatrices(r),gear=r.customColors||{},bounce=gear.trampoline===true,snow=gear.snow===true,wc=gear.wheels||weights[r.weight]?.color||'#9da9b0',dc=gear.deck||wc,steel=gear.bar||'#c7d1d1';
   const q=(bone,v)=>view(transform(matrices[bone],v)),screen=v=>[w/2+v[0]*f/v[2],h/2-v[1]*f/v[2]];
   function limb(bone,a,b,radius,col){const va=q(bone,a),vb=q(bone,b);if(va[2]<near||vb[2]<near)return;const pa=screen(va),pb=screen(vb),z=(va[2]+vb[2])*.5,size=Math.max(.6,radius*f/z*2);projected.push({z,floor:false,draw:()=>{c.strokeStyle=col;c.lineWidth=size;c.lineCap='round';c.beginPath();c.moveTo(...pa);c.lineTo(...pb);c.stroke()}})}
   function ball(bone,pos,rx,ry,col,shine=false){const v=q(bone,pos);if(v[2]<near)return;const a=screen(v),x=Math.max(.8,rx*f/v[2]),y=Math.max(.8,ry*f/v[2]);if(a[0]<-x||a[0]>w+x||a[1]<-y||a[1]>h+y)return;projected.push({z:v[2],floor:false,draw:()=>{c.beginPath();c.ellipse(a[0],a[1],x,y,0,0,TAU);c.fillStyle=col;c.fill();if(shine){c.beginPath();c.ellipse(a[0]-x*.22,a[1]-y*.27,x*.28,y*.14,-.2,0,TAU);c.fillStyle='#ffffff20';c.fill()}}})}
   function panel(bone,coords,col,bias=0){const v=coords.map(a=>q(bone,a));if(v.some(a=>a[2]<near))return;projected.push({points:v.map(screen),z:v.reduce((n,a)=>n+a[2],0)/v.length-bias,floor:false,color:col})}
   function decal(bone,key,fn){for(const [i,{points,col}] of decalShapes(key).entries())panel(bone,points.map(p=>fn(...p)),col,.01+i*.0004)}
   if(snow)for(const [bone,z,l,wd] of [[1,.32,.92,.25],[2,-.54,.72,.19]]){
    const c=gear.ski||'#76b9e8';panel(bone,[[-wd/2,.06,z-l/2+.13],[wd/2,.06,z-l/2+.13],[wd/2,.06,z+l/2],[-wd/2,.06,z+l/2]],c);
    panel(bone,[[-wd*.33,.13,z-l/2],[wd*.33,.13,z-l/2],[wd/2,.06,z-l/2+.13],[-wd/2,.06,z-l/2+.13]],c);limb(bone,[0,.06,z],[0,.18,z],.05,gear.fork||steel);
   }
   if(!bounce&&!snow)for(const [bone,z] of [[4,.39],[5,-.46]]){const center=q(bone,[0,.135,z]),face=screen(center);if(center[2]<near)continue;const outer=[];for(let i=0;i<12;i++){const t=i*TAU/12;outer.push([0,.135+Math.cos(t)*.135,z+Math.sin(t)*.135])}panel(bone,outer,'#242a2d');const inner=outer.map(([x,y,d])=>[x,.135+(y-.135)*.73,z+(d-z)*.73]);panel(bone,inner,wc);for(let i=0;i<5;i++){const t=i*TAU/5;limb(bone,[0,.135,z],[0,.135+Math.cos(t)*.093,z+Math.sin(t)*.093],.012,'#344446')}ball(bone,[0,.135,z],.024,.024,steel)}
   if(bounce){panel(1,[[-.17,.23,-.39],[-.17,.23,.47],[.17,.23,.47],[.17,.23,-.39]],dc);limb(1,[0,.18,-.34],[0,.18,.38],.11,dc);limb(1,[0,.247,-.28],[0,.247,.34],.075,'#39495b')}else{panel(1,[[-.128,.205,-.35],[-.128,.205,.44],[.128,.205,.44],[.128,.205,-.35]],dc);limb(1,[0,.184,-.32],[0,.184,.40],.048,dc);limb(1,[0,.231,-.28],[0,.231,.34],.024,'#354145');}
   limb(2,[0,bounce?.23:.31,bounce?-.34:-.4],[0,1.14,-.32],.036,steel);limb(2,[-.32,1.14,-.32],[.32,1.14,-.32],.034,steel);limb(2,[-.32,1.14,-.32],[-.20,1.14,-.32],.05,gear.grips||'#293839');limb(2,[.2,1.14,-.32],[.32,1.14,-.32],.05,gear.grips||'#293839');if(!bounce)limb(2,[0,.31,-.4],[0,.135,-.46],.045,gear.fork||steel);
   if(gear.deckArt)decal(1,gear.deckArt,(x,y)=>[x*.103,.25,.22+y*.103]);if(gear.wheelsArt)for(const [bone,z] of [[4,.39],[5,-.46]])decal(bone,gear.wheelsArt,(x,y)=>[.06,.135-y*.05,z+x*.05]);if(gear.barArt)decal(2,gear.barArt,(x,y)=>[x*.038,.82-y*.044,-.363]);if(gear.clampArt)decal(2,gear.clampArt,(x,y)=>[x*.039,.41-y*.037,-.442]);if(gear.forkArt&&beaverArt[gear.forkArt]?.species==='seal')decal(2,gear.forkArt,(x,y)=>[.053+x*.024,.235-y*.033,-.453]);if(gear.gripsArt&&beaverArt[gear.gripsArt]?.species==='seal')for(const side of [-1,1])decal(2,gear.gripsArt,(x,y)=>[side*.29+x*.032,1.14-y*.032,-.371]);if(snow&&gear.skiArt)for(const [bone,z] of [[1,.32],[2,-.54]])decal(bone,gear.skiArt,(x,y)=>[x*.074,.074,z+y*.11]);
   const fur='#94613d',dark='#63412c',tan='#d7ad81';
   panel(8,[[-.21,.53,.30],[-.24,.53,.74],[0,.53,1.02],[.24,.53,.74],[.21,.53,.30]],dark);
   limb(7,[-.13,.77,.1],[-.13,.24,.1],.083,fur);limb(0,[.13,.77,.1],[.13,.24,.22],.083,fur);ball(7,[-.13,.24,.09],.11,.07,dark);ball(0,[.13,.24,.19],.11,.07,dark);
   ball(6,[0,.91,.035],.285,.36,jersey,true);ball(6,[0,1.43,-.09],.264,.245,fur,true);
   for(const side of [-1,1]){ball(6,[side*.185,1.635,-.065],.102,.106,dark,true);ball(6,[side*.185,1.635,-.105],.063,.068,tan);ball(6,[side*.128,1.368,-.271],.119,.094,tan);ball(6,[side*.139,1.479,-.289],.031,.04,'#302827');limb(6,[side*.20,1.12,-.045],[side*.31,1.02,-.19],.082,jersey);limb(6,[side*.31,1.02,-.19],[side*.27,1.14,-.32],.064,fur);ball(2,[side*.27,1.14,-.32],.075,.07,dark);ball(6,[side*.036,1.276,-.34],.029,.052,'#fff6d8')}
   ball(6,[0,1.41,-.365],.084,.048,'#302827');ball(6,[0,1.62,-.06],.14,.048,jersey);
  }
  for(const r of [p,...others]){
   const shadow=contactShadow(r,parkMode,10),center=view(shadow.center),rim=shadow.rim.map(view);
   if(center[2]>near&&rim.every(q=>q[2]>near)){
    const project=q=>[w/2+q[0]/q[2]*f,h/2-q[1]/q[2]*f],mid=project(center),pts=rim.map(project);
    projected.push({z:center[2]+.025,floor:false,draw:()=>{for(const [scale,alpha] of [[1,shadow.opacity*.25],[.64,shadow.opacity*.45]]){c.beginPath();for(let i=0;i<pts.length;i++){const q=[mid[0]+(pts[i][0]-mid[0])*scale,mid[1]+(pts[i][1]-mid[1])*scale];if(i)c.lineTo(...q);else c.moveTo(...q)}c.closePath();c.fillStyle='rgba(14,20,29,'+alpha+')';c.fill()}}});
   }
   const firstRider=projected.length;drawRider(r,r===p?'#c6f05b':r.color||'#e3ad60');if(r===p)for(let i=firstRider;i<projected.length;i++)projected[i].localRider=true;
  }
  // Painter ordering in the software fallback; the WebGL renderer has a depth buffer.
  projected.sort((a,b)=>Number(!!a.localRider)-Number(!!b.localRider)||Number(b.floor)-Number(a.floor)||(a.floor&&b.floor?a.floorY-b.floorY:0)||b.z-a.z);const gradient=c.createLinearGradient(0,0,0,h);gradient.addColorStop(0,newParks[parkMode]?.sky||'#76a8cc');gradient.addColorStop(.64,'#d1e4e6');gradient.addColorStop(1,'#edf0da');c.fillStyle=gradient;c.fillRect(0,0,w,h);
  for(const a of projected){if(a.draw){a.draw();continue}const q=a.points;c.beginPath();c.moveTo(...q[0]);for(let i=1;i<q.length;i++)c.lineTo(...q[i]);c.closePath();c.fillStyle=a.color;c.fill();if(quality==='high'){c.strokeStyle=a.color;c.lineWidth=.5;c.stroke()}}
 return true;
 }
 return {draw,project:(...args)=>projectPoint?.(...args),setQuality,mode:'Canvas'};
}

export function snowRigPreview(){const mesh=buildRig({snow:true,deck:'#98b4d2',ski:'#85bac7'},0,'#c6f05b',true);return {valid:mesh.every(Number.isFinite),wheelVertices:Array.from({length:mesh.length/10},(_,i)=>mesh[i*10+9]).filter(n=>n===4||n===5).length,vertices:mesh.length/10}}
export function trampolineRigPreview(){const mesh=buildRig({trampoline:true,deckArt:'pixel'},0,'#c6f05b',true),park=makeTrampolinePark(true);return {valid:mesh.every(Number.isFinite)&&park.every(Number.isFinite),wheelVertices:Array.from({length:mesh.length/10},(_,i)=>mesh[i*10+9]).filter(n=>n===4||n===5).length,parkVertices:park.length/9}}

// Menu miniature rendered from the actual level geometry, not an unrelated photo.
// Isometric preview of the playable riding surface.
export function drawParkThumbnail(canvas,park='street'){
 const c=canvas.getContext('2d');if(!c)return;
 const w=canvas.width,h=canvas.height,custom=newParks[park],bounce=isBouncePark(park),arena=bounce?bounceArena(park):null,bound=custom?42:bounce?arena.core:60;
 const mesh=custom?makeNewPark(park,true):bounce?makeTrampolinePark(park):makeParkLite();
 const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,custom?custom.card[0]:bounce?arena.card[0]:'#344e49');bg.addColorStop(1,custom?custom.card[1]:bounce?arena.card[1]:'#869886');c.fillStyle=bg;c.fillRect(0,0,w,h);
 const scale=Math.min(w/(bound*2.9),h/(bound*1.52))*.86,proj=p=>[w/2+(p[0]-p[2])*scale*.73,h*.51+(p[0]+p[2])*scale*.39-p[1]*scale*.92];
 const faces=[],view=unit([.8,1.3,1]);
 for(let i=0;i<mesh.length;i+=27){
  const pts=[0,9,18].map(k=>[mesh[i+k],mesh[i+k+1],mesh[i+k+2]]),n=[mesh[i+6],mesh[i+7],mesh[i+8]];
  if(dot(n,view)<=.001||pts.some(p=>Math.abs(p[0])>bound+.5||Math.abs(p[2])>bound+.5||p[1]>(bounce?8:custom?12:8)))continue;
  const mid=mul(pts.reduce(add),1/3);
  const bright=.60+.40*Math.max(0,dot(n,sun)),color=[mesh[i+3],mesh[i+4],mesh[i+5]].map(v=>Math.round(clamp(v*bright,0,1)*255));
  faces.push({pts:pts.map(proj),floor:mid[1]<-.003&&n[1]>0,depth:mid[0]+mid[2]+mid[1]*.8,col:'rgb('+color.join(',')+')'})
 }
 faces.sort((a,b)=>Number(b.floor)-Number(a.floor)||a.depth-b.depth);
 for(const face of faces){c.beginPath();face.pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=face.col;c.fill();c.strokeStyle=face.col;c.lineWidth=.35;c.stroke()}
}
