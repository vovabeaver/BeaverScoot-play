// Original, stylized Canvas artwork. No copied manufacturer logos or photographs.
const TAU=Math.PI*2;
function line(c,a,b,width,color){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();}
function circle(c,x,y,r,fill,stroke=null,w=1){c.beginPath();c.arc(x,y,r,0,TAU);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke();}}
function poly(c,points,fill,stroke=null){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}}
function metallic(c,a,b,color,width){line(c,a,b,width+4,'#10151a');line(c,a,b,width,color);line(c,[a[0]-1,a[1]-1],[b[0]-1,b[1]-1],Math.max(1,width*.18),'#ffffff65');}
function wheel(c,x,y,r,color){circle(c,x,y,r,'#101317','#656d74',1.8);circle(c,x,y,r*.76,color);circle(c,x,y,r*.57,'#20272d');for(let i=0;i<6;i++)line(c,[x,y],[x+Math.cos(i*TAU/6)*r*.58,y+Math.sin(i*TAU/6)*r*.58],r*.14,color);circle(c,x,y,r*.22,'#d7e2e8','#15181d',1.2);}
export function renderPart(canvas,part){const c=canvas.getContext('2d');const w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.scale(Math.min(w/245,h/145),Math.min(w/245,h/145));let col=part.color||'#a3b2bb';c.shadowColor='#0009';c.shadowBlur=14;c.shadowOffsetY=9;switch(part.slot){case 'deck':c.rotate(-.16);poly(c,[[-92,-12],[67,-12],[91,4],[-70,17]],col,'#10151a');poly(c,[[-70,17],[91,4],[91,13],[-70,27],[-92,9],[-92,-12]],'#5a626b','#0e1013');poly(c,[[-81,-8],[64,-8],[73,0],[-66,12]],'#252b31');for(let i=-68;i<60;i+=13)line(c,[i,-5],[i+10,5],.8,'#525e63');metallic(c,[-67,9],[-57,-25],col,11);metallic(c,[-57,-25],[-50,-37],col,14);break;
case 'bar':c.rotate(-.16);metallic(c,[0,55],[0,-43],col,12);metallic(c,[-72,-43],[72,-43],col,10);if(part.name.includes('Y-')||part.name.includes('Almasty')){metallic(c,[0,-17],[-31,-43],col,6);metallic(c,[0,-17],[31,-43],col,6);}line(c,[-72,-43],[-45,-43],14,'#20252a');line(c,[45,-43],[72,-43],14,'#20252a');break;
case 'fork':c.rotate(.18);metallic(c,[0,-59],[0,10],col,13);metallic(c,[-13,4],[-24,45],col,10);metallic(c,[13,4],[24,45],col,10);metallic(c,[-13,4],[13,4],col,10);circle(c,-24,45,4,'#10151a','#ccd5d9');circle(c,24,45,4,'#10151a','#ccd5d9');break;
case 'wheels':wheel(c,-29,5,39,col);wheel(c,38,-7,39,col);break;
case 'clamp':c.rotate(-.22);poly(c,[[-22,-47],[22,-47],[30,-34],[30,35],[20,45],[-20,45],[-30,35],[-30,-34]],col,'#11161b');c.fillStyle='#192025';c.beginPath();c.ellipse(0,-39,22,10,0,0,TAU);c.fill();for(let j=-15;j<=29;j+=21)circle(c,16,j,4,'#15191d','#d5dce0');line(c,[-22,-27],[-22,31],3,'#ffffff50');break;
case 'grips':for(let x of [-35,35]){c.save();c.translate(x,0);c.rotate(-.25);line(c,[0,-40],[0,40],28,col);for(let y=-35;y<=35;y+=5)line(c,[-13,y],[13,y],2,'#10141888');circle(c,0,-40,13,'#232a30');c.restore();}break;}
c.restore();}
export function renderScooter(canvas,parts={}){const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);c.save();c.translate(w*.52,h*.60);const s=Math.min(w/570,h/380);c.scale(s,s);c.shadowColor='#0008';c.shadowBlur=16;c.fillStyle='#0005';c.beginPath();c.ellipse(0,110,210,15,0,0,TAU);c.fill();c.shadowBlur=0;let d=parts.deck?.color||'#8a9ba8',b=parts.bar?.color||'#c4ced7',f=parts.fork?.color||'#a3b1b8',wh=parts.wheels?.color||'#b9ef56',cl=parts.clamp?.color||'#909da3',gr=parts.grips?.color||'#414a51';wheel(c,-158,75,31,wh);wheel(c,151,75,31,wh);poly(c,[[-170,44],[112,44],[135,55],[-155,63]],d,'#171c20');poly(c,[[-155,63],[135,55],[135,69],[-155,77],[-170,58],[-170,44]],'#56626c','#151a1e');poly(c,[[-158,47],[102,47],[114,54],[-151,58]],'#22282d');metallic(c,[112,55],[131,9],d,19);metallic(c,[151,75],[131,4],f,16);metallic(c,[131,4],[84,-163],b,15);metallic(c,[130,4],[122,-23],cl,23);metallic(c,[28,-167],[141,-157],b,13);line(c,[28,-167],[55,-165],20,gr);line(c,[116,-159],[141,-157],20,gr);c.restore();}
export const rampY=x=>365-180*Math.pow((x-500)/390,4);
let background=null;
function buildBackground(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;let c=a.getContext('2d');const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#1c313d');sky.addColorStop(.55,'#8eaaac');sky.addColorStop(1,'#c7c3a2');c.fillStyle=sky;c.fillRect(0,0,w,h);circle(c,780,95,49,'#ffdea67a');circle(c,780,95,37,'#ffda90a0');
poly(c,[[0,225],[110,160],[205,205],[350,112],[445,188],[535,138],[630,203],[750,145],[880,202],[1000,143],[1000,330],[0,330]],'#526a71');poly(c,[[0,242],[119,211],[220,250],[380,190],[480,228],[600,194],[700,250],[820,201],[1000,243],[1000,340],[0,340]],'#617f81');
for(let i=0;i<18;i++){let x=i*63-10,y=202-((i*37)%77),bw=37+(i*19)%28;c.fillStyle=i%3===0?'#344e56':'#425d63';c.fillRect(x,y,bw,274-y);for(let j=y+10;j<265;j+=15){for(let k=x+7;k<x+bw-4;k+=12){c.fillStyle=(j+k)%3===0?'#d6c9a052':'#263e45a0';c.fillRect(k,j,4,5);}}}
// Fence, distant court and light poles.
c.fillStyle='#6b7778';c.fillRect(0,273,w,56);c.strokeStyle='#364d53';c.lineWidth=1;for(let x=0;x<w;x+=24){line(c,[x,240],[x,326],1,'#40575b');line(c,[x,240],[x+85,326],1,'#435c6045');line(c,[x+85,240],[x,326],1,'#435c6045');}line(c,[0,239],[w,239],3,'#3b5055');for(let x of [70,930]){line(c,[x,265],[x,80],5,'#2d424a');line(c,[x-20,80],[x+28,80],7,'#3b4e56');line(c,[x-20,83],[x+26,83],3,'#d5e0d4');}
const ground=c.createLinearGradient(0,300,0,h);ground.addColorStop(0,'#7f8e8f');ground.addColorStop(1,'#3e4c52');c.fillStyle=ground;c.fillRect(0,301,w,h-301);for(let x=-600;x<1700;x+=110)line(c,[500+(x-500)*.22,301],[x,h],1,'#34454c55');for(let y=330;y<h;y+=34)line(c,[0,y],[w,y],1,'#9bafad25');
// Halfpipe far side, riding surface and foreground lip.
const near=[],far=[];for(let x=110;x<=890;x+=5){near.push([x,rampY(x)]);far.push([x+44,rampY(x)-35]);}
poly(c,[...far, ...near.slice().reverse()],'#a0adb0','#657a7f');poly(c,[[110,185],...near, [890,445],[110,445]],'#52656a','#3e5257');let grad=c.createLinearGradient(0,185,0,445);grad.addColorStop(0,'#829598');grad.addColorStop(1,'#394d54');poly(c,[[110,185],...near,[890,445],[110,445]],grad);for(let x=160;x<880;x+=80)line(c,[x,rampY(x)+3],[x,445],1,'#a8b7b52b');for(let i=0;i<near.length-1;i++){line(c,near[i],near[i+1],4,'#cbd7d1');line(c,far[i],far[i+1],3,'#c5d0ca');}poly(c,[[32,174],[110,174],[154,139],[76,139]],'#9ba9a9','#566c71');poly(c,[[890,174],[968,174],[1000,139],[934,139]],'#a8b7b6','#566c71');line(c,[32,174],[110,174],7,'#d0dbd5');line(c,[890,174],[968,174],7,'#d0dbd5');
c.save();c.translate(500,400);c.rotate(-.015);c.font='900 48px system-ui';c.textAlign='center';c.fillStyle='#20333a55';c.fillText('BEAVER  /  PARK',0,0);c.font='bold 11px system-ui';c.letterSpacing='3px';c.fillStyle='#bac9c76a';c.fillText('FREESTYLE CONCRETE CLUB',0,18);c.restore();
line(c,[110,445],[890,445],3,'#2e4047');for(let i=0;i<10;i++){let x=120+i*78;circle(c,x,434,2,'#aebcba55');}return a;}
// A small articulated 3-D rig projected into the 2.5-D park. The deck, bars, fork,
// body and limbs are manipulated independently by each virtual trick animation.
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const subtract=(a,b)=>a.map((v,i)=>v-b[i]);
const add=(a,b)=>a.map((v,i)=>v+b[i]);
function rotate3(p,yaw=0,pitch=0,roll=0){let [x,y,z]=p;[x,z]=[x*Math.cos(yaw)+z*Math.sin(yaw),-x*Math.sin(yaw)+z*Math.cos(yaw)];[x,y]=[x*Math.cos(pitch)-y*Math.sin(pitch),x*Math.sin(pitch)+y*Math.cos(pitch)];[y,z]=[y*Math.cos(roll)-z*Math.sin(roll),y*Math.sin(roll)+z*Math.cos(roll)];return [x,y,z];}
const around=(p,pivot,yaw=0,pitch=0,roll=0)=>add(pivot,rotate3(subtract(p,pivot),yaw,pitch,roll));
function pose(move,t,heading=0){
 const q=Math.max(0,Math.min(1,t||0)),u=q*q*(3-2*q),lift=Math.sin(Math.PI*q),p={yaw:heading,pitch:0,roll:0,deck:0,bar:0,scooterPitch:0,scooterRoll:0,scooterYaw:0,tuck:0,lean:0};if(!move)return p;const turn=TAU*u*(move.count||1);
 switch(move.id){
  case 'barspin':p.bar=turn;p.lean=lift*.22;break;
  case 'xbar':p.bar=-turn;p.lean=-lift*.22;break;
  case 'whip':p.deck=turn;p.tuck=lift;p.lean=.18*lift;break;
  case 'heel':p.deck=-turn;p.tuck=lift;p.lean=-.18*lift;break;
  case 'spin180':p.yaw+=Math.PI*u;p.tuck=lift*.55;break;
  case 'spin360':p.yaw+=TAU*u;p.tuck=lift*.7;break;
  case 'spin540':p.yaw+=TAU*1.5*u;p.roll=.28*lift;p.tuck=lift*.9;break;
  case 'backflip':p.pitch=TAU*u;p.tuck=lift;break;
  case 'frontflip':p.pitch=-TAU*u;p.tuck=lift;break;
  case 'flair':p.pitch=TAU*u;p.yaw+=Math.PI*u;p.roll=.28*lift;p.tuck=lift;break;
  case 'bri':p.scooterPitch=TAU*u;p.scooterYaw=.8*lift;p.tuck=lift;p.lean=.45*lift;break;
  case 'inward':p.scooterPitch=-TAU*u;p.scooterYaw=-.8*lift;p.tuck=lift;p.lean=-.35*lift;break;
  case 'kickless':p.deck=TAU*.78*Math.sin(Math.PI*u);p.scooterRoll=.45*Math.sin(TAU*u);p.tuck=lift;break;
  case 'buttercup':p.scooterPitch=TAU*u;p.deck=TAU*u;p.scooterYaw=.55*lift;p.tuck=lift;break;
  case 'scooterflip':p.scooterRoll=TAU*u;p.scooterPitch=.7*lift;p.tuck=lift;break;
 }
 return p;
}
function rig(c,colors,p,dir=1,scale=1){
 c.save();c.scale(scale*dir,scale);c.lineJoin='round';c.lineCap='round';
 const pivot=[0,36,0],headTube=[17,11,0],gripPivot=[10,48,0];
 const world=a=>around(a,pivot,p.yaw,p.pitch,p.roll);
 const project=a=>{const [x,y,z]=world(a);return [x+z*.52,-y+z*.18];};
 const scoot=a=>around(a,gripPivot,p.scooterYaw,p.scooterPitch,p.scooterRoll);
 const deck=a=>scoot(around(a,headTube,p.deck));
 const steer=a=>scoot(around(a,headTube,p.bar));
 const S=a=>project(scoot(a)),D=a=>project(deck(a)),B=a=>project(steer(a));
 function segment(a,b,w,col){line(c,project(a),project(b),w+1.5,'#182326');line(c,project(a),project(b),w,col);}
 function tire(center,tr,col){const rim=[];for(let i=0;i<24;i++){let a=TAU*i/24;rim.push(tr([center[0]+Math.cos(a)*7,center[1]+Math.sin(a)*7,center[2]]));}poly(c,rim,'#12181d','#77848a');const spoke=[];for(let i=0;i<16;i++){let a=i*TAU/16;spoke.push(tr([center[0]+Math.cos(a)*4.5,center[1]+Math.sin(a)*4.5,center[2]]));}poly(c,spoke,col,'#17272d');const cp=tr(center);for(let i=0;i<5;i++){let a=i*TAU/5;line(c,cp,tr([center[0]+Math.cos(a)*4.4,center[1]+Math.sin(a)*4.4,center[2]]),.9,'#26363e');}circle(c,cp[0],cp[1],1.6,'#dde4e3');}
 function bone(a,b,base){segment(a,b,7,base);}
 const hips=[-3,33+p.tuck*3,0],shoulder=[-7+p.lean*10,57-p.tuck*3,0],head=[-8+p.lean*11,70-p.tuck*3,0];
 const foot1=[-17+p.tuck*3,8+p.tuck*16,-4-p.tuck*5],foot2=[2-p.tuck*5,8+p.tuck*20,5+p.tuck*8];
 const hip1=add(hips,[0,0,-5]),hip2=add(hips,[0,0,5]);const knee1=add(mix(hip1,foot1,.46),[-8,2,-3]),knee2=add(mix(hip2,foot2,.5),[9,4,3]);
 bone(hip1,knee1,'#25323c');bone(knee1,foot1,'#202b34');line(c,project(foot1),project(add(foot1,[8,0,0])),5,'#a8b7b9');
 tire([-28,7,0],D,colors.wheels||'#c0fa46');
 const d1=[-31,10,-5],d2=[16,10,-5],d3=[16,10,5],d4=[-31,10,5];poly(c,[D(d1),D(d2),D(d3),D(d4)],colors.deck||'#c0fa46','#1a252c');poly(c,[D(d4),D(d3),D([16,6,5]),D([-31,6,5])],'#334149','#151c21');
 line(c,D([-26,10,2]),D([11,10,2]),2.8,'#202a2d');
 metallic(c,D([13,9,0]),S(headTube),colors.deck||'#c0fa46',4);metallic(c,B([21,7,0]),B([17,14,0]),colors.fork||'#dce4e5',5);tire([21,7,0],B,colors.wheels||'#c0fa46');
 metallic(c,S(headTube),S([10,48,0]),colors.bar||'#d5e0dc',4.4);metallic(c,S([17,12,0]),S([15,20,0]),colors.clamp||'#87949e',6.5);
 const left=[10,48,-15],right=[10,48,15];metallic(c,B(left),B(right),colors.bar||'#dae3e1',4);line(c,B(left),B([10,48,-10]),5.5,colors.grips||'#313b3d');line(c,B([10,48,10]),B(right),5.5,colors.grips||'#313b3d');
 bone(hip2,knee2,'#34434a');bone(knee2,foot2,'#2c373e');line(c,project(foot2),project(add(foot2,[9,0,1])),5.5,'#d9e3dd');
 // Shirt and helmet have highlighted panels, so whole-body flips remain readable.
 const sh1=add(shoulder,[0,0,-7]),sh2=add(shoulder,[0,0,7]),h1=add(hips,[0,0,-6]),h2=add(hips,[0,0,6]);poly(c,[project(sh1),project(sh2),project(h2),project(h1)],'#b7f145','#20332b');line(c,project(add(shoulder,[-1,0,0])),project(add(hips,[0,0,0])),9.5,'#a8df40');line(c,project(add(shoulder,[-2,-3,-5])),project(add(hips,[-2,3,-4])),2,'#e1ff9d');
 const hand1=steer(left),hand2=steer(right);const elbow1=add(mix(sh1,hand1,.52),[1,-6,-2]),elbow2=add(mix(sh2,hand2,.52),[-1,-5,2]);
 segment(sh1,elbow1,5.5,'#b1e444');segment(elbow1,hand1,4.7,'#c8d7ce');segment(sh2,elbow2,5.8,'#c7f758');segment(elbow2,hand2,5,'#dae5d9');
 const hp=project(head);circle(c,hp[0],hp[1],9.2,'#152027','#bfcbc7',1.8);const visor=project(add(head,[4,0,0]));line(c,[visor[0]-3,visor[1]],[visor[0]+4,visor[1]+1],3,'#9cc7c0');circle(c,hp[0]-3,hp[1]-3,2,'#566b6e');c.restore();
}
export function drawScene(canvas,game,colors){const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;if(!background)background=buildBackground(w,h);c.drawImage(background,0,0,w,h);const {x,y,dir,air,motion,move,moveProgress,heading=0}=game;let shadowY=rampY(Math.max(110,Math.min(890,x)));c.fillStyle=air?'#14242a28':'#14242a60';c.beginPath();c.ellipse(x,shadowY+3,air?24:29,6,0,0,TAU);c.fill();c.save();c.translate(x,y);let slope=air?0:Math.atan(-720/390*Math.pow((x-500)/390,3));c.rotate(slope*.65);c.translate(0,air?0:Math.sin(motion*12)*1.1);rig(c,colors,pose(move,moveProgress,heading),dir,1.32);c.restore();}
export function drawTrickCam(canvas,colors,move,progress,heading=0){const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#1c3038');g.addColorStop(1,'#11191e');c.fillStyle=g;c.fillRect(0,0,w,h);for(let x=0;x<w;x+=24)line(c,[x,0],[x,h],.5,'#597b8330');for(let y=0;y<h;y+=24)line(c,[0,y],[w,y],.5,'#597b8330');c.save();c.translate(w/2,h*.67);rig(c,colors,pose(move,progress,heading),1,Math.min(w/104,h/104)*.82);c.restore();}
const glyphPath={barspin:[[.18,.5],[.82,.5]],xbar:[[.82,.5],[.18,.5]],spin180:[[.78,.78],[.22,.22]],spin360:[[.22,.78],[.78,.22]],backflip:[[.5,.85],[.5,.15]],frontflip:[[.5,.15],[.5,.85]],flair:[[.18,.18],[.82,.82]],spin540:[[.82,.18],[.18,.82]],bri:[[.17,.22],[.5,.8],[.83,.22]],inward:[[.17,.8],[.5,.2],[.83,.8]],kickless:[[.2,.22],[.8,.22],[.2,.8],[.8,.8]],scooterflip:Array.from({length:41},(_,i)=>[.5+.32*Math.cos(Math.PI-i/40*Math.PI),.25+.5*Math.sin(Math.PI-i/40*Math.PI)]),buttercup:Array.from({length:65},(_,i)=>[.5+.34*Math.sin(i/64*TAU),.5+.25*Math.sin(i/64*TAU*2)]),whip:Array.from({length:45},(_,i)=>[.5+.33*Math.cos(-Math.PI/2+i/44*TAU),.5+.33*Math.sin(-Math.PI/2+i/44*TAU)]),heel:Array.from({length:45},(_,i)=>[.5+.33*Math.cos(-Math.PI/2-i/44*TAU),.5+.33*Math.sin(-Math.PI/2-i/44*TAU)])};
export function drawPad(canvas,points,active,guide){const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);c.fillStyle='#11191e';c.fillRect(0,0,w,h);for(let x=20;x<w;x+=20){for(let y=20;y<h;y+=20)circle(c,x,y,1,'#314049');}line(c,[w/2,0],[w/2,h],1,'#43545b55');line(c,[0,h/2],[w,h/2],1,'#43545b55');c.beginPath();c.arc(w*.5,h*.5,w*.33,0,TAU);c.setLineDash([6,7]);c.strokeStyle=active?'#73963688':'#39464e';c.lineWidth=2;c.stroke();c.setLineDash([]);circle(c,w*.5,h*.5,4,active?'#baf74a':'#5f6d75');
 if(guide&&glyphPath[guide]&&!points.length){const gp=glyphPath[guide];c.beginPath();gp.forEach((p,i)=>i?c.lineTo(p[0]*w,p[1]*h):c.moveTo(p[0]*w,p[1]*h));c.strokeStyle='#c0fa4666';c.lineWidth=5;c.setLineDash([9,7]);c.stroke();c.setLineDash([]);circle(c,gp[0][0]*w,gp[0][1]*h,5,'#a0c76e');}
 if(points.length){c.beginPath();points.forEach((p,i)=>i?c.lineTo(p[0]*w,p[1]*h):c.moveTo(p[0]*w,p[1]*h));c.strokeStyle='#c0fa46';c.lineWidth=6;c.lineCap='round';c.lineJoin='round';c.shadowColor='#baf74a';c.shadowBlur=10;c.stroke();c.shadowBlur=0;const p=points.at(-1);circle(c,p[0]*w,p[1]*h,6,'#efffd9');}}
