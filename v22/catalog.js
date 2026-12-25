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
// Expanded real-model catalog, with illustrative game-only masses, colors and prices.
const additions=[
 ['eth-iconoclast','deck','Ethic DTC','Iconoclast',1260,185,'standard'],
 ['eth-pandemonium-v1','deck','Ethic DTC','Pandemonium V1',1090,295,'pro'],
 ['eth-pande-box8','deck','Ethic DTC','Pandemonium V2 Boxed 8 STD',1040,365,'elite'],
 ['eth-pande-box12','deck','Ethic DTC','Pandemonium V2 Boxed 12 STD',1135,345,'elite'],
 ['eth-erawan-short','deck','Ethic DTC','Erawan V2 · Compact',1105,235,'pro'],
 ['eth-erawan-long','deck','Ethic DTC','Erawan V2 · Long',1245,185,'standard'],
 ['eth-lindworm-wide','deck','Ethic DTC','Lindworm V4 · Wide',1510,130,'standard'],
 ['eth-dryade-v2','bar','Ethic DTC','Dryade V2',620,315,'elite'],
 ['eth-dryade-v2-tall','bar','Ethic DTC','Dryade V2 · Tall',700,260,'pro'],
 ['eth-trianon-compact','bar','Ethic DTC','Trianon · Compact',945,85,'standard'],
 ['eth-almasty-tall','bar','Ethic DTC','Almasty · Tall',930,125,'standard'],
 ['eth-deildegast-compact','bar','Ethic DTC','Deildegast · Compact',795,200,'pro'],
 ['eth-legion-ihc','fork','Ethic DTC','Legion V2 IHC',365,75,'standard'],
 ['eth-merrow-12','fork','Ethic DTC','Merrow V3 12 STD',255,195,'elite'],
 ['eth-merrow-compact','fork','Ethic DTC','Merrow V3 · Light',240,245,'elite'],
 ['eth-incube-115','wheels','Ethic DTC','Incube V2 12 STD 115mm',530,75,'standard'],
 ['eth-incube-125','wheels','Ethic DTC','Incube V2 12 STD 125mm',585,92,'standard'],
 ['eth-atlas110','wheels','Ethic DTC','Atlas 110mm',440,175,'pro'],
 ['eth-atlas-light','wheels','Ethic DTC','Atlas · Light',415,235,'elite'],
 ['eth-sylphe-v2','clamp','Ethic DTC','Sylphe V2',105,80,'pro'],
 ['eth-sylphe-v2-light','clamp','Ethic DTC','Sylphe V2 · Light',90,125,'elite'],
 ['eth-sylphe-v2-tall','clamp','Ethic DTC','Sylphe V2 · Tall',137,48,'standard'],
 ['eth-slim-grips','grips','Ethic DTC','Slim Grips',85,35,'standard'],
 ['eth-slim-soft','grips','Ethic DTC','Slim Grips · Soft',72,55,'pro'],
 ['eth-slim-ultra','grips','Ethic DTC','Slim Grips · Light',60,105,'elite'],
 ['native-advent55','deck','Native','Advent Refined 5.5',1325,170,'standard'],
 ['native-advent575','deck','Native','Advent Refined 5.75',1395,190,'pro'],
 ['native-advent60','deck','Native','Advent Refined 6.0',1475,205,'pro'],
 ['native-kevin','deck','Native','Kevin Austin Signature',1280,260,'elite'],
 ['native-levi','deck','Native','Levi Knight Signature',1320,245,'pro'],
 ['native-versa','fork','Native','Versa Fork',298,138,'pro'],
 ['native-stem-fork','fork','Native','Stem Fork',385,62,'standard'],
 ['native-stem-deck','deck','Native','Stem Deck',1490,110,'standard'],
 ['apex-quantum','fork','Apex','Quantum Fork',280,160,'pro'],
 ['apex-quantum-lite','fork','Apex','Quantum Lite',245,235,'elite'],
 ['apex-bol','bar','Apex','Bol HIC',890,130,'standard'],
 ['apex-xl','bar','Apex','XL HIC',970,110,'standard'],
 ['oath-shadow','fork','Oath','Shadow SCS/HIC',295,142,'pro'],
 ['oath-shadow-ihc','fork','Oath','Shadow IHC',280,155,'pro'],
 ['oath-binary','wheels','Oath','Binary 110mm',475,130,'pro'],
 ['oath-bermuda','wheels','Oath','Bermuda',455,165,'pro'],
 ['oath-spinal','clamp','Oath','Spinal SCS',130,68,'standard'],
 ['striker-benji','deck','Striker','BenJ No Limit Signature',1190,270,'elite'],
 ['striker-luxdeck','deck','Striker','Lux Integrated',1260,155,'standard'],
 ['striker-parkv2','deck','Striker','Park V2',1150,210,'pro'],
 ['striker-lux5','deck','Striker','Lux 5',1190,190,'pro'],
 ['striker-aether-bar','bar','Striker','Aether Aluminium',670,230,'pro'],
 ['striker-lux-bar','bar','Striker','Lux Aluminium',760,160,'pro'],
 ['striker-gravis-bar','bar','Striker','Gravis',890,100,'standard'],
 ['striker-ti-t','bar','Striker','Titanium T-Bar',510,500,'elite'],
 ['striker-lux-ihc','fork','Striker','Lux IHC',365,70,'standard'],
 ['striker-lux-scs','fork','Striker','Lux SCS/HIC',330,90,'standard'],
 ['striker-gravis-fork','fork','Striker','Gravis SCS',288,140,'pro'],
 ['striker-aether-fork','fork','Striker','Aether SCS/HIC',252,200,'elite'],
 ['striker-essence','wheels','Striker','Essence V3 110mm',485,100,'standard'],
 ['striker-lux-spoked','wheels','Striker','Lux Spoked 110mm',520,65,'standard'],
 ['striker-gravis-spoked','wheels','Striker','Gravis Spoked 110mm',450,150,'pro'],
 ['striker-lux-clamp','clamp','Striker','Lux Double Clamp',155,40,'standard'],
 ['striker-gravis-clamp','clamp','Striker','Gravis SCS',120,82,'pro'],
 ['striker-aether-clamp','clamp','Striker','Aether Double Clamp',92,128,'elite'],
 ['striker-logo-grips','grips','Striker','Logo Grips',93,28,'standard'],
 ['ua-bone','deck','UrbanArtt','Bone Remastered',1410,160,'standard'],
 ['ua-sprawl','deck','UrbanArtt','Sprawl Max Peters',1310,225,'pro'],
 ['ua-civic-wheel','wheels','UrbanArtt','Civic Wheels',490,95,'standard'],
 ['ua-civic-fork','fork','UrbanArtt','Civic SCS/HIC',335,100,'standard'],
 ['north-signal','wheels','North Scooters','Signal 110mm',490,105,'standard'],
 ['north-essential','grips','North Scooters','Essential Grips',98,25,'standard'],
];
const brandColor={'Ethic DTC':'#b9d1db','Native':'#bcaa91','Apex':'#b6b9cb','Oath':'#95b9a2','Striker':'#a3b8df','UrbanArtt':'#9faab8','North Scooters':'#c6af8e'};
for(const [id,slot,brand,name,grams,price,rarity] of additions)catalog.push(item(id,slot,brand,name,grams,price,brandColor[brand],rarity));
// New Workshop gear is exclusively top-tier limited game equipment.
for(const [slot,name,grams,price] of [
 ['deck','Black Dam X Carbon',735,1800],['bar','Black Dam X Titanium',405,1600],['fork','Black Dam X Forged',165,1050],['wheels','Black Dam X Hollow',345,1150],['clamp','Black Dam X Micro',52,720],['grips','Black Dam X Air',43,540]
])catalog.push(item('bw-blackdam-x-'+slot,slot,'Beaver Workshop',name,grams,price,'#849b9f','limited',1));
// Game-only finishes for existing models: these are fictional in-game colorways, not manufacturer editions.
const finishes=[['obsidian','Obsidian','#434a52'],['arctic','Arctic','#b9dbe5'],['ember','Ember','#dd7952'],['mint','Mint','#8ecdb7']];
const models=catalog.filter(p=>p.rarity!=='starter'&&p.brand!=='Beaver Workshop');
for(const p of models)for(const [i,[slug,name,color]] of finishes.entries()){
 const variance=[0,12,24,-8][i],grams=Math.max(p.slot==='grips'?45:60,p.grams+variance);
 catalog.push(item(p.id+'-game-'+slug,p.slot,p.brand,p.name+' · '+name,grams,Math.max(5,p.price+[8,12,16,20][i]),color,p.rarity));
}
// Extra original workshop families with progressively lighter (and heavier street) parts.
const series=[
 ['Granite','#727f89','standard',1.18],['Timber','#ab8e69','standard',1.04],['Brook','#73acba','standard',.94],['Concrete','#a2a3a0','standard',1.12],['Storm','#657a9d','standard',.86],
 ['Cobalt','#628ee3','pro',.76],['Copper','#c88e65','pro',.81],['Moss','#80b78b','pro',.72],['Frost','#a6d8e6','pro',.69],['Dusk','#8d80c2','pro',.73],
 ['Apex','#c8d8dc','elite',.61],['Orbit','#93b8e4','elite',.57],['Eclipse','#9d8bd4','elite',.55],['Solar','#e8bd68','limited',.51],['Meteor','#d1a2ed','limited',.48],['Arctic Fox','#b9e8e1','limited',.46]
];
const workshopBase={deck:[1570,75,'Deck'],bar:[1080,65,'T-Bar'],fork:[430,48,'Fork'],wheels:[605,50,'Wheel Set'],clamp:[185,28,'SCS'],grips:[125,18,'Grips']};
for(const [name,color,rarity,factor] of series)for(const slot of slots){
 const [base,price,label]=workshopBase[slot];let grams=Math.round(base*factor/5)*5;const tier={standard:1,pro:2.3,elite:4.7,limited:8.5}[rarity];
 catalog.push(item('bw-'+name.toLowerCase().replace(/ /g,'-')+'-'+slot,slot,'Beaver Workshop',name+' '+label,grams,Math.round(price*tier*(1.9-factor)/5)*5,color,rarity));
}
// Lightweight fictional performance editions. Brand model names are used only as a base for game designs;
// the Lab suffixes and all stats are invented for BeaverScoot, not manufacturer releases.
const labEditions=[
 ['lab-air','Air Lab',.88,1.35,'pro','#8cb9d0'],
 ['lab-hollow','Hollow Lab',.76,1.95,'pro','#bcc3d4'],
 ['lab-feather','Feather Lab',.64,3.0,'elite','#a9dbc9'],
 ['lab-orbit','Orbit Lab',.53,4.7,'elite','#a9a2df']
];
const baseModels=models.slice();
for(const p of baseModels)for(const [id,title,factor,priceFactor,rarity,color] of labEditions){
 const grams=Math.max(p.slot==='grips'?32:p.slot==='clamp'?38:90,Math.round(p.grams*factor));
 catalog.push({...item(p.id+'-'+id,p.slot,p.brand,p.name+' · '+title,grams,Math.round(Math.max(p.price*priceFactor,p.price+40)/5)*5,color,rarity),gameEdition:true});
}
// Collectible illustrated Workshop series: original virtual beaver art is printed on the parts.
export const beaverArt={
 'forest':{name:'Forest Guardian',fur:'#b57840',muzzle:'#efd1a1',dark:'#392d20',accent:'#e1bc6c',back:'#305b4b'},
 'storm':{name:'Storm Rider',fur:'#9f9594',muzzle:'#e0d7d1',dark:'#222841',accent:'#9caeff',back:'#495c90'},
 'glacier':{name:'Glacier King',fur:'#b6dce9',muzzle:'#f2f9fa',dark:'#24405a',accent:'#85f0f8',back:'#356486'},
 'sunset':{name:'Sunset Shredder',fur:'#f09a61',muzzle:'#ffdbac',dark:'#702f3b',accent:'#ffd571',back:'#aa4263'},
 'cyber':{name:'Cyber Beaver',fur:'#7e8d97',muzzle:'#d8ebef',dark:'#152539',accent:'#54fbd2',back:'#223d54'},
 'gold':{name:'Golden Dam',fur:'#d9a64c',muzzle:'#ffe9a8',dark:'#443217',accent:'#fff2bd',back:'#805b22'},
 'space':{name:'Cosmic Beaver',fur:'#ac96e3',muzzle:'#f3d9fa',dark:'#2f2248',accent:'#abe9ff',back:'#4b387f'},
 'lava':{name:'Magma Beaver',fur:'#df6c41',muzzle:'#ffd198',dark:'#49251b',accent:'#ffc151',back:'#7d2920'},
 'night':{name:'Midnight King',fur:'#727b97',muzzle:'#d6dcec',dark:'#182038',accent:'#caff7d',back:'#292c48'},
 'ghost':{name:'Ghost Beaver',fur:'#e5e9dd',muzzle:'#fff9e7',dark:'#42514b',accent:'#c4f6b6',back:'#527466'},
 'royal':{name:'Royal Beaver',fur:'#bd855f',muzzle:'#f5d9ad',dark:'#391e3f',accent:'#ffe1a3',back:'#684884'},
 'quantum':{name:'Quantum Beaver',fur:'#aad8ff',muzzle:'#f4d7f0',dark:'#263e61',accent:'#e2a8ff',back:'#365f94'}
};
const collections=[
 ['forest','#3c785d','elite',.90,1.1],
 ['storm','#646eaa','elite',.84,1.25],
 ['glacier','#8ac5e4','elite',.78,1.4],
 ['sunset','#df795d','elite',.73,1.55],
 ['cyber','#3fae9e','limited',.69,1.75],
 ['gold','#d7ad50','limited',.65,1.9],
 ['space','#926fcd','limited',.60,2.1],
 ['lava','#cd5b3e','limited',.56,2.25],
 ['night','#48506c','limited',.52,2.4],
 ['ghost','#d7e5d7','limited',.48,2.65],
 ['royal','#b78bd6','limited',.44,2.9],
 ['quantum','#9bbff4','limited',.39,3.25]
];
const illustratedBase={deck:[795,800,'Carbon Deck'],bar:[450,730,'Titanium Bar'],fork:[180,465,'Forged Fork'],wheels:[355,520,'Hollow Wheels'],clamp:[60,245,'Micro Clamp'],grips:[48,175,'Air Grips']};
for(const [art,color,rarity,factor,priceFactor] of collections)for(const slot of slots){
 const [grams,price,label]=illustratedBase[slot];
 catalog.push({...item('bw-art-'+art+'-'+slot,slot,'Beaver Workshop',beaverArt[art].name+' · '+label,Math.max(20,Math.round(grams*factor)),Math.round(price*priceFactor/5)*5,color,rarity),art,gameEdition:true});
}
const newArt=[['pixel','Pixel Beaver','#653c83','cyber'],['captain','Captain Dam','#37638c','royal'],['aurora','Aurora Beaver','#7192b7','glacier'],['cherry','Cherry Beaver','#c95780','sunset'],['neon','Neon Beaver','#46cdaa','cyber'],['diamond','Diamond Beaver','#a1b7ee','quantum']];
for(const [id,name,color,base] of newArt){beaverArt[id]={...beaverArt[base],name,back:color};for(const slot of slots){const [g,p,label]=illustratedBase[slot];catalog.push({...item('bw-art-'+id+'-'+slot,slot,'Beaver Workshop',name+' · '+label,Math.max(20,Math.round(g*.45)),Math.round(p*3/5)*5,color,'limited'),art:id,gameEdition:true})}}
export const trampSlots=['tramp-deck','tramp-bar'],TRAMP_STOCK_PER_CATEGORY=49,TRAMP_BOUNDS={x:48,z:48,y:44};
catalog.push(item('base-tramp-deck','tramp-deck','Beaver Workshop','Bounce Starter Foam Deck',820,0,'#52668e','starter'),item('base-tramp-bar','tramp-bar','Beaver Workshop','Bounce Starter T-Bar',680,0,'#b3c5d8','starter'));
const bounceBrands=[['Bounceforge',['Spring','Float','Rookie','Flow','Pulse','Airline','Cloud','Pop','Wave','Lift']],['FoamFlow',['Softline','Flex','Comet','Sky','Mist','Drift','Cushion','Orbit','Halo','Glide']],['Jump Lab',['Echo','Nova','Arc','Vortex','Stratos','Aero','Zephyr','Nimbus','Silk','Quasar']],['Airwood',['Cedar','Birch','Cobalt','River','Aspen','Frost','Storm','Summit','Glacier','Breeze']],['Beaver Workshop',['Forest Guardian','Storm Rider','Cosmic Beaver','Cyber Beaver','Golden Dam','Magma Beaver','Royal Beaver','Midnight King','Aurora Beaver','Quantum Beaver']]];
const bounceEditions=[['Core',1,1,'#93b7d5'],['Flex',.88,1.3,'#c7a6dd'],['Air',.76,1.75,'#80c9be'],['Hollow',.65,2.25,'#d7bf8f'],['Feather',.53,3.0,'#ace4ed']],bounceArts=['forest','storm','space','cyber','gold','lava','royal','night','aurora','quantum'];
for(const [bi,[brand,families]] of bounceBrands.entries())for(const [fi,family] of families.entries())for(const [ei,[edition,ratio,multi,color]] of bounceEditions.entries())for(const slot of trampSlots){const d=slot==='tramp-deck',beaver=bi===4,art=bounceArts[fi],grams=Math.max(d?145:95,Math.round((d?760:625)*(1-bi*.085-fi*.022)*ratio*(beaver?.69:1))),level=beaver?(ei>=3||fi>=7?'limited':'elite'):(ei===4?'elite':ei>=2||fi>=7?'pro':'standard'),price=Math.round((d?45:36)*(1+bi*.36+fi*.12)*multi*(beaver?3.5:1)/5)*5;catalog.push({...item('bounce-'+bi+'-'+fi+'-'+ei+'-'+(d?'deck':'bar'),slot,brand,family+' '+edition+' · '+(d?'Foam Deck':'T-Bar'),grams,price,beaver?beaverArt[art].back:color,level),gameEdition:true,...(beaver?{art}:{})})}
// New game-only ultra-light series. Preserve every previously sold model and its ID.
const lightFamilies=[
 ['Ethic DTC','Air Flow','#83c4db'],['Ethic DTC','Titan Arc','#9fbaca'],
 ['AeroForm','Skyline','#94c8ed'],['AeroForm','Cloud Zero','#c9deed'],
 ['Carbon Drift','Vortex','#b3a5e5'],['Carbon Drift','Shadow Lite','#8292b7'],
 ['Radian','Solar Wave','#f5bd75'],['Radian','Prism','#eea6c9'],
 ['Beaver Workshop','Celestial Dam','#ffb759','celestial'],['Beaver Workshop','Phantom Beaver','#d99bff','phantom']
];
beaverArt.celestial={name:'Celestial Dam',fur:'#f6ce83',muzzle:'#fff2d6',dark:'#533925',accent:'#ffd166',back:'#4b2e3e'};
beaverArt.phantom={name:'Phantom Beaver',fur:'#bc9cfa',muzzle:'#f7e5ff',dark:'#30234f',accent:'#c9ffed',back:'#3c2c61'};
const lightTiers=[['Lite',1,.8,'standard'],['Float',.83,1,'standard'],['Air',.68,1.35,'pro'],['Hollow',.55,1.7,'pro'],['Nano',.44,2.1,'elite'],['Carbon X',.33,2.7,'elite'],['Aether',.25,3.8,'limited'],['Zero',.16,5.4,'limited']];
const lightSpec={deck:[1020,95,125,'Deck'],bar:[690,75,85,'T-Bar'],fork:[240,55,35,'Fork'],wheels:[355,60,70,'Wheels'],clamp:[93,35,10,'Clamp'],grips:[62,25,10,'Grips'],'tramp-deck':[335,65,70,'Foam Deck'],'tramp-bar':[270,50,50,'T-Bar']};
export const legacyMinimumMass=250+slots.reduce((n,slot)=>n+Math.min(...catalog.filter(p=>p.slot===slot).map(p=>p.grams)),0);
export const legacyTrampMinimumMass=trampSlots.reduce((n,slot)=>n+Math.min(...catalog.filter(p=>p.slot===slot).map(p=>p.grams)),0);
for(const [family,[brand,name,color,art]] of lightFamilies.entries())for(const [level,[edition,ratio,mult,baseRarity]] of lightTiers.entries())for(const slot of [...slots,...trampSlots]){
 const [base,price,floor,label]=lightSpec[slot],legendary=!!art&&level>=6,rarity=legendary?'legendary':baseRarity;
 const grams=Math.max(floor,Math.round(base*ratio*(1-family*.021))),cost=Math.max(15,Math.round(price*mult*(1+family*.055)*(legendary?2.45:1)/5)*5);
 const id='light-v9-'+family+'-'+level+'-'+slot,part=item(id,slot,brand,name+' '+edition+' · '+label,grams,cost,color,rarity);
 catalog.push({...part,gameEdition:true,lightSeries:true,...(art?{art}:{})});
}
// V11 weight rebalance. Listed grams are newly spaced per category and rarity, while
// physicsGrams keeps every existing part's exact prior handling calibration.
const legacyRarityOrder=['standard','pro','elite','legendary','limited'];
export const rarityOrder=['standard','uncommon','pro','elite','legendary','limited'];
export const weightBands={
 deck:{starter:2150,standard:[1780,2100],pro:[1500,1770],elite:[1300,1490],legendary:[1120,1290],limited:[850,1110]},
 bar:{starter:1500,standard:[1060,1460],pro:[880,1050],elite:[730,870],legendary:[635,720],limited:[465,625]},
 fork:{starter:680,standard:[480,650],pro:[385,470],elite:[300,375],legendary:[255,295],limited:[182,250]},
 wheels:{starter:900,standard:[660,865],pro:[550,650],elite:[465,540],legendary:[414,460],limited:[315,405]},
 clamp:{starter:320,standard:[210,305],pro:[165,205],elite:[130,160],legendary:[105,125],limited:[70,100]},
 grips:{starter:190,standard:[140,180],pro:[115,135],elite:[90,110],legendary:[75,85],limited:[48,70]},
 'tramp-deck':{starter:1000,standard:[790,970],pro:[660,780],elite:[490,650],legendary:[400,480],limited:[270,390]},
 'tramp-bar':{starter:850,standard:[640,820],pro:[550,630],elite:[400,540],legendary:[315,390],limited:[220,305]}
};
const allSlots=[...slots,...trampSlots];
const previousParts=catalog.slice();
const previousMin=ss=>ss.reduce((sum,slot)=>sum+Math.min(...previousParts.filter(p=>p.slot===slot).map(p=>p.grams)),0);
export const previousMinimumPhysicsMass=250+previousMin(slots),previousTrampMinimumPhysicsMass=previousMin(trampSlots);
const stepSize=(lo,hi)=>Math.max(1,Math.floor((hi-lo)/12));
const progressionFamilies={
 standard:[['Ethic DTC','Stride Lite','#9bb9ce'],['AeroForm','Breeze S','#afd2cf'],['Carbon Drift','Streamline','#8b98b5'],['Radian','Swift Arc','#d5d9b6']],
 pro:[['Ethic DTC','Glide Pro','#b4cbd7'],['Radian','Pulse Air','#e6a76e'],['AeroForm','Ventura Pro','#a8e1de'],['Carbon Drift','Strato Core','#b5b7df']],
 elite:[['Ethic DTC','Ether X','#d2e7ec'],['AeroForm','Aero Pulse','#a8d7e5'],['Carbon Drift','Mirage','#a1b0ca'],['Radian','Lumen X','#e2c8a9']],
 legendary:[['Beaver Workshop','Amber Crown','#ffbe65','amber-crown'],['Beaver Workshop','Silver Current','#b8e3f4','silver-current'],['Beaver Workshop','Orion Beaver','#a6a4ef','orion-beaver'],['Beaver Workshop','Royal Flow','#eab5ee','royal-flow']],
 limited:[['Beaver Workshop','Dam Core','#d3c8a2','dam-core'],['Beaver Workshop','Titan Dam','#d3d9e7','titan-dam'],['Beaver Workshop','Nova Crown','#b7caff','nova-crown'],['Beaver Workshop','Apex Beaver','#e5f5c2','apex-beaver']]
};
const progressionArtBase={'amber-crown':'gold','silver-current':'glacier','orion-beaver':'space','royal-flow':'royal','dam-core':'forest','titan-dam':'cyber','nova-crown':'quantum','apex-beaver':'celestial'};
for(const group of Object.values(progressionFamilies))for(const [,name,color,art] of group)if(art){beaverArt[art]={...beaverArt[progressionArtBase[art]],name,back:color}}
for(const slot of allSlots){
 const band=weightBands[slot],old=previousParts.filter(p=>p.slot===slot),oldBest=Math.min(...old.map(p=>p.grams));
 const oldTier=Object.fromEntries(legacyRarityOrder.map(r=>[r,old.filter(p=>p.rarity===r)]));
 const originalMin=Object.fromEntries(legacyRarityOrder.map(r=>[r,Math.min(...oldTier[r].map(p=>p.grams))])),originalMax=Object.fromEntries(legacyRarityOrder.map(r=>[r,Math.max(...oldTier[r].map(p=>p.grams))]));
 // Tune newly released upgrades in ascending quality, keeping them strictly lighter in inertia than the preceding new tier.
 const legendFloor=oldBest*1.12,epicFloor=Math.max(originalMin.elite*.90,legendFloor*1.15),rareFloor=Math.max(originalMin.pro*.91,epicFloor*1.13),commonFloor=Math.max(originalMin.standard*.92,rareFloor*1.13);
 const handlingFloor={standard:commonFloor,pro:rareFloor,elite:epicFloor,legendary:legendFloor};
 for(const p of old){
  p.physicsGrams=p.grams;
  if(p.rarity==='starter'){p.grams=band.starter;continue}
  const [lo,hi]=band[p.rarity],oldLo=lo+stepSize(lo,hi)*4,min=originalMin[p.rarity],max=originalMax[p.rarity];
  p.grams=Math.round(oldLo+(hi-oldLo)*(max===min?0:(p.physicsGrams-min)/(max-min)));
 }
 for(const r of legacyRarityOrder){
  const [lo,hi]=band[r],step=stepSize(lo,hi),[,basePrice,,label]=lightSpec[slot],tierIndex=legacyRarityOrder.indexOf(r);
  for(const [i,[brand,name,color,art]] of progressionFamilies[r].entries()){
   const grams=lo+(3-i)*step,physicsGrams=r==='limited'?oldBest*(.96-.04*i):handlingFloor[r]*(1+.025*(3-i));
   const price=Math.round(basePrice*[1.4,2.8,6,17,29][tierIndex]*(1+i*.12)/5)*5;
   const part=item('progression-v11-'+r+'-'+i+'-'+slot,slot,brand,name+' · '+label,grams,price,color,r);
   catalog.push({...part,physicsGrams,gameEdition:true,progressionSeries:true,...(art?{art}:{})});
  }
 }
}
// V13: one improvement ladder per slot. The displayed mass is the ordering key;
// price and effective inertia both follow it, regardless of the brand or collection.
// Keep the original starter and best-possible inertia, and reuse the distribution of
// the previous calibration to avoid a wholesale increase in trick speed.
export const priceBands={
 deck:[[55,205],[210,550],[555,1120],[1150,2195],[2200,3745]],
 bar:[[45,150],[155,450],[455,880],[900,1735],[1740,2960]],
 fork:[[35,130],[135,320],[325,690],[735,1270],[1275,2170]],
 wheels:[[35,125],[130,345],[350,765],[805,1385],[1390,2365]],
 clamp:[[20,95],[100,205],[210,450],[470,810],[815,1380]],
 grips:[[15,55],[60,145],[150,315],[335,580],[585,985]],
 'tramp-deck':[[45,165],[170,350],[355,820],[870,1505],[1510,2565]],
 'tramp-bar':[[35,130],[135,275],[280,630],[670,1155],[1160,1970]]
};
for(const slot of allSlots){
 const group=catalog.filter(p=>p.slot===slot),base=group.find(p=>p.rarity==='starter');
 const parts=group.filter(p=>p.rarity!=='starter').sort((a,b)=>b.grams-a.grams||a.id.localeCompare(b.id));
 const previous=parts.map(p=>p.physicsGrams).sort((a,b)=>b-a),best=previous.at(-1),lightest=parts.at(-1).grams;
 // Same listed weight means the same real performance and shop price. Use the
 // previous rank distribution with a small continuous component to break plateaus.
 for(let start=0;start<parts.length;){
  let end=start+1;while(end<parts.length&&parts[end].grams===parts[start].grams)end++;
  const grams=parts[start].grams,t=(base.grams-grams)/(base.grams-lightest);
  const position=(start+end-1)/2,index=Math.floor(position);
  const legacy=previous[index]+((previous[index+1]??previous[index])-previous[index])*(position-index);
  const rankMass=Math.max(best,Math.min(base.physicsGrams,legacy));
  const linear=base.physicsGrams+(best-base.physicsGrams)*t;
  const calibrated=grams===lightest?best:.94*rankMass+.06*linear;
  const rarity=parts[start].rarity,tier=legacyRarityOrder.indexOf(rarity),[low,high]=priceBands[slot][tier];
  const [minWeight,maxWeight]=weightBands[slot][rarity];
  // Price curve is continuous within tiers, with strict gaps between rarities.
  const price=Math.round(low+(high-low)*(maxWeight-grams)/(maxWeight-minWeight));
  for(let i=start;i<end;i++){parts[i].physicsGrams=calibrated;parts[i].price=price}
  start=end;
 }
}
// The snow build is independent of every previously sold component and save.
export const snowSlots=['snow-deck','snow-bar','snow-ski','snow-fork'];
const snowSpec={
 'snow-deck':[1850,640,65,3900,'Snow Deck'],
 'snow-bar':[1320,425,45,3000,'T-Bar'],
 'snow-ski':[1450,510,55,3550,'Ski Set'],
 'snow-fork':[720,195,30,1950,'Ski Fork']
};
const snowBrands=[
 ['Polar Forge',['Icebreaker','Northwind','Tundra','Arctic','Powder','Drift','Frostline'],'#87a9c5'],
 ['Alpine Lab',['Summit','Glacier','Peak','Crag','Avalanche','Traverse','Icefall'],'#efb36c'],
 ['Winterworks',['Flurry','Crystal','Snowcap','Firn','Blizzard','Whiteout','Cirrus'],'#a4cfda'],
 ['Frostline',['Aurora','Cobalt','Eclipse','Storm','Comet','Halo','Nova'],'#b2a1e5'],
 ['Beaver Workshop',['Snow Guardian','Ice King','Aurora Beaver','Polar Beaver','Frozen Dam','Glacier Royal','White Gold'],'#c9e6f4']
];
const snowTierNames=['Core','Carve','Air','Titan','Signature'],snowRarities=['standard','pro','elite','legendary','limited'],snowArt=['glacier','aurora','royal','forest','night','gold','quantum'];
for(const [slot,[heavy,light,low,high,label]] of Object.entries(snowSpec)){
 catalog.push({...item('base-'+slot,slot,'Beaver Workshop','Snow Starter '+label,heavy,0,slot==='snow-ski'?'#3088b8':'#8397ac','starter'),physicsGrams:heavy,snowSeries:true});
 for(let tier=0;tier<5;tier++)for(let variant=0;variant<35;variant++){
  const n=tier*35+variant,t=(n+1)/175,rank=n+1;
  const brandIndex=tier>=3?4:variant%5, familyIndex=Math.floor(variant/5),[brand,families,color]=snowBrands[brandIndex];
  const grams=Math.round(heavy-(heavy-light)*(.035+.965*t)),price=Math.round(low+(high-low)*Math.pow(t,1.52));
  const art=tier>=3?snowArt[familyIndex]:null;
  // Unique ranks, strictly lighter and more capable, with no overlap between rarities.
  const part=item('snow-'+slot.slice(5)+'-'+rank,slot,brand,families[familyIndex]+' '+snowTierNames[tier]+' '+String(variant+1).padStart(2,'0')+' · '+label,grams,price,art?beaverArt[art]?.back||color:color,snowRarities[tier]);
  catalog.push({...part,physicsGrams:heavy-(heavy-light)*t,snowSeries:true,gameEdition:true,...(art?{art}:{})});
 }
}
// V20: 100 additional deterministic upgrades per slot; existing IDs, prices and
// effective inertia are retained. The next limited collection extends each ladder.
const minFor=(ss,key)=>ss.reduce((sum,slot)=>sum+Math.min(...catalog.filter(p=>p.slot===slot).map(p=>p[key])),0);
export const v19MinimumPhysicsMass=250+minFor(slots,'physicsGrams');
export const v19MinimumTrampPhysicsMass=minFor(trampSlots,'physicsGrams');
export const v19SnowMinMass=minFor(snowSlots,'grams');
const round2=n=>Math.round(n*100)/100;
const expansions=[
 ['uncommon',25,['River','Willow','Birch','Drift','Cedar'],['#84c9a1','#9ecaca','#7b9cc6','#dbc28e','#9ba0b7']],
 ['legendary',30,['Solar Dam','Thunder Beaver','Crystal Crown','Glacier King','Emerald Flow','Black Comet'],['#ffc972','#b0c9fc','#d2f3ff','#a2d4ff','#91e9ba','#cbb0ff']],
 ['limited',45,['Zero Current','Astral Beaver','Diamond Dam','Aurora Prime','Celestial Crown','Frost Phantom','Quantum Royal','Obsidian Beaver','Golden Eclipse'],['#e1faff','#b5bbff','#e1e9ed','#9df3d5','#e7d0ff','#afe1ed','#d5d9ff','#a9b5ce','#ffdc9b']]
];
for(const slot of [...allSlots,...snowSlots]){
 const group=catalog.filter(p=>p.slot===slot&&p.price>0);
 const tier=r=>group.filter(p=>p.rarity===r).sort((a,b)=>a.grams-b.grams||b.price-a.price);
 const common=tier('standard')[0],rare=tier('pro').at(-1),legend=tier('legendary')[0],limHeavy=tier('limited').at(-1),best=tier('limited')[0];
 const label=(lightSpec[slot]?.[3]||snowSpec[slot]?.[4]);
 for(const [rarity,n,names,colors] of expansions)for(let i=0;i<n;i++){
  const t=(i+1)/(n+1),f=Math.floor(i/5),art=rarity==='uncommon'?null:snowArt[f%snowArt.length],name=names[f]+' '+['I','II','III','IV','V'][i%5]+' · '+label;
  let grams,physicsGrams,price;
  if(rarity==='limited'){
   grams=round2(best.grams*(1-.12*(i+1)/n));
   physicsGrams=best.physicsGrams*(1-.12*(i+1)/n);
   price=best.price+Math.max(3,Math.round(best.price*.024))*(i+1);
  }else{
   const [a,b]=rarity==='uncommon'?[common,rare]:[legend,limHeavy];
   grams=round2(a.grams+(b.grams-a.grams)*t);
   physicsGrams=a.physicsGrams+(b.physicsGrams-a.physicsGrams)*t;
   price=Math.max(a.price+1,Math.min(b.price-1,Math.round(a.price+(b.price-a.price)*t)));
  }
  const brand=rarity==='uncommon'?['AeroForm','Radian','Carbon Drift','Polar Forge','Beaver Workshop'][f%5]:'Beaver Workshop';
  const p=item('runway-v20-'+slot+'-'+rarity+'-'+(i+1),slot,brand,name,grams,price,colors[f%colors.length],rarity);
  catalog.push({...p,physicsGrams,gameEdition:true,expansionSeries:true,...(snowSlots.includes(slot)?{snowSeries:true}:{}),...(art?{art}:{})});
 }
}
// Арсений / Тюлень: five original illustrated limited editions in every slot.
// Preserve every existing part's handling calibration and place seals just below the five best Beaver Workshop editions.
export const v20MinimumPhysicsMass=250+minFor(slots,'physicsGrams');
export const v20MinimumTrampPhysicsMass=minFor(trampSlots,'physicsGrams');
export const v20SnowMinMass=minFor(snowSlots,'grams');
const sealEditions=[
 ['ice','Лёд','#cceaf4','#e9f3f5','#fbffff','#293d4d','#a1e2fa','#365d79'],
 ['ocean','Океан','#42a9dc','#8eb7cb','#e2f5ff','#183449','#6ae4ff','#16465f'],
 ['mint','Мята','#87d9c0','#a0d8c8','#f1fffa','#225449','#b9ffd8','#265a52'],
 ['aurora','Аврора','#aa8de1','#c4b5e9','#f4eaff','#41335a','#f7aef0','#504272'],
 ['gold','Золото','#f7cc74','#e9d8b6','#fff5dc','#66482e','#ffe9a4','#805a30']
];
for(const [id,title,color,fur,muzzle,dark,accent,back] of sealEditions)
 beaverArt['seal-'+id]={name:'Тюлень · '+title,species:'seal',fur,muzzle,dark,accent,back};
