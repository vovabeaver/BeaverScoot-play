import {economy,request,init,githubEdition,originalUrl,transferUrl,signInWithCode,otherDeviceProfiles} from './economy.js';
import {checkNickname} from './nickname.js';
const $=id=>document.getElementById(id);
const gate=$('profile-gate'),form=$('nickname-form'),input=$('nickname-input'),status=$('profile-status'),retry=$('profile-retry'),error=$('nickname-error'),submit=$('nickname-submit');
let claiming=false,formShown=false,sourceMode=new URLSearchParams(location.search).get('transfer')==='github';
const source=$('export-profile'),importPanel=$('import-profile');
$('transfer-test-link').href=transferUrl;$('transfer-test-link').hidden=!githubEdition;$('transfer-original-link').href=originalUrl;$('transfer-original-link').hidden=githubEdition;
function transferError(id,text=''){const el=$(id);el.textContent=text;el.hidden=!text}

const suffix=()=>form.querySelector('input[name=suffix]:checked')?.value==='yes';
function setError(text=''){error.hidden=!text;error.textContent=text;input.setAttribute('aria-invalid',text?'true':'false')}
function updatePreview(){const name=checkNickname(input.value,suffix());$('nickname-preview').textContent=name.nickname||'Твой ник';setError()}
function renderDeviceProfiles(){
 const rows=otherDeviceProfiles(),panel=$('device-profiles'),list=$('device-profile-list');
 panel.hidden=!rows.length;list.replaceChildren();
 for(const row of rows){const btn=document.createElement('button');btn.type='button';btn.className='secondary';btn.textContent=row.nickname;btn.onclick=()=>{try{row.switchTo()}catch(e){transferError('transfer-import-error',e.message)}};list.append(btn)}
}
function openProfile(){
 if(!economy.account.nickname)return;sourceMode=true;
 $('transfer-code-box').hidden=true;$('transfer-code').value='';$('transfer-copy').textContent='Копировать код';
 transferError('transfer-export-error');transferError('transfer-import-error');importPanel.open=false;
 renderProfile();
}
$('nav-nickname').onclick=openProfile;
function renderProfile(){
 if(economy.ready&&economy.account.nickname&&sourceMode){
  gate.hidden=false;$('menu').inert=true;form.hidden=true;status.hidden=true;retry.hidden=true;importPanel.hidden=false;source.hidden=false;$('profile-title').textContent='Твой аккаунт';$('current-profile-name').textContent=economy.account.nickname;$('transfer-cancel').hidden=false;renderDeviceProfiles();return;
 }
 source.hidden=true;importPanel.hidden=true;$('device-profiles').hidden=true;$('transfer-cancel').hidden=true;$('profile-title').textContent='Твой профиль';
 if(economy.ready&&economy.account.nickname){
  gate.hidden=true;$('menu').inert=false;formShown=false;
  $('nav-nickname').textContent=economy.account.nickname;$('nav-nickname').hidden=false;
  $('game-nickname').textContent=economy.account.nickname;
  return;
 }
 gate.hidden=false;$('menu').inert=true;
 if(!economy.storageAvailable){status.hidden=false;status.textContent='Браузер не сохраняет данные сайта. Чтобы прогресс не потерялся, открой игру в обычном браузере с доступным хранилищем.';retry.hidden=true;form.hidden=true;return}
 if(!economy.ready){status.hidden=false;status.textContent=economy.error?'Не удалось подключиться. Твой прогресс остаётся на сервере.':'Загружаем твой прогресс…';retry.hidden=!economy.error;form.hidden=true;return}
 status.hidden=true;retry.hidden=true;form.hidden=false;importPanel.hidden=false;
 if(!formShown){formShown=true;updatePreview()}
}
retry.onclick=()=>{status.textContent='Подключаемся…';retry.hidden=true;init()};
input.addEventListener('input',updatePreview);form.addEventListener('change',updatePreview);
form.onsubmit=async e=>{
 e.preventDefault();if(claiming)return;const result=checkNickname(input.value,suffix());
 if(result.error){setError(result.error);input.focus();return}
 claiming=true;submit.disabled=true;submit.textContent='Сохраняем…';setError();
 try{await request('nickname',{nickname:input.value,appendBeaver:suffix()})}
 catch(e){if(!economy.account.nickname){setError(e.message);input.focus()}}
 finally{claiming=false;submit.disabled=false;submit.textContent='Сохранить ник и играть'}
};
$('transfer-cancel').onclick=()=>{sourceMode=false;$('transfer-code').value='';$('transfer-code-box').hidden=true;if(new URLSearchParams(location.search).has('transfer'))history.replaceState(null,'',location.pathname);renderProfile()};
$('transfer-generate').onclick=async()=>{const btn=$('transfer-generate');btn.disabled=true;transferError('transfer-export-error');$('transfer-code-box').hidden=true;try{const data=await request('transfer_create');$('transfer-code').value=data.code;$('transfer-code-box').hidden=false}catch(e){transferError('transfer-export-error',e.message)}finally{btn.disabled=false}};
$('transfer-copy').onclick=async()=>{const code=$('transfer-code');try{await navigator.clipboard.writeText(code.value);$('transfer-copy').textContent='Скопировано'}catch{code.focus();code.select()}};
$('transfer-import-form').onsubmit=async e=>{e.preventDefault();const btn=$('transfer-import-button');if(btn.disabled)return;btn.disabled=true;transferError('transfer-import-error');try{await signInWithCode($('transfer-input').value);$('transfer-input').value=''}catch(e){transferError('transfer-import-error',e.message)}finally{btn.disabled=false}};
window.addEventListener('economy-change',renderProfile);
renderProfile();
