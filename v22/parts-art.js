// Original, stylized Canvas artwork. No copied manufacturer logos or photographs.
import {beaverArt,sealStickerShapes} from './catalog.js';
const TAU=Math.PI*2;
function line(c,a,b,width,color){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();}
function circle(c,x,y,r,fill,stroke=null,w=1){c.beginPath();c.arc(x,y,r,0,TAU);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke();}}
function poly(c,points,fill,stroke=null){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}}
function metallic(c,a,b,color,width){line(c,a,b,width+4,'#10151a');line(c,a,b,width,color);line(c,[a[0]-1,a[1]-1],[b[0]-1,b[1]-1],Math.max(1,width*.18),'#ffffff65');}
function wheel(c,x,y,r,color){circle(c,x,y,r,'#101317','#656d74',1.8);circle(c,x,y,r*.76,color);circle(c,x,y,r*.57,'#20272d');for(let i=0;i<6;i++)line(c,[x,y],[x+Math.cos(i*TAU/6)*r*.58,y+Math.sin(i*TAU/6)*r*.58],r*.14,color);circle(c,x,y,r*.22,'#d7e2e8','#15181d',1.2);}
// Each sticker is original vector-like Canvas illustration; no trademark artwork or external images.
function beaverSticker(c,key,x,y,r,border=true){
 const p=beaverArt[key];if(!p)return;c.save();c.translate(x,y);c.scale(r/32,r/32);c.shadowBlur=0;c.shadowOffsetY=0;
 if(p.species==='seal'){for(const {points,col} of sealStickerShapes(key))poly(c,points.map(([x,y])=>[x*32,y*32]),col);c.restore();return;}
 if(border){circle(c,0,0,32,p.back,p.accent,2.4);circle(c,0,0,28,null,'#ffffff30',1);}
 // Stars, water ripples and the beaver's recognizable ears, cheeks, teeth and tail.
 for(const side of [-1,1]){circle(c,side*23,-12,2,p.accent);circle(c,side*26,6,1.3,'#f8f6df');}
 c.save();c.rotate(-.56);c.fillStyle=p.dark;c.beginPath();c.ellipse(18,13,9,16,.12,0,TAU);c.fill();for(let i=-1;i<=1;i++){line(c,[11,9+i*6],[23,14+i*6],1.2,p.fur);line(c,[12,15+i*6],[22,9+i*6],1.2,p.fur)}c.restore();
 circle(c,-16,-15,8.5,p.dark);circle(c,16,-15,8.5,p.dark);circle(c,-16,-15,5.4,p.muzzle);circle(c,16,-15,5.4,p.muzzle);
 c.fillStyle=p.fur;c.beginPath();c.ellipse(0,0,22,22,0,0,TAU);c.fill();
 circle(c,-9,4,10,p.muzzle);circle(c,9,4,10,p.muzzle);circle(c,-9,-5,2.8,p.dark);circle(c,9,-5,2.8,p.dark);circle(c,-9.6,-6.0,.9,'#fff');circle(c,8.4,-6.0,.9,'#fff');
 if(key==='cyber'||key==='quantum'||key==='space'){c.strokeStyle=p.dark;c.lineWidth=2;c.fillStyle=p.accent;c.beginPath();c.roundRect(-17,-10,34,10,4);c.fill();c.stroke();line(c,[-12,-5],[12,-5],1.4,'#ffffffaa')}
 c.fillStyle=p.dark;c.beginPath();c.ellipse(0,2,6,4,0,0,TAU);c.fill();line(c,[0,6],[0,9],1.5,p.dark);
 c.fillStyle='#fffae7';c.fillRect(-6,9,5.5,9);c.fillRect(.5,9,5.5,9);line(c,[-4,19],[4,19],1,p.dark);
 if(['gold','royal','glacier','night'].includes(key)){poly(c,[[-14,-19],[-14,-28],[-6,-23],[0,-30],[6,-23],[14,-28],[14,-19]],p.accent,p.dark)}
 if(['forest','sunset','storm','lava','ghost'].includes(key)){line(c,[-17,-14],[17,-14],3,p.accent);circle(c,0,-15,3,p.dark)}
 c.restore();
}
export function renderPart(canvas,part){const c=canvas.getContext('2d');const w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);c.save();c.translate(w/2,h/2);c.scale(Math.min(w/245,h/145),Math.min(w/245,h/145));let col=part.color||'#a3b2bb';c.shadowColor='#0009';c.shadowBlur=14;c.shadowOffsetY=9;switch(part.slot){case 'snow-ski':c.rotate(-.16);for(const y of [-23,21]){poly(c,[[-98,y+4],[-83,y-10],[71,y-10],[96,y-19],[104,y-10],[87,y+4],[-91,y+11]],col,'#29485e');line(c,[-68,y-3],[63,y-3],3,'#eaf6ff');metallic(c,[-5,y-7],[18,y-7],'#586a7d',9)}break;case 'snow-deck':case 'tramp-deck':c.rotate(-.16);c.fillStyle='#19242d';c.beginPath();c.roundRect(-94,-8,188,42,18);c.fill();c.fillStyle=col;c.beginPath();c.roundRect(-94,-17,188,40,18);c.fill();c.fillStyle='#344551';c.beginPath();c.roundRect(-82,-11,164,18,8);c.fill();metallic(c,[-65,2],[-61,-34],col,14);break;case 'deck':c.rotate(-.16);poly(c,[[-92,-12],[67,-12],[91,4],[-70,17]],col,'#10151a');poly(c,[[-70,17],[91,4],[91,13],[-70,27],[-92,9],[-92,-12]],'#5a626b','#0e1013');poly(c,[[-81,-8],[64,-8],[73,0],[-66,12]],'#252b31');for(let i=-68;i<60;i+=13)line(c,[i,-5],[i+10,5],.8,'#525e63');metallic(c,[-67,9],[-57,-25],col,11);metallic(c,[-57,-25],[-50,-37],col,14);break;
case 'snow-bar':case 'tramp-bar':case 'bar':c.rotate(-.16);metallic(c,[0,55],[0,-43],col,12);metallic(c,[-72,-43],[72,-43],col,10);if(part.name.includes('Y-')||part.name.includes('Almasty')){metallic(c,[0,-17],[-31,-43],col,6);metallic(c,[0,-17],[31,-43],col,6);}line(c,[-72,-43],[-45,-43],14,'#20252a');line(c,[45,-43],[72,-43],14,'#20252a');break;
case 'snow-fork':case 'fork':c.rotate(.18);metallic(c,[0,-59],[0,10],col,13);metallic(c,[-13,4],[-24,45],col,10);metallic(c,[13,4],[24,45],col,10);metallic(c,[-13,4],[13,4],col,10);circle(c,-24,45,4,'#10151a','#ccd5d9');circle(c,24,45,4,'#10151a','#ccd5d9');break;
case 'wheels':wheel(c,-29,5,39,col);wheel(c,38,-7,39,col);break;
case 'clamp':c.rotate(-.22);poly(c,[[-22,-47],[22,-47],[30,-34],[30,35],[20,45],[-20,45],[-30,35],[-30,-34]],col,'#11161b');c.fillStyle='#192025';c.beginPath();c.ellipse(0,-39,22,10,0,0,TAU);c.fill();for(let j=-15;j<=29;j+=21)circle(c,16,j,4,'#15191d','#d5dce0');line(c,[-22,-27],[-22,31],3,'#ffffff50');break;
case 'grips':for(let x of [-35,35]){c.save();c.translate(x,0);c.rotate(-.25);line(c,[0,-40],[0,40],28,col);for(let y=-35;y<=35;y+=5)line(c,[-13,y],[13,y],2,'#10141888');circle(c,0,-40,13,'#232a30');c.restore();}break;}
if(part.art){
 // The large collectible seal is paired with an actual smaller print on the illustrated part.
 const art=part.art;
 if(part.slot==='deck'||part.slot==='tramp-deck'||part.slot==='snow-deck'){beaverSticker(c,art,26,-1,12);beaverSticker(c,art,-22,4,8,false)}
 if(part.slot==='bar'||part.slot==='tramp-bar'||part.slot==='snow-bar')beaverSticker(c,art,0,8,7);
 if((part.slot==='fork'||part.slot==='snow-fork'))beaverSticker(c,art,0,-24,8);
 if(part.slot==='wheels'){beaverSticker(c,art,-29,5,16);beaverSticker(c,art,38,-7,16)}
 if(part.slot==='clamp')beaverSticker(c,art,-4,4,18);
 if(part.slot==='snow-ski'){beaverSticker(c,art,-45,-23,10);beaverSticker(c,art,38,21,10)}
 if(part.slot==='grips'){beaverSticker(c,art,-35,7,10);beaverSticker(c,art,35,-7,10)}
 // Full-size portrait stays readable in small mobile cards.
 c.restore();c.save();c.translate(w/2,h/2);c.scale(Math.min(w/245,h/145),Math.min(w/245,h/145));beaverSticker(c,art,89,-40,24);
}
c.restore();}
export function renderScooter(canvas,parts={}){const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);c.save();c.translate(w*.52,h*.60);const s=Math.min(w/570,h/380);c.scale(s,s);c.shadowColor='#0008';c.shadowBlur=16;c.fillStyle='#0005';c.beginPath();c.ellipse(0,110,210,15,0,0,TAU);c.fill();c.shadowBlur=0;let d=parts.deck?.color||'#8a9ba8',b=parts.bar?.color||'#c4ced7',f=parts.fork?.color||'#a3b1b8',wh=parts.wheels?.color||'#b9ef56',cl=parts.clamp?.color||'#909da3',gr=parts.grips?.color||'#414a51';wheel(c,-158,75,31,wh);wheel(c,151,75,31,wh);poly(c,[[-170,44],[112,44],[135,55],[-155,63]],d,'#171c20');poly(c,[[-155,63],[135,55],[135,69],[-155,77],[-170,58],[-170,44]],'#56626c','#151a1e');poly(c,[[-158,47],[102,47],[114,54],[-151,58]],'#22282d');metallic(c,[112,55],[131,9],d,19);metallic(c,[151,75],[131,4],f,16);metallic(c,[131,4],[84,-163],b,15);metallic(c,[130,4],[122,-23],cl,23);metallic(c,[28,-167],[141,-157],b,13);line(c,[28,-167],[55,-165],20,gr);line(c,[116,-159],[141,-157],20,gr);if(parts.deck?.art)beaverSticker(c,parts.deck.art,-20,51,13);if(parts.wheels?.art){beaverSticker(c,parts.wheels.art,-158,75,13);beaverSticker(c,parts.wheels.art,151,75,13)}if(parts.bar?.art)beaverSticker(c,parts.bar.art,110,-75,10);if(parts.clamp?.art)beaverSticker(c,parts.clamp.art,126,-11,10);if(parts.fork?.art)beaverSticker(c,parts.fork.art,142,40,9);if(parts.grips?.art)beaverSticker(c,parts.grips.art,38,-166,8);c.restore();}

