// node tools/hero.cjs     |   node tools/hero.cjs scene seconds > frame.svg
const fs=require('node:fs'), path=require('node:path');
const {landscape}=require('./land.cjs');
const {map}=require('./worlds.cjs');
const {rails,cap,gem}=require('./frame.cjs');
const events=require('./events.cjs');
const {expanse}=require('./expanse.cjs');
const arrivals=require('./arrivals.cjs');
const backgrounds=Array.from({length:20},(_,i)=>(i<4?landscape(i):i<12?map(i):expanse(i)).toString('base64'));
// Each set visits every map once. All 60 transitions have different neighbours.
const route=[
 0,19,5,12,4,13,10,16,2,14,6,17,7,15,3,18,9,11,1,8,
 13,4,0,2,19,10,5,16,12,3,17,18,11,6,14,8,7,1,15,9,
 19,4,5,2,0,17,16,10,12,13,6,18,14,7,11,8,15,1,9,3
];
const seconds=5;
const ink='#070e20';
const fill=(d,c,att='')=>'<path fill="'+c+'" d="'+d+'" '+att+'/>';
const box=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z';
const rect=(x,y,w,h,c,a=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"'+(a===1?'':' opacity="'+(+a.toFixed(3))+'"')+'/>';
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(s,att='')=>'<g '+att+'>'+s+'</g>';
const at=(s,x,y,z=1)=>group(s,'transform="translate('+(+x.toFixed(3))+' '+(+y.toFixed(3))+')'+(z===1?'':' scale('+(+z.toFixed(3))+')')+'"');
const use=(id,x=0,y=0)=>'<use xlink:href="#'+id+'" x="'+x+'" y="'+y+'"/>';
const pct=t=>+(t*12.5).toFixed(5)+'%';
const spark=(x,y,c)=>fill(box(x-2,y,5,1)+box(x,y-2,1,5),c);
const star=(x,y,c)=>fill('M'+x+' '+y+'l2 5 4 2-4 2-2 5-2-5-4-2 4-2z',c);
const {traveler}=require('./traveler.cjs');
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
 ['#fffce2','#ffe66a','#ffab28','#ff6427','#fc2941'],
 ['#fff9e8','#ffc9bf','#fe7d75','#ed2d53','#ce0537'],
 ['#f6ffff','#a4ffee','#48efd6','#21b9e4','#4974df'],
 ['#fffbf3','#fff4b3','#ffcc70','#ff8a52','#f05357'],
 ['#fefeff','#77feff','#35d1fe','#bb84ff','#f951b6'],
 ['#fffde4','#fff194','#ffc849','#ff9857','#c34c59'],
 ['#fff6fe','#ffd9ef','#ff9fbe','#ff6ca4','#c94b84'],
 ['#f2fcff','#bfe9ff','#b893ff','#9962eb','#eb73c9'],
 ['#fffded','#fce6a1','#fbb558','#ce7235','#d84547'],
 ...arrivals.palette.map(a=>a.slice(0,5))
];
function render(still=null,time=4,previous=null,{solo=null,cover=false}={}){
 const selected=still??solo;
 if(selected!==null&&(!Number.isInteger(selected)||selected<0||selected>=colors.length))throw Error("Unknown scene "+selected);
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
  // Omit identity channels only if constant across the whole animation.
  const moving=f.some(k=>k[1]||k[2]),scaling=f.some(k=>k[4]!==1||k[5]!==1);
  const rotating=f.some(k=>k[6]),fading=f.some(k=>k[3]!==1);
  const fmt=n=>+n.toFixed(3);
  css+='@keyframes '+id+'{'+f.map(([t,x,y,a,s,v,r])=>{
   const transform=(moving?'translate('+fmt(x)+'px,'+fmt(y)+'px)':'')+
    (rotating?' rotate('+fmt(r)+'deg)':'')+(scaling?' scale('+fmt(s)+','+fmt(v)+')':'');
   return pct(t)+'{'+(transform?'transform:'+transform+';':'')+(fading?'opacity:'+fmt(a):'')+'}';
  }).join('')+'}\n';
  return group(body,'class="act" style="animation-name:'+id+(step?';animation-timing-function:steps(1,end)':'')+'"');
 }
 const fade=(s,k)=>anim(s,k.map(([t,a])=>[t,0,0,a]));
 function cycle(body,attr,speed,phase,staticValue){
   if(fixed)return group(body,staticValue);
   return group(body,'style="animation:'+attr+' '+speed+'s linear '+phase+'s infinite"');
 }
 function wanderer(){
  return at(traveler({animate:!fixed&&!cover,frame:Math.floor(time*5)%6}),192,132);
 }
 // A short focus pull from the camera companion. The marks live inside the
 // subject's transform so they stay registered when it banks or changes size.
 function focusOn(x,y,t,size=1){
  const frame='M-10 -8h6v1.4h-4.6V-3H-10ZM10 -8H4v1.4h4.6V-3H10ZM-10 8h6V6.6h-4.6V3H-10ZM10 8H4V6.6h4.6V3H10Z';
  const marks=fill(frame,'#b6fff2','stroke="#082635" stroke-width=".9" paint-order="stroke"');
  const bracket=anim(marks,[[t,0,0,0,1.65],[t+.3,0,0,.94,.93],[t+.46,0,0,.96],[t+1.16,0,0,.96],[t+1.5,0,0,0,1.13]]);
  const glint=anim(spark(0,0,'#fffde0'),[[t+.33,9,-7,0,.1],[t+.51,9,-7,1,1.28],[t+.78,9,-7,0,.3]]);
  return at(group(bracket+glint,'class="capture"'),x,y,size);
 }
 function footlight(id){
  // Only the reflected light changes scene. The silhouette never double-exposes.
  const color=id===13?'#aef8d5':colors[id][2],key='light'+id;
  define('<radialGradient id="'+key+'"><stop stop-color="'+color+'"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient>');
  const pool='<ellipse cx="192" cy="132" rx="21" ry="3.5" fill="url(#'+key+')" opacity=".65"/>';
  const edge=rect(176,100,32,35,'url(#'+key+')',.43);
  const shadow='<ellipse cx="192" cy="132" rx="8" ry="1.3" fill="'+ink+'"/>';
  return pool+edge+shadow;
 }
 css+='@keyframes wink{0%,100%{opacity:.14}50%{opacity:1}}@keyframes drift{0%{transform:translate(0,0)}100%{transform:translate(-24px,40px)}}';
 defs+='<linearGradient id="rim" x2="0" y2="1"><stop stop-color="#070e20" stop-opacity=".55"/><stop offset="1" stop-color="#070e20" stop-opacity="0"/></linearGradient>';
 for(let i=0;i<colors.length;i++){
  if(selected!==null&&i!==selected&&i!==previous)continue;
  defs+='<linearGradient id="color'+i+'" x2="0" y2="1">'+colors[i].map((c,k)=>'<stop offset="'+k/5+'" stop-color="'+c+'"/><stop offset="'+(k+1)/5+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
 }
 defs+='<radialGradient id="firefly"><stop stop-color="#ffffb8"/><stop offset=".24" stop-color="#eaff62" stop-opacity=".67"/><stop offset="1" stop-color="#affd49" stop-opacity="0"/></radialGradient>';
 const mote=rect(-5,-5,10,10,'url(#firefly)')+rect(-.5,-.5,1,1,'#ffffff');
 // Share the outlines between scenes. No web font or external SVG reference.
 const define=svg=>{defs+=svg};
 glyphs.forEach(([d],i)=>define('<path id="letter'+i+'" fill-rule="evenodd" d="'+d+'"/>'));
 arrivals.terminal.forEach((d,i)=>define('<path id="mono'+i+'" fill-rule="evenodd" d="'+d+'"/>'));
 const seam='M-80 -18L8 -23L98 -17';
 define('<clipPath id="north"><path d="'+seam+'V-88H-80Z"/></clipPath><clipPath id="south"><path transform="translate(0 -1)" d="'+seam+'V22H-80Z"/></clipPath>');
 const split=ch=>['north','south'].map(part=>group(ch,'clip-path="url(#'+part+')"'));
 function word(id){
  let s='';
  for(const [i,[,width]] of glyphs.entries()){
   const mono=id===19, w=mono?9:width;
   const path=(c,stroke='')=>'<use xlink:href="#'+(mono?'mono':'letter')+i+'" fill="'+c+'"'+(stroke?' stroke="'+stroke+'" stroke-width="1.05"':'')+'/>';
   const depth=id<12?['#753266','#095367','#3b3a9a','#a91738','#75061c','#0b5087','#a33745','#542d9b','#933345','#98264f','#513084','#8f4323'][id]:arrivals.palette[id-12][5];
   const edge=id===13?'#ffedd1':ink;
   let ch=(mono?at(path(depth),0,.9):at(path(ink,ink),0,1.52)+at(path(depth,ink),0,.82)+path(edge,edge))+path('url(#color'+id+')');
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
   if(id===4)ch+=fill('M1 16H3V18H2V19H1Z','#d7103a');
   if(id===9)ch+=at(fill('M-1 -1H0V-2H1V-1H2V0H1V1H0V2H-1V1H-2V0H-1Z','#ffdfe9')+rect(-.5,-.5,1,1,'#ff82a2'),w-1,i===0||i===3||i===2?1:6,.83);
   let t=.95+i*.165;
   const x=mono?-89+i*29.7:(coords[i]-36.5)*2.7, y=-45.9;
   ch=at(ch,0,y,2.7);
   if(id>=12){
    ch=arrivals.arrive(id,i,ch,x,w,{anim,at,fill,rect,group,star,split});
   }else if(id===1){
    ch=anim(ch,[[t-.12,0,0,0,.3,.01],[t+.21,0,0,1,.94,1.13],[t+.45,0,0,1,1,.96],[t+.62,0,0]]);
   }else if(id===2){
    t=.88+[3,1,4,0,5,2][i]*.16;
    ch=anim(ch,[[t-.42,0,-110,0],[t-.29,0,-74,1],[t,0,2],[t+.13,0,-3],[t+.27,0,0]]);
   }else if(id===3){
    t=.78+[4,2,0,1,3,5][i]*.12;
    ch=anim(ch,[[t-.13,-x, -36,0,.06,.06,-16],[t+.2,-x*.53,-54,1,.58,.58,-8],[t+.55,0,1],[t+.72,0,-1],[t+.82,0,0]]);
   }else if(id===4){
    t=.62+i*.139;
    ch=anim(ch,[[t-.08,0,-4,0,.95,.05],[t+.08,0,-3,1,1,1.06],[t+.31,0,0]]);
   }else if(id===5){
    t=.62+Math.abs(2.5-i)*.18;
    ch=anim(ch,[[t-.4,3,80,0,.9,.6],[t+.42,-2,-5],[t+.88,1,1],[t+1.3,0,0],[5,0,-2],[7.74,0,0]]);
   }else if(id===6){
    ch=anim(ch,[[t-.7,-220,7,0,1,1,-15],[t-.19,-25,-4,1,1,1,4],[t+.06,2,0],[t+.32,0,0]]);
   }else if(id===7){
    t=.39+i*.17;
    ch=anim(ch,[[t-.08,-13,-8,0,2,.03],[t,6,-8,1,1.4,.32],[t+.11,-5,0,.62,.91,1.2],[t+.18,3,0,1],[t+.26,0,0]]);
   }else if(id===8){
    t=.3+i*.16;
    ch=anim(ch,[[t,-45,38,0,.1,.1,14],[t+.3,-18,12,.75,.85,.6,5],[t+.58,0,-2],[t+.81,0,0]]);
   }else if(id===9){
    t=.6+(5-i)*.165;
    ch=anim(ch,[[t-.17,19,-36,0,.28,.65,30],[t+.34,-5,2,1,1,1,-4],[t+.56,1,-1],[t+.7,0,0]]);
   }else if(id===10){
    t=.68+i*.13;
    ch=anim(ch,[[t-.38,-x,-60,0,.05,.05,80],[t+.3,2,-3,1,1.08,1.08,-8],[t+.62,0,0]]);
   }else if(id===11){
    t=.4+[0,2,4,5,3,1][i]*.16;
    ch=anim(ch,[[t,0,-23,0,1,.02],[t+.11,0,-18,1,1,.23],[t+.31,0,3,1,1,1.15],[t+.48,0,0]]);
   }else{
    const sign=i<3?-1:1;
    ch=anim(ch,[[.91,sign*18,0,0],[1.04,sign*12,0,.4],[1.38,sign*1,0,1],[1.57,0,0]]);
   }
   s+=at(ch,x,0);
  }
  const gems=[[97,46],[151,64],[196,47],[242,61],[278,62]];
  if(id!==13&&id!==19)gems.forEach(([x,y],i)=>{
   const a=2.4+i*.8;
   s+=anim(spark(0,0,'#fff')+rect(-.5,-.5,1,1,'white'),[[a,x-192,y-90,0,.1],[a+.24,x-192,y-90,1,1.7],[a+.58,x-192,y-90,0,.1]]);
  });
  return fade(at(s,192,id===17?83:90),[[0,1],[7.53,1],[7.99,0]]);
 }
 function scene(id){
  seed=219+1837*id;
  let base='<image xlink:href="data:image/png;base64,'+backgrounds[id]+'" width="384" height="156" style="image-rendering:pixelated"/>',front='';
  const glow=colors[id][2];
  base+=rect(0,0,384,30,'url(#rim)');
  for(let i=0;i<([13,16,17,18,19].includes(id)?0:id<4?5:2);i++){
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
  if(id<=4||id===9)base+=rep(3,j=>cycle(rep(10,()=>rect(134+int(110),114+int(14),1+int(10),1,glow,.4)),'wink',2+j,-j,'opacity=".65"'));
  if(id>=12){
   const [back,fwd]=arrivals.action(id,{anim,at,fill,rect,rep,int,spark,star,cycle,group,ink,define,use,focusOn});
   base+=back;front+=fwd;
  }else if(id>=4){
   let [back,fwd]=events(id,{anim,at,fill,rect,rep,int,spark,star,cycle,group,ink,focusOn});
   base+=back;front+=fwd;
  }
  return base+(cover&&id!==19?"":word(id))+front+footlight(id);
 }
 // The upper of two neighbouring layers fades while the lower stays opaque.
 // The traveller remains outside the blend, so its silhouette never flickers.
 const overlap=.58;
 let html='';
 if(fixed){
  html=scene(still);
  if(previous!==null&&time<overlap){
   const prev=scene(previous);
   html=prev+group(html,'opacity="'+time/overlap+'"');
  }
 }else if(solo!==null){
  html=scene(solo);
  css+='.act{animation-duration:'+seconds+'s;animation-iteration-count:infinite;animation-timing-function:linear}'+
   '@media(prefers-reduced-motion:reduce){g{animation-play-state:paused!important}.act{animation-delay:-2.5s!important}}';
 }else{
  const offset=seconds/2, period=seconds*route.length;
  const delay='random(-'+(period-offset)+'s,-'+offset+'s,'+seconds+'s)';
  css+=':root{animation-delay:-'+offset+'s}@supports (animation-delay:'+delay+'){ :root{animation-delay:'+delay+'}}.act{animation-duration:'+seconds+'s;animation-delay:-'+offset+'s;animation-iteration-count:infinite;animation-timing-function:linear}.chapter{animation-duration:'+period+'s;animation-iteration-count:infinite;animation-timing-function:linear;animation-delay:inherit}';
  for(let i=0;i<colors.length;i++){
   let keys=[];
   const on=(t,a)=>keys.push([t,a]);
   for(let k=0;k<route.length;k++){
    const current=route[k],previous=route[(k+route.length-1)%route.length];
    const v=i===previous?1:i===current&&i<previous?1:0;
    const end=i===current?1:0;
    if(i!==current&&i!==previous){if(!k)on(0,0);continue}
    if(i===current&&i<previous&&k>0)on(k-.0001,0);
    on(k,v);
    if(i===previous&&i<current)on(k+overlap/8,1);
    on(k+overlap/8+.0001,end);
    if(i===current)on(k+1-.0002,1);
   }
   const wrap=keys[0][1];
   if(wrap&&i!==route.at(-1))on(route.length-.0001,0);
   on(route.length,wrap);
   css+='@keyframes show'+i+'{'+keys.map(([t,v])=>+(t*100/route.length).toFixed(6)+'%{opacity:'+v+';visibility:'+(v?'visible':'hidden')+'}').join('')+'}';
   html+=group(scene(i),'class="chapter" style="animation-name:show'+i+'" opacity="'+(i===0?1:0)+'"');
  }
  css+='@media(prefers-reduced-motion:reduce){g{animation-play-state:paused!important}.chapter{animation-delay:-2.5s!important}}';
 }
 if(!fixed)css+='@media(prefers-reduced-motion:reduce){.capture{display:none}}';
 html+=wanderer();
 if(cover)return '<defs>'+defs+'</defs>'+html;
 const single=solo!==null||fixed;
 const height=single?414:430;
 const accent='#ebc88b';
 const line=single?rect(21,393,918,2,'#415774')+rect(428,392,104,4,ink)+rect(438,393,24,2,'#ae8a58')+rect(498,393,24,2,'#ae8a58')+gem(480,394,1.25):
  rect(21,409,918,2,'#415774')+rect(379,406,202,7,ink)+gem(385,410,.78)+gem(575,410,.78)+
  at(fill(box(0,0,7,7)+box(10,0,7,7)+box(0,10,7,7)+box(10,10,7,7),accent),412,401)+
  '<text x="444" y="417" font-family="system-ui,sans-serif" font-size="21" font-weight="600" letter-spacing="2" fill="'+accent+'">Scenes</text>'+
  at(fill('M0 0H5V4H9V8H13V12H9V16H5V20H0V15H4V11H7V9H4V5H0Z',accent),538,401,.87);
 return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="960" height="'+height+'" viewBox="0 0 960 '+height+'" role="img" aria-label="Dailen"><title>Dailen</title><style>'+css+'</style><defs>'+defs+'</defs>'+rect(0,0,960,height,ink)+
  '<svg x="21" y="21" width="918" height="373" viewBox="0 0 384 156" overflow="hidden" style="animation-delay:inherit">'+html+'</svg>'+
  rails(height)+cap(height)+line+'</svg>\n';
}
const singleScene=id=>render(null,4,null,{solo:id});
const stillScene=(id,t)=>render(id,t,null,{cover:true});
module.exports={render,route,seconds,singleScene,stillScene};
if(require.main===module){
 if(process.argv.length>3)process.stdout.write(render(+process.argv[2],+process.argv[3]));
 else fs.writeFileSync(path.join(__dirname,'../assets/dailen.svg'),render());
}
