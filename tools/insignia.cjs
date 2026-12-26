// Pixel lettering on an 11-unit cap line. "y" descends two units. The two
// plus signs, diagonal of the V and counters are native paths, not fonts.
const {rect,draw,at,inset}=require('./frame.cjs');
const {optic}=require('./traveler.cjs');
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
function equipment(i,w,h,small,name,sub,item,text){
 const pal=palettes[i],x=w/2,land=small?92:88;
 const scale=small?3.2:3;
 const body=i===3?at(optic,0,0,scale*1.05):at(item,-10.5*scale,-10.5*scale,scale);
 const tool=at(body,x,land*.52);
 const point=draw('M0 -5H2V-1H6V1H2V5H0V1H-4V-1H0Z',pal[0]);
 const glint=at(point,x+[25,18,24,0][i],i===3?land*.52-3:23,.89);
 let s=inset(w,h,'#0c172c','#314660',pal[3])+horizon(i,w,land);
 s+='<g class="relic'+(i===3?' hovering':'')+'">'+tool+'</g>';
 s+='<g opacity="0" class="edgeFlash" style="animation-delay:-'+(i*2+.6)+'s">'+glint+'</g>';
 s+=at(wordmark(name,i,small,text),x,land+8);
 s+=text(x,h-15,sub,small?23:18.6,'#c9d6e9',480,'text-anchor="middle"');
 return s;
}
const effects='<style>@media(prefers-reduced-motion:no-preference){.edgeFlash{animation:edge 8s steps(5) infinite}.hovering{animation:float 4s ease-in-out infinite}@keyframes edge{0%,14%,100%{opacity:0}6%{opacity:1}}@keyframes float{0%,100%{transform:translateY(2px)}50%{transform:translateY(-3px)}}}</style>';
module.exports={equipment,effects};