export function renderTrampolineScooter(canvas,parts={}){const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);c.save();c.translate(w*.50,h*.65);const s=Math.min(w/440,h/320);c.scale(s,s);const d=parts['tramp-deck']?.color||'#52668e',b=parts['tramp-bar']?.color||'#b3c5d8';c.fillStyle='#0005';c.beginPath();c.ellipse(0,65,171,15,0,0,TAU);c.fill();c.save();c.rotate(-.10);c.fillStyle='#17242e';c.beginPath();c.roundRect(-157,10,314,51,25);c.fill();c.fillStyle=d;c.beginPath();c.roundRect(-157,0,314,48,24);c.fill();c.fillStyle='#405365';c.beginPath();c.roundRect(-145,6,290,24,12);c.fill();metallic(c,[115,15],[90,-169],b,15);metallic(c,[32,-169],[148,-169],b,15);line(c,[32,-169],[58,-169],19,'#233342');line(c,[122,-169],[148,-169],19,'#233342');if(parts['tramp-deck']?.art)beaverSticker(c,parts['tramp-deck'].art,-26,20,19);if(parts['tramp-bar']?.art)beaverSticker(c,parts['tramp-bar'].art,96,-87,12);c.restore();c.restore();}

export function renderSnowScooter(canvas,parts={}){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);c.save();c.translate(w*.50,h*.65);c.scale(Math.min(w/510,h/340),Math.min(w/510,h/340));
 const d=parts['snow-deck']?.color||'#92acc7',b=parts['snow-bar']?.color||'#a6bccf',sk=parts['snow-ski']?.color||'#66add5',f=parts['snow-fork']?.color||'#91a8ba';
 c.fillStyle='#182a3b55';c.beginPath();c.ellipse(0,80,209,15,0,0,TAU);c.fill();
 for(const x of [-106,147]){const l=x<0?96:62;poly(c,[[x-l,66],[x-l+16,50],[x+l-22,50],[x+l,43],[x+l+5,57],[x+l-7,65],[x-l+12,75]],sk,'#263d50');line(c,[x-l+16,60],[x+l-18,59],4,'#e3f2fc');metallic(c,[x,54],[x,30],f,16);if(parts['snow-ski']?.art)beaverSticker(c,parts['snow-ski'].art,x,57,11)}
 poly(c,[[-178,14],[114,14],[133,30],[-155,41]],d,'#253546');poly(c,[[-155,41],[133,30],[133,46],[-156,54],[-178,35],[-178,14]],'#405367','#263949');poly(c,[[-160,20],[105,20],[115,27],[-154,35]],'#304656');
 metallic(c,[147,54],[125,-1],f,17);metallic(c,[125,-1],[85,-157],b,15);metallic(c,[28,-160],[140,-153],b,15);line(c,[28,-160],[55,-158],20,'#253546');line(c,[114,-155],[140,-153],20,'#253546');if(parts['snow-deck']?.art)beaverSticker(c,parts['snow-deck'].art,-25,30,18);if(parts['snow-bar']?.art)beaverSticker(c,parts['snow-bar'].art,105,-85,12);if(parts['snow-fork']?.art)beaverSticker(c,parts['snow-fork'].art,139,27,10);c.restore();
}