// Common normalized polygon artwork for the shop, garage, and actual 3D decal.
export function sealStickerShapes(key){
 const a=beaverArt[key];if(a?.species!=='seal')return null;
 const out=[],poly=(points,col)=>out.push({points,col}),ellipse=(x,y,rx,ry,col,n=14)=>poly(Array.from({length:n},(_,i)=>[x+Math.cos(i*Math.PI*2/n)*rx,y+Math.sin(i*Math.PI*2/n)*ry]),col);
 ellipse(0,0,1,1,a.accent,24);ellipse(0,0,.92,.92,a.back,24);
 ellipse(.55,-.56,.075,.075,a.accent,8);ellipse(-.66,.25,.055,.055,a.accent,8);
 // A plump seal with a smooth round head, no external ears or beaver teeth.
 poly([[.46,.25],[.78,.07],[.83,.17],[.68,.37],[.84,.5],[.74,.61],[.43,.48]],a.dark);
 ellipse(.12,.23,.64,.40,a.fur,22);ellipse(.04,.40,.48,.19,a.muzzle,16);
 ellipse(-.23,-.17,.48,.47,a.fur,24);
 poly([[-.24,.25],[-.64,.52],[-.54,.64],[-.14,.42]],a.dark);
 poly([[.23,.25],[.48,.57],[.40,.64],[.08,.40]],a.fur);
 ellipse(-.39,-.06,.20,.145,a.muzzle,14);ellipse(-.09,-.06,.20,.145,a.muzzle,14);
 for(const x of [-.42,-.07]){ellipse(x,-.29,.067,.088,a.dark,12);ellipse(x-.02,-.315,.023,.024,'#fff',8)}
 poly([[-.34,-.13],[-.15,-.13],[-.245,-.025]],a.dark);
 for(const sign of [-1,1])for(let i=0;i<2;i++){
  const x=-.245+sign*.16,y=.015+i*.065,dx=sign*.23;
  poly([[x,y],[x+dx,y-.03+i*.05],[x+dx,y-.012+i*.05],[x,y+.016]],a.dark);
 }
 for(const [x,y] of [[.28,.03],[.45,.14],[.37,.28]])ellipse(x,y,.045,.032,a.dark,8);
 return out;
}
for(const slot of [...allSlots,...snowSlots]){
 const ranked=catalog.filter(p=>p.slot===slot&&p.rarity==='limited').sort((a,b)=>a.grams-b.grams);
 for(const [i,[id,title,color]] of sealEditions.entries()){
  // Interleave with the next five premium upgrades. Gold is strongest, but never above the Beaver top five.
  const a=ranked[8-i],b=ranked[9-i],grams=round2((a.grams+b.grams)/2),price=Math.round((a.price+b.price)/2);
  const p=item('arseniy-seal-'+slot+'-'+id,slot,'Арсений','Тюлень · '+title,grams,price,color,'limited');
  catalog.push({...p,art:'seal-'+id,physicsGrams:(a.physicsGrams+b.physicsGrams)/2,sealSeries:true,gameEdition:true,...(snowSlots.includes(slot)?{snowSeries:true}:{})});
 }
}
// Crown Collection: ten original end-game Limited upgrades per component.
// The old inventory and price ladder stay intact; every new model is a little lighter.
const crownEditions=[
 ['glacier','Polar Crown','#a9e3ff','glacier'],['jade','Jade Current','#65cfa0','forest'],
 ['ruby','Ruby Dam','#df6577','sunset'],['storm','Thunder Crown','#929df3','storm'],
 ['obsidian','Obsidian King','#484f63','night'],['plasma','Plasma Beaver','#51dec9','cyber'],
 ['nebula','Nebula Crown','#baa0f5','space'],['sun','Solar Emperor','#ffcb72','gold'],
 ['diamond','Diamond Sovereign','#c2e9fa','quantum'],['infinity','Infinity Beaver','#f7f0ff','royal']
];
const crownLabels={deck:'Carbon Deck',bar:'Titanium Bar',fork:'Race Fork',wheels:'Hollow Wheels',clamp:'Micro Clamp',grips:'Air Grips','tramp-deck':'Foam Deck','tramp-bar':'Bounce Bar','snow-deck':'Snow Deck','snow-bar':'Snow Bar','snow-ski':'Glide Ski','snow-fork':'Snow Fork'};
for(const [id,title,color,base] of crownEditions)beaverArt['crown-'+id]={...beaverArt[base],name:title,accent:color,back:color};
for(const slot of [...allSlots,...snowSlots]){
 const oldBest=catalog.filter(p=>p.slot===slot).sort((a,b)=>a.grams-b.grams)[0];
 for(const [i,[id,title,color]] of crownEditions.entries()){
  const level=(i+1)/10,grams=round2(oldBest.grams*(1-.028*level)),physicsGrams=snowSlots.includes(slot)?grams:oldBest.physicsGrams*(1-.075*level);
  const price=Math.ceil(oldBest.price*(1+.18*level)/5)*5;
  catalog.push({...item('bw-crown-'+slot+'-'+id,slot,'Beaver Workshop',title+' · '+crownLabels[slot],grams,price,color,'limited'),physicsGrams,art:'crown-'+id,crownSeries:true,gameEdition:true,...(snowSlots.includes(slot)?{snowSeries:true}:{})});
 }
}
export const SNOW_STOCK_PER_CATEGORY=45;
export const PARK_BOUNDS={x:142,z:142,y:55};
export const NEW_PARK_BOUNDS={x:126,z:126,y:55};
export const NEW_PARK_IDS=['summit','harbor','canyon','snow'];
export const BOUNCE_PARK_IDS=['trampoline','bounce-flow','bounce-orbit'];
export const isBouncePark=park=>BOUNCE_PARK_IDS.includes(park);
export const BOUNCE_ARENA_BOUNDS={x:62,z:62,y:44};
export const PARK_IDS=['street',...NEW_PARK_IDS,...BOUNCE_PARK_IDS];
export const boundsForPark=park=>park==='trampoline'?TRAMP_BOUNDS:isBouncePark(park)?BOUNCE_ARENA_BOUNDS:NEW_PARK_IDS.includes(park)?NEW_PARK_BOUNDS:PARK_BOUNDS;
export const byId = Object.fromEntries(catalog.map(p => [p.id, p]));
export const starter = Object.fromEntries(slots.map(s=>[s,'base-'+s]));
export const trampStarter=Object.fromEntries(trampSlots.map(s=>[s,'base-'+s]));
export const snowStarter=Object.fromEntries(snowSlots.map(s=>[s,'base-'+s]));
export const allStarter={...starter,...trampStarter,...snowStarter};
export const slotsForPark=park=>isBouncePark(park)?trampSlots:park==='snow'?snowSlots:slots;
export const snowMass=equipped=>snowSlots.reduce((n,s)=>n+(byId[equipped?.[s]]?.slot===s?byId[equipped[s]].grams:byId[snowStarter[s]].grams),0);
export const snowMaxMass=snowMass(snowStarter),snowMinMass=snowSlots.reduce((n,s)=>n+Math.min(...catalog.filter(p=>p.slot===s).map(p=>p.grams)),0);
export const snowAgility=equipped=>Math.round(Math.max(0,Math.min(1,(snowMaxMass-snowMass(equipped))/(snowMaxMass-snowMinMass)))*100);

