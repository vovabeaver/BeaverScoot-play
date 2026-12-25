import * as sound from './sound.js';
import {clamp,ramps,world,terrain,districtAt,tricks,trickBy,comboReward,weights,newPlayer,resetPlayer,step,jump,tap,stats,applyLoadout,trampolines,trampolinePads,padPoint,padDirection,bounceArena,parkRamps,parkTitles,bowlOuter,parkRails,newParks,mapDistricts} from './world.js';
import {economy,wallet,award,sendPresence} from './economy.js';
import {createRenderer} from './render.js';
import {isBouncePark,BOUNCE_PARK_IDS,slots,starter,byId,mass,PARK_BOUNDS,trampSlots,trampStarter,allStarter,trampMass,TRAMP_BOUNDS,boundsForPark,snowMass,slotsForPark} from './catalog.js';
const $=id=>document.getElementById(id);
let renderer=null,renderPark=null,qualityMode='auto';try{qualityMode=localStorage.getItem('beaverscoot-quality')||'auto'}catch{}
if(!['auto','fast','high'].includes(qualityMode))qualityMode='auto';
$('quality').value=qualityMode;
function initRender(park){if(renderer&&renderPark===park)return true;if(renderer){renderer.dispose?.();const old=$('view');old.replaceWith(old.cloneNode(false));renderer=null}try{renderer=createRenderer($('view'),false,park)}catch(e){const old=$('view'),replacement=old.cloneNode(false);old.replaceWith(replacement);try{renderer=createRenderer(replacement,true,park)}catch(e){$('welcome').hidden=true;$('error').hidden=false;$('errorText').textContent='Не удалось открыть 3D. '+e.message;$('reload').onclick=()=>location.reload();return false}}renderPark=park;renderer.setQuality?.(qualityMode);$('fps').title=renderer.mode;document.body.classList.toggle('fast-graphics',qualityMode!=='high'||renderer.mode==='Canvas');return true}
$('quality').onchange=e=>{qualityMode=e.target.value;renderer?.setQuality?.(qualityMode);document.body.classList.toggle('fast-graphics',qualityMode!=='high'||renderer?.mode==='Canvas');try{localStorage.setItem('beaverscoot-quality',qualityMode)}catch{}};
let p=newPlayer(0),mode='whip',playing=false,keys=new Set(),drivePointer=null,dx=0,dy=0,jumping=false,prevJump=false,acc=0,last=performance.now(),players=new Map(),connection=false,networkCount=0,online=false;
const parkStates={street:p,...Object.fromEntries(BOUNCE_PARK_IDS.map(park=>[park,newPlayer(0,park)])),...Object.fromEntries(Object.keys(newParks).map(k=>[k,newPlayer(0,k)]))};const arrows={L:'←',R:'→',U:'↑',D:'↓'},palette=['#efa96b','#d58dba','#75cfe5','#c1a8ef','#f3d16f','#99dcca'];
const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');let busy=false,presenceTimer=0,ping=0,failures=0;const nameTags=new Map();p.x+=(parseInt(id.slice(0,2),16)/255-.5)*3.2;p.z+=(parseInt(id.slice(2,4),16)/255-.5)*1.0;
function selectTrick(id){mode=id;$('trick').value=id;updateSequence()}
$('trick').innerHTML=[false,true].map(advanced=>'<optgroup label="'+(advanced?'Продвинутые комбо':'Обычные трюки')+'">'+tricks.filter(t=>!!t.advanced===advanced).map(t=>'<option value="'+t.id+'">'+t.name+' · '+t.score+' BT</option>').join('')+'</optgroup>').join('');

