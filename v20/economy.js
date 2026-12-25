import {allStarter} from './catalog.js';
export const githubEdition=location.origin==='https://vovabeaver.github.io';
export const originalUrl='https://vovabeaver.github.io/BeaverScoot-play/';
export const transferUrl='https://beaverscoot-3d-park.grittyotter16384.chatgpt.site/?transfer=github';
const apiUrl=path=>githubEdition?'https://beaverscoot-3d-park.grittyotter16384.chatgpt.site'+path+'?release=20':path;
const hex=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>x.toString(16).padStart(2,'0')).join('');
export const nonce=()=>hex(16);
// Preserve all existing profiles by retaining the original identity key.
const key='beaverscoot-v4-secret',pendingKey='beaverscoot-v4-rewards';
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}},remove=k=>{try{localStorage.removeItem(k)}catch{}};
const stored=get(key),secret=/^[a-f0-9]{64}$/.test(stored||'')?stored:hex(32);
const storageAvailable=set(key,secret)&&get(key)===secret;
const pendingPrefix='beaverscoot-reward-'+secret+'-'; // local only; never shown to other players
const pending=new Map(),validReward=r=>r&&/^[a-f0-9]{32}$/.test(r.nonce||'')&&Number.isInteger(r.points)&&r.points>=1&&r.points<=300;
function storeReward(r){pending.set(r.nonce,r);return set(pendingPrefix+r.nonce,JSON.stringify(r))}
function loadPending(){
 try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k?.startsWith(pendingPrefix)){const r=JSON.parse(get(k)||'null');if(validReward(r))pending.set(r.nonce,r)}}}catch{}
 // Import unfinished v13 rewards before removing the old queue.
 try{const old=JSON.parse(get(pendingKey)||'[]');if(Array.isArray(old)&&old.filter(validReward).map(storeReward).every(Boolean))remove(pendingKey)}catch{}
}
loadPending();
export const economy={account:{tokens:0,equipped:{...allStarter},inventory:{},nickname:null,alias:'Beaver'},rotation:null,listings:[],ready:false,error:'',storageAvailable};
let chain=Promise.resolve(),flushing=false,initializing=false;
const emit=()=>window.dispatchEvent(new Event('economy-change'));
export function request(action,body={}){const run=async()=>{const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);try{const res=await fetch(apiUrl('/api'),{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({secret,action,...body}),keepalive:action==='reward'}),data=await res.json();if(data.account){economy.account=data.account;economy.ready=true}if(data.rotation)economy.rotation=data.rotation;if(data.listings)economy.listings=data.listings;if(!res.ok)throw Error(data.error||'Ошибка сервера');economy.error='';emit();return data}catch(e){economy.error=e.name==='AbortError'?'Нет ответа от сервера. Попробуй ещё раз.':e.message;emit();throw Error(economy.error)}finally{clearTimeout(timeout)}};const job=chain.then(run);chain=job.catch(()=>{});return job}
// The secret is attached only to a same-origin presence request; other players never receive it.
export function sendPresence(state,signal){return fetch(apiUrl('/presence'),{method:'POST',headers:{'Content-Type':'application/json'},signal,body:JSON.stringify({...state,secret})})}
export const wallet=()=>economy.account.tokens;
async function flush(){if(flushing)return;flushing=true;try{loadPending();while(pending.size){const r=pending.values().next().value;await request('reward',r);pending.delete(r.nonce);remove(pendingPrefix+r.nonce)}}catch{}finally{flushing=false}}
export function award(points){while(points>0){const n=Math.min(points,300);storeReward({nonce:nonce(),points:n});points-=n}flush()}
export async function init(){if(initializing||!storageAvailable)return;initializing=true;try{await request('profile');await flush();await request('stock')}catch{}finally{initializing=false}}
// Every reward is saved locally before submission. Unacknowledged rewards are retried
// when the page reopens; server nonces prevent double credit even on close or multi-tab.
function saveOnLeave(){
 loadPending();
 for(const r of [...pending.values()].slice(0,20)){
  fetch(apiUrl('/api'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret,action:'reward',...r}),keepalive:true}).catch(()=>{});
 }
}
window.addEventListener('pagehide',saveOnLeave);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveOnLeave();else{if(economy.ready){request('profile').catch(()=>{});flush()}else init()}});
window.addEventListener('online',()=>{if(economy.ready)flush();else init()});
setInterval(()=>{if(!economy.ready)init();else if(pending.size)flush()},12000);

// Device sign-in keeps the previous account's local access key, rather than
// overwriting it. Keys are never added to links, rendered, or sent to other players.
const profilesKey='beaverscoot-device-profiles-v1',candidateKey='beaverscoot-transfer-candidate-v1';
const validSecret=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
function profiles(){
 try{const rows=JSON.parse(get(profilesKey)||'[]');return Array.isArray(rows)?rows.filter(p=>p&&validSecret(p.secret)&&typeof p.nickname==='string'&&p.nickname.length>0):[]}catch{return []}
}
function saveKnownProfile(access,nickname){
 if(!validSecret(access)||!nickname)return;
 if(!set(profilesKey,JSON.stringify([...profiles().filter(p=>p.secret!==access),{secret:access,nickname}])))throw Error('Не удалось сохранить аккаунт на этом устройстве.');
}
export function otherDeviceProfiles(){
 return profiles().filter(p=>p.secret!==secret).map(p=>({nickname:p.nickname,switchTo:()=>switchDeviceProfile(p.secret)}));
}
function switchDeviceProfile(access){
 if(economy.account.nickname)saveKnownProfile(secret,economy.account.nickname);
 if(!set(key,access)||get(key)!==access)throw Error('Не удалось сохранить вход. Проверь хранилище браузера.');
 location.replace(location.pathname);
}
export async function signInWithCode(value){
 const code=value.trim().toLowerCase().replace(/\s+/g,'');
 if(!/^[a-f0-9]{32}$/.test(code))throw Error('Введи полный код из 32 символов.');
 if(!economy.account.nickname){const result=await request('transfer_claim',{code});await request('stock');return result}
 // An already named account must not be overwritten. Use a separate new
 // session, retain the previous key, and switch only after server confirmation.
 saveKnownProfile(secret,economy.account.nickname);
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code))),b=>b.toString(16).padStart(2,'0')).join('');
 let previous;try{previous=JSON.parse(get(candidateKey)||'null')}catch{}
 const candidate=previous?.digest===digest&&validSecret(previous.secret)?previous.secret:hex(32);
 if(!set(candidateKey,JSON.stringify({digest,secret:candidate})))throw Error('Браузер не может сохранить вход.');
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);
 try{
  const response=await fetch(apiUrl('/api'),{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({secret:candidate,action:'transfer_claim',code})});
  const data=await response.json();
  if(!response.ok||!data.account?.nickname)throw Error(data.error||'Не удалось войти.');
  saveKnownProfile(candidate,data.account.nickname);
  switchDeviceProfile(candidate);remove(candidateKey);
 }catch(e){throw Error(e.name==='AbortError'?'Нет ответа от сервера. Попробуй ещё раз с тем же кодом.':e.message)}
 finally{clearTimeout(timeout)}
}
