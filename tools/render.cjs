// Run with Node.js: node tools/render.cjs
// One unit is a terminal half-cell. Ranges are inclusive.
const fs = require('node:fs');
const path = require('node:path');
const glyphs = {
  D: [
    '0-8','0-9','0-10','0-2 8-11','0-2 9-11','0-2 9-11','0-2 9-11','0-2 9-11',
    '0-2 9-11','0-2 9-11','0-2 9-11','0-2 9-11','0-2 8-11','0-10','0-9','0-8'
  ],
  a: [
    '1-7','1-8','2-9','7-9','2-9','1-9','0-2 7-9','0-2 7-9','0-2 7-9','0-9','1-9','2-9'
  ],
  i: [
    '1-3','1-3','1-3','','0-3','0-3','1-3','1-3','1-3','1-3','1-3','1-3','1-3','1-3','1-3','1-3'
  ],
  l: [
    '0-2','0-2','0-2','0-2','0-2','0-2','0-2','0-2','0-2','0-2','0-2','0-2','0-3','0-5','1-5','2-5'
  ],
  e: [
    '2-7','1-8','0-9','0-2 7-9','0-2 7-9','0-9','0-8','0-2','0-3','0-9','1-9','2-8'
  ],
  n: [
    '0-7','0-8','0-9','0-2 6-9','0-2 7-9','0-2 7-9','0-2 7-9','0-2 7-9','0-2 7-9','0-2 7-9','0-2 7-9','0-2 7-9'
  ]
};
const cells = [];
let width = 0;
for (const rows of Object.values(glyphs)) {
  let last = 0;
  rows.forEach((row, i) => {
    if (!row) return;
    for (const span of row.split(' ')) {
      const [a,b] = span.split('-').map(Number);
      last = Math.max(last,b);
      for (let x=a; x<=b; x++) cells.push([width+x,16-rows.length+i]);
    }
  });
  width += last + 3;
}
width -= 2;
const W=960,H=336,X=12,Y=13,L=(W-width*X)/2,T=(H-16*Y)/2;
const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z';
const pixel=(x,y)=>box(L+x*X,T+y*Y,X,Y);
const outline=[];
for(let y=0;y<16;y++){
  const xs=cells.filter(c=>c[1]===y).map(c=>c[0]);
  for(let i=0;i<xs.length;i++){
    let a=xs[i];
    while(xs[i+1]===xs[i]+1) i++;
    outline.push(box(L+a*X,T+y*Y,(xs[i]-a+1)*X,Y));
  }
}
const shape=outline.join('');
// All tracks share a 16 s clock. A static frame can also be rendered with
// node tools/render.cjs <seconds> > still.svg
const time=process.argv[2]===undefined?null:Number(process.argv[2])%16;
let seed=233;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const integer=n=>Math.floor(rand()*n);
const round=x=>+x.toFixed(4);
const paint=(d,color,attrs='')=>'<path fill="'+color+'" d="'+d+'" '+attrs+'/>';
const group=(content,attr='')=>'<g '+attr+'>'+content+'</g>';
const use=(id,attrs='')=>'<use xlink:href="#'+id+'" '+attrs+'/>';
const clip=content=>group(content,'clip-path="url(#letters)"');
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const track=(body,keys,motion=false,discrete=false)=>{
  const data=keys.slice();
  if(data[0][0]>0) data.unshift([0,...data[0].slice(1)]);
  if(data.at(-1)[0]<16) data.push([16,...data.at(-1).slice(1)]);
  const vals=data.map(k=>k.slice(1).join(' '));
  const times=data.map(k=>+(k[0]/16).toFixed(6));
  if(times.some((t,i)=>i && t<=times[i-1])) throw Error(JSON.stringify(keys));
  const attr=v=>motion?'transform="translate('+v+')"':'opacity="'+v+'"';
  if(time!==null){
    const i=data.findIndex(k=>k[0]>time)-1;
    const f=discrete?0:(time-data[i][0])/(data[i+1][0]-data[i][0]);
    const v=data[i].slice(1).map((x,j)=>round(x+(data[i+1][j+1]-x)*f));
    return !motion && !v[0]?'':group(body,attr(v.join(' ')));
  }
  const tag=motion?'animateTransform attributeName="transform" type="translate"':'animate attributeName="opacity"';
  const mode=discrete?'discrete':'linear';
  return group('<'+tag+' dur="16s" repeatCount="indefinite" calcMode="'+mode+'" keyTimes="'+times.join(';')+'" values="'+vals.join(';')+'"/>'+body,attr(vals[0]));
};
const move=(body,keys,step=false)=>track(body,keys,true,step);
const fade=(body,keys)=>track(body,keys);
const flash=(body,a,b,edge=.1)=>fade(body,[[a,0],[a+edge,1],[b-edge,1],[b,0]]);
const gradients={
 ice:['d6f5ff','93e7fa','66dff5','2bd3f4','00c9ec','1d9cd7','3772c0','6045ab'],
 sun:['fff4a0','ffd392','ffac7e','f98985','ef659e','d35ebd','b35de0','9946df'],
 mint:['e143ff','c954f8','ac6bf0','8d81dc','6c9fce','55b1ba','3dc5a4','16e59b'],
 lime:['3adb03','64e21a','81e827','96eb34','adf14b','c7f75a','e1fb68','faff7a'],
 code:['0b341d','0a4725','0a5927','086027','087332','068534','0b9c3b','13ad49']
};
let defs='<clipPath id="letters"><path d="'+shape+'"/></clipPath>';
for(const [name,colors] of Object.entries(gradients)){
  const across=name==='mint'||name==='lime';
  defs+=group(clip(colors.map((c,i)=>paint(across?box(L+Math.floor(width*i/8)*X,T,8*X,Y*16):box(L,T+2*i*Y,width*X,Y*2),'#'+c)).join('')),'id="'+name+'"');
}
// Offset rectangular highlights keep the edge of the light on the grid.
const beam=(color,w)=>repeat(8,i=>paint(box(-i*12,T+26*i,w,26),color));
let light=beam('#fff',72)+group(beam('#fff',144),'opacity=".23" transform="translate(-36)"');
let layers=fade(use('ice'),[[0,1],[2,1],[2.65,.23],[3.12,.15],[3.5,0],[14.2,0],[15.1,1],[16,1]]);
layers+=clip(move(group(light,'opacity=".48"'),[[.35,-120,0],[1.92,1080,0]],false));
// Terminal scan: hot tips and cyan/violet trailing lines.
function scanner(start,stop,vertical,i){
  const size=vertical?H:W, sign=i%2===0?1:-1;
  const cross=vertical?Math.floor(W/X)*X:Math.floor(H/Y)*Y;
  const fixed=vertical?integer(cross/X)*X:integer(cross/Y)*Y;
  const line=['#ffffff','#7defff','#00c8ef','#1873b8','#503796'].map((c,k)=>{
    const length=vertical?34:68;
    const p=-sign*length*k-(sign>0?length:0);
    return paint(vertical?box(fixed,p,k===4?1:3,length):box(p,fixed,length,k===4?1:3),c);
  }).join('');
  const a=start+rand()*(stop-start)*.57;
  const b=a+(stop-start)*(.25+rand()*.17);
  const p=sign>0?-2:size+2,q=sign>0?size+360:-360;
  return move(line,vertical?[[a,0,p],[b,0,q]]:[[a,p,0],[b,q,0]]);
}
function sweep(a,b){
  return flash(repeat(19,i=>scanner(a,b,true,i))+repeat(7,i=>scanner(a,b,false,i)),a,b,.03);
}
let front=sweep(1.94,3.67)+sweep(13.73,15.3);
function glitches(t){
  return repeat(15,i=>{
    const d=cells.filter(()=>rand()<.04).map(c=>pixel(...c)).join('');
    const a=t+i*.069;
    return flash(paint(d,['#fff','#48d9ff','#070b1b','#030811','#ed5a47'][i%5]),a,a+.19,.06);
  });
}
front+=glitches(2.12)+glitches(14.02);
// Warm light tracks across a dimmed sunset palette, then fully lights the word.
layers+=fade(use('sun'),[[2.78,0],[3.32,.38],[5,.38],[5.65,1],[6.18,1],[6.54,0]]);
const spotlight=group(use('sun'), 'mask="url(#spot)"');
const cone=repeat(5,i=>group(beam('#fff',456-i*72),'opacity="'+(.21+i*.07)+'" transform="translate('+(i*36)+')"'));
defs+='<mask id="spot" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="336">'+move(cone,[[2.92,-410,0],[4.1,545,0],[4.86,105,0],[5.88,1010,0]])+'</mask>';
layers+=flash(spotlight,2.94,6.07);
// Pixel fragments lift, then settle upward from the baseline in waves.
const streams=Array.from({length:52},()=>[]);
for(const c of cells) streams[integer(streams.length)].push(c);
let release='',arrive='';
for(const [i,s] of streams.entries()){
  if(!s.length)continue;
  const d=s.map(c=>pixel(...c)).join('');
  const a=6.15+rand()*.34, b=a+.45+rand()*.46;
  const drift=(integer(21)-10)*X;
  release+=move(paint(d,['#ffad8a','#ef77cf','#ffe2ac','#c977ee'][i%4]),[[a,0,0],[a+.13,0,-13],[b,drift,-286]]);
  const end=7.38+rand()*.38;
  arrive+=move(paint(d,['#93c9fc','#c690ff','#70fbdc','#c3faff'][i%4]),[[end-.8,drift,-290],[end-.24,0,-130],[end,0,0]]);
}
layers+=flash(release,6.17,6.99,.15)+fade(arrive,[[6.55,0],[6.92,1],[7.28,1],[7.78,0]]);
// Individual rows lock into place, lower rows first.
layers+=repeat(8,i=>{
  const y=T+2*Y*i;
  const start=7.1+.085*(7-i);
  defs+='<clipPath id="row'+i+'"><rect x="0" y="'+y+'" width="960" height="26"/></clipPath>';
  return fade(group(use('mint'),'clip-path="url(#row'+i+')"'),[[start,0],[start+.17,1],[9.72,1],[10.44,.25],[10.82,0]]);
});
function bubble(i){
  let d='';
  const radius=2+integer(4);
  const x=integer(80)*X;
  for(let dx=-radius;dx<=radius;dx++)for(let dy=-radius;dy<=radius;dy++){
    if(Math.round(Math.hypot(dx,dy))===radius)d+=box(x+dx*X,dy*Y,7,11);
  }
  const start=6.93+rand()*1.99;
  return move(paint(d,['#fa71f9','#98b8ff','#54f5ce','#f7faff'][i%4]),[[start,0,-78],[start+1.28,(integer(13)-6)*X,422]]);
}
front+=fade(repeat(13,bubble),[[6.8,0],[7.23,.87],[8.1,.52],[9.45,.25],[10,0]]);
// A small pixel alphabet, so binary rain needs no installed fonts.
defs+='<path id="zero" fill-rule="evenodd" d="M1 0h6v11H1zM2.5 1.5v8h3v-8z"/>'+
  '<path id="one" d="M4 0h1.5v9.5H8V11H1V9.5h3V2L1 4V2z"/>';
