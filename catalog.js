// Actual model names; every mass, price, rarity and performance stat below is a GAME value,
// not a technical specification or a claim of manufacturer affiliation.
export const slots = ['deck', 'bar', 'fork', 'wheels', 'clamp', 'grips'];
export const labels = {deck:'Deck',bar:'Handlebar',fork:'Fork',wheels:'Wheel set',clamp:'Clamp',grips:'Grips'};
const item = (id,slot,brand,name,grams,price,color,rarity='standard',stock=null) => ({id,slot,brand,name,grams,price,color,rarity,stock});
export const catalog = [
 item('base-deck','deck','Beaver Workshop','Stock steel deck',1900,0,'#7c8290','starter'),
 item('base-bar','bar','Beaver Workshop','Stock steel T-bar',1250,0,'#808894','starter'),
 item('base-fork','fork','Beaver Workshop','Stock fork',550,0,'#929ca7','starter'),
 item('base-wheels','wheels','Beaver Workshop','Stock wheel set',700,0,'#6f7781','starter'),
 item('base-clamp','clamp','Beaver Workshop','Stock clamp',260,0,'#7e8795','starter'),
 item('base-grips','grips','Beaver Workshop','Stock rubber grips',140,0,'#363d46','starter'),
 item('vulcain','deck','Ethic DTC','Vulcain V2',1430,85,'#a9b5c3'),
 item('pandora','deck','Ethic DTC','Pandora',1300,145,'#d4c0a2'),
 item('erawan','deck','Ethic DTC','Erawan V2',1160,210,'#65c7e9','pro'),
 item('pandemonium','deck','Ethic DTC','Pandemonium V2',930,400,'#d1e0e8','elite'),
 item('lindworm','deck','Ethic DTC','Lindworm V4',1370,160,'#c2b9ba','pro'),
 item('invictus-deck','deck','Root Industries','Invictus V2',1200,190,'#9b95e7','pro'),
 item('trianon','bar','Ethic DTC','Trianon',1030,65,'#a9abae'),
 item('dynasty','bar','Ethic DTC','Dynasty',940,100,'#b3c5a5'),
 item('almasty','bar','Ethic DTC','Almasty',860,155,'#e1b385','pro'),
 item('dryade','bar','Ethic DTC','Dryade',680,240,'#c2d7e2','pro'),
 item('deildegast','bar','Ethic DTC','Deildegast',840,180,'#d5a5ab','pro'),
 item('chromo','bar','Root Industries','ChromoLite T-Bar',980,110,'#9eacbd'),
 item('air-ti','bar','Root Industries','AIR Titanium S-Bar',550,430,'#d2d7de','elite'),
 item('invictus-ti','bar','Root Industries','Invictus Titanium Y-Bar',600,365,'#bfc9cf','elite'),
 item('legion','fork','Ethic DTC','Legion V2',390,55,'#8ea6be'),
 item('merrow','fork','Ethic DTC','Merrow V3',265,155,'#c7e7e8','pro'),
 item('nemesis','fork','Ethic DTC','Nemesis',340,105,'#d3b489'),
 item('heracles','fork','Ethic DTC','Heracles',320,125,'#aaa4da','pro'),
 item('air-fork','fork','Root Industries','Signature AIR',290,145,'#b4d2e8','pro'),
 item('incube','wheels','Ethic DTC','Incube V2',560,50,'#d3ada1'),
 item('mogway','wheels','Ethic DTC','Mogway',510,95,'#d5c9b0'),
 item('atlas','wheels','Ethic DTC','Atlas',480,125,'#95c9d4','pro'),
 item('lotus','wheels','Root Industries','Lotus 110mm',480,145,'#b4a1f7','pro'),
 item('honey','wheels','Root Industries','HoneyCore 120mm',430,195,'#c0d691','elite'),
 item('sylphe','clamp','Ethic DTC','Sylphe',150,45,'#9fa9bc'),
 item('valkyria','clamp','Ethic DTC','Valkyria',110,95,'#d0d5da','pro'),
 item('root-fractal','grips','Root Industries','Fractal',100,25,'#79bbdc'),
 item('root-air-r2','grips','Root Industries','AIR R2',80,70,'#e2af6a','pro'),
 item('tilt-formula','deck','TILT','Formula 6.0',1470,180,'#b4b8c5','pro'),
 item('tilt-method','deck','TILT','Method Two',1390,220,'#6f8e9a','pro'),
 item('tilt-miller','deck','TILT','Miller Polished',1280,270,'#d7e3ed','elite'),
 item('tilt-nikita','deck','TILT','Nikita Midnight',1220,310,'#6269a7','elite'),
 item('tilt-gagliano','deck','TILT','Gagliano',1340,245,'#e1a98a','pro'),
 item('tilt-karocque','deck','TILT','Karocque Wine',1350,250,'#a64462','pro'),
 item('lucky-prospect','deck','Lucky','Prospect',1285,175,'#8bdac8'),
 item('lucky-prospect-xl','deck','Lucky','Prospect XL',1360,190,'#9b9ddf','pro'),
 item('lucky-covenant','deck','Lucky','Covenant',1170,260,'#cad9e2','pro'),
 item('lucky-jonmarco','deck','Lucky','JonMarco Sig V3.0',1060,335,'#e3ac72','elite'),
 item('envy-prodigy','deck','Blunt & Envy','Prodigy X Street',1330,210,'#a8b8cd','pro'),
 item('tilt-stage1-bar','bar','TILT','Stage I Handlebar',1020,80,'#8a949c'),
 item('tilt-sentry','bar','TILT','Sentry',870,135,'#b5c5c6','pro'),
 item('tilt-rigid','bar','TILT','Rigid',730,230,'#a2b9d1','pro'),
 item('tilt-rigid-raw','bar','TILT','Rigid Raw',705,250,'#c7d1d8','pro'),
 item('lucky-kink','bar','Lucky','Kink',960,90,'#b6b9c9'),
 item('lucky-hex','bar','Lucky','HexBar',760,180,'#76c0b9','pro'),
 item('lucky-airbar','bar','Lucky','AirBar',650,280,'#dca473','elite'),
 item('lucky-obsidian','bar','Lucky','Obsidian Ti Kink',530,475,'#6b7a89','elite'),
 item('envy-tbar','bar','Blunt & Envy','Prodigy X Street T-Bar',925,115,'#b7b7bf'),
 item('tilt-stage1-fork','fork','TILT','Stage I',415,55,'#8d98a9'),
 item('tilt-tomahawk','fork','TILT','Tomahawk',345,95,'#71a485'),
 item('tilt-rigid-fork','fork','TILT','Rigid',275,155,'#b4bdc8','pro'),
 item('tilt-miller-fork','fork','TILT','Miller Silver',245,195,'#dbe5e7','elite'),
 item('lucky-huracan','fork','Lucky','Huracan',330,110,'#b6c0cd'),
 item('lucky-huracan-ihc','fork','Lucky','Huracan IHC',290,150,'#8ad6c9','pro'),
 item('envy-declare','fork','Blunt & Envy','Declare V2 SCS',300,130,'#8994b0','pro'),
 item('envy-diamond','fork','Blunt & Envy','Diamond SCS',255,180,'#d0dbe8','pro'),
 item('tilt-durare110','wheels','TILT','Durare Spoked 110',490,100,'#b7b9be'),
 item('tilt-durare120','wheels','TILT','Durare Spoked 120',460,135,'#697c91','pro'),
 item('tilt-durare-forest','wheels','TILT','Durare Barbed Forest',440,165,'#569d7b','pro'),
 item('tilt-uhr','wheels','TILT','UHR Yellow',450,150,'#f1cb63','pro'),
 item('lucky-lunar','wheels','Lucky','Lunar 110',510,80,'#87c6c8'),
 item('lucky-lunar-neo','wheels','Lucky','Lunar NeoChrome 110',465,135,'#b993e8','pro'),
 item('lucky-lunar-120','wheels','Lucky','Lunar 120',450,145,'#e8b796','pro'),
 item('lucky-toaster','wheels','Lucky','Toaster 120',425,200,'#59b3dc','elite'),
 item('envy-sector','wheels','Blunt & Envy','Sector 115',460,120,'#b8b8c2','pro'),
 item('tilt-stage1-scs','clamp','TILT','Stage I SCS',180,32,'#9fa9bb'),
 item('tilt-classic','clamp','TILT','Classic SCS',145,55,'#939fba'),
 item('tilt-arc','clamp','TILT','Arc Double Clamp',125,70,'#bdc9d4','pro'),
 item('tilt-rigid-scs','clamp','TILT','Rigid SCS',100,105,'#cfbda6','elite'),
 item('tilt-rigid-lt','clamp','TILT','Rigid SCS LT',92,135,'#c8d7dc','elite'),
 item('lucky-dubl','clamp','Lucky','DUBL',135,65,'#94cbbd'),
 item('envy-essential','clamp','Blunt & Envy','Essential SCS',125,75,'#aeb4ca'),
 item('envy-z','clamp','Blunt & Envy','Z Clamp',105,100,'#a8bfd3','pro'),
 item('tilt-metra','grips','TILT','Metra',105,22,'#95a9b5'),
 item('tilt-topo','grips','TILT','Topo Two',88,45,'#9c7bc8','pro'),
 item('lucky-vice','grips','Lucky','ViceGrips 2.0',95,32,'#e79b91'),
 // Original Beaver Workshop game-exclusive parts (no claim of real product specifications).
 item('bw-ash-deck','deck','Beaver Workshop','Ash Street',1510,70,'#acbcc5'),
 item('bw-birch-deck','deck','Beaver Workshop','Birch Park',1260,140,'#d9b795'),
 item('bw-cinder-deck','deck','Beaver Workshop','Cinder 5.0',1140,215,'#d98255','pro'),
 item('bw-rift-deck','deck','Beaver Workshop','Rift Hollow',1050,320,'#79bbda','pro'),
 item('bw-summit-deck','deck','Beaver Workshop','Summit Core',900,540,'#b3dfdb','elite'),
 item('bw-comet-deck','deck','Beaver Workshop','Comet Carbon',790,980,'#dbbdff','limited',1),
 item('bw-ash-bar','bar','Beaver Workshop','Ash T-Bar',1090,48,'#98aabb'),
 item('bw-birch-bar','bar','Beaver Workshop','Birch Y-Bar',880,110,'#dfba8e'),
 item('bw-cinder-bar','bar','Beaver Workshop','Cinder Alloy',815,150,'#d87853','pro'),
 item('bw-rift-bar','bar','Beaver Workshop','Rift Chromo',725,210,'#8dc6df','pro'),
 item('bw-summit-bar','bar','Beaver Workshop','Summit Ti',525,510,'#c5e1d7','elite'),
 item('bw-comet-bar','bar','Beaver Workshop','Comet Ti',440,960,'#debdfb','limited',1),
 item('bw-ash-fork','fork','Beaver Workshop','Ash Fork',430,35,'#9bafbf'),
 item('bw-birch-fork','fork','Beaver Workshop','Birch IHC',365,70,'#d5af83'),
 item('bw-cinder-fork','fork','Beaver Workshop','Cinder Forge',300,120,'#d4835e','pro'),
 item('bw-rift-fork','fork','Beaver Workshop','Rift Core',250,180,'#8abfdf','pro'),
 item('bw-summit-fork','fork','Beaver Workshop','Summit Hollow',215,330,'#b8e3d4','elite'),
 item('bw-comet-fork','fork','Beaver Workshop','Comet Forged',180,650,'#d8b8fc','limited',1),
 item('bw-ash-wheel','wheels','Beaver Workshop','Ash 110',590,38,'#9bafbf'),
 item('bw-birch-wheel','wheels','Beaver Workshop','Birch 110',530,65,'#d6b38d'),
 item('bw-cinder-wheel','wheels','Beaver Workshop','Cinder 110',480,125,'#d8825c','pro'),
 item('bw-rift-wheel','wheels','Beaver Workshop','Rift Spoke',440,165,'#84bfe3','pro'),
 item('bw-summit-wheel','wheels','Beaver Workshop','Summit Air',405,280,'#bdded3','elite'),
 item('bw-comet-wheel','wheels','Beaver Workshop','Comet Hollow',365,690,'#dbb9fa','limited',1),
 item('bw-ash-clamp','clamp','Beaver Workshop','Ash Double',175,24,'#9bacc0'),
 item('bw-birch-clamp','clamp','Beaver Workshop','Birch SCS',145,40,'#dabb94'),
 item('bw-cinder-clamp','clamp','Beaver Workshop','Cinder Clamp',120,70,'#d4825c','pro'),
 item('bw-rift-clamp','clamp','Beaver Workshop','Rift SCS',100,110,'#89bfe1','pro'),
 item('bw-summit-clamp','clamp','Beaver Workshop','Summit Micro',80,185,'#bee1d6','elite'),
 item('bw-comet-clamp','clamp','Beaver Workshop','Comet Micro',60,390,'#d7b8fa','limited',1),
 item('bw-ash-grips','grips','Beaver Workshop','Ash Soft',115,15,'#abb8c5'),
 item('bw-birch-grips','grips','Beaver Workshop','Birch Ribbed',100,23,'#d7b68f'),
 item('bw-cinder-grips','grips','Beaver Workshop','Cinder Grip',90,35,'#d47d53','pro'),
 item('bw-rift-grips','grips','Beaver Workshop','Rift Grip',80,55,'#8bbde0','pro'),
 item('bw-summit-grips','grips','Beaver Workshop','Summit Foam',65,110,'#bbdfd2','elite'),
 item('bw-comet-grips','grips','Beaver Workshop','Comet Foam',50,330,'#d9bcfb','limited',1),
 item('beaver-nebula','fork','Beaver Workshop','Nebula Forged',195,560,'#bd8eff','limited',75),
 item('beaver-volt','clamp','Beaver Workshop','Volt SCS',65,320,'#dafa66','limited',125),
 item('beaver-ice','grips','Beaver Workshop','Glacier',55,250,'#8feaf4','limited',150),
 item('midnight','deck','Beaver Workshop','Midnight Carbon',800,850,'#b4ff53','limited',50),
 item('aurora','bar','Beaver Workshop','Aurora Ti',450,720,'#a58cff','limited',75),
 item('goldrush','wheels','Beaver Workshop','Gold Rush',380,550,'#f1bc60','limited',100),
];
export const byId = Object.fromEntries(catalog.map(p => [p.id, p]));
export const starter = Object.fromEntries(slots.map(s=>[s,'base-'+s]));
export const fixedMass = 250;
export const mass = equipped => fixedMass + slots.reduce((sum,s)=>sum+(byId[equipped[s]]?.grams||byId[starter[s]].grams),0);
export const maxMass = mass(starter);
export const agility = grams => Math.max(0,Math.min(100,Math.round((maxMass-grams)/(maxMass-2050)*100)));
// Heavy builds have short virtual flights and far more rotational inertia.
export const airtime = grams => 2100+agility(grams)*18;
export const rarityLabels={starter:'Starter',standard:'Common',pro:'Rare',elite:'Epic',limited:'Limited'};
export const ROTATION_MS=5*60*1000;
export const stockCap=part=>({standard:5,pro:3,elite:2,limited:1}[part.rarity]||0);
function rotationHash(value){let h=2166136261;for(const c of String(value)){h=Math.imul(h^c.charCodeAt(0),16777619);}return h>>>0;}
export function shopRotation(now=Date.now()){
 const id=Math.floor(now/ROTATION_MS);
 const ordered=(pool,salt)=>[...pool].sort((a,b)=>rotationHash(id+'|'+salt+'|'+a.id)-rotationHash(id+'|'+salt+'|'+b.id)||a.id.localeCompare(b.id));
 const items=[];
 for(const [index,slot] of slots.entries()){
  const pool=catalog.filter(p=>p.slot===slot&&p.price>0);
  const common=ordered(pool.filter(p=>p.rarity==='standard'),slot+'common');
  const cheap=common.filter(p=>p.price<=({deck:180,bar:115,fork:95,wheels:90,clamp:55,grips:35}[slot]));
  const baseline=cheap[0]||common[0];
  const basics=[baseline,...common.filter(p=>p!==baseline).slice(0,2)];
  const rare=ordered(pool.filter(p=>p.rarity==='pro'),slot+'rare');
  // One premium slot in every category. A limited model appears on a sparse deterministic schedule.
  const limitedTurn=id%3===0&&Math.floor(id/3)%slots.length===index;
  const premium=ordered(pool.filter(p=>p.rarity===(limitedTurn?'limited':'elite')),slot+'premium');
  items.push(...basics,rare[0],premium[0]||rare[1]);
 }
 const selected=items.filter(Boolean);
 return {id,endsAt:(id+1)*ROTATION_MS,items:selected.map(p=>p.id),capacity:Object.fromEntries(selected.map(p=>[p.id,stockCap(p)]))};
}
// Glyphs and patterns are screen gestures, not physical trick instructions.
export const tricks = [
 {id:'barspin',name:'Barspin',gesture:'→',hint:'Straight right swipe',difficulty:'Easy',reward:3,ms:260},
 {id:'xbar',name:'Opposite Barspin',gesture:'←',hint:'Straight left swipe',difficulty:'Easy',reward:3,ms:280},
 {id:'whip',name:'Tailwhip',gesture:'⟳',hint:'Clockwise loop',difficulty:'Medium',reward:5,ms:440},
 {id:'heel',name:'Heelwhip',gesture:'⟲',hint:'Counterclockwise loop',difficulty:'Medium',reward:5,ms:460},
 {id:'spin180',name:'180',gesture:'↖',hint:'Diagonal up-left',difficulty:'Easy',reward:3,ms:300},
 {id:'spin360',name:'360',gesture:'↗',hint:'Diagonal up-right',difficulty:'Medium',reward:6,ms:470},
 {id:'backflip',name:'Backflip',gesture:'↑',hint:'Long upward swipe',difficulty:'Hard',reward:8,ms:740},
 {id:'frontflip',name:'Frontflip',gesture:'↓',hint:'Long downward swipe',difficulty:'Hard',reward:8,ms:760},
 {id:'flair',name:'Flair',gesture:'↘',hint:'Long diagonal down-right',difficulty:'Expert',reward:10,ms:880},
 {id:'spin540',name:'540',gesture:'↙',hint:'Long diagonal down-left',difficulty:'Hard',reward:8,ms:690},
 {id:'bri',name:'Bri Flip',gesture:'V',hint:'Draw a V in one stroke',difficulty:'Hard',reward:9,ms:760},
 {id:'inward',name:'Inward Bri',gesture:'Λ',hint:'Draw an upside-down V',difficulty:'Hard',reward:9,ms:780},
 {id:'kickless',name:'Kickless',gesture:'Z',hint:'Draw a Z in one stroke',difficulty:'Expert',reward:11,ms:850},
 {id:'buttercup',name:'Buttercup',gesture:'∞',hint:'Draw a sideways figure eight',difficulty:'Expert',reward:12,ms:950},
 {id:'scooterflip',name:'Scooterflip',gesture:'U',hint:'Draw a wide rounded U',difficulty:'Hard',reward:8,ms:660}
];
export const trickById = Object.fromEntries(tricks.map(t=>[t.id,t]));