$('trick').onchange=e=>selectTrick(e.target.value);
function cycle(dir){let i=tricks.findIndex(t=>t.id===mode);selectTrick(tricks[(i+dir+tricks.length)%tricks.length].id)}
function updateSequence(){let t=trickBy[mode];$('sequence').replaceChildren(...t.keys.map(k=>{const a=document.createElement('span');a.className='seq';a.textContent=arrows[k];return a}));}
updateSequence();
function act(k){if(!playing)return;const b=document.querySelector('[data-dir="'+k+'"]');b.classList.add('flash');setTimeout(()=>b.classList.remove('flash'),120);if(p.air){sound.event('input');tap(p,k)}else if(p.grind){p.last='Нажми прыжок для выхода с перил'}else{p.last=isBouncePark(p.park)?'Сначала прыгни на батуте':'Сначала прыгни или вылети с рампы';p.lastTime=2}}
const kmap={KeyI:'U',KeyJ:'L',KeyK:'D',KeyL:'R'},used=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyQ','KeyE','KeyR',...Object.keys(kmap)]);
window.addEventListener('keydown',e=>{if(!playing||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName))return;if(!used.has(e.code))return;e.preventDefault();keys.add(e.code);if(e.repeat)return;if(kmap[e.code])act(kmap[e.code]);if(e.code==='KeyQ')cycle(-1);if(e.code==='KeyE')cycle(1);if(e.code==='KeyR'){resetPlayer(p);sound.reset(p);updateSequence()}});
window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>{keys.clear();dx=dy=0;drivePointer=null;jumping=false});
function pos(e){const r=$('drive').getBoundingClientRect();const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,len=Math.max(r.width*.34,Math.hypot(x,y));dx=x/len;dy=-y/len;}
$('drive').addEventListener('pointerdown',e=>{if(drivePointer!==null)return;e.preventDefault();drivePointer=e.pointerId;$('drive').setPointerCapture(e.pointerId);pos(e)});$('drive').addEventListener('pointermove',e=>{if(e.pointerId===drivePointer)pos(e)});for(let event of ['pointerup','pointercancel','lostpointercapture'])$('drive').addEventListener(event,e=>{if(e.pointerId===drivePointer){drivePointer=null;dx=dy=0}});
$('jump').addEventListener('pointerdown',e=>{e.preventDefault();$('jump').setPointerCapture(e.pointerId);jumping=true});$('jump').addEventListener('pointerup',()=>{if(jumping&&playing){p.charge=Math.max(p.charge,.12);jump(p);prevJump=false}jumping=false});for(let e of ['pointercancel','lostpointercapture'])$('jump').addEventListener(e,()=>{jumping=false;prevJump=false});
for(let b of document.querySelectorAll('[data-dir]'))b.addEventListener('pointerdown',e=>{e.preventDefault();act(b.dataset.dir)});

function enter(e){if(!economy.account.nickname)return;const park=e?.type==='park-enter'?(Object.hasOwn(parkStates,e.detail)?e.detail:'street'):p.park;
 if(p.park!==park){p=parkStates[park];lastScore=p.score;players.clear();for(const t of nameTags.values())t.root.remove();nameTags.clear();mapCached=false;online=false;networkCount=0;updateNetwork()}
 $('game').dataset.park=park;
 $('park-title').textContent=parkTitles[park];$('welcome-title').textContent=parkTitles[park];$('welcome-first').textContent=isBouncePark(park)?(park==='trampoline'?'Джойстик / W A S D. Нажми прыжок на игровом мате — дальше отскоки автоматические.':'Нажми прыжок. Наклонный мат направит полёт по стрелке; джойстик корректирует траекторию в воздухе.'):'Левый джойстик / W A S D. Разгоняйся по рампам. Удержи и отпусти прыжок.';
 if(!initRender(park))return;applyLoadout(p,economy.account.equipped);sound.unlock();sound.reset(p);playing=true;$('welcome').hidden=true;last=performance.now();acc=0;frames=0;fpsFrom=0;presence();startLoop()}