defs+=repeat(5,k=>group(repeat(11,i=>use(rand()<.48?'zero':'one','x="'+(i*11)+'" fill="'+(['#08582e','#159d48','#42e679','#ddfff3'][i<3?0:i<7?1:i<10?2:3])+'"')),'id="bits'+k+'"'));
function rain(i){
  const x=12*integer(79);
  const start=9.7+rand()*1.98;
  const col=repeat(9,j=>use(rand()<.48?'zero':'one','y="'+(j*15)+'" fill="'+(['#09703b','#29ca67','#72ff98','#e4ffeb'][j<3?0:j<6?1:j<8?2:3])+'"'));
  return move(col,[[start,x,-154],[start+.78+rand()*.66,x,351]]);
}
layers+=fade(use('code'),[[9.91,0],[10.52,1],[12.04,1],[12.93,0]]);
front+=flash(repeat(55,rain)+repeat(16,i=>{
  const y=T+2+i*Y;
  const a=9.87+rand()*1.42;
  const row=use('bits'+integer(5))+use('bits'+integer(5),'x="121"');
  return move(paint(box(0,-1,241,13),'#000')+row,[[a,-250,y],[a+1.62,974,y]]);
}),9.68,13.14,.32);
layers+=fade(use('lime'),[[12.04,0],[12.87,1],[13.74,1],[14.33,.32],[14.71,0]]);
layers+=clip(move(group(light,'opacity=".44"'),[[12.16,-110,0],[13.51,1090,0]]));
const art = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="960" height="336" viewBox="0 0 960 336" role="img" aria-labelledby="title">'+
  '<title id="title">Dailen</title><style>@media (prefers-reduced-motion:reduce){#loop{display:none}#still{display:inline}}</style>'+
  '<defs>'+defs+'</defs><rect width="960" height="336" fill="#000"/>'+
  '<g shape-rendering="crispEdges" id="loop">'+layers+front+'</g>'+
  '<g id="still" display="none">'+use('ice')+'</g></svg>';
if(time!==null)process.stdout.write(art);
else fs.writeFileSync(path.join(__dirname,'../assets/dailen.svg'),art+'\n');
