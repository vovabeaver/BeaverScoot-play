import {isBouncePark} from './catalog.js';
// Original non-musical, procedural game audio. No files to download or media decoding.
// One shared AudioContext; the movement layers follow game physics instead of using fixed-volume loops.
const clamp=(v,min=0,max=1)=>Math.min(max,Math.max(min,v));
const KEY='beaverscoot-sound-v9';
const storage=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}};
const initial=storage();
let volume=typeof initial.volume==='number'&&Number.isFinite(initial.volume)?clamp(initial.volume):.35,muted=initial.muted===true;
let ctx=null,master=null,noise=null,loops=null,last=null,lastMix=0,active=false,voices=0,resuming=false;
const latest=new Map();
export const readSettings=()=>({volume,muted});
export function stateOf(p){return {park:p.park,air:!!p.air,grind:!!p.grind,vy:p.vy||0,speed:Math.abs(p.speed||0),attempt:p.attempt||null,combo:p.combo?.length||0,score:p.score||0,yaw:p.yaw||0,x:p.x,z:p.z}}
export function soundEvents(prev,next){
 if(!prev||prev.park!==next.park||Math.hypot((next.x||0)-(prev.x||0),(next.z||0)-(prev.z||0))>18)return [];
 const bounce=isBouncePark(next.park),events=[];
 if(!prev.grind&&next.grind)events.push({name:'grind-start'});
 if(!prev.air&&next.air&&!prev.grind)events.push({name:bounce?'bounce':'jump',force:clamp(next.vy/11,.25,1)});
 if(prev.air&&!next.air&&!next.grind){events.push({name:bounce?'pad-land':'land',force:clamp(Math.abs(prev.vy)/11,.25,1)});if(next.score>prev.score)events.push({name:'reward',force:clamp((next.score-prev.score)/30,.4,1)});}
 if(next.air&&next.attempt&&next.attempt!==prev.attempt)events.push({name:'trick',trick:next.attempt.id});
 if(next.air&&next.combo>prev.combo)events.push({name:'catch'});
 return events;
}
function persist(){try{localStorage.setItem(KEY,JSON.stringify({volume,muted}))}catch{}}
function updateButtons(){
 if(typeof document==='undefined')return;
 for(const id of ['sound-toggle-menu','sound-toggle-game']){
  const b=document.getElementById(id);if(!b)continue;const on=!muted&&volume>0;b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'Выключить звук':'Включить звук');b.title=on?'Выключить звук':'Включить звук';b.textContent=on?'♪':'×';
 }
 for(const id of ['sound-volume-menu','sound-volume-game']){const el=document.getElementById(id);if(el)el.value=String(Math.round(volume*100))}
 const lab=document.getElementById('sound-volume-label');if(lab)lab.textContent=Math.round(volume*100)+'%';
}
function setMaster(){if(ctx&&master)master.gain.setTargetAtTime(muted||document.hidden?0:volume*.72,ctx.currentTime,.055)}
function loop(type,freq,q){
 const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=noise;source.loop=true;filter.type=type;filter.frequency.value=freq;filter.Q.value=q;gain.gain.value=0;source.connect(filter).connect(gain).connect(master);source.start();return {source,filter,gain};
}
function initContext(){
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
 try{
  ctx=new AC();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
  noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.6),ctx.sampleRate);
  const a=noise.getChannelData(0);let seed=12345678;for(let i=0;i<a.length;i++){seed=(Math.imul(seed,1664525)+1013904223)|0;a[i]=((seed>>>0)/4294967296*2-1)*.84}
  // A short fade at the wrap point eliminates a periodic click without creating an audible gap.
  const seam=Math.floor(ctx.sampleRate*.006);for(let i=0;i<seam;i++){const t=i/seam;a[i]*=t;a[a.length-1-i]*=t}
  loops={roll:loop('lowpass',720,.65),wind:loop('bandpass',690,.55),turn:loop('bandpass',1560,.75),grind:loop('bandpass',1900,1.3)};
  setMaster();return true;
 }catch{ctx=null;master=null;loops=null;return false}
}
export function unlock(){
 if(typeof window==='undefined'||muted||volume===0)return;
 if(!ctx&&!initContext())return;
 if(ctx.state!=='running'&&!resuming){resuming=true;Promise.resolve(ctx.resume()).catch(()=>{}).finally(()=>{resuming=false;setMaster()})}
}
function setLevel(value){
 volume=clamp(Number(value)||0);muted=volume===0;persist();unlock();setMaster();updateButtons();
}
function toggle(){muted=!(muted||volume===0);if(!muted&&volume===0)volume=.35;persist();unlock();setMaster();updateButtons();if(!muted)event('ui')}
function envelope(gain,t,length,amp,attack=.012){
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(Math.max(.0001,amp),t+Math.min(attack,length*.35));gain.gain.exponentialRampToValueAtTime(.0001,t+length);
}
function burst({type='bandpass',from=1200,to=400,length=.18,amp=.16,q=.7,rate=1,delay=0,attack=.009}={}){
 if(!ctx||ctx.state!=='running'||voices>=18)return;
 const t=ctx.currentTime+delay,src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=noise;src.playbackRate.value=rate;f.type=type;f.Q.value=q;
 f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(Math.max(30,to),t+length);envelope(g,t,length,amp,attack);
 src.connect(f).connect(g).connect(master);voices++;src.onended=()=>{voices--;src.disconnect();f.disconnect();g.disconnect()};src.start(t,Math.random()*.7);src.stop(t+length+.016);
}
function pulse({from=240,to=100,length=.085,amp=.12,type='sine',delay=0}={}){
 if(!ctx||ctx.state!=='running'||voices>=18)return;const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(Math.max(24,to),t+length);envelope(g,t,length,amp,.004);o.connect(g).connect(master);voices++;o.onended=()=>{voices--;o.disconnect();g.disconnect()};o.start(t);o.stop(t+length+.012);
}
// Per-trick sound shapes, all original effects. Timing mirrors relative animation length.
const trickFX={
 whip:[1650,510,.20,.16],bar:[2850,1000,.13,.12],heel:[1300,620,.20,.16],spin:[780,430,.25,.18],bri:[1800,390,.36,.19],
 kickless:[2100,690,.30,.18],backflip:[930,240,.42,.18],frontflip:[650,1300,.42,.18],flair:[1500,330,.49,.20],
 buttercup:[2200,370,.49,.19],double:[2300,600,.28,.18]
};
export function event(name,opts={}){
 if(!ctx||ctx.state!=='running'||muted||volume<=0||document.hidden)return;
 const t=ctx.currentTime,gate=name==='input'?.045:name==='ui'?.09:.055,key=name==='trick'?name+':'+opts.trick:name;
 if(t-(latest.get(key)??-10)<gate)return;latest.set(key,t);
 const f=clamp(opts.force??.7,.2,1);
 switch(name){
 case 'ui':pulse({from:700,to:470,length:.045,amp:.05,type:'triangle'});break;
 case 'input':burst({from:2750,to:1150,length:.045,amp:.039});break;
 case 'grind-start':burst({from:2800,to:1150,length:.15,amp:.14,q:1.6});break;
 case 'jump':burst({from:1550,to:680,length:.14,amp:.15});pulse({from:195,to:86,length:.09,amp:.10*f});break;
 case 'bounce':pulse({from:112,to:230,length:.15,amp:.14*f,type:'triangle'});burst({from:530,to:140,length:.18,amp:.17*f});break;
 case 'pad-land':burst({type:'lowpass',from:400,to:100,length:.17,amp:.26*f});pulse({from:105,to:54,length:.14,amp:.13*f});break;
 case 'land':burst({type:'lowpass',from:1550,to:260,length:.16,amp:.32*f});pulse({from:130,to:48,length:.11,amp:.20*f});burst({from:3600,to:1600,length:.045,amp:.11*f});break;
 case 'trick':{const [from,to,length,amp]=trickFX[opts.trick]||trickFX.whip;burst({from,to,length,amp:amp*.57,q:.7,attack:.035});if(['whip','double','heel','bri','kickless','buttercup'].includes(opts.trick))burst({from:3000,to:1150,length:.09,amp:.040,delay:length*.58});break;}
 case 'catch':burst({from:2500,to:760,length:.075,amp:.105});pulse({from:500,to:240,length:.045,amp:.07,type:'triangle'});break;
 case 'reward':pulse({from:1120,to:750,length:.10,amp:.095,type:'sine'});burst({from:4600,to:1750,length:.11,amp:.09,delay:.035});break;
 case 'purchase':pulse({from:870,to:540,length:.09,amp:.09,type:'triangle'});burst({from:3300,to:900,length:.09,amp:.12,delay:.045});break;
 case 'equip':burst({from:1900,to:590,length:.11,amp:.17});pulse({from:310,to:120,length:.07,amp:.085});break;
 case 'trade':pulse({from:900,to:630,length:.12,amp:.08});burst({from:2300,to:1200,length:.13,amp:.10});break;
 }
}
function mix(values){
 if(!ctx||!loops)return;const t=ctx.currentTime;
 for(const [key,val] of Object.entries(values)){const node=loops[key];if(!node)continue;node.gain.gain.setTargetAtTime(val.gain,t,.07);if(val.freq)node.filter.frequency.setTargetAtTime(val.freq,t,.09);if(val.rate)node.source.playbackRate.setTargetAtTime(val.rate,t,.10)}
}
export function movementMix(p,turn=0){
 const s=clamp(Math.abs(p.speed||0)/18),air=!!p.air,bounce=isBouncePark(p.park),moving=clamp((Math.abs(p.speed||0)-.2)/2);
 const snow=p.park==='snow';const wind=clamp((Math.abs(p.speed||0)+(air?Math.abs(p.vy||0)*.45:0))/20);
 return {roll:{gain:air||bounce||p.grind?0:Math.pow(s,.68)*moving*(snow?.17:.33),freq:snow?360+s*750:420+s*2000,rate:snow?.70+s*.7:.65+s*1.25},wind:{gain:air?wind*(bounce?.022:.046):wind*.095,freq:air?420+wind*510:590+wind*1400,rate:air?.72+wind*.24:.8+wind*.65},turn:{gain:air||bounce?0:Math.abs(clamp(turn,-1,1))*s*moving*(snow?.13:.18),freq:snow?400+s*1100:900+s*1750,rate:1+s*.45},grind:{gain:p.grind?moving*.09:0,freq:1250+s*1400,rate:.9+s*.7}};
}
function quiet(){mix({roll:{gain:0},wind:{gain:0},turn:{gain:0},grind:{gain:0}})}
export function reset(p){last=p?stateOf(p):null;lastMix=0;active=true;quiet()}
export function pause(){active=false;last=null;quiet()}
export function update(p,turn,clock){
 const next=stateOf(p);
 if(!active){last=next;return}
 for(const e of soundEvents(last,next))event(e.name,e);
 last=next;
 if(clock-lastMix>=45){lastMix=clock;mix(movementMix(p,turn))}
}
if(typeof document!=='undefined'){
 for(const name of ['pointerup','click','keydown'])document.addEventListener(name,unlock,{capture:true,passive:true});
 for(const id of ['sound-toggle-menu','sound-toggle-game'])document.getElementById(id)?.addEventListener('click',toggle);
 for(const id of ['sound-volume-menu','sound-volume-game'])document.getElementById(id)?.addEventListener('input',e=>setLevel(Number(e.target.value)/100));
 document.addEventListener('visibilitychange',()=>{setMaster();if(document.hidden)pause();});
 document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&!b.disabled&&!b.id.startsWith('sound-')&&!document.getElementById('menu')?.hidden)event('ui')});
 updateButtons();
}