export const trampMass=equipped=>trampSlots.reduce((n,s)=>n+(byId[equipped?.[s]]?.slot===s?byId[equipped[s]].grams:byId[trampStarter[s]].grams),0);
export const trampMaxMass=trampMass(trampStarter),trampMinimumMass=trampSlots.reduce((n,s)=>n+Math.min(...catalog.filter(p=>p.slot===s).map(p=>p.grams)),0);
export const trampAgility=grams=>Math.round(Math.max(0,Math.min(1,(trampMaxMass-grams)/(trampMaxMass-trampMinimumMass)))*100);
export const fixedMass = 250;
export const mass = equipped => fixedMass + slots.reduce((sum,s)=>sum+(byId[equipped?.[s]]?.slot===s?byId[equipped[s]].grams:byId[starter[s]].grams),0);
export const maxMass = mass(starter);
export const minimumMass=fixedMass+slots.reduce((n,slot)=>n+Math.min(...catalog.filter(p=>p.slot===slot).map(p=>p.grams)),0);
// Effective inertia is calibrated from the shared improvement ladder, not the displayed grams directly.
const handlingPart=(s,equipped)=>byId[equipped?.[s]]?.slot===s?byId[equipped[s]].physicsGrams:byId[allStarter[s]].physicsGrams;
export const physicsMass=equipped=>fixedMass+slots.reduce((n,s)=>n+handlingPart(s,equipped),0);
export const trampPhysicsMass=equipped=>trampSlots.reduce((n,s)=>n+handlingPart(s,equipped),0);
export const physicsMaxMass=physicsMass(starter),trampPhysicsMaxMass=trampPhysicsMass(trampStarter);
export const minimumPhysicsMass=fixedMass+slots.reduce((n,s)=>n+Math.min(...catalog.filter(p=>p.slot===s).map(p=>p.physicsGrams)),0);
export const minimumTrampPhysicsMass=trampSlots.reduce((n,s)=>n+Math.min(...catalog.filter(p=>p.slot===s).map(p=>p.physicsGrams)),0);
export const handlingAgility=(equipped,bounce=false)=>{const [current,max,min]=bounce?[trampPhysicsMass(equipped),trampPhysicsMaxMass,minimumTrampPhysicsMass]:[physicsMass(equipped),physicsMaxMass,minimumPhysicsMass];return Math.round(Math.max(0,Math.min(1,(max-current)/(max-min)))*100)};
export const weightDelta=(part,equipped)=>round2(part.grams-(byId[equipped?.[part.slot]]||byId[allStarter[part.slot]]).grams);
export const STOCK_PER_CATEGORY=49;
export const agility = grams => Math.max(0,Math.min(100,Math.round((maxMass-grams)/(maxMass-minimumMass)*100)));
// Heavy builds have short virtual flights and far more rotational inertia.
export const airtime = grams => 2100+agility(grams)*18;
export const rarityLabels={starter:'Starter',standard:'Common',uncommon:'Uncommon',pro:'Rare',elite:'Epic',limited:'Limited',legendary:'Legendary'};
export const ROTATION_MS=5*60*1000;
export const stockCap=part=>({standard:5,uncommon:4,pro:3,elite:2,limited:1,legendary:1}[part.rarity]||0);
function rotationHash(value){let h=2166136261;for(const c of String(value)){h=Math.imul(h^c.charCodeAt(0),16777619);}h=Math.imul(h^(h>>>16),0x7feb352d);h=Math.imul(h^(h>>>15),0x846ca68b);return (h^(h>>>16))>>>0;}
function lightStock(slot,id,legendary,capacity){
 const pool=catalog.filter(p=>p.slot===slot&&p.lightSeries),ordered=rarity=>pool.filter(p=>p.rarity===rarity).map(p=>[p,rotationHash(id+'|light|'+p.id)]).sort((a,b)=>a[1]-b[1]).map(([p])=>p);
 const common=ordered('standard'),rare=ordered('pro'),epic=ordered('elite'),top=ordered(legendary?'legendary':'limited');
 const list=[common[0],common[1],rare[0],epic[0],epic[1],top[0]];
 for(const p of list)capacity[p.id]=rotationHash(id+'|light-qty|'+p.id)%(stockCap(p)+1);
 capacity[common[0].id]=3;capacity[rare[0].id]=2;capacity[epic[0].id]=1;capacity[top[0].id]=1;
 return list;
}
function progressionStock(slot,id,index,capacity){
 const group=catalog.filter(p=>p.slot===slot&&p.progressionSeries),choose=r=>group.filter(p=>p.rarity===r).sort((a,b)=>rotationHash(id+'|v11|'+a.id)-rotationHash(id+'|v11|'+b.id))[0];
 const lower=choose(['standard','pro','elite'][(id+index)%3]),top=choose((id+index)%2===0?'limited':'legendary');
 capacity[lower.id]=Math.min(2,stockCap(lower));capacity[top.id]=1;
 return [lower,top];
}
function expansionStock(slot,id,capacity){
 const result=[];
 for(const rarity of ['uncommon','legendary','limited']){
  const list=catalog.filter(p=>p.slot===slot&&p.expansionSeries&&p.rarity===rarity).sort((a,b)=>rotationHash(id+'|v20|'+a.id)-rotationHash(id+'|v20|'+b.id)).slice(0,3);
  list.forEach((p,i)=>{capacity[p.id]=i===0?stockCap(p):rotationHash(id+'|v20-qty|'+p.id)%(stockCap(p)+1)});
  result.push(...list);
 }
 return result;
}
function sealStock(slot,id,capacity){
 const list=catalog.filter(p=>p.slot===slot&&p.sealSeries),offset=[...allSlots,...snowSlots].indexOf(slot);
 const p=list[((id+offset)%list.length+list.length)%list.length];capacity[p.id]=1;return p;
}
const crownPool=Object.fromEntries([...allSlots,...snowSlots].map(slot=>[slot,catalog.filter(p=>p.slot===slot&&p.crownSeries)]));
function crownStock(slot,id,capacity){
 const list=crownPool[slot],offset=[...allSlots,...snowSlots].indexOf(slot);
 const p=list[((id+offset*3)%list.length+list.length)%list.length];capacity[p.id]=1;return p;
}
let rotationCache=null;
export function shopRotation(now=Date.now()){
 const id=Math.floor(now/ROTATION_MS);
 if(rotationCache?.id===id)return rotationCache;
 const ordered=(pool,salt)=>pool.map(p=>({p,h:rotationHash(id+'|'+salt+'|'+p.id)})).sort((a,b)=>a.h-b.h||a.p.id.localeCompare(b.p.id)).map(x=>x.p);
 const items=[],capacity={};
 for(const [index,slot] of slots.entries()){
  const pool=catalog.filter(p=>p.slot===slot&&p.price>0&&!p.lightSeries&&!p.progressionSeries&&!p.expansionSeries&&!p.sealSeries&&!p.crownSeries);
  const preferred=pool.filter(p=>p.brand!=='Beaver Workshop'||p.rarity==='elite'||p.rarity==='limited');
  const cheapLimit={deck:180,bar:115,fork:95,wheels:90,clamp:55,grips:35}[slot];
  const common=ordered(preferred.filter(p=>p.rarity==='standard'),slot+'common');
  const cheap=common.filter(p=>p.price<=cheapLimit);
  const baseline=cheap[0]||common[0];
  const basics=[baseline];
  const distinct=(list,from,limit)=>{for(const p of from){if(list.length>=limit)break;if(!list.includes(p))list.push(p)}};
  distinct(basics,common.filter(p=>p.brand==='Ethic DTC'),3);
  for(const p of common){if(basics.length>=10)break;if(!basics.some(q=>q.brand===p.brand))basics.push(p)}
  // Existing low-tier Workshop items remain obtainable in occasional legacy rotations.
  if(id%7===index){const legacy=ordered(pool.filter(p=>p.brand==='Beaver Workshop'&&p.rarity==='standard'),slot+'legacy')[0];if(legacy)basics.push(legacy)}
  distinct(basics,common,14);
  const rare=ordered(preferred.filter(p=>p.rarity==='pro'),slot+'rare');
  const rarePicks=[];if(id%9===index){const legacy=ordered(pool.filter(p=>p.brand==='Beaver Workshop'&&p.rarity==='pro'),slot+'legacy-pro')[0];if(legacy)rarePicks.push(legacy)}distinct(rarePicks,rare.filter(p=>p.brand==='Ethic DTC'),2);distinct(rarePicks,rare,9);
  const elite=ordered(preferred.filter(p=>p.rarity==='elite'),slot+'premium');
  const elitePicks=[];distinct(elitePicks,elite.filter(p=>p.brand==='Ethic DTC'),1);distinct(elitePicks,elite.filter(p=>p.art),2);distinct(elitePicks,elite,7);
  const limitedTurn=(index+id)%slots.length<3;
  const limited=ordered(pool.filter(p=>p.rarity==='limited'),slot+'limited');
  const limitedPick=limitedTurn?(((index+id)%slots.length<2?limited.find(p=>p.art):limited.find(p=>!p.art))||limited[0]):null;
  const selected=[...basics,...rarePicks,...elitePicks.slice(0,6),limitedPick||elitePicks[6]].filter(Boolean);
  // Fill a small category from additional compatible models if required.
  distinct(selected,ordered(pool.filter(p=>p.rarity!=='limited'),slot+'fill'),30);
  for(const p of selected){const max=stockCap(p);capacity[p.id]=rotationHash(id+'|qty|'+p.id)%(max+1);}
  // Every category always offers affordable gear, a rare item, and a mixture of empty and scarce stock.
  if(baseline)capacity[baseline.id]=5;
  if(basics[1])capacity[basics[1].id]=0;
  if(basics[2])capacity[basics[2].id]=1;
  if(rarePicks[0])capacity[rarePicks[0].id]=Math.max(1,capacity[rarePicks[0].id]);
  if(elitePicks[0])capacity[elitePicks[0].id]=Math.max(1,capacity[elitePicks[0].id]);
  if(limitedPick)capacity[limitedPick.id]=1;
  items.push(...selected,...lightStock(slot,id,(index+id)%slots.length<2,capacity),...progressionStock(slot,id,index,capacity),...expansionStock(slot,id,capacity),sealStock(slot,id,capacity),crownStock(slot,id,capacity));
 }
 rotationCache={id,endsAt:(id+1)*ROTATION_MS,items:items.map(p=>p.id),capacity};
 return rotationCache;
}