window.addEventListener('park-enter',enter);$('home').onclick=()=>{playing=false;stopLoop();if($('minimap').classList.contains('expanded'))mapToggle.click();$('welcome').hidden=true;keys.clear();dx=dy=0;jumping=prevJump=false;window.dispatchEvent(new Event('park-exit'))};$('play').onclick=enter;$('help').onclick=()=>{playing=false;stopLoop();$('welcome').hidden=false;keys.clear();dx=dy=0;jumping=false};$('restart').onclick=()=>{resetPlayer(p);sound.reset(p);updateSequence()};
let mapCached=false;const map=$('map').getContext('2d'),mapBase=document.createElement('canvas');mapBase.width=432;mapBase.height=432;const base=mapBase.getContext('2d');
const mapToggle=$('map-toggle');mapToggle.onclick=()=>{const expanded=$('minimap').classList.toggle('expanded');mapToggle.setAttribute('aria-expanded',String(expanded));mapToggle.textContent=expanded?'Закрыть карту':'Карта';mapDraw()};
$('map-close').onclick=()=>{if($('minimap').classList.contains('expanded'))mapToggle.click()};
let hudHidden=false;
const hudToggle=$('toggle-hud');
hudToggle.onclick=()=>{hudHidden=!hudHidden;if(hudHidden&&$('minimap').classList.contains('expanded'))mapToggle.click();$('game').classList.toggle('hud-hidden',hudHidden);hudToggle.setAttribute('aria-pressed',String(hudHidden));hudToggle.title=hudHidden?'Показать интерфейс':'Скрыть интерфейс';hudToggle.setAttribute('aria-label',hudToggle.title);hudToggle.textContent=hudHidden?'HUD +':'HUD −';if(!hudHidden){mapDraw();ui();updateLabels(performance.now())}};
function mapDraw(){
 const w=432,h=432,core=isBouncePark(p.park)?bounceArena(p.park).core+2:p.park==='street'?64:47,full=boundsForPark(p.park).x,extent=$('minimap').classList.contains('expanded')||Math.max(Math.abs(p.x),Math.abs(p.z))>core*.92?full:core,scale=203/extent,to=(x,z)=>[w/2+x*scale,h/2+z*scale];if(mapCached!==extent){base.fillStyle='#192e36';base.fillRect(0,0,w,h);base.strokeStyle='#7fa09a80';base.strokeRect(7,7,418,418);if(extent===full){base.fillStyle='#9fbab5';base.font='bold 10px system-ui';base.textAlign='center';base.fillText('ЗОНА ПРИЗЕМЛЕНИЯ',216,24);base.fillText('ЗОНА ПРИЗЕМЛЕНИЯ',216,415);}
 if(isBouncePark(p.park)){for(const m of trampolinePads(p.park)){
  const poly=(inset,col)=>{base.beginPath();for(const [i,[u,v]] of [[-m.w/2+inset,-m.l/2+inset],[m.w/2-inset,-m.l/2+inset],[m.w/2-inset,m.l/2-inset],[-m.w/2+inset,m.l/2-inset]].entries()){const [x,,z]=padPoint(m,u,v);i?base.lineTo(...to(x,z)):base.moveTo(...to(x,z))}base.closePath();base.fillStyle=col;base.fill()};
  poly(0,m.color);poly(.65,'#28364c');const [x,z]=to(m.x,m.z);base.fillStyle='#edf5ff';base.textAlign='center';base.font='bold 9px system-ui';base.fillText(m.name,x,z+3);
  if(m.slope){const [dx,dz]=padDirection(m),tip=to(m.x+dx*3.4,m.z+dz*3.4);base.fillStyle=m.color;base.beginPath();base.moveTo(...tip);base.lineTo(...to(m.x+dx*1.6-dz*.88,m.z+dz*1.6+dx*.88));base.lineTo(...to(m.x+dx*1.6+dz*.88,m.z+dz*1.6-dx*.88));base.closePath();base.fill()}
 }}else{const districts=mapDistricts(p.park);
 for(const [x,z,rw,rh,name,color] of districts){const [a,b]=to(x,z);base.fillStyle=color;base.globalAlpha=.38;base.fillRect(a,b,rw*scale,rh*scale);base.globalAlpha=1;base.font='700 11px system-ui';base.fillStyle='#c2d7d0';base.textAlign='center';base.fillText(name,a+rw*scale/2,b+12)}
 for(let r of parkRamps(p.park)){base.beginPath();const outline=r.type==='bowl'?Array.from({length:32},(_,i)=>[Math.cos(i*Math.PI/16)*r.w/2*bowlOuter,Math.sin(i*Math.PI/16)*r.l/2*bowlOuter]):[[-r.w/2,-r.l/2],[r.w/2,-r.l/2],[r.w/2,r.l/2],[-r.w/2,r.l/2]];for(let [i,[u,v]] of outline.entries()){let [x,_,z]=world(r,u,v,0),q=to(x,z);i?base.lineTo(...q):base.moveTo(...q)}base.closePath();base.fillStyle=r.color;base.fill();base.fillStyle='#20343b';base.font='bold 8px system-ui';base.textAlign='center';const [x,z]=to(r.x,r.z);const short=r.name.split(' ').slice(-1)[0];base.fillText(short,x,z+3,Math.max(14,r.w*scale-2));}
 base.strokeStyle='#efc66c';base.lineWidth=3;for(const rail of parkRails(p.park)){const [ax,,az]=world(rail,0,-rail.l/2,0),[bx,,bz]=world(rail,0,rail.l/2,0);base.beginPath();base.moveTo(...to(ax,az));base.lineTo(...to(bx,bz));base.stroke()}}mapCached=extent;}
 map.drawImage(mapBase,0,0);for(let r of players.values()){let [x,z]=to(r.x,r.z);map.fillStyle='#ffbe79';map.beginPath();map.arc(x,z,5,0,Math.PI*2);map.fill()}let [x,z]=to(p.x,p.z);map.save();map.translate(x,z);map.rotate(p.yaw);map.fillStyle='#d5fe72';map.strokeStyle='#172c34';map.lineWidth=2;map.beginPath();map.moveTo(0,-9);map.lineTo(7,7);map.lineTo(-7,7);map.closePath();map.fill();map.stroke();map.restore();
}
let lastMode='',lastScore=0,lastUi=0,lastMap=0,lastLabels=0,frameId=0,frames=0,fpsFrom=0,drawMs=0;
function ui(){
 $('tokens').textContent=wallet();$('weight').textContent=stats(p).kg.toFixed(2)+' кг';$('best').textContent=p.best;$('speed').textContent=Math.round(Math.abs(p.speed)*3.6);$('speedbar').style.width=(Math.min(1,Math.abs(p.speed)/stats(p).speed)*100)+'%';$('zone').textContent=terrain(p.x,p.z,p.park).zone?.name||(isBouncePark(p.park)?'BOUNCE HALL':districtAt(p.x,p.z,p.park));
 const knob=$('knob'),radius=$('drive').clientWidth*.28;knob.style.transform='translate(calc(-50% + '+dx*radius+'px),calc(-50% + '+(-dy*radius)+'px))';
 $('charge').style.width=(p.charge*100)+'%';$('jump').classList.toggle('held',prevJump);
 $('air').textContent=p.grind?'GRIND':p.air?'В ВОЗДУХЕ':'НА ЗЕМЛЕ';$('air').classList.toggle('flying',p.air);$('air').classList.toggle('grinding',!!p.grind);
 const a=p.attempt,prog=a?clamp(a.progress,0,1):0;
 $('progressfill').style.width=(p.grind?Math.min(100,p.grind.distance*10):prog*100)+'%';
 $('timinglabel').textContent=p.grind?p.grind.distance.toFixed(1)+' м':a?trickBy[a.id].name+' '+Math.round(prog*100)+'%':p.combo.length?'Готово':'Ожидание';
 $('inputkeys').textContent=p.inputBuffer.length?p.inputBuffer.map(k=>arrows[k]).join(' '):'—';
 $('padcenter').textContent=a?p.queue.length?'+'+p.queue.length:'•••':p.combo.length?'✓':'BT';$('padcenter').classList.toggle('done',!!p.combo.length&&!a);
 const reward=comboReward(p.combo);$('combo').textContent=p.combo.length?'Серия: '+p.combo.map(t=>t.name).join(' + ')+' · '+reward.total+' BT'+(reward.bonus?' (+ '+reward.bonus+' бонус)':''):'Серия: —';
 $('queue').textContent=p.queue.length?'Далее: '+p.queue.map(id=>trickBy[id].name).join(' + '):'Очередь: —';
 $('hint').textContent=isBouncePark(p.park)?(p.park==='trampoline'?'На мате — автоматические отскоки. В воздухе вводи любые комбинации.':'Наклонный мат направляет отскок по стрелке. Джойстиком меняй траекторию.'):p.park==='snow'?'Скользи по снегу, вылетай с трамплинов и выполняй комбо.':p.grind?'Прыжок — выход с перил. Приземлись для награды.':'Жёлтые линии на карте — перила. Меню — подсказка для комбо.';
 const toast=$('toast'),hideToast=isBouncePark(p.park)&&p.last==='Переместись на игровой батут';
 toast.hidden=hideToast;toast.textContent=hideToast?'':p.last;toast.style.color=p.fail?'#ffcfad':'#edffb7';
 if(lastMode!==mode){lastMode=mode;updateSequence()}
}
function schedulePresence(){clearTimeout(presenceTimer);if(!playing||document.hidden)return;const moving=Math.abs(p.speed)>.7||p.air||players.size>0;const interval=failures?Math.min(5000,600*2**Math.min(failures,3)):moving?Math.max(260,Math.min(650,ping*1.35)):650;presenceTimer=setTimeout(presence,interval)}
function updateNetwork(){const el=$('ping');$('netdot').classList.toggle('connected',online);$('network').textContent=online?networkCount+' в парке':failures?'Связь…':'Подключение…';el.textContent=online?Math.round(ping)+' мс':'— мс';el.className=online?(ping<110?'good':ping<240?'medium':'slow'):''}
const rounded=n=>Math.round(n*1000)/1000;
function receivePlayer(q,now){
 const roomSlots=slotsForPark(p.park);let r=players.get(q.id);
 if(!r){r={...q,park:p.park,customColors:isBouncePark(p.park)?{trampoline:true}:p.park==='snow'?{snow:true}:{},color:palette[parseInt(q.id.slice(0,2),16)%palette.length],goal:q,seen:now};players.set(q.id,r)}
 r.goal=q;r.seen=now;r.nickname=q.nickname||null;
 const gear=q.motion?.gear;
 if(gear?.length===roomSlots.length){const key=gear.join('|');if(r.gearKey!==key){r.gearKey=key;const equipped=Object.fromEntries(roomSlots.map((slot,i)=>[slot,byId[gear[i]]?.id||allStarter[slot]]));applyLoadout(r,equipped);r.deckName=byId[equipped[isBouncePark(p.park)?'tramp-deck':p.park==='snow'?'snow-deck':'deck']]?.name;r.kg=(isBouncePark(p.park)?trampMass:p.park==='snow'?snowMass:mass)(equipped)/1000}}
}
async function presence(){
 if(busy||!playing||document.hidden)return;clearTimeout(presenceTimer);busy=true;const room=p.park,bounce=isBouncePark(room),bounds=boundsForPark(room);const start=performance.now(),controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),3500);
 try{
  const a=p.attempt,gear=slotsForPark(room).map(s=>economy.account.equipped[s]||allStarter[s]),motion={vx:rounded(bounce?p.vx:Math.sin(p.yaw)*p.speed),vz:rounded(bounce?p.vz:-Math.cos(p.yaw)*p.speed),vy:rounded(clamp(p.vy,-25,25)),speed:rounded(p.speed),air:p.air,grind:!!p.grind,pitch:rounded(clamp(p.groundPitch,-1.6,1.6)),lean:rounded(p.lean),steer:rounded(p.steer),charge:rounded(p.charge),pushPower:rounded(p.pushPower),phase:rounded(p.pushPhase),rate:rounded(a?clamp(1/(trickBy[a.id].time*stats(p).trick),0,8):0),gear};
  const res=await sendPresence({id,park:room,x:rounded(p.x),y:rounded(clamp(p.y,0,bounds.y)),z:rounded(p.z),yaw:p.yaw,trick:a?.id||'',progress:clamp(a?.progress||0,0,1.3),weight:p.weight,motion},controller.signal);
  if(!res.ok)throw new Error('offline');const data=await res.json();if(p.park!==room||!playing)return;const now=performance.now(),current=new Set();ping=ping?ping*.7+(now-start)*.3:now-start;
  for(const q of data.players||[]){current.add(q.id);receivePlayer(q,now)}
  for(const [k,r] of players)if(!current.has(k)&&now-r.seen>1500)players.delete(k);
  networkCount=current.size+1;online=true;failures=0;
 }catch(e){online=false;failures++;for(const [k,r] of players)if(performance.now()-r.seen>3500)players.delete(k)}
 finally{clearTimeout(timeout);busy=false;updateNetwork();schedulePresence()}
}
function moveRemote(r,now,dt){
 const bounds=boundsForPark(p.park),q=r.goal,m=q.motion||{},t=clamp((now-r.seen+(q.age||0)+ping*.5)/1000,0,.32);
 const x=clamp(q.x+(m.vx||0)*t,-bounds.x,bounds.x),z=clamp(q.z+(m.vz||0)*t,-bounds.z,bounds.z),ground=terrain(x,z,p.park).y;
 const y=m.grind?q.y:m.air?Math.max(ground,Math.min(bounds.y,q.y+(m.vy||0)*t-5.75*t*t)):m.air===false?ground:q.y;
 const alpha=Math.hypot(x-r.x,z-r.z)>10?1:1-Math.exp(-dt*12),oldX=r.x,oldZ=r.z;
 r.x+=(x-r.x)*alpha;r.y+=(y-r.y)*alpha;r.z+=(z-r.z)*alpha;
 r.speed=m.speed||0;r.air=!!m.air;r.grind=!!m.grind;r.charge=m.charge||0;r.lean=(r.lean||0)+((m.lean||0)-(r.lean||0))*alpha;r.steer=(r.steer||0)+((m.steer||0)-(r.steer||0))*alpha;r.groundPitch=(r.groundPitch||0)+((m.pitch||0)-(r.groundPitch||0))*alpha;r.pushPower=m.pushPower||0;r.pushPhase=((m.phase||0)+t*(6+Math.abs(r.speed)*.19))%(2*Math.PI);
 r.wheelAngle=((r.wheelAngle||0)-(r.air?r.speed*dt:Math.sign(r.speed||1)*Math.hypot(r.x-oldX,r.z-oldZ))/.135)%(Math.PI*2);
 let d=Math.atan2(Math.sin(q.yaw-r.yaw),Math.cos(q.yaw-r.yaw));r.yaw+=d*alpha;r.trick=q.trick;r.progress=clamp(q.progress+(q.trick?(m.rate||0)*t:0),0,1.05);r.weight=q.weight;
}
function updateLabels(now){
 for(const [key,tag] of nameTags)if(key!=='self'&&!players.has(key)){tag.root.remove();nameTags.delete(key)}
 for(const tag of nameTags.values())tag.root.hidden=true;
 const nearest=[[{...p,id:'self',nickname:economy.account.nickname},0],...[...players.values()].filter(r=>now-r.seen<2500).map(r=>[r,Math.hypot(r.x-p.x,r.z-p.z)]).sort((a,b)=>a[1]-b[1])];
 for(const [r,d] of nearest){const pos=renderer.project?.(r.x,r.y+1.85,r.z);if(!pos||pos[0]<.035||pos[0]>.965||pos[1]<.12||pos[1]>.86)continue;
  let tag=nameTags.get(r.id);if(!tag){const root=document.createElement('div'),label=document.createElement('span'),detail=document.createElement('small');root.className='player-label'+(r.id==='self'?' own-label':'');root.append(label,detail);$('player-labels').append(root);tag={root,label,detail};nameTags.set(r.id,tag)}
  const title=(r.nickname||'Beaver-'+r.id.slice(0,4).toUpperCase())+(r.id==='self'?'':' · '+Math.round(d)+' м'),description=d<16&&r.deckName?r.deckName+' · '+r.kg.toFixed(2)+' кг':'';
  if(tag.label.textContent!==title)tag.label.textContent=title;if(tag.detail.textContent!==description)tag.detail.textContent=description;tag.detail.hidden=!description;tag.root.style.left=(pos[0]*100).toFixed(2)+'%';tag.root.style.top=(pos[1]*100).toFixed(2)+'%';tag.root.hidden=false;
 }
}
function startLoop(){if(!frameId&&!document.hidden)frameId=requestAnimationFrame(frame)}
function stopLoop(){sound.pause();if(frameId)cancelAnimationFrame(frameId);frameId=0;clearTimeout(presenceTimer);presenceTimer=0}
window.addEventListener('visibilitychange',()=>{if(document.hidden){stopLoop();keys.clear();dx=dy=0;jumping=prevJump=false}else if(playing){sound.reset(p);last=performance.now();acc=0;presence();startLoop()}});
function frame(now){frameId=0;if(!playing||document.hidden)return;let dt=Math.min(.085,Math.max(.001,(now-last)/1000));last=now;if(playing){let throttle=clamp(dy+(keys.has('KeyW')||keys.has('ArrowUp')?1:0)-(keys.has('KeyS')||keys.has('ArrowDown')?1:0),-1,1),turn=clamp(dx+(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0),-1,1),wantJump=jumping||keys.has('Space');if(prevJump&&!wantJump)jump(p);prevJump=wantJump;acc+=dt;let steps=0;while(acc>=1/120&&steps++<10){step(p,{throttle,turn,charge:wantJump},1/120);acc-=1/120;}if(acc>1/120)acc=0;sound.update(p,turn,now);}
 for(const r of players.values())moveRemote(r,now,dt);
 if(p.score>lastScore){award(p.score-lastScore);lastScore=p.score}if($('menu').hidden){const renderStart=performance.now();if(renderer.draw(p,[...players.values()],dt)){drawMs=.85*drawMs+.15*(performance.now()-renderStart);frames++;if(!fpsFrom)fpsFrom=now;if(now-fpsFrom>=1000){$('fps').textContent=Math.round(frames*1000/(now-fpsFrom))+' FPS';$('fps').title=renderer.mode+' · '+drawMs.toFixed(1)+' мс на кадр';frames=0;fpsFrom=now}}if(now-lastUi>85){ui();lastUi=now}if(!hudHidden&&now-lastMap>180){mapDraw();lastMap=now}if(!hudHidden&&now-lastLabels>90){updateLabels(now);lastLabels=now}}startLoop()}
