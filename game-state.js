import {catalog,byId,slots,starter,shopRotation} from './catalog.js?v=3';
import {analyzeGesture,scooterStats} from './engine.js?v=3';
const fail=message=>{throw new Error(message);};
const uuid=()=>globalThis.crypto.randomUUID();
const invItem=part=>({uid:uuid(),part});
export const freshDB=()=>({profiles:{},listings:[],offers:[],stock:{},rotationId:null});
export function syncShop(db,now=Date.now()){
 const rotation=shopRotation(now);
 if(db.rotationId!==rotation.id){
  db.rotationId=rotation.id;
  db.stock={...rotation.capacity};
 }else{
  // Preserve purchases and inventory on reload; fill missing entries only for a schema migration.
  for(const id of rotation.items)if(!Object.hasOwn(db.stock,id))db.stock[id]=rotation.capacity[id];
 }
 return rotation;
}
const counts=p=>p.inventory.length;
const equippedParts=p=>Object.fromEntries(slots.map(s=>[s,p.inventory.find(x=>x.uid===p.equipped[s])?.part||starter[s]]));
const stats=p=>scooterStats(equippedParts(p));
const free=(p,id)=>p.inventory.find(x=>x.uid===id&&!Object.values(p.equipped).includes(id)&&byId[x.part].rarity!=='starter');
const take=(p,item)=>p.inventory=p.inventory.filter(x=>x.uid!==item.uid);
const transfer=(p,item)=>p.inventory.push(item);
const priceOK=v=>Number.isSafeInteger(v)&&v>=1&&v<=100000;
export function createProfile(db){
 const token=uuid()+uuid(), code=uuid().slice(0,8).toUpperCase(),inventory=slots.map(s=>invItem(starter[s]));
 const p={code,name:'Rider '+code.slice(0,4),tokens:0,totalEarned:0,landed:0,best:0,inventory,equipped:Object.fromEntries(slots.map((s,i)=>[s,inventory[i].uid])),run:null};
 db.profiles[token]=p;return token;
}
const profileByCode=(db,code)=>Object.values(db.profiles).find(p=>p.code===code);
export function snapshot(db,p,now=Date.now()){const rotation=syncShop(db,now);return {rotation,profile:{code:p.code,name:p.name,tokens:p.tokens,totalEarned:p.totalEarned,landed:p.landed,best:p.best,inventory:p.inventory,equipped:p.equipped,stats:stats(p)},stock:db.stock,listings:db.listings.map(l=>({...l,sellerName:profileByCode(db,l.seller)?.name||'Rider'})),offers:db.offers.filter(o=>o.from===p.code||o.to===p.code),players:Object.values(db.profiles).filter(o=>o.code!==p.code).map(o=>({code:o.code,name:o.name,parts:o.inventory.filter(i=>free(o,i.uid)).map(i=>({...i}))}))};}
export function act(db,token,action,body={},now=Date.now()){
 const rotation=syncShop(db,now);
 const p=db.profiles[token];if(!p)fail('Session expired. Reload to create a rider.');
 let result={};
 if(p.run&&now-p.run.at>p.run.duration+15000)p.run=null;
 const owned=uid=>p.inventory.find(i=>i.uid===uid);
 const available=uid=>free(p,uid)||fail('Unequip this part first. Starter parts cannot be traded.');
 switch(action){
 case 'state':break;
 case 'buy':{
  const part=byId[body.part];if(!part||!part.price)fail('Part not available.');if(body.rotationId!==undefined&&body.rotationId!==rotation.id)fail('Shop refreshed. Choose the part again.');if(!rotation.items.includes(part.id))fail('Not in the current rotation.');if(db.stock[part.id]<=0)fail('Sold out until a future rotation.');if(p.tokens<part.price)fail('Not enough Beaver Token.');if(counts(p)>=150)fail('Inventory full.');db.stock[part.id]--;
  p.tokens-=part.price;const item=invItem(part.id);transfer(p,item);result.item=item;break;
 }
 case 'equip':{const item=owned(body.uid);if(!item)fail('Part not owned.');if(p.run)fail('Finish or stop your current run first.');p.equipped[byId[item.part].slot]=item.uid;break;}
 case 'sell':{const item=available(body.uid);take(p,item);const reward=Math.floor(byId[item.part].price*.5);p.tokens+=reward;result.reward=reward;break;}
 case 'list':{const item=available(body.uid);if(!priceOK(body.price))fail('Choose a price from 1 to 100,000 BT.');if(db.listings.filter(l=>l.seller===p.code).length>=30)fail('Listing limit reached.');take(p,item);db.listings.push({id:uuid(),seller:p.code,item,price:body.price});break;}
 case 'cancel-listing':{const l=db.listings.find(l=>l.id===body.id&&l.seller===p.code);if(!l)fail('Listing not found.');transfer(p,l.item);db.listings=db.listings.filter(x=>x.id!==l.id);break;}
 case 'buy-listing':{const l=db.listings.find(l=>l.id===body.id);if(!l)fail('Listing no longer available.');if(l.seller===p.code)fail('This is your own listing.');if(p.tokens<l.price)fail('Not enough Beaver Token.');if(counts(p)>=150)fail('Inventory full.');const seller=profileByCode(db,l.seller);if(!seller)fail('Seller unavailable.');p.tokens-=l.price;seller.tokens+=l.price;transfer(p,l.item);db.listings=db.listings.filter(x=>x.id!==l.id);break;}
 case 'offer':{const target=profileByCode(db,body.target);if(!target||target===p)fail('Choose another rider.');const give=available(body.give),want=free(target,body.want);if(!want)fail('That part is no longer available.');if(db.offers.filter(o=>o.from===p.code).length>=15)fail('Offer limit reached.');take(p,give);db.offers.push({id:uuid(),from:p.code,to:target.code,give,want:{...want},fromName:p.name,toName:target.name});break;}
 case 'accept':{const o=db.offers.find(o=>o.id===body.id&&o.to===p.code);if(!o)fail('Offer not found.');const wanted=available(o.want.uid),sender=profileByCode(db,o.from);if(!sender)fail('Rider unavailable.');if(counts(sender)>=150||counts(p)>=150)fail('Inventory full.');take(p,wanted);transfer(sender,wanted);transfer(p,o.give);db.offers=db.offers.filter(x=>x.id!==o.id);break;}
 case 'decline':{const o=db.offers.find(o=>o.id===body.id&&(o.from===p.code||o.to===p.code));if(!o)fail('Offer not found.');const sender=profileByCode(db,o.from);if(sender)transfer(sender,o.give);db.offers=db.offers.filter(x=>x.id!==o.id);break;}
 case 'start-run':{if(p.run&&now-p.run.at<stats(p).airtime+3500)fail('Previous run still active.');const s=stats(p);p.run={id:uuid(),at:now,grams:s.grams,duration:s.airtime};result.run={id:p.run.id,duration:p.run.duration,grams:p.run.grams};break;}
 case 'cancel-run':p.run=null;break;
 case 'finish-run':{
  const run=p.run;if(!run||body.id!==run.id)fail('Run expired.');if(now-run.at<run.duration-150)fail('Land before collecting tokens.');if(now-run.at>run.duration+15000){p.run=null;fail('Run expired.');}
  p.run=null;const scored=analyzeGesture(body.points,run.grams,run.duration);p.tokens+=scored.reward;p.totalEarned+=scored.reward;if(scored.reward){p.landed+=scored.moves.reduce((n,m)=>n+m.count,0);p.best=Math.max(p.best,scored.points);}result.scored=scored;break;
 }
 default:fail('Unknown action.');
 }
 return {...snapshot(db,p,now),...result};
}