let trampRotationCache=null;
export function trampolineRotation(now=Date.now()){const id=Math.floor(now/ROTATION_MS);if(trampRotationCache?.id===id)return trampRotationCache;const items=[],capacity={};for(const [index,slot] of trampSlots.entries()){const pool=catalog.filter(p=>p.slot===slot&&p.price>0&&!p.lightSeries&&!p.progressionSeries&&!p.expansionSeries&&!p.sealSeries&&!p.crownSeries),order=rarity=>pool.filter(p=>p.rarity===rarity).sort((a,b)=>rotationHash(id+'|bounce|'+a.id)-rotationHash(id+'|bounce|'+b.id));const common=order('standard'),cheap=common.find(p=>p.price<=65)||common[0],basic=[cheap,...common.filter(p=>p!==cheap).slice(0,13)],rare=order('pro').slice(0,9),epic=order('elite'),epicPick=[epic.find(p=>p.art),...epic.filter(p=>!p.art).slice(0,4)],limited=order('limited').slice(0,2);for(const p of [...basic,...rare,...epicPick,...limited]){items.push(p.id);capacity[p.id]=rotationHash(id+'|bounce-qty|'+p.id)%(stockCap(p)+1)}capacity[cheap.id]=5;capacity[basic[1].id]=0;capacity[basic[2].id]=1;capacity[rare[0].id]=Math.max(1,capacity[rare[0].id]);capacity[epicPick[0].id]=1;for(const p of limited)capacity[p.id]=1;items.push(...lightStock(slot,id,(index+id)%trampSlots.length===0,capacity).map(p=>p.id),...progressionStock(slot,id,index,capacity).map(p=>p.id),...expansionStock(slot,id,capacity).map(p=>p.id),sealStock(slot,id,capacity).id,crownStock(slot,id,capacity).id);}return trampRotationCache={id,endsAt:(id+1)*ROTATION_MS,items,capacity}}

