// node tools/hero.cjs     |   node tools/hero.cjs scene seconds > frame.svg
const fs=require('node:fs'), path=require('node:path');
const {landscape}=require('./land.cjs');
const backgrounds=[0,1,2,3].map(i=>landscape(i).toString('base64'));
const route=[0,1,2,3,1,0,3,2,0,2,1,3];
const titles=['TWIN CROWNS','LANTERN WOODS','FROSTFALL','EMBER PEAK'];
const ink='#070e20';
const fill=(d,c,att='')=>'<path fill="'+c+'" d="'+d+'" '+att+'/>';
const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z';
const rect=(x,y,w,h,c,a=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" opacity="'+a+'"/>';
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(s,att='')=>'<g '+att+'>'+s+'</g>';
const at=(s,x,y,z=1)=>group(s,'transform="translate('+x+' '+y+') scale('+z+')"');
const use=(id,x=0,y=0)=>'<use xlink:href="#'+id+'" x="'+x+'" y="'+y+'"/>';
const pct=t=>+(t*12.5).toFixed(5)+'%';
const spark=(x,y,c)=>fill(box(x-2,y,5,1)+box(x,y-2,1,5),c);
const star=(x,y,c)=>fill('M'+x+' '+y+'l2 5 4 2-4 2-2 5-2-5-4-2 4-2z',c);
// A small traveller facing the landscape. Scarf frames flutter independently.
const traveler=fill('M-5 -18h2v-2h6v1h2v3h1v5h-2v3h1v3h1v2h-2v3h-3v-3h-2v3h-3v-3h-3v-2h1v-3h2v-3h-2v-5h1Z','#050b1b')+
 fill('M-4 -17h2v-2h4v2h2v4h-2v2h-5v-2h-2v-3h1zM-3 -10h5v2h1v2h1v2h-9v-2h1v-2h1Z','#28325a')+
 fill('M-5 -16h1v-2h2v-1h4v1h-3v1h-2v3h-2ZM-5 -6h1v-2h1v2h-1v2h-2v-1h1Z','#8ba3d7')+
 fill('M-4 -12h8v3h-8zM-2 -9h3v4h-1v-1h-2Z','#bc2546')+rect(-4,-12,7,1,'#ff885c')+rect(-4,-11,5,1,'#fd443e');
const scarves=[
'M3 -12h5v1h5v-2h5v1h-3v2h-2v1H9v1H6v-1H3Z',
'M3 -12h4v-2h5v1h3v1h3v1h-6v-1H9v2H6v1H3Z',
'M3 -12h4v-1h4v-2h5v-1h3v1h-2v2h-4v2h-3v1H7v1H3Z'
];
// Draw Dailen on a 17-row grid, with serifs cut into the outline.
const glyphs=[
 ['M0 0H9V1H11V2H12V4H13V13H12V15H11V16H9V17H0V16H1V1H0ZM5 2V15H8V14H9V3H8V2Z',13],
 ['M1 5H9V6H10V7H11V16H12V17H8V16H7V17H2V16H1V15H0V11H1V10H3V9H7V7H3V8H1ZM4 11V15H6V14H7V11Z',12],
 ['M1 1H2V0H4V1H5V3H4V4H2V3H1ZM0 5H5V15H6V17H0V16H1V7H0Z',6],
 ['M0 1H2V0H5V15H6V16H7V17H0V16H1V2H0Z',7],
 ['M2 5H9V6H10V7H11V12H4V14H5V15H9V14H11V16H10V17H2V16H1V15H0V7H1V6H2ZM4 8V10H7V7H5V8Z',11],
 ['M0 5H4V6H5V5H10V6H11V7H12V16H13V17H8V8H7V7H6V8H5V16H6V17H0V16H1V7H0Z',13]
];
const coords=[0,15,29,38,47,60];
const colors=[
 ['#fffdeb','#ffecab','#ffd270','#ff9852','#e85547'],
 ['#fffdd5','#e5ff8b','#88f997','#24e0ac','#149a9b'],
 ['#ffffff','#d6ffff','#87e9ff','#6bb5ff','#8987ff'],
 ['#fffce2','#ffe66a','#ffab28','#ff6427','#fc2941']
];
function render(still=null,time=4){
 let css='',defs='',uid=0,seed=219;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const int=n=>Math.floor(random()*n);
 const fixed=still!==null;
 // Each key is [seconds, x, y, opacity, scaleX, scaleY, rotation].
 function anim(body,keys,step=false){
  let f=keys.map(([t,x=0,y=0,a=1,s=1,v=s,r=0])=>[t,x,y,a,s,v,r]);
  if(f[0][0]>0)f.unshift([0,...f[0].slice(1)]);
  if(f.at(-1)[0]<8)f.push([8,...f.at(-1).slice(1)]);
  if(f.some((k,i)=>i&&k[0]<=f[i-1][0]))throw Error(JSON.stringify(f));
  if(fixed){
    let j=f.findLastIndex(k=>k[0]<=time);
    let k=f[j],n=f[j+1]||k,t=step||k===n?0:(time-k[0])/(n[0]-k[0]);
    let [,x,y,a,s,v,r]=k.map((z,i)=>z+(n[i]-z)*t);
    if(a<=.001||!s||!v)return '';
    return group(body,'opacity="'+a+'" transform="translate('+x+' '+y+') rotate('+r+') scale('+s+' '+v+')"');
  }
  const id='k'+uid++;
  css+='@keyframes '+id+'{'+f.map(([t,x,y,a,s,v,r])=>pct(t)+'{transform:translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+','+v+');opacity:'+a+'}').join('')+'}\n';
  return group(body,'class="act" style="animation-name:'+id+(step?';animation-timing-function:steps(1,end)':'')+'"');
 }
 const fade=(s,k)=>anim(s,k.map(([t,a])=>[t,0,0,a]));
 function cycle(body,attr,speed,phase,staticValue){
   if(fixed)return group(body,staticValue);
   return group(body,'style="animation:'+attr+' '+speed+'s linear '+phase+'s infinite"');
 }
 function wanderer(){
  let fabric=scarves.map((s,i)=>cycle(fill(s,'#ff4c45'),'cloth',.6,-.2*i,'opacity="'+(Math.floor((time*5)%3)===i?1:0)+'"')).join('');
  return at(fabric+traveler,192,132);
 }
 css+='@keyframes cloth{0%,33.32%{opacity:1}33.34%,100%{opacity:0}}@keyframes wink{0%,100%{opacity:.14}50%{opacity:1}}@keyframes drift{0%{transform:translate(0,0)}100%{transform:translate(-24px,40px)}}';
 defs+='<linearGradient id="rim" x2="0" y2="1"><stop stop-color="#070e20" stop-opacity=".55"/><stop offset="1" stop-color="#070e20" stop-opacity="0"/></linearGradient>';
 for(let i=0;i<4;i++){
  defs+='<linearGradient id="color'+i+'" x2="0" y2="1">'+colors[i].map((c,k)=>'<stop offset="'+k/5+'" stop-color="'+c+'"/><stop offset="'+(k+1)/5+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
 }
 defs+='<radialGradient id="firefly"><stop stop-color="#ffffb8"/><stop offset=".24" stop-color="#eaff62" stop-opacity=".67"/><stop offset="1" stop-color="#affd49" stop-opacity="0"/></radialGradient>';
 const mote=rect(-5,-5,10,10,'url(#firefly)')+rect(-.5,-.5,1,1,'#ffffff');
 function word(id){
  let s='';
  for(const [i,[d,w]] of glyphs.entries()){
   const path=(c,stroke='',a='')=>fill(d,c,'fill-rule="evenodd" '+(stroke?'stroke="'+stroke+'" stroke-width="1.05" ':'')+a);
   let ch=at(path(ink,ink),0,1.52)+at(path(['#753266','#095367','#3b3a9a','#a91738'][id],ink),0,.82)+path(ink,ink)+path('url(#color'+id+')');
   let ex=0;
   if(id===1){
    const x=[1,6,2,2,6,8][i],y=[0,5,0,0,5,5][i];
    ch+=at(fill('M0 0V-1H-1V-2H-3V-1H-2V0ZM0 0H2V-1H3V-2H4V-3H1V-2H0Z','#9af97e')+rect(1,-2,2,.5,'#eeff92'),x,y,.82);
   }else if(id===2){
    const x=i===0?2:i===3?2:1,y=i===0||i===3||i===2?0:5;
    ch+=rect(x,y-.5,w-3,.7,'#fff');
    if(w>7)ch+=fill('M2 17h1v2H2zM4 17h.7v3H4z','#adefff');
   }else if(id===3){
    const x=i===0?3:i===1?9:3;
    ch+=at(fill('M0 0h.7v2h-.8v1h.5v1.5H0V3.2h-.65V1.7H0Z','#ba2b36'),x,12);
   }
   let t=.95+i*.165;
   const x=(coords[i]-36.5)*2.7, y=-45.9;
   ch=at(ch,0,y,2.7);
   if(id===1){
    ch=anim(ch,[[t-.12,0,0,0,.3,.01],[t+.21,0,0,1,.94,1.13],[t+.45,0,0,1,1,.96],[t+.62,0,0]]);
   }else if(id===2){
    t=.88+[3,1,4,0,5,2][i]*.16;
    ch=anim(ch,[[t-.42,0,-110,0],[t-.29,0,-74,1],[t,0,2],[t+.13,0,-3],[t+.27,0,0]]);
   }else if(id===3){
    t=.78+[4,2,0,1,3,5][i]*.12;
    ch=anim(ch,[[t-.13,-x, -36,0,.06,.06,-16],[t+.2,-x*.53,-54,1,.58,.58,-8],[t+.55,0,1],[t+.72,0,-1],[t+.82,0,0]]);
   }else{
    const sign=i<3?-1:1;
    ch=anim(ch,[[.91,sign*18,0,0],[1.04,sign*12,0,.4],[1.38,sign*1,0,1],[1.57,0,0]]);
   }
   s+=at(ch,x,0);
  }
  const gems=[[97,46],[151,64],[196,47],[242,61],[278,62]];
  gems.forEach(([x,y],i)=>{
   const a=2.4+i*.8;
   s+=anim(spark(0,0,'#fff')+rect(-.5,-.5,1,1,'white'),[[a,x-192,y-90,0,.1],[a+.24,x-192,y-90,1,1.7],[a+.58,x-192,y-90,0,.1]]);
  });
  return fade(at(s,192,90),[[0,1],[6.91,1],[7.53,0]]);
 }
 function scene(id){
  let base='<image xlink:href="data:image/png;base64,'+backgrounds[id]+'" width="384" height="156" style="image-rendering:pixelated"/>',front='';
  const glow=colors[id][2];
  base+=rect(0,0,384,30,'url(#rim)');
  for(let i=0;i<5;i++){
   const glints=rep(6,()=>spark(9+int(364),12+int(60),glow));
   base+=cycle(glints,'wink',2+.5*i,-i*.53,'opacity=".6"');
  }
  // Fireflies, falling snow or windblown cinders.
  if(id===1)for(let j=0;j<9;j++){
   const swarm=rep(6,()=>at(mote,int(384),int(102)+23,.4+random()*.6));
   front+=anim(swarm,[[0,0,0,.38],[2,8,-4-j,.88],[4,2,j,.38],[6,-7,-6,.9],[8,0,0,.38]]);
  }
  if(id===2)for(let j=0;j<3;j++){
    let field=rep(95,()=>rect(int(420)-9,int(199)-40,j===0?1.5:1,j===0?1.5:1,'#fff',.25+random()*.68));
    front+=anim(field,[[0,0,0,0],[.44,-2,6,.95],[7.46,-35,36+j*10,.95],[8,-37,40+j*10,0]]);
  }
  if(id===3)for(let j=0;j<7;j++){
   let cinders=rep(19,()=>rect(int(397),int(172)+22,1,1+int(3),int(2)?'#ffbd4e':'#ff6144'));
   base+=anim(cinders,[[0,0,0,0],[.9,4,-7,1],[7,18+j*2,-74-j*6,.84],[8,20,-90,0]]);
  }
  if(id===0){
   const sword=fill('M-2 0H2V6H1V16H3V15H8V13H11V18H7V20H3V71L0 76L-3 71V20H-7V18H-11V13H-8V15H-3V16H-1V6H-2Z','#131639','stroke="#10102b" stroke-width="2"')+
    rect(-2,20,4,51,'#fbffff')+rect(0,20,2,51,'#5de1ff')+fill('M-2 71h4l-2 4Z','#d8ffff')+
    rect(-1,5,2,10,'#ac5728')+rect(-2,1,4,4,'#ffdf7b')+fill('M-10 14h2v2h5v-1h6v1h5v-2h2v4H4v2H-4v-2h-6Z','#ffcf57')+rect(-2,16,4,3,'#fc602c');
   front+=anim(sword,[[.27,192,-80,1,1,1,0],[.67,192,5],[.91,192,34],[1.07,192,29],[1.5,192,32],[2.2,192,32,0,.55,1]]);
   base+=anim(rect(-1,-145,2,157,'#fff5af'),[[.78,192,104,0,.1,1],[.95,192,104,1,4,1],[1.36,192,104,0,.2,1]]);
   front+=anim(star(0,-7,'#fffbd6'),[[.83,192,107,0,.3],[.96,192,107,1,2.4],[1.26,192,107,0,.01]]);
   front+=anim(rect(-146,0,292,1,'#ffeb9a'),[[.91,192,106,0,.01],[1.12,192,106,.98,1,1],[1.58,192,106,0,1.35,1]]);
   for(let j=0;j<14;j++){
    const x=(j%2?1:-1)*(25+int(92));
    front+=anim(rect(0,0,2,1,'#fff6ac'),[[.9,192,107,0],[1.01,192+x*.24,94,1],[1.34,192+x*.65,70+int(27)],[1.89,192+x,111,0]]);
   }
  }
  if(id===1){
   for(let j=0;j<6;j++){
    let x=105+coords[j]*2.7,t=.82+j*.165;
    front+=anim(mote,[[.2,192,119,0],[t-.22,192+(x-192)*.6,91,1],[t+.16,x,54,1,1.8],[t+.53,x+9,37,0]]);
    base+=anim(fill('M-2 0l-1 -10 5 -10 -6 -11 5 -12 -4 -6 2 1 5 5 -5 12 6 11 -6 11 2 10Z','#9df279'),[[t-.13,x,120,0,1,.05],[t+.22,x,102,1,1,1.3],[t+.8,x,81,0]]);
   }
  }
  if(id===2){
    const tail=rep(19,i=>rect(i*2,-i,3,1,'#bcfaff',1-i/19));
    front+=anim(tail+spark(0,0,'#fff'),[[.09,330,0,0],[.24,293,13,1],[.88,130,88,.99],[1,126,93,0]]);
    for(let j=0;j<6;j++){
     let t=.88+[3,1,4,0,5,2][j]*.16,x=108+coords[j]*2.7;
     front+=anim(rep(10,()=>rect(int(20)-10,-int(6),1.5,2,'#ecffff')),[[t,x,92,0,.15],[t+.14,x,88,1,1.2],[t+.49,x,94,0,2]]);
    }
  }
  if(id===3){
   for(let j=0;j<19;j++){
    const x=(j%2?1:-1)*(60+int(90)),t=.14+random()*.68;
    base+=anim(rect(-1,-3,3,6,'#ff5924')+rect(0,-3,1,4,'#ffed74'),[[t,192,54,0],[t+.14,192+x*.16,36,1],[t+.42,192+x*.42,10+int(18)],[t+.75,192+x*.73,30+int(18)],[t+1.2,192+x,113,0]]);
   }
  }
  // Faint reflection flickers under the foreground character.
  base+=rep(3,j=>cycle(rep(10,()=>rect(134+int(110),114+int(14),1+int(10),1,glow,.4)),'wink',2+j,-j,'opacity=".65"'));
  const caption='<text x="16" y="15" font-size="5.2" fill="#f2f4ff" font-weight="bold" font-family="monospace" letter-spacing=".85">0'+(id+1)+' / '+titles[id]+'</text>';
  let dots=rep(4,j=>rect(337+8*j,11,6,2,id===j?glow:'#656687'));
  return base+word(id)+front+wanderer()+caption+dots;
 }
 let html='';
 if(fixed)html=scene(still);
 else{
  css+=':root{animation-delay:-4s}@supports (animation-delay:random(-92s,-4s,8s)){:root{animation-delay:random(-92s,-4s,8s)}}.act{animation-duration:8s;animation-delay:-4s;animation-iteration-count:infinite;animation-timing-function:linear}.chapter{animation-duration:96s;animation-iteration-count:infinite;animation-timing-function:steps(1,end);animation-delay:inherit}';
  for(let i=0;i<4;i++){
   css+='@keyframes show'+i+'{'+route.map((v,k)=>+(k*100/12).toFixed(5)+'%{opacity:'+(v===i?1:0)+'}').join('')+'100%{opacity:'+(i===0?1:0)+'}}';
   html+=group(scene(i),'class="chapter" style="animation-name:show'+i+'" opacity="'+(i===0?1:0)+'"');
  }
 }
 // A pair of stepped shutters hides the frame at which the chapter changes.
 let shutters='';
 for(let j=0;j<13;j++){
   const y=j*12,delay=Math.abs(j-6)*.038;
   for(let sign of [-1,1]){
    const panel=rect(-99,y,198,12,ink)+rect(sign*95,y,2,12,'#4cd5ea')+rect(sign*89,y,1,12,'#39416b');
    const home=192-sign*97;
    shutters+=anim(panel,[[0,home,0],[.08+delay,home,0],[.27+delay,home-sign*121,0],[.58+delay,home-sign*209,0],[7.12+delay,home-sign*209,0],[7.49+delay,home-sign*41,0],[7.71+delay,home,0]]);
   }
 }
 shutters+=anim(star(0,-7,'#f9fcff'),[[0,192,78,1],[.21,192,78,0,.15],[7.73,192,78,0,.15],[8,192,78,1]]);
 if(!fixed)css+='@media(prefers-reduced-motion:reduce){.act,.chapter{animation-play-state:paused!important}.chapter{animation-delay:-4s!important}}';
 return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1152" height="468" viewBox="0 0 384 156" role="img" aria-label="Dailen"><title>Dailen</title><style>'+css+'</style><defs>'+defs+'</defs>'+rect(0,0,384,156,ink)+html+shutters+'</svg>\n';
}
module.exports={render,route};
if(require.main===module){
 if(process.argv.length>3)process.stdout.write(render(+process.argv[2],+process.argv[3]));
 else fs.writeFileSync(path.join(__dirname,'../assets/dailen.svg'),render());
}
