import {isBouncePark,byId,mass,starter,slots,PARK_BOUNDS,trampStarter,trampMass,TRAMP_BOUNDS,legacyMinimumMass,legacyTrampMinimumMass,physicsMass,trampPhysicsMass,physicsMaxMass,trampPhysicsMaxMass,previousMinimumPhysicsMass,previousTrampMinimumPhysicsMass,minimumPhysicsMass,minimumTrampPhysicsMass,boundsForPark,NEW_PARK_IDS,snowStarter,snowSlots,snowMass,snowMaxMass,snowMinMass,v19MinimumPhysicsMass,v19MinimumTrampPhysicsMass,v19SnowMinMass,v20MinimumPhysicsMass,v20MinimumTrampPhysicsMass,v20SnowMinMass} from './catalog.js';
// The game is an original stylized virtual skatepark, not a simulator for performing stunts in real life.
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)), TAU=Math.PI*2;
export const weights=[{name:'Stock',kg:5.1,speed:13.8,jump:0.9,turn:1.04,trick:1.40,window:.105,color:'#8b9db4'},{name:'Park',kg:3.4,speed:15.2,jump:1.0,turn:1.2,trick:1,window:.135,color:'#4dd4c7'},{name:'Pro',kg:2.4,speed:16.5,jump:1.12,turn:1.42,trick:.78,window:.165,color:'#c8f057'}];
// Coordinates: u is width, v is travel direction; yaw 0 points toward -Z.
export const stats=p=>p.customStats||(p.park==='snow'?handlingStats(snowStarter,'snow'):isBouncePark(p.park)?{kg:trampMass(trampStarter)/1000,speed:5.2,jump:.90,turn:1.4,trick:1.60,window:.105}:weights[p.weight]);
// Preserve the established starter and maximum-build handling formulas; catalog inertia now follows the upgrade ladder.
export function handlingStats(equipped=starter,park='street'){
 if(park==='snow'){
  const grams=snowMass(equipped),t=clamp((snowMaxMass-grams)/(snowMaxMass-v19SnowMinMass),0,1),extra2=clamp((v19SnowMinMass-grams)/(v19SnowMinMass-v20SnowMinMass),0,1),seal=clamp((v20SnowMinMass-grams)/Math.max(1e-6,v20SnowMinMass-snowMinMass),0,1);
  return {weight:t<.3?0:t<.74?1:2,name:'Snow',kg:grams/1000,speed:13.6+4.0*t+.12*extra2+.035*seal,jump:.86+.42*t+.025*extra2+.018*seal,turn:.89+.43*t,trick:1.75-1.23*t-.02*extra2-.012*seal,window:.105+.08*t};
 }
 if(isBouncePark(park)){
  const grams=trampPhysicsMass(equipped),t=clamp((trampPhysicsMaxMass-grams)/(trampPhysicsMaxMass-legacyTrampMinimumMass),0,1),extra=clamp((legacyTrampMinimumMass-grams)/(legacyTrampMinimumMass-previousTrampMinimumPhysicsMass),0,1),future=clamp((previousTrampMinimumPhysicsMass-grams)/(previousTrampMinimumPhysicsMass-v19MinimumTrampPhysicsMass),0,1),extra2=clamp((v19MinimumTrampPhysicsMass-grams)/(v19MinimumTrampPhysicsMass-v20MinimumTrampPhysicsMass),0,1),seal=clamp((v20MinimumTrampPhysicsMass-grams)/Math.max(1e-6,v20MinimumTrampPhysicsMass-minimumTrampPhysicsMass),0,1);
  return {weight:t<.30?0:t<.74?1:2,kg:trampMass(equipped)/1000,speed:5.2+2.6*t+.6*extra+.10*future+.12*extra2+.035*seal,jump:.90+.34*t+.08*extra+.015*future+.025*extra2+.018*seal,turn:1.4+.3*t,trick:1.6-.99*t-.12*extra-.012*future-.02*extra2-.012*seal,window:.105+.08*t};
 }
 const grams=physicsMass(equipped),t=clamp((physicsMaxMass-grams)/(physicsMaxMass-2050),0,1),ultra=clamp((2050-grams)/(2050-legacyMinimumMass),0,1),extra=clamp((legacyMinimumMass-grams)/(legacyMinimumMass-previousMinimumPhysicsMass),0,1),future=clamp((previousMinimumPhysicsMass-grams)/(previousMinimumPhysicsMass-v19MinimumPhysicsMass),0,1),extra2=clamp((v19MinimumPhysicsMass-grams)/(v19MinimumPhysicsMass-v20MinimumPhysicsMass),0,1),seal=clamp((v20MinimumPhysicsMass-grams)/Math.max(1e-6,v20MinimumPhysicsMass-minimumPhysicsMass),0,1);
 return {weight:t<.30?0:t<.74?1:2,name:'Custom',kg:mass(equipped)/1000,speed:13.8+2.7*t+1.6*ultra+.7*extra+.15*future+.12*extra2+.035*seal,jump:.84+.30*t+.12*ultra+.06*extra+.025*future+.025*extra2+.018*seal,turn:1.04+.38*t+.12*ultra,trick:1.75-1.0*t-.23*ultra-.09*extra-.015*future-.02*extra2-.012*seal,window:.105+.06*t+.015*ultra,color:byId[equipped.deck]?.color};
}
export function upgradeImpact(part,equipped){
 const park=part.slot.startsWith('snow-')?'snow':part.slot.startsWith('tramp-')?'trampoline':'street',old=handlingStats(equipped,park),next=handlingStats({...equipped,[part.slot]:part.id},park);
 return {rotation:(old.trick/next.trick-1)*100,jump:(next.jump/old.jump-1)*100};
}
export function applyLoadout(p,equipped=starter){
 const {weight,...customStats}=handlingStats(equipped,p.park);p.weight=weight;p.customStats=customStats;
 if(p.park==='snow'){
  p.customColors={snow:true};for(const slot of snowSlots){const part=byId[equipped[slot]]||byId[snowStarter[slot]],key=slot.slice(5);p.customColors[key]=part.color;if(part.art)p.customColors[key+'Art']=part.art}return p;
 }
 if(isBouncePark(p.park)){const d=byId[equipped['tramp-deck']]||byId[trampStarter['tramp-deck']],b=byId[equipped['tramp-bar']]||byId[trampStarter['tramp-bar']];p.customColors={deck:d.color,bar:b.color,trampoline:true,...(d.art?{deckArt:d.art}:{}),...(b.art?{barArt:b.art}:{})};return p}
 p.customColors=Object.fromEntries(slots.map(s=>[s,byId[equipped[s]]?.color||byId[starter[s]].color]));
 for(const slot of slots){const art=byId[equipped[slot]]?.art;if(art)p.customColors[slot+'Art']=art}
 return p
}
export function districtAt(x,z,park='street'){const map=newParks[park];if(isBouncePark(park))return Math.max(Math.abs(x),Math.abs(z))>bounceArena(park).core?'LANDING ZONE':'BOUNCE HALL';if(Math.max(Math.abs(x),Math.abs(z))>(isBouncePark(park)?24:map?42:60))return 'LANDING ZONE';if(map)return z<-14?map.zones[0]:z>14?map.zones[2]:map.zones[1];if(z< -30)return 'MEGA PARK';if(z>30)return 'FLOW PARK';if(x< -30)return 'FOREST PARK';if(x>30)return 'STREET PARK';return 'CENTRAL PARK'}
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
// Three original open-air maps. Every ramp and high platform is a rideable
// height field shared by the renderer, minimap, collision and multiplayer.
const feature=(id,name,x,z,w,l,h,type,color,angle=0)=>({id,name,x,z,w,l,h,type,color,angle});
const rail=(id,x,z,l,h0,h1=h0,angle=0)=>({id,name:'Grind rail',x,z,l,h0,h1,angle});
export const newParks={
 summit:{title:'Beaver Summit',spawn:[-17,35],zones:['UPPER TERRACES','HIGHLINE','TRAINING PLAZA'],theme:'summit',floor:'#8b9b89',floorAlt:'#9ba992',edge:'#e5b553',side:'#596d58',ground:'#56775a',sky:'#99c7dc',card:['#294b39','#8b7044'],ramps:[
  feature('su-launch','WIDE AIR',-17,18,23,19,4.0,'quarter','#e0c397'),
  feature('su-platform','SKY TERRACE',-17,-10,24,28,5.1,'platform','#d4be99'),
  feature('su-mega','SUMMIT WALL',-18,-32,23,15,7.2,'quarter','#e0c397'),
  feature('su-terrace','SIDE TERRACE',16,9,26,30,4.7,'platform','#b5c5a5',Math.PI/2),
  feature('su-high','RIDGE HALFPIPE',24,-26,20,24,5.2,'half','#b8c0ab',Math.PI/2),
  feature('su-hip','HIP TRANSFER',7,-25,9,15,2.4,'spine','#e1b783',Math.PI/4),
  feature('su-mini','TRAINING BANK',10,32,12,10,1.15,'bank','#a5bba0'),
  feature('su-mini2','TRAINING QUARTER',30,29,14,12,2.0,'quarter','#d8c29a'),
  feature('su-flow','RIDGE ROLLER',-35,3,9,25,1.7,'roller','#b1c29f'),
  feature('su-return','RETURN BANK',-34,-21,8,16,2.7,'bank','#cdb68e',Math.PI)
 ],rails:[rail('su-rail',-1,31,9,.48),rail('su-rail-high',-19,-10,7,5.7),rail('su-rail-east',15,9,6,5.3,5.3,Math.PI/2),rail('su-rail-west',-30,-2,7,.6)]},
 harbor:{title:'Beaver Harbor',spawn:[0,34],zones:['SHIPYARD','RAIL PLAZA','DOCK LINE'],theme:'harbor',floor:'#545e66',floorAlt:'#626b72',edge:'#f0a438',side:'#2d6c78',ground:'#477585',sky:'#bad5d5',card:['#193b44','#a06d42'],ramps:[
  feature('ha-launch','DOCK SPINE',0,20,12,11,2.2,'spine','#b6c8c0'),
  feature('ha-ledge','LONG GRIND LEDGE',-19,4,5,25,.75,'platform','#bcb7a4',Math.PI/2),
  feature('ha-plaza','STREET BOX',18,12,9,12,1.25,'box','#d0b998',Math.PI/2),
  feature('ha-mini','SMALL BANK',-23,27,9,13,1.1,'bank','#b5c3c4',Math.PI/2),
  feature('ha-plaza2','LOW MANUAL PAD',-2,-3,9,12,.53,'box','#a9b5b8'),
  feature('ha-plaza3','GAP BOX',16,-9,10,15,1.5,'spine','#d6bd90',Math.PI/2),
  feature('ha-quarter','WAREHOUSE QUARTER',34,0,12,28,3.8,'quarter','#c0d0d0',Math.PI/2),
  feature('ha-bank','SHIPYARD BANK',-27,-24,14,18,3.3,'bank','#c7bcb1',-Math.PI/2),
  feature('ha-high','TALL DOCK QUARTER',0,-32,23,14,5.4,'quarter','#d4c6a9'),
  feature('ha-return','DOCK RETURN',25,-29,14,14,2.4,'quarter','#a7bfc0',Math.PI/2)
 ],rails:[rail('ha-main',-10,15,13,.62),rail('ha-east',10,10,12,.48,.8),rail('ha-west',-22,9,15,1.0,1.0,Math.PI/2),rail('ha-deck-rail',-2,-3,6,.99),rail('ha-training',9,32,8,.36),rail('ha-long',17,-21,15,.55,.88,Math.PI/2),rail('ha-diagonal',-16,-11,11,.48,.8,-Math.PI/4)]},
 canyon:{title:'Beaver Canyon',spawn:[-23,35],zones:['RED ROCK AIR','TWIN BOWLS','FLOW TRAIL'],theme:'canyon',floor:'#bd8058',floorAlt:'#cc906a',edge:'#287f82',side:'#a3583c',ground:'#ab6646',sky:'#f1d3a6',card:['#553525','#9f6844'],ramps:[
  feature('ca-first','FLOW SPINE',-23,22,12,10,2.4,'spine','#f1c697'),
  feature('ca-bowl','GIANT CANYON BOWL',-15,-4,30,30,4.5,'bowl','#e8af83'),
  feature('ca-second-bowl','POOL BOWL',22,-19,23,22,3.3,'bowl','#edc08d'),
  feature('ca-trail','BOWL LINK',12,12,10,15,2.4,'spine','#e9c29c',Math.PI/4),
  feature('ca-high','RED ROCK QUARTER',-18,-34,19,14,5.5,'quarter','#efc49a'),
  feature('ca-flow','ROCK WAVE',17,31,21,13,1.9,'roller','#deaa7a',Math.PI/2),
  feature('ca-bank','FLOW BANK',-3,32,13,10,1.1,'bank','#f1cf9f',Math.PI/2),
  feature('ca-half','MINI HALFPIPE',33,11,11,15,2.5,'half','#e1b38c'),
  feature('ca-return','RETURN QUARTER',35,33,10,10,2.1,'quarter','#efc9a6',Math.PI),
  feature('ca-plateau','SCENIC PLATFORM',-34,-29,9,14,2.0,'platform','#efc29c')
 ],rails:[rail('ca-rail',-5,25,8,.55),rail('ca-bank-rail',8,30,7,.45,.65),rail('ca-trail-rail',10,4,6,.6,.7),rail('ca-west-rail',-34,16,7,.55)]},
 snow:{title:'Beaver Snow Peak',spawn:[-16,35],zones:['BIG AIR','POWDER PARK','SNOW RIDGE'],theme:'snow',floor:'#f1f7fc',floorAlt:'#e6f0fa',edge:'#277ca9',side:'#bad5e7',ground:'#d8ebf8',sky:'#8bbfe7',card:['#234769','#79accb'],ramps:[
  feature('sn-slope','ALPINE DESCENT',-16,9,27,59,8.5,'snowrun','#eaf7ff'),
  feature('sn-jump','BIG AIR KICKER',-16,-28,23,15,4.3,'quarter','#f9fcff'),
  feature('sn-half','SNOW HALFPIPE',21,-18,23,34,4.5,'half','#e3f2fd'),
  feature('sn-wave','POWDER MOGULS',23,20,20,25,2.2,'roller','#f8fbff'),
  feature('sn-spine','SNOW TRANSFER',4,4,10,17,2.8,'spine','#e2f1fc',Math.PI/2),
  feature('sn-deck','ICE TERRACE',1,32,9,13,2.4,'platform','#edf7fc',Math.PI/2),
  feature('sn-return','RETURN BANK',33,36,13,11,2.8,'bank','#f0f9ff',Math.PI),
  feature('sn-mini','POWDER MINI',-33,-25,10,13,1.8,'quarter','#f0faff')
 ],rails:[]}
};
export const streetRails=[
 {id:'street-rail-center',name:'Practice rail',x:2,z:9,angle:0,l:8,h0:.55,h1:.55},
 {id:'street-rail-east',name:'Long rail',x:35,z:-2,angle:0,l:12,h0:.66,h1:.66},
 {id:'street-rail-slope',name:'Sloped rail',x:35,z:19,angle:0,l:8,h0:.42,h1:1.12},
 {id:'street-rail-flow',name:'Flow rail',x:17,z:35,angle:Math.PI/2,l:7,h0:.50,h1:.50}
];
export const parkRails=park=>isBouncePark(park)?[]:newParks[park]?.rails||streetRails;
export const railHeight=(r,v)=>r.h0+(r.h1-r.h0)*clamp(v/r.l+.5,0,1);
export const parkRamps=park=>isBouncePark(park)?[]:newParks[park]?.ramps||ramps;
export const parkTitles={street:'BeaverScoot Park',...Object.fromEntries(Object.entries(newParks).map(([k,v])=>[k,v.title])),trampoline:'Bounce Park','bounce-flow':'Beaver Airflow','bounce-orbit':'Beaver Orbit'};
export function mapDistricts(park){const m=newParks[park];return m?[[-42,-42,84,28,m.zones[0],m.side],[-42,-14,84,28,m.zones[1],m.edge],[-42,14,84,28,m.zones[2],m.side]]:[[-58,-58,116,29,'MEGA PARK','#54718c'],[-58,-29,29,58,'FOREST','#476c57'],[29,-29,29,58,'STREET','#8e6e52'],[-58,29,116,29,'FLOW PARK','#487b86'],[-29,-29,58,58,'CENTRAL','#53695e']]}
export const bowlOuter=1.35;
export function bowlHeight(r,radius){if(radius<0||radius>bowlOuter)return 0;if(radius<=1){const t=clamp((radius-.42)/.58,0,1);return r.h*t*t*t}const t=(radius-1)/(bowlOuter-1);return r.h*(1-t*t*(3-2*t))}
export function surfaceHeight(r,u,v){if(r.type==='bowl')return bowlHeight(r,Math.hypot(u/(r.w/2),v/(r.l/2)));return profile(r,v)}

