// The catalog stays a single, native-scrolling row. Only a small window is mounted.
export const shopRarities=['standard','uncommon','pro','elite','legendary','limited'];
const rank=Object.fromEntries(shopRarities.map((r,i)=>[r,i]));
export function sortShopParts(parts,sort='default'){
 const byTier=(a,b)=>rank[a.rarity]-rank[b.rarity]||b.grams-a.grams||a.price-b.price||a.id.localeCompare(b.id);
 return parts.slice().sort(sort==='light'?(a,b)=>a.grams-b.grams||a.price-b.price||byTier(a,b):sort==='handling'?(a,b)=>a.physicsGrams-b.physicsGrams||a.grams-b.grams||byTier(a,b):sort==='cheap'?(a,b)=>a.price-b.price||byTier(a,b):byTier);
}
export function shopWindow(total,scrollLeft,viewport,stride,overscan=3){
 const first=Math.max(0,Math.min(total-1,Math.floor(Math.max(0,scrollLeft)/stride)));
 const endVisible=Math.min(total,Math.ceil((Math.max(0,scrollLeft)+Math.max(1,viewport))/stride));
 return {first:total?first:0,endVisible,start:Math.max(0,first-overscan),end:Math.min(total,Math.max(first+1,endVisible)+overscan)};
}
