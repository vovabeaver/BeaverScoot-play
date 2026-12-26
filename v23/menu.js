import './profile.js';
import {drawParkThumbnail} from './render.js';
import {sortShopParts,shopWindow,shopRarities} from './shop-layout.js';
import {upgradeImpact} from './world.js';
import {event as soundEvent} from './sound.js';
import {economy,request,init,nonce,githubEdition} from './economy.js';
import {catalog,byId,slots,starter,mass,handlingAgility,rarityLabels,weightDelta,STOCK_PER_CATEGORY,trampSlots,trampStarter,allStarter,trampMass,TRAMP_STOCK_PER_CATEGORY,snowSlots,snowMass,snowAgility,SNOW_STOCK_PER_CATEGORY} from './catalog.js';
import {renderPart,renderScooter,renderTrampolineScooter,renderSnowScooter} from './parts-art.js';
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id),names={deck:'Деки',bar:'Рули',fork:'Вилки',wheels:'Колёса',clamp:'Хомуты',grips:'Грипсы','tramp-deck':'Батутные деки','tramp-bar':'Батутные рули','snow-deck':'Снежные деки','snow-bar':'Снежные рули','snow-ski':'Лыжи','snow-fork':'Снежные вилки'},options=(items,placeholder='')=> (placeholder?'<option value="">'+placeholder+'</option>':'')+items.map(p=>'<option value="'+p.id+'">'+(trampSlots.includes(p.slot)?'Bounce · ':snowSlots.includes(p.slot)?'Snow · ':'')+p.brand+' · '+p.name+'</option>').join('');
if(githubEdition)document.getElementById('edition-label').textContent='Основная версия · Beaver Token — игровые монеты без денежной стоимости';
let build='street',page='main',category='deck',busy=false,refreshing=false,messageTimer,offset=0,lastSync=0,shopMode='stock',query='',brand='',rarity='',sort='default',shopSignature='',shopReset=true;
const account=()=>economy.account,available=id=>(account().inventory[id]||0)-(Object.values(account().equipped).includes(id)?1:0);
function message(text,error=false){const el=$('menu-message');el.textContent=text;el.hidden=false;el.classList.toggle('bad',error);clearTimeout(messageTimer);messageTimer=setTimeout(()=>el.hidden=true,4200)}
async function action(name,body={},success){if(busy)return;busy=true;render();try{await request(name,body);if(name==='buy')soundEvent('purchase');else if(name==='equip')soundEvent('equip');else if(name==='list'||name==='accept'||name==='cancel')soundEvent('trade');if(success)message(success)}catch(e){message(e.message,true);if(name==='buy')request('stock').catch(()=>{})}finally{busy=false;render()}}
const viewSlots=()=>build==='trampoline'?trampSlots:build==='snow'?snowSlots:slots;
const viewParts=(a,ss)=>Object.fromEntries(ss.map(s=>[s,byId[a.equipped[s]]||byId[allStarter[s]]]));
function updateBrands(){const brands=[...new Set(catalog.filter(p=>viewSlots().includes(p.slot)).map(p=>p.brand))].sort();$('shop-brand').innerHTML='<option value="">Все бренды</option>'+brands.map(b=>'<option>'+b.replaceAll('&','&amp;')+'</option>').join('');}
function setBuild(next){if(!['street','trampoline','snow'].includes(next)||build===next)return;build=next;category=viewSlots()[0];query=brand=rarity='';$('shop-search').value='';$('shop-rarity').value='';shopReset=true;updateBrands();shopSignature='';}
let previewsReady=false;
function prepareParkPreviews(){if(previewsReady)return;previewsReady=true;for(const [id,park] of [['preview-summit','summit'],['preview-harbor','harbor'],['preview-canyon','canyon'],['preview-street','street'],['preview-bounce','trampoline'],['preview-bounce-flow','bounce-flow'],['preview-bounce-orbit','bounce-orbit'],['preview-snow','snow']])if($(id))drawParkThumbnail($(id),park)}
function show(next){page=next;$('game').inert=true;$('menu').hidden=false;document.querySelectorAll('.page').forEach(el=>el.hidden=el.id!=='page-'+page);document.querySelectorAll('.menu-nav nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));$('menu').scrollTop=0;render();if(page==='parks')prepareParkPreviews();if(page==='shop')request('stock').catch(e=>message(e.message,true));if(page==='trade')request('market').catch(e=>message(e.message,true))}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.build)setBuild(b.dataset.build);if(b.dataset.page)show(b.dataset.page);else if(b.dataset.build)render();if(b.hasAttribute('data-enter')){$('game').inert=false;$('menu').hidden=true;window.dispatchEvent(new CustomEvent('park-enter',{detail:b.dataset.enter||'street'}))}if(b.dataset.cat){category=b.dataset.cat;shopReset=true;render()}if(b.dataset.buy)action('buy',{part:b.dataset.buy,price:byId[b.dataset.buy].price,cycle:economy.rotation.id,nonce:nonce()},'Куплено! Установи деталь в гараже.');if(b.dataset.equip)action('equip',{part:b.dataset.equip},'Сборка обновлена');if(b.dataset.cancel)action('cancel',{listing:b.dataset.cancel},'Предложение отменено');if(b.dataset.accept){const l=economy.listings.find(x=>x.id===b.dataset.accept);if(l&&confirm('Получить '+byId[l.part].name+' за '+(l.want?byId[l.want].name:l.price+' BT')+'?'))action('accept',{listing:l.id},'Сделка завершена')}});
window.addEventListener('park-exit',()=>show('main'));window.addEventListener('economy-change',render);
const weightText=n=>n===0?'0 г':(n>0?'+':'−')+Math.abs(n)+' г';
const weightClass=n=>n<0?'lighter':n>0?'heavier':'same';
const weightHTML=(p,equipped)=>{const d=weightDelta(p,equipped);return '<div class="weight-compare '+weightClass(d)+'"><strong>'+weightText(d)+'</strong><span>к весу самоката</span></div>'};
const effectText=value=>Math.abs(value)<1e-8?'0%':(value>0?'+':'−')+(Math.abs(value)<.01?'&lt;0.01':Math.abs(value).toFixed(Math.abs(value)<10?2:1))+'%';
const impactHTML=(p,equipped)=>{const a=upgradeImpact(p,equipped),cls=v=>v>1e-8?'lighter':v<-1e-8?'heavier':'same';return '<div class="part-impact"><span class="'+cls(a.rotation)+'">Вращение '+effectText(a.rotation)+'</span><span class="'+cls(a.jump)+'">Прыжок '+effectText(a.jump)+'</span></div>'};
const partHTML=(p,extra,button)=>'<article class="item rarity-'+p.rarity+(p.art?' beaver-art':'')+'"><div class="item-art"><span class="rarity">'+rarityLabels[p.rarity]+'</span><canvas data-part="'+p.id+'" width="300" height="180"></canvas></div><div class="item-body"><small>'+p.brand+(p.sealSeries?' · Seal Collection':p.art?' · Beaver Art':p.gameEdition?' · Game Lab':'')+(p.progressionSeries?' · NEW SERIES':p.lightSeries?' · ULTRALIGHT':'')+'</small><h3>'+p.name+'</h3><div class="item-meta"><span>'+p.grams+' г</span>'+extra+'</div>'+weightHTML(p,account().equipped)+impactHTML(p,account().equipped)+button+'</div></article>';
const artCache=new Map();
function paint(root){root.querySelectorAll('canvas[data-part]').forEach(c=>{const key=c.dataset.part+'|'+c.width+'|'+c.height;let art=artCache.get(key);if(!art){art=document.createElement('canvas');art.width=c.width;art.height=c.height;renderPart(art,byId[c.dataset.part]);artCache.set(key,art);if(artCache.size>100)artCache.delete(artCache.keys().next().value)}c.getContext('2d').drawImage(art,0,0)})}
const scroller=$('shop-scroll'),track=$('shop-items'),slider=$('shop-position-slider'),rail=$('tier-rail');
let shopItems=[],cardHTML=null,cardWidth=240,stride=253,lastViewport=0,shopFrame=0,shopNodes=new Map(),drag=null,suppressClick=false;
function sizeTrack(){
 const width=scroller.clientWidth||300;lastViewport=width;
 cardWidth=width<570?Math.max(210,Math.min(240,Math.round(width*.70))):Math.max(222,Math.min(254,Math.floor(width/4.55)));
 stride=cardWidth+13;track.style.width=shopItems.length?Math.max(0,shopItems.length*stride-13)+'px':'100%';
 track.style.setProperty('--shop-card-width',cardWidth+'px');
}
function setShopItems(items,card,empty){
 const previousIndex=Math.floor(scroller.scrollLeft/stride),previousId=shopItems[previousIndex]?.id,previousOffset=scroller.scrollLeft-previousIndex*stride;
 shopItems=items;cardHTML=card;sizeTrack();shopNodes.clear();track.replaceChildren();
 const index=items.findIndex(p=>p.id===previousId);
 scroller.scrollLeft=shopReset?0:Math.max(0,(index>=0?index:previousIndex)*stride+previousOffset);shopReset=false;
 scroller.classList.toggle('empty-shop',!items.length);
 $('shop-scroll-head').hidden=!items.length;$('shop-scroll-control').hidden=!items.length;slider.disabled=items.length<2;
 const tierOrdered=sort==='default'||sort==='rare';
 rail.hidden=!tierOrdered;rail.innerHTML=tierOrdered?shopRarities.filter(r=>items.some(p=>p.rarity===r)).map(r=>'<button class="tier-link tier-'+r+'" data-tier="'+r+'" title="Перейти к '+rarityLabels[r]+'">'+rarityLabels[r]+'</button>').join(''):'';
 if(!items.length){const p=document.createElement('p');p.className='empty-state';p.textContent=empty;track.append(p);return}
 renderShopWindow();
}
function renderShopWindow(){
 if(!shopItems.length||page!=='shop'||$('menu').hidden)return;
 const viewport=scroller.clientWidth||lastViewport||300;
 const max=Math.max(0,scroller.scrollWidth-viewport),x=Math.max(0,Math.min(max,scroller.scrollLeft));
 const {first,endVisible,start,end}=shopWindow(shopItems.length,x,viewport,stride);
 for(const [i,node] of shopNodes)if(i<start||i>=end){node.remove();shopNodes.delete(i)}
 for(let i=start;i<end;i++)if(!shopNodes.has(i)){
  const node=document.createElement('div');node.className='shop-cell';node.style.left=i*stride+'px';node.innerHTML=cardHTML(shopItems[i]);track.append(node);shopNodes.set(i,node);paint(node);
 }
 const firstPart=shopItems[first];$('shop-position').textContent=(rarityLabels[firstPart.rarity]||'')+' · '+(first+1)+'–'+Math.max(first+1,endVisible)+' / '+shopItems.length;
 slider.max=String(Math.round(max));slider.value=String(Math.round(x));slider.disabled=max<1;
 slider.setAttribute('aria-valuetext',rarityLabels[firstPart.rarity]+' · '+(first+1)+' из '+shopItems.length);
 rail.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.tier===firstPart.rarity));
}
function scheduleShopWindow(){if(!shopFrame)shopFrame=requestAnimationFrame(()=>{shopFrame=0;renderShopWindow()})}
scroller.addEventListener('scroll',scheduleShopWindow,{passive:true});
slider.addEventListener('input',()=>{scroller.scrollLeft=Number(slider.value);scheduleShopWindow()});
rail.addEventListener('click',e=>{const b=e.target.closest('[data-tier]');if(!b)return;const i=shopItems.findIndex(p=>p.rarity===b.dataset.tier);if(i>=0){scroller.scrollLeft=i*stride;scheduleShopWindow()}});
scroller.addEventListener('keydown',e=>{if(e.target!==scroller)return;let x=scroller.scrollLeft;if(e.key==='ArrowRight')x+=stride;else if(e.key==='ArrowLeft')x-=stride;else if(e.key==='PageDown')x+=scroller.clientWidth;else if(e.key==='PageUp')x-=scroller.clientWidth;else if(e.key==='Home')x=0;else if(e.key==='End')x=scroller.scrollWidth;else return;e.preventDefault();scroller.scrollLeft=x;scheduleShopWindow()});
scroller.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('button,input,select'))return;drag={id:e.pointerId,x:e.clientX,scroll:scroller.scrollLeft,moved:false};suppressClick=false});
scroller.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)<6)return;if(!drag.moved){drag.moved=true;scroller.setPointerCapture(e.pointerId);scroller.classList.add('dragging')}scroller.scrollLeft=drag.scroll-dx;e.preventDefault();scheduleShopWindow()});
function endDrag(e){if(!drag||e.pointerId!==drag.id)return;suppressClick=drag.moved;drag=null;scroller.classList.remove('dragging');if(suppressClick)setTimeout(()=>{suppressClick=false},0)}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])scroller.addEventListener(ev,endDrag);
scroller.addEventListener('pointerleave',()=>{if(drag&&!drag.moved)drag=null});
scroller.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation()}},true);
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(page==='shop'&&!$('menu').hidden&&scroller.clientWidth&&Math.abs(scroller.clientWidth-lastViewport)>2){const i=scroller.scrollLeft/stride;sizeTrack();for(const [index,node] of shopNodes)node.style.left=index*stride+'px';scroller.scrollLeft=i*stride;scheduleShopWindow()}}).observe(scroller);
function render(){
 if($('menu').hidden)return;
 const a=account(),bounce=build==='trampoline',snow=build==='snow',grams=(bounce?trampMass:snow?snowMass:mass)(a.equipped),kg=(grams/1000).toFixed(3).replace(/0+$/,'').replace(/\.$/,''),parts=viewParts(a,viewSlots());
 $('menu-tokens').textContent=a.tokens.toLocaleString('ru-RU');$('profile-alias').textContent=a.alias;$('hero-mass').textContent=(mass(a.equipped)/1000).toFixed(2)+' кг';$('bounce-hero-mass').textContent=(trampMass(a.equipped)/1000).toFixed(3).replace(/0+$/,'').replace(/\.$/,'')+' кг';$('snow-hero-mass').textContent=(snowMass(a.equipped)/1000).toFixed(2)+' кг';if(page==='main'){renderSnowScooter($('snow-hero'),viewParts(a,snowSlots));renderScooter($('hero-scooter'),viewParts(a,slots));renderTrampolineScooter($('bounce-hero'),viewParts(a,trampSlots))}
 document.querySelectorAll('.build-switch button').forEach(b=>b.classList.toggle('active',b.dataset.build===build));$('catalog-count').textContent=catalog.filter(p=>viewSlots().includes(p.slot)&&p.rarity!=='starter').length;
 if(page==='shop') {
 const r=economy.rotation,signature=JSON.stringify([build,category,shopMode,query,brand,rarity,sort,a.tokens,a.equipped,busy,r?.id,r?.stock]);
 if(signature!==shopSignature||shopReset){
 shopSignature=signature;
 $('stock-mode').classList.toggle('active',shopMode==='stock');$('catalog-mode').classList.toggle('active',shopMode==='catalog');
 const activeStock=(bounce?r?.trampItems:snow?r?.snowItems:r?.items)||[],pool=shopMode==='stock'?activeStock.map(id=>byId[id]).filter(Boolean):catalog.filter(p=>p.rarity!=='starter'&&viewSlots().includes(p.slot));
 const search=p=>(!brand||p.brand===brand)&&(!rarity||(rarity==='art'?!!p.art:p.rarity===rarity))&&(!query||(p.brand+' '+p.name+' '+rarityLabels[p.rarity]+(p.sealSeries?' Seal Collection Тюлени':p.art?' Beaver Art':'')).toLowerCase().includes(query));
 $('shop-tabs').innerHTML=viewSlots().map(s=>'<button data-cat="'+s+'" class="'+(s===category?'active':'')+'">'+names[s]+' <span>'+pool.filter(p=>p.slot===s&&search(p)).length+'</span></button>').join('');
 const items=sortShopParts(pool.filter(p=>p.slot===category&&search(p)),sort);
 const installed=parts[category];$('shop-equipped').textContent='Установлено: '+installed.name+' · '+installed.grams+' г';
 $('shop-result-count').textContent=items.length+' '+(shopMode==='stock'?'предложений · '+items.filter(p=>r?.stock[p.id]>0).length+' в наличии':'позиций в каталоге');
 const card=p=>{const listed=activeStock.includes(p.id),n=r?.stock[p.id]||0,delta=weightDelta(p,a.equipped),label=!listed?'Не в стоке':!n?(r?.capacity[p.id]===0?'Нет в поставке':'Распродано'):a.tokens<p.price?'Не хватает BT':'Купить';return partHTML(p,'<span class="'+(n?'':'empty')+'">'+(listed?n+' в наличии':'0 в наличии')+'</span>','<div class="result-mass">Итог: '+((grams+delta)/1000).toFixed(3).replace(/0+$/,'').replace(/\.$/,'')+' кг</div><button class="buy" data-buy="'+p.id+'" '+((!n||a.tokens<p.price||busy)?'disabled':'')+'><span>'+label+'</span><b>'+p.price+' BT</b></button>')};
 setShopItems(items,card,!r&&shopMode==='stock'?'Загружаем сток…':'Ничего не найдено. Измени поиск или открой другую категорию.');

 }
 }
 if(page==='garage'){(bounce?renderTrampolineScooter:snow?renderSnowScooter:renderScooter)($('garage-scooter'),parts);$('garage-mass').textContent=kg+' кг';$('agility-bar').style.width=(snow?snowAgility(a.equipped):handlingAgility(a.equipped,bounce))+'%';$('agility-text').textContent='Лёгкость вращения · '+(snow?snowAgility(a.equipped):handlingAgility(a.equipped,bounce))+'%';$('garage-items').innerHTML=viewSlots().map(s=>'<div class="gear-row"><div><span class="eyebrow">'+names[s]+'</span><b>'+parts[s].name+'</b><small>'+parts[s].grams+' г · установлено</small></div><div class="gear-options">'+[byId[allStarter[s]],...catalog.filter(p=>p.slot===s&&p.rarity!=='starter'&&a.inventory[p.id]>0)].map(p=>'<button class="gear-option '+(a.equipped[s]===p.id?'selected':'')+'" data-equip="'+p.id+'" '+(a.equipped[s]===p.id||busy?'disabled':'')+'><canvas data-part="'+p.id+'" width="130" height="85"></canvas><span>'+p.name+'</span><small>'+p.grams+' г'+(p.rarity==='starter'?'':' · ×'+a.inventory[p.id])+'</small><small class="'+weightClass(weightDelta(p,a.equipped))+'">'+weightText(weightDelta(p,a.equipped))+'</small></button>').join('')+'</div></div>').join('');paint($('garage-items'))}
 if(page==='trade'){
 const sel=$('trade-part'),previous=sel.value,free=catalog.filter(p=>available(p.id)>0);sel.innerHTML=options(free,free.length?'Выбери деталь':'Нет свободных деталей');if(free.some(p=>p.id===previous))sel.value=previous;$('list-button').disabled=!free.length||busy;
 const listings=economy.listings;$('trade-items').innerHTML=listings.length?listings.map(l=>{const p=byId[l.part],w=l.want&&byId[l.want];if(!p)return '';return '<article class="trade-row"><canvas data-part="'+p.id+'" width="125" height="85"></canvas><div><small>'+escapeHTML(l.seller)+'</small><b>'+p.brand+' · '+p.name+'</b><span>'+p.grams+' г · '+rarityLabels[p.rarity]+'</span><span class="'+weightClass(weightDelta(p,a.equipped))+'">'+weightText(weightDelta(p,a.equipped))+' к весу</span></div><div class="trade-arrow">⇄</div><div class="trade-give">'+(w?w.brand+' · '+w.name:l.price+' BT')+'</div><button class="secondary" '+(l.mine?'data-cancel':'data-accept')+'="'+l.id+'" '+(busy||(!l.mine&&(w?available(w.id)<=0:a.tokens<l.price))?'disabled':'')+'>'+(l.mine?'Отменить':'Принять')+'</button></article>'}).join(''):'<p class="empty-state">Пока нет предложений. Купи запчасть и выставь её, чтобы другой игрок смог обменяться.</p>';paint($('trade-items'))}
}
$('trade-want').innerHTML=options(catalog.filter(p=>p.rarity!=='starter'),'Выбери деталь');
$('trade-type').onchange=()=>{const swap=$('trade-type').value==='swap';$('trade-want-label').hidden=!swap;$('trade-price-label').hidden=swap;$('trade-price').required=!swap;$('trade-want').required=swap};
$('trade-form').onsubmit=e=>{e.preventDefault();const p=$('trade-part').value,w=$('trade-want').value;action('list',{part:p,nonce:nonce(),...($('trade-type').value==='swap'?{want:w}:{price:Number($('trade-price').value)})},'Предложение опубликовано')};$('refresh-market').onclick=()=>request('market').catch(e=>message(e.message,true));
function tick(){const r=economy.rotation;if(!r)return;const now=Date.now()+offset,left=Math.max(0,Math.ceil((r.endsAt-now)/1000));$('stock-timer').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(!left&&!refreshing&&!$('menu').hidden){refreshing=true;request('stock').catch(()=>{}).finally(()=>{refreshing=false})}}
window.addEventListener('economy-change',()=>{if(economy.rotation&&economy.rotation.serverTime!==lastSync){lastSync=economy.rotation.serverTime;offset=lastSync-Date.now()}tick()});setInterval(tick,1000);setInterval(()=>{if(page==='trade'&&!$('menu').hidden&&!busy)request('market').catch(()=>{})},10000);setInterval(()=>{if(page==='shop'&&!$('menu').hidden&&!busy)request('stock').catch(()=>{})},12000);
$('game').inert=true;$('catalog-count').textContent=catalog.filter(p=>p.rarity!=='starter').length;$('home-stock-count').textContent=STOCK_PER_CATEGORY*slots.length+TRAMP_STOCK_PER_CATEGORY*trampSlots.length+SNOW_STOCK_PER_CATEGORY*snowSlots.length;
$('stock-mode').onclick=()=>{shopMode='stock';shopReset=true;render()};$('catalog-mode').onclick=()=>{shopMode='catalog';shopReset=true;render()};
let searchTimeout;$('shop-search').oninput=e=>{clearTimeout(searchTimeout);searchTimeout=setTimeout(()=>{query=e.target.value.trim().toLowerCase();shopReset=true;render()},160)};
updateBrands();$('shop-brand').onchange=e=>{brand=e.target.value;shopReset=true;render()};
$('shop-rarity').onchange=e=>{rarity=e.target.value;shopReset=true;render()};
$('shop-sort').onchange=e=>{sort=e.target.value;shopReset=true;render()};

render();init();