let snowRotationCache;
const snowPools=Object.fromEntries(snowSlots.map(s=>[s,Object.fromEntries(snowRarities.map(r=>[r,catalog.filter(p=>p.slot===s&&p.rarity===r&&!p.expansionSeries&&!p.sealSeries&&!p.crownSeries)]))]));
export function snowRotation(now=Date.now()){
 const id=Math.floor(now/ROTATION_MS);if(snowRotationCache?.id===id)return snowRotationCache;
 const items=[],capacity={};
 for(const slot of snowSlots){
  const pool=snowPools[slot],order=r=>[...pool[r]].sort((a,b)=>rotationHash(id+'|snow|'+a.id)-rotationHash(id+'|snow|'+b.id));
  const common=order('standard'),cheap=pool.standard[0],basic=[cheap,...common.filter(p=>p!==cheap).slice(0,13)],rare=order('pro').slice(0,8),epic=order('elite').slice(0,6),legend=order('legendary').slice(0,4),limited=order('limited').slice(0,2);
  for(const p of [...basic,...rare,...epic,...legend,...limited]){items.push(p.id);capacity[p.id]=rotationHash(id+'|snow-qty|'+p.id)%(stockCap(p)+1)}
  capacity[cheap.id]=5;capacity[basic[1].id]=0;capacity[basic[2].id]=1;capacity[rare[0].id]=2;capacity[epic[0].id]=1;capacity[legend[0].id]=1;capacity[limited[0].id]=1;items.push(...expansionStock(slot,id,capacity).map(p=>p.id),sealStock(slot,id,capacity).id,crownStock(slot,id,capacity).id);
 }
 return snowRotationCache={id,endsAt:(id+1)*ROTATION_MS,items,capacity};
}
