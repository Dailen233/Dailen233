const {trim}=require('./foreground.cjs');
// Pixel lettering on an 11-unit cap line. "y" descends two units. The two
// plus signs, diagonal of the V and counters are native paths, not fonts.
const {rect,draw,at,inset}=require('./frame.cjs');
const {optic}=require('./traveler.cjs');
const {fade,lamp,glow,spark}=require('./motion.cjs');
const glyphs={
 G:[10,'M2 0H8V1H9V2H10V4H7V3H3V8H7V7H5V5H10V10H9V11H2V10H1V9H0V2H1V1H2Z'],
 o:[8,'M1 3H7V4H8V10H7V11H1V10H0V4H1ZM3 5V9H5V5Z'],
 P:[9,'M0 0H7V1H8V2H9V6H8V7H7V8H3V11H0ZM3 2V6H6V2Z'],
 y:[8,'M0 3H3V9H5V3H8V12H7V13H1V11H5V10H1V9H0Z'],
 t:[6,'M1 1H4V3H6V5H4V9H6V11H2V10H1V5H0V3H1Z'],
 h:[8,'M0 0H3V4H4V3H7V4H8V11H5V5H3V11H0Z'],
 n:[8,'M0 3H2V4H3V3H7V4H8V11H5V5H3V11H0Z'],
 C:[10,'M2 0H8V1H9V2H10V4H7V3H6V2H4V3H3V8H4V9H6V8H7V7H10V9H9V10H8V11H2V10H1V9H0V2H1V1H2Z'],
 '+':[7,'M2 2H5V4H7V7H5V9H2V7H0V4H2Z'],
 V:[11,'M0 0H3V5H4V7H5V8H6V7H7V5H8V0H11V6H10V8H9V9H8V10H7V11H4V10H3V9H2V8H1V6H0Z']
};
const palettes=[
 ['#e6ffff','#97fdff','#56dffc','#2898ea','#165c94'],
 ['#fffad9','#ffe99a','#ffca53','#f39332','#87422f'],
 ['#f4f5ff','#d4d9ff','#a8a1ff','#8b63ef','#53309a'],
 ['#f0fff8','#a9ffe2','#58efd1','#1ebcba','#126784']
];
const panels=['#14334c','#342739','#282550','#10383e'];
function wordmark(name,i,small,text){
 const key='mark'+i,pal=palettes[i];
 // Keep future edits readable while a new set of glyphs is being drawn.
 if([...name].some(c=>!glyphs[c])){
  const size=Math.min(small?41:34,(small?232:167)/Math.max([...name].length*.72,1));
  return text(0,small?42:34,name,size,pal[1],800,'text-anchor="middle"');
 }
 const pitch=(small?3.85:3.2)*(i===1?.87:1);
 let pos=0,d='';
 for(const c of name){
  const [w,path]=glyphs[c];
  d+='<path transform="translate('+pos+' 0)" fill-rule="evenodd" d="'+path+'"/>';
  pos+=w+(i===2?1.6:1);
 }
 const width=pos-(i===2?1.6:1);
 const slope=i===0?' transform="translate(1) skewX(-10)"':'';
 const stops=pal.slice(0,4).map((c,j)=>'<stop offset="'+j/4+'" stop-color="'+c+'"/><stop offset="'+(j+1)/4+'" stop-color="'+c+'"/>').join('');
 const id='url(#'+key+'-ink)';
 const defs='<defs><g id="'+key+'"'+slope+'>'+d+'</g><linearGradient id="'+key+'-ink" x1="0" x2="0" y1="0" y2="11" gradientUnits="userSpaceOnUse">'+stops+'</linearGradient></defs>';
 function layer(offset,paint,border){
  return '<use xlink:href="#'+key+'" fill="'+paint+'" y="'+offset+'"'+(border?' stroke="'+border+'" stroke-width="1.12" paint-order="stroke"':'')+'/>';
 }
 let flair='';
 if(i===0){
  const wind=rect(-7,3,6,1,pal[1])+rect(-5,5,4,1,pal[2])+rect(-4,7,2,1,pal[3]);
  flair=wind+rect(width+1,5,3,1,pal[2])+rect(width+2,7,5,1,pal[3]);
 }
 if(i===3){
  const focus=draw('M-4 3V0H-1V1H-3V3ZM-4 8V11H-1V10H-3V8Z',pal[2]);
  flair=focus+'<g transform="translate('+width+' 0) scale(-1 1)">'+focus+'</g>';
 }
 const body=flair+layer(1.2,pal[4],'#030818')+layer(0,id,'#030818');
 return defs+at(body,-width*pitch/2,0,pitch);
}
// The four equipment slots share a horizon. Each has its own backlight
// and instrument marks. Geometry and colour remain readable without motion.
function horizon(i,w,h){
 const pal=palettes[i],key='sky'+i;
 let seed=1947+317*i;
 const int=n=>Math.floor(n*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));
 let s='<defs><radialGradient id="'+key+'"><stop stop-color="'+pal[2]+'" stop-opacity=".37"/><stop offset=".47" stop-color="'+pal[3]+'" stop-opacity=".13"/><stop offset="1" stop-color="'+pal[4]+'" stop-opacity="0"/></radialGradient></defs>';
 s+=rect(7,5,w-14,h-4,panels[i])+rect(7,5,w-14,h-4,'url(#'+key+')');
 let stars='';
 for(let j=0;j<33;j++){
  const x=12+int(w-24),y=10+int(h-18);
  const side=j%4===0?2:1;
  stars+='M'+x+' '+y+'h'+side+'v'+side+'h-'+side+'Z';
 }
 s+='<g opacity=".56">'+draw(stars,pal[1])+'</g>';
 for(let layer=0;layer<2;layer++){
  let steps='M7 '+(h+2),v=0;
  for(let x=7;x<w-7;x+=3){
   v=v*.7+int(5)-2;
   const height=15+Math.round(7*Math.cos(x*.061+i)+v+10*Math.abs(x-w/2)/(w/2))-layer*9;
   steps+='V'+(h-height)+'H'+Math.min(w-7,x+3);
  }
  s+=draw(steps+'V'+(h+3)+'Z',layer?'#0c172c':'#16213c');
 }
 return s+rect(7,h-2,w-14,7,'#0c172c');
}
// All four slots run on one clock. An accent gets the first 20% of its own
// cycle, then rests. Each slot starts a quarter-cycle after its neighbour.
const period=10.4;
const phase=i=>(.35+(4-i)*period/4)%period;
function sword(sprite,play){
 const edge='<defs><clipPath id="steel">'+sprite('wcb')+'</clipPath></defs>';
 const band=draw('M-4 -2H0L4 2H0ZM-6 -2H-5L-1 2H-2Z','#ffffff');
 const slash=play('steelSweep',band,period,[[0,8,13,0],[3,10,11,.8],[11,21,0,.96],[12,23,-2,0],[100,8,13,0]],phase(0));
 const ice=play('iceEdge',glow('frost',0,0,6)+spark(0,0,1.17,'#f1ffff'),period,
  [[0,9,11,0,.2],[4,11,10,.58,.53],[10,19.5,1.5,1,1.18],[12,19.5,1.5,.96,.9],[18,19.5,1.5,0,.18],[100,9,11,0,.2]],phase(0));
 const raise=play('drawSword',sprite()+'<g clip-path="url(#steel)">'+slash+'</g>'+ice,period,
  [[0],[4,-.6,.55],[10,.96,-.82],[14,.85,-.68],[20],[100]],phase(0),1,'ease-in-out');
 return edge+lamp('frost','#8affff')+at(raise,-10.5,-10.5);
}
function scepter(sprite,play){
 const orbit=[[0,-7,1,0],[3,-6,2,.55],[7,0,3,1],[11,6,0,.9],[14,3,-2,.45],[18,-6,-1,0],[100,-7,1,0]];
 const speck=spark(0,0,.55)+glow('amber',0,0,2.4);
 const fireflies=play('goldDust',speck,period,orbit,phase(1))+
  '<g transform="scale(-1 -1)">'+play('goldDust',speck,period,orbit,phase(1))+'</g>';
 const charge=play('crystalLight',glow('amber',0,0,7.3)+spark(0,0,1.17),period,
  fade([[0,0],[6,.41],[10,.91],[13,.52],[20,0],[100,0]]),phase(1));
 const stone=play('liftCrystal',at(sprite('wcb'),-15.5,-4.5)+charge,4,
  [[0,0,.42],[50,0,-.9],[100,0,.42]],.6,1,'ease-in-out');
 return lamp('amber','#ffda76')+at(sprite('yg'),-10.5,-10.5)+at(stone+fireflies,5,-6);
}
function longbow(sprite,play){
 // Keep both ends on the limbs. The nock follows the arrow's diagonal,
 // so string angle and length come from the same draw distance as the shaft.
 const pull=[[0,0],[4,.55],[9,2.62],[11,2.7],[12.4,-1.78],[14,.48],[16,-.19],[19,0],[100,0]];
 function string(x,y,key){
  const dx=4.5-x,dy=15.5-y,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);
  const keys=pull.map(([p,d])=>[p,0,0,1,Math.hypot(dx-d,dy+d)/len,1,
   (Math.atan2(dy+d,dx-d)-angle)*180/Math.PI]);
  const thread=play(key,rect(0,-.42,len,.84,'#b3c7f8'),period,keys,phase(2),1);
  return '<g transform="translate('+x+' '+y+') rotate('+(angle*180/Math.PI)+')">'+thread+'</g>';
 }
 const hit=play('arrowLight',glow('violet',0,0,6.4)+spark(0,0,1.15),period,
  fade([[0,0],[8,.19],[11,.52],[12.4,1],[17,0],[100,0]]),phase(2));
 const arrow=play('drawArrow',sprite('rwcb')+at(hit,19,1.5),period,pull.map(([p,d])=>[p,-d,d]),phase(2),1);
 const flash=play('stringEcho',draw('M-1 20L14 6L0 21Z','#e2d5ff'),period,
  fade([[0,0],[11,0],[12.5,.68],[16,0],[100,0]]),phase(2));
 const limbs=rect(12,6,3,1,'#ffd57c')+rect(13,7,3,1,'#b96939')+sprite('yg');
 return lamp('violet','#dbb5ff')+at(string(2.5,2.5,'upperCord')+string(18.5,18.5,'lowerCord')+limbs+flash+arrow,-10.5,-10.5);
}
function camera(_,play){
 const corners=draw('M-6 -6H-3V-5H-5V-3H-6ZM6 -6H3V-5H5V-3H6ZM-6 6H-3V5H-5V3H-6ZM6 6H3V5H5V3H6Z','#abfff1');
 const focus=play('lensFocus',corners,period,
  [[0,0,0,0,1.75],[6,0,0,.63,1.4],[9,0,0,.97,1.12],[14,0,0,.82,1.16],[19,0,0,0,1.32],[100,0,0,0,1.75]],phase(3));
 const glint=play('lensGlint',glow('irisLight',0,0,7)+spark(0,0,1.3),period,
  fade([[0,0],[8,.08],[11,1],[14,.38],[19,0],[100,0]]),phase(3));
 return lamp('irisLight','#52ffe2')+at(optic+focus+at(glint,.5,.5),0,0,1.05);
}
function equipment(i,w,h,small,name,sub,item,text,play){
 const pal=palettes[i],x=w/2,land=small?92:88;
 const scale=small?3.2:3;
 const sprite=[sword,scepter,longbow,camera][i](item,play);
 const [lift,tilt]=[[.85,0],[.75,3],[.65,-2],[1.13,0]][i];
 const low=[0,lift,1,1,1,-tilt],high=[0,-lift,1,1,1,tilt];
 const tool=play('hover'+i,sprite,[4.2,4.8,4.5,4][i],
  [[0,...low],[50,...high],[100,...low]],.8*i,1,'ease-in-out');
 let s=inset(w,h,'#0c172c','#314660',pal[3])+horizon(i,w,land);
 s+=trim(w,h,pal[3]);
 for(let j=0;j<3;j++){
  const mote=play("mote",spark(0,0,.63,pal[1]),5.8,[[0,0,0,0],[38,3,-10,.86],[75,1,-19,0],[100,0,-20,0]],i*1.4+j*1.9);
  s+=at(mote,x+[-48,51,38][j],land-[16,27,1][j]);
 }
 s+=at(tool,x,land*.52,scale);
 s+=at(wordmark(name,i,small,text),x,land+8);
 s+=text(x,h-15,sub,small?23:18.6,'#c9d6e9',480,'text-anchor="middle"');
 return s;
}
module.exports={equipment,phase,period};