export function local(r,x,z){const dx=x-r.x,dz=z-r.z,c=Math.cos(r.angle),s=Math.sin(r.angle);return [dx*c+dz*s,dx*s-dz*c]}
export function world(r,u,v,y){const c=Math.cos(r.angle),s=Math.sin(r.angle);return [r.x+u*c+v*s,y,r.z+u*s-v*c]}
export function profile(r,v){let t=clamp(v/r.l+.5,0,1);if(r.type==='snowrun')return r.h*(1-t)*(1-t);if(r.type==='quarter')return r.h*t*t*t;if(r.type==='bank')return r.h*t;if(r.type==='half')return r.h*Math.pow(Math.abs(2*t-1),3.0);if(r.type==='box')return r.h*Math.min(1,t*3.1,(1-t)*3.1);if(r.type==='platform'){const a=clamp(Math.min(t,1-t)/.32,0,1);return r.h*a*a*(3-2*a)}if(r.type==='spine')return r.h*Math.pow(Math.min(t,1-t)*2,1.6);if(r.type==='roller')return r.h*Math.pow(Math.sin(t*Math.PI*2),2);return 0}
const makeBounds=rs=>rs.map(r=>{const c=Math.cos(r.angle),s=Math.sin(r.angle),factor=r.type==='bowl'?bowlOuter:1;return {r,c,s,dx:(Math.abs(c)*r.w/2+Math.abs(s)*r.l/2)*factor,dz:(Math.abs(s)*r.w/2+Math.abs(c)*r.l/2)*factor}});
const rampBounds=makeBounds(ramps),newBounds=Object.fromEntries(Object.entries(newParks).map(([k,v])=>[k,makeBounds(v.ramps)]));
export const trampolines=Array.from({length:9},(_,i)=>({id:'bounce-'+i,name:i===4?'BOUNCE CENTRAL':['SOFT','AIR','PRO'][i%3]+' '+(Math.floor(i/3)+1),x:(i%3-1)*13,z:(Math.floor(i/3)-1)*13,w:10,l:10,h:.42,power:i===4?8.45:[7.45,8.95,10.55][i%3],color:['#79c8cc','#a6a7ef','#e1bc6e'][i%3]}));
// The high edge is +v. Its downward normal launches toward -v. Geometry, collision,
// minimap arrows and actual impulse all use the same local axes.
const angledPad=(id,name,x,z,dx,dz,rise,power,color,w=9,l=10,base=.42)=>({id,name,x,z,w,l,angle:Math.atan2(-dx,dz),h:base+rise/2,slope:rise/l,power,color});
const flatPad=(id,name,x,z,power,color,w=9,l=9,h=.42)=>({id,name,x,z,w,l,angle:0,h,slope:0,power,color});
const flowColors=['#45d9ca','#64b9ee','#f5c65e'];
const flowPads=[
 angledPad('flow-start','START',0,0,0,-1,4.8,11.4,flowColors[0],10,10),
 angledPad('flow-n','TURN E',0,-13,1,0,4.9,11.8,flowColors[1]),
 angledPad('flow-ne','TURN S',13,-13,0,1,5.2,12,flowColors[2]),
 angledPad('flow-e','AIR S',13,0,0,1,4.8,11.5,flowColors[0]),
 angledPad('flow-se','TURN W',13,13,-1,0,5.1,12,flowColors[1]),
 angledPad('flow-s','AIR W',0,13,-1,0,4.8,11.6,flowColors[2]),
 angledPad('flow-sw','TURN N',-13,13,0,-1,5.1,12,flowColors[0]),
 angledPad('flow-w','AIR N',-13,0,0,-1,4.8,11.5,flowColors[1]),
 angledPad('flow-nw','RETURN',-13,-13,1,0,4.9,11.8,flowColors[2]),
 ...[[0,-26],[26,0],[0,26],[-26,0]].map(([x,z],i)=>flatPad('flow-rest-'+i,'AIR '+(i+1),x,z,10.4,flowColors[i%3],10,9))
];
const orbitColors=['#b9a2ff','#ef83c9','#62cceb','#e8c76f'];
const orbitPads=[
 flatPad('orbit-core','ORBIT CORE',0,0,12.25,orbitColors[3],12,12,.58),
 ...Array.from({length:8},(_,i)=>{const a=i*TAU/8,dx=Math.sin(a),dz=Math.cos(a);return angledPad('orbit-'+i,'ORBIT '+(i+1),dx*16.5,dz*16.5,-dx,-dz,i%2?5:5.7,i%2?12:12.7,orbitColors[i%4],8.3,9.5)}),
 ...Array.from({length:4},(_,i)=>{const a=i*TAU/4,dx=Math.sin(a),dz=Math.cos(a);return angledPad('orbit-outer-'+i,'BOOST '+(i+1),dx*29,dz*29,-dx,-dz,4.9,11.7,orbitColors[(i+2)%4],9,10)})
];
export const bounceArenas={
 trampoline:{core:24,pads:trampolines,spawn:[0,0],floor:['#47586a','#506173'],edge:'#9dddde',card:['#192b46','#4b628c']},
 'bounce-flow':{core:34,pads:flowPads,spawn:[0,0],floor:['#253d49','#2d4d57'],edge:'#4cd8c8',card:['#123e47','#3a929f']},
 'bounce-orbit':{core:36,pads:orbitPads,spawn:[0,0],floor:['#302e49','#3b3a5a'],edge:'#c1a8ff',card:['#28213e','#7164a0']}
};
export const bounceArena=park=>bounceArenas[park]||bounceArenas.trampoline;
export const trampolinePads=park=>bounceArena(park).pads;
export const padDirection=pad=>[-Math.sin(pad.angle||0),Math.cos(pad.angle||0)];
export function padLocal(pad,x,z){const a=pad.angle||0,c=Math.cos(a),s=Math.sin(a),dx=x-pad.x,dz=z-pad.z;return [dx*c+dz*s,dx*s-dz*c]}
export function padPoint(pad,u,v,lift=0){return world({...pad,angle:pad.angle||0},u,v,pad.h+(pad.slope||0)*v+lift)}
export function padHeight(pad,x,z){return pad.h+(pad.slope||0)*padLocal(pad,x,z)[1]}
export function trampolineAt(x,z,park='trampoline'){return trampolinePads(park).find(r=>{const [u,v]=padLocal(r,x,z);return Math.abs(u)<=r.w/2-.48&&Math.abs(v)<=r.l/2-.48})||null}
export function terrain(x,z,park='street'){if(isBouncePark(park)){const zone=trampolineAt(x,z,park);return {y:zone?padHeight(zone,x,z):0,zone}}let y=0,zone=null;for(const {r,c,s,dx,dz} of newBounds[park]||rampBounds){let a=x-r.x,b=z-r.z;if(Math.abs(a)>dx||Math.abs(b)>dz)continue;const u=a*c+b*s,v=a*s-b*c;const inside=r.type==='bowl'?Math.hypot(u/(r.w/2),v/(r.l/2))<=bowlOuter:Math.abs(u)<=r.w/2&&Math.abs(v)<=r.l/2;if(inside){let h=surfaceHeight(r,u,v);if(h>y||r.type==='bowl'&&y===0){y=h;zone=r}}}return {y,zone}}
export const tricks=[
 {id:'whip',name:'Tailwhip',keys:['L','R'],time:0.48,score:4},
 {id:'bar',name:'Barspin',keys:['R','U'],time:0.38,score:3},
 {id:'heel',name:'Heelwhip',keys:['R','L'],time:0.48,score:4},
 {id:'spin',name:'360°',keys:['R','R','D'],time:0.57,score:6},
 {id:'bri',name:'Bri Flip',keys:['U','R','D'],time:0.882,score:10},
 {id:'kickless',name:'Kickless',keys:['L','D','L'],time:0.864,score:10},
 {id:'backflip',name:'Backflip',keys:['D','U','D'],time:0.948,score:10},
 {id:'frontflip',name:'Frontflip',keys:['U','D','U'],time:0.948,score:10},
 {id:'flair',name:'Flair',keys:['D','R','U','R'],time:1.25,score:16},
 {id:'buttercup',name:'Buttercup',keys:['U','L','D','R'],time:1.372,score:19},
 {id:'double',name:'Double Whip',keys:['L','L','R'],time:0.977,score:9},
 {id:'nofoot',name:'No Foot',keys:['U','U'],time:0.38,score:4},
 {id:'onefoot',name:'One Foot',keys:['D','D'],time:0.28,score:2},
 {id:'cancan',name:'Can Can',keys:['L','U'],time:0.49,score:5},
 {id:'nofootwhip',name:'No Foot Whip',keys:['U','L','U'],time:0.739,score:9},
 // Advanced in-game sequences use previously unused prefixes.
 {id:'inward',name:'Inward',keys:['R','D','L'],time:1.187,score:22,advanced:true},
 {id:'triple-whip',name:'Triple Whip',keys:['L','L','L','R'],time:1.669,score:36,advanced:true},
 {id:'whip-bar',name:'Whip Bar',keys:['L','D','R','U'],time:1.188,score:36,advanced:true},
 {id:'bri-whip',name:'Bri Whip',keys:['U','R','U','R'],time:1.66,score:48,advanced:true},
 {id:'inward-bar',name:'Inward Bar',keys:['R','D','R','U'],time:1.588,score:48,advanced:true},
 {id:'inward-whip',name:'Inward Whip',keys:['R','D','R','L'],time:1.666,score:50,advanced:true},
 {id:'inward-heel',name:'Inward Heel',keys:['R','D','R','D'],time:1.729,score:52,advanced:true},
 {id:'double-inward',name:'Double Inward',keys:['R','D','D','U'],time:2.073,score:72,advanced:true},
 {id:'inward-double-whip',name:'Inward Double Whip',keys:['R','D','D','L'],time:2.267,score:84,advanced:true},
 {id:'inward-kickless',name:'Inward Kickless',keys:['R','D','D','R'],time:2.505,score:90,advanced:true},
 {id:'inward-bri',name:'Inward Bri',keys:['R','D','U','R'],time:2.494,score:95,advanced:true},
 {id:'inward-flair',name:'Inward Flair',keys:['R','D','U','D'],time:2.723,score:105,advanced:true},
 {id:'inward-triple-whip',name:'Inward Triple Whip',keys:['R','D','U','L'],time:2.816,score:112,advanced:true}
];
export const trickBy=Object.fromEntries(tricks.map(t=>[t.id,t]));
export function newPlayer(weight=0,park='street'){const bounce=isBouncePark(park);return {park,x:bounce?0:newParks[park]?.spawn[0]??-15,z:bounce?0:newParks[park]?.spawn[1]??20,y:bounce?terrain(0,0,park).y:park==='snow'?terrain(...newParks.snow.spawn,'snow').y:0,vx:0,vz:0,bounceActive:false,bounceDelay:0,bounceBoost:0,yaw:0,speed:0,vy:0,air:false,charge:0,weight,score:0,best:0,combo:[],attempt:null,queue:[],inputBuffer:[],inputAge:0,lastRecognized:'',wheelAngle:0,groundPitch:park==='snow'?-.27:0,lean:0,steer:0,pushPhase:0,pushPower:0,last:bounce?'Нажми прыжок на батуте':'Выбери рампу и разгонись',lastTime:0,fail:false,groundY:0,flight:0,landed:0,prevSlope:0,grind:null,grindLock:0,grindIgnore:null};}
export function resetPlayer(p,weight=p.weight){let old={score:p.score,best:p.best,landed:p.landed};Object.assign(p,newPlayer(weight,p.park),old)}
function takeOff(p,impulse){if(p.air)return;p.air=true;p.vy=impulse;p.flight=0;p.combo=[];p.attempt=null;p.queue=[];p.inputBuffer=[];p.inputAge=0;p.lastRecognized='';p.fail=false;p.last='В воздухе: введи комбинацию';p.lastTime=0}
export function jump(p){if(p.grind){leaveGrind(p,true);return true}if(isBouncePark(p.park)){const pad=trampolineAt(p.x,p.z,p.park);if(p.air){p.bounceBoost=Math.max(p.bounceBoost||0,p.charge);p.charge=0;return true}if(!pad){p.last='Переместись на игровой батут';return false}p.bounceActive=true;p.bounceDelay=0;bounceLaunch(p,pad,p.charge);p.charge=0;return true}if(!p.air&&Math.abs(p.speed)>1){const w=stats(p);takeOff(p,(4.1+p.charge*3.3+Math.abs(p.speed)*.065)*w.jump);p.charge=0;return true}return false}
// Prefix-free sequences allow live recognition with no selected trick or manual catch.
export function recognize(keys){return {exact:tricks.find(t=>t.keys.length===keys.length&&keys.every((k,i)=>t.keys[i]===k))||null,prefix:tricks.some(t=>keys.length<t.keys.length&&keys.every((k,i)=>t.keys[i]===k))}}
// Keep the original payouts for individual basic tricks and repeated single-trick chains.
export function comboReward(combo){
 const base=combo.reduce((n,t)=>n+t.score,0),chain=Math.max(0,combo.length-1)*3;
 const distinct=new Set(combo.map(t=>t.id)).size;
 const complex=combo.filter(t=>t.advanced||t.score>=10&&t.id!=='grind');
 const bonus=distinct>=2&&(complex.some(t=>t.advanced)||distinct>=3&&complex.length)
  ?Math.min(100,8*(distinct-1)+Math.floor(complex.reduce((n,t)=>n+t.score,0)*.25)+6*Math.max(0,combo.length-2)):0;
 return {base,chain,bonus,total:base+chain+bonus};
}
function land(p){
 const unfinished=!!p.attempt||p.queue.length>0;
 const {total:n,bonus}=comboReward(p.combo);
 if(p.combo.length){p.last=p.combo.map(t=>t.name).join(' + ')+'  ·  +'+n+' BT'+(bonus?' · бонус +'+bonus:'')+(unfinished?' · не хватило времени на остальные':'');p.landed++}
 else p.last=unfinished?'Не хватило времени завершить трюк':'Приземление без трюка';
 p.grindIgnore=null;p.grindLock=0;p.fail=unfinished&&!p.combo.length;p.score+=n;p.best=Math.max(p.best,n);p.air=false;p.vy=0;p.charge=0;p.combo=[];p.attempt=null;p.queue=[];p.inputBuffer=[];p.inputAge=0;p.lastTime=2.8;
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
 if(a.id==='flair'||a.id==='inward-flair')p.yaw=Math.atan2(Math.sin(p.yaw+Math.PI),Math.cos(p.yaw+Math.PI));
 p.attempt=null;startNext(p);
}
function bounceLaunch(p,pad,boost=0){
 const impulse=(pad.power+boost*2.1)*stats(p).jump;
 if(pad.slope){
  const [dx,dz]=padDirection(pad),horizontal=Math.min(11.5,impulse*pad.slope*1.41);
  p.vx=p.vx*.12+dx*horizontal;p.vz=p.vz*.12+dz*horizontal;
  p.speed=Math.hypot(p.vx,p.vz);
  if(p.speed>.1)p.yaw=Math.atan2(p.vx,-p.vz);
 }
 takeOff(p,impulse);
}
function stepTrampoline(p,input,dt){
 const w=stats(p),angled=p.park!=='trampoline',bounds=boundsForPark(p.park);
 p.lastTime=Math.max(0,p.lastTime-dt);
 const ax=clamp(input.turn||0,-1,1),az=-clamp(input.throttle||0,-1,1),norm=Math.max(1,Math.hypot(ax,az)),steering=Math.hypot(ax,az)>.12;
 // A sloping mat's horizontal push persists in air. The stick nudges the trajectory;
 // the original flat park retains its exact movement and damping.
 const gain=1-Math.exp(-dt*(p.air?(angled?(steering?1.65:.13):3.7):8)),max=w.speed*(p.air&&angled?1.30:1);
 p.vx+=(ax/norm*max-p.vx)*gain;p.vz+=(az/norm*max-p.vz)*gain;
 p.speed=Math.hypot(p.vx,p.vz);
 if(steering){const yaw=Math.atan2(ax,-az),d=Math.atan2(Math.sin(yaw-p.yaw),Math.cos(yaw-p.yaw));p.yaw=Math.atan2(Math.sin(p.yaw+d*Math.min(1,dt*8)),Math.cos(p.yaw+d*Math.min(1,dt*8)))}
 p.x=clamp(p.x+p.vx*dt,-bounds.x,bounds.x);p.z=clamp(p.z+p.vz*dt,-bounds.z,bounds.z);
 const below=terrain(p.x,p.z,p.park),pad=below.zone;
 p.charge=input.charge?clamp(p.charge+dt/.6,0,1):p.air?p.charge:0;
 p.groundPitch=!p.air&&pad?.slope?Math.atan(pad.slope*Math.cos(p.yaw-(pad.angle||0))):0;p.lean=p.steer=p.pushPower=p.wheelAngle=0;
 if(p.air){
  p.flight+=dt;p.vy-=11.5*dt;p.y+=p.vy*dt;
  if(p.inputBuffer.length&&(p.inputAge+=dt)>1.5)p.inputBuffer=[];
  let rem=dt;
  while(rem>1e-6&&p.attempt){const a=p.attempt,t=trickBy[a.id],duration=t.time*w.trick,used=Math.min((1-a.progress)*duration,rem);a.elapsed+=used;a.progress+=used/duration;rem-=used;if(a.progress>=1-1e-6)finishTrick(p);else break}
  if(p.y<=below.y&&p.vy<0&&p.flight>.08){p.y=below.y;land(p);p.bounceDelay=.23;if(!pad)p.bounceActive=false}
 }else{
  p.y=below.y;
  if(!pad){p.bounceActive=false;p.bounceDelay=p.bounceBoost=0}
  else if(p.bounceActive){p.bounceDelay=Math.max(0,p.bounceDelay-dt);if(p.bounceDelay===0){bounceLaunch(p,pad,p.bounceBoost||0);p.bounceBoost=p.charge=0}}
 }
}
// The rail is only caught when the virtual deck is descending across its top,
// the rider is moving roughly along the rail, and close to its centerline.
const deckBottom=.1435;
function tryGrind(p,x0,z0,y0,dt){
 if(p.grindLock>0||p.vy>=0||p.flight<.12||Math.abs(p.speed)<2.1||p.attempt)return false;
 for(const r of parkRails(p.park)){
  if(r.id===p.grindIgnore)continue;const [u,v]=local(r,p.x,p.z);if(Math.abs(u)>.46||Math.abs(v)>r.l/2-.06)continue;
  const heading=Math.atan2(Math.sin(p.yaw-r.angle),Math.cos(p.yaw-r.angle)),along=Math.cos(heading)*Math.sign(p.speed);
  if(Math.abs(along)<.68)continue;
  const h=railHeight(r,v)-deckBottom;
  if(h<terrain(p.x,p.z,p.park).y+.04||y0<h-.09||p.y>h+.12||p.y<h-.35)continue;
  const dir=Math.sign(along),[x,y,z]=world(r,0,v,h);
  p.grind={rail:r.id,v,dir,distance:0,time:0};p.x=x;p.y=y;p.z=z;p.air=false;p.vy=0;p.speed=Math.max(2.1,Math.abs(p.speed)*Math.abs(along)*.94);
  p.yaw=Math.atan2(Math.sin(r.angle+(dir<0?Math.PI:0)),Math.cos(r.angle+(dir<0?Math.PI:0)));
  p.groundPitch=0;p.steer=0;p.lean=0;p.pushPower=0;p.charge=0;p.queue=[];p.inputBuffer=[];p.last='Grind! Прыжок — выход с перил';return true
 }
 return false
}
function leaveGrind(p,manual){
 const g=p.grind;if(!g)return;const r=parkRails(p.park).find(r=>r.id===g.rail);
 if(g.distance>=.65){const score=Math.min(12,2+Math.floor(g.distance*.85));p.combo.push({id:'grind',name:'Grind',score});p.last='Grind · '+g.distance.toFixed(1)+' м'}
 else p.last='Слишком короткий грайнд';
 p.grindIgnore=g.rail;p.grind=null;p.grindLock=.2;p.air=true;p.flight=0;p.vy=manual?(3.2+p.charge*2.7)*stats(p).jump:1.1;p.charge=0;p.attempt=null;p.queue=[];p.inputBuffer=[];p.lastTime=1.6;
 if(r&&Math.abs(g.v)>=r.l/2-.02){const [x,,z]=world(r,0,g.v+g.dir*.15,p.y);p.x=x;p.z=z}
}
function stepGrind(p,input,dt){
 const g=p.grind,r=parkRails(p.park).find(r=>r.id===g.rail);if(!r){p.grind=null;return}
 const turn=clamp(input.turn||0,-1,1);
 p.charge=input.charge?clamp(p.charge+dt/.6,0,1):0;p.speed=Math.max(.6,p.speed*Math.exp(-dt*.22)-dt*Math.max(0,-(input.throttle||0))*2);
 // A strong sideways input leaves the rail; otherwise the deck follows it.
 g.time+=dt;const v=clamp(g.v+g.dir*p.speed*dt,-r.l/2,r.l/2);g.distance+=Math.abs(v-g.v);g.v=v;
 const [x,y,z]=world(r,0,v,railHeight(r,v)-deckBottom);p.x=x;p.y=y;p.z=z;
 p.lean=turn*.08;p.groundPitch=0;p.pushPower=p.steer=0;p.last='GRIND · '+g.distance.toFixed(1)+' м';
 if(Math.abs(v)>=r.l/2-.0001||p.speed<1.6||Math.abs(turn)>.85&&g.time>.25)leaveGrind(p,false)
}
export function step(p,input,dt){if(isBouncePark(p.park))return stepTrampoline(p,input,dt);
 const w=stats(p);p.lastTime=Math.max(0,p.lastTime-dt);p.grindLock=Math.max(0,(p.grindLock||0)-dt);if(p.grind)return stepGrind(p,input,dt);
 const throttle=clamp(input.throttle||0,-1,1),turn=clamp(input.turn||0,-1,1),snow=p.park==='snow';
 if(!p.air){
  p.speed+=((throttle>0?throttle*w.speed:throttle*4.2)-p.speed)*Math.min(1,dt*(throttle?.97:snow?.17:.52));
  p.charge=input.charge?clamp(p.charge+dt/.6,0,1):0;
 }else p.speed*=Math.exp(-dt*.045);
 p.yaw+=turn*dt*(p.air?.58:w.turn)*(p.air?1:clamp(.65+Math.abs(p.speed)/6,.65,1.5));p.yaw=Math.atan2(Math.sin(p.yaw),Math.cos(p.yaw));
 p.steer+=(turn*.36-p.steer)*Math.min(1,dt*9);p.lean+=(-turn*Math.min(.24,Math.abs(p.speed)*.021)-p.lean)*Math.min(1,dt*7);p.pushPower+=((!snow&&!p.air&&throttle>.12?clamp(throttle*(1-Math.abs(p.speed)/w.speed*.65),0,1):0)-p.pushPower)*Math.min(1,dt*8);p.pushPhase=(p.pushPhase+dt*(6+Math.abs(p.speed)*.19))%TAU;
 const bounds=boundsForPark(p.park),x0=p.x,z0=p.z,y0=p.y,before=terrain(x0,z0,p.park);let nx=clamp(x0+Math.sin(p.yaw)*p.speed*dt,-bounds.x,bounds.x),nz=clamp(z0-Math.cos(p.yaw)*p.speed*dt,-bounds.z,bounds.z);const after=terrain(nx,nz,p.park);
 if(Math.abs(nx)===bounds.x||Math.abs(nz)===bounds.z)p.speed*=.965;
 p.x=nx;p.z=nz;
 if(!p.air){
  const moved=Math.hypot(nx-x0,nz-z0),slope=moved>.001?(after.y-before.y)/moved:0,prior=p.prevSlope||0,r=after.zone||before.zone;
  p.prevSlope=slope;
  if(snow&&moved>.001)p.speed=clamp(p.speed-slope*4.8*dt*Math.sign(p.speed),-5,19.5);
  // Launch over the open crests of the new parks' flow figures. Platforms
  // remain rideable and can be crossed without an automatic jump.
  if(newParks[p.park]&&r&&Math.abs(p.speed)>4.4&&prior>.34&&slope<.12&&before.y>.75&&['spine','box','roller'].includes(r.type)){
   p.y=Math.max(before.y,after.y);takeOff(p,(4.0+r.h*.85+Math.abs(p.speed)*.16)*w.jump);p.prevSlope=0
  }
  // At a steep ramp's lip, the virtual rider launches in the direction of travel.
  else if(before.y-after.y>.18&&before.y>.65&&Math.abs(p.speed)>3.4){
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
  if(!snow&&tryGrind(p,x0,z0,y0,dt))return;
  if(p.y<=after.y&&p.vy<0&&p.flight>.08){p.y=after.y;land(p)}
 }
 const distance=Math.hypot(p.x-x0,p.z-z0);
 if(!p.air){p.wheelAngle=(p.wheelAngle-Math.sign(p.speed)*distance/.135)%TAU;
  const dx=Math.sin(p.yaw)*.34,dz=-Math.cos(p.yaw)*.34;
  const front=terrain(p.x+dx,p.z+dz,p.park).y,back=terrain(p.x-dx,p.z-dz,p.park).y;
  const pitch=clamp(Math.atan2(front-back,.68),-.83,.83);
  p.groundPitch+=(pitch-p.groundPitch)*Math.min(1,dt*13);
 }else{p.wheelAngle=(p.wheelAngle-p.speed*dt/.135*.94)%TAU;p.groundPitch*=Math.exp(-dt*5)}
}

