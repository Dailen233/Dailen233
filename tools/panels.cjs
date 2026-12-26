const fs=require('node:fs'),path=require('node:path');
const {ink,gold,bronze,blue,pale,rect,draw,at,mirror,gem,rails,cap,inset}=require('./frame.cjs');
const {vista}=require('./vistas.cjs');
const {traveler,scarves}=require('./hero.cjs');

// Edit the copy here, then run node tools/panels.cjs. Leave bio empty to hide it.
const bio=[];
const technologies=[
 ['Go','Backend Services'],
 ['Python','AI & Automation'],
 ['C++','Algorithms'],
 ['Linux','Ubuntu · Zsh']
];
const projects=[
 {file:'fast-https',name:'Fast-Https',repo:'ncepu-iDealStudio/Fast-Https',
  detail:'Web server and reverse proxy.',
  short:'Web server & reverse proxy',stack:'Go  ·  HTTP/2  ·  TLS',a:'#73e2ef',b:'#17618a'},
 {file:'dsh',name:'DSH × Fast-Https',repo:'ncepu-iDealStudio/dsh-connect-fast-https',
  detail:'Service status and config checks in DSH.',
  short:'Service checks in DSH',stack:'Node.js  ·  SSH',a:'#c5abff',b:'#6447a7'},
 {file:'fire-x',name:'Fire-X Platform',repo:'Dailen233/firex-platform',
  detail:'Power plant maps and 3D models.',
  short:'Power plant maps in 3D',stack:'Vue 3  ·  TypeScript  ·  FastAPI',a:'#ffac77',b:'#a93450'}
];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const white='#eff5ff',muted='#b6c7dc';
const text=(x,y,s,size,c=white,b=500,attrs='')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="system-ui,Segoe UI,sans-serif" font-size="'+size+'" font-weight="'+b+'" '+attrs+'>'+escape(s)+'</text>';
const picture=(data,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none" style="image-rendering:pixelated" xlink:href="data:image/png;base64,'+data+'"/>';
const skies=Array.from({length:8},(_,i)=>vista(i%5,i>=5));
const avatar=[
'...........aaaaaaa..........',
'.........aabbbbbbaa.........',
'........abbccccccbbba.......',
'.......abccccddddcccb.......',
'......abcccddddddddccb......',
'......accddbeeeeedddcb......',
'.....abddbeefffffeeddcb.....',
'.....acdbefeeeeeeefeddb.....',
'....abdbefeeeeeeeeefedc.....',
'....acdefeeeeeeeeeeeedcb....',
'....acdefeeeggeeeggeeedb....',
'....bcdeeeeeggeeeggeeedb....',
'....bcdeeeeegheeegheeeeb....',
'....bcddeeeeeeeeeeeeeddc....',
'.....cdddeeeeeeeeeeedddc....',
'......cdiijjjjjjjjjjjid.....',
'.....jjjkkkiiiiiiiiijjk.....',
'...jjkkkkiiijjjjjjjjkkj.....',
'.jjkkkiikcckiiiiiiiikcdb....',
'ikkiieeecbdjkkkikkkddcdd....',
'kiieeedcbddjkkiikdddccddb...',
'ieeeedcbddijikikdddddccdd...',
'....acdddiijkkikdddddccdd...',
'...accdddijkkeikddddddccdd..',
'...cccddijkkeeikdddddddccdd.',
'..accdddeeeeeeeeeeeeeeeeeee.'
];
const colors={a:'#c1f8ff',b:'#76b3ff',c:'#4362b2',d:'#263667',e:'#0a1025',f:'#141c3b',g:'#8ffcff',h:'#36cce3',i:'#ff523d',j:'#ff9862',k:'#ae2844'};
function sprite(rows,colors){
 const paths={};
 rows.forEach((row,y)=>[...row].forEach((c,x)=>{
  if(c!=='.')paths[c]=(paths[c]||'')+'M'+x+' '+y+'h1v1h-1z';
 }));
 return Object.entries(paths).map(([c,d])=>draw(d,colors[c])).join('');
}
const blade=sprite([
'...................ww',
'.................wwwc',
'................wwwcc',
'...............wwwccb',
'..............wwwccbb',
'.............wwwccbb.',
'............wwwccbb..',
'.....g.....wwwccbb...',
'.....gg...wwwccbb....',
'.....ggg.wwwccbb.....',
'......gggwwccbb......',
'.......gggccbb.......',
'.......agggbb........',
'......aagcgg.........',
'.....aagggggg........',
'....aag..ggggg.......',
'...aag......ggg......',
'.ggag.........g......',
'gggg.................',
'ggg..................',
'.g...................'
],{w:'#e2ffff',c:'#4cdffc',b:'#3679ec',g:'#ffcf63',a:'#a65c35'});
const staff=sprite([
'.............yy..yy..',
'............yg...gyy.',
'...........yg..b..gyy',
'...........y..bcb..gy',
'...........y.bcwcb..y',
'...........y..bcb..gy',
'...........gy..b..gy.',
'..........yygy...yy..',
'..........gyyyyyyy...',
'.........ggyyg.......',
'........ggg..y.......',
'.......ggg...gy......',
'......ggg.....gy.....',
'.....ggg.......y.....',
'....ggg..............',
'...ggg...............',
'..ggg................',
'.gyg.................',
'ygy..................',
'yy...................',
'y....................'
],{y:'#ffde73',g:'#bf743f',w:'#fff',c:'#88f4ff',b:'#3c98ff'});
const bow=sprite([
'..................www',
'.yyggg..........wwwwc',
'.gyyyyygg.......wwwcc',
'..s..ggyyygg....wwcbc',
'..s.....gyyyg..www..b',
'..s.......gyyg.ww...b',
'..s........gyyww.....',
'...s.........wwyy....',
'...s........ww.gyg...',
'...s.......ww...yg...',
'...s......ww....gyg..',
'....s....ww.....gyg..',
'....s...ww.......yg..',
'....s..ww........gyg.',
'...rr.ww..........yg.',
'..rrrwwss.........yg.',
'.rrrww...ssss.....yg.',
'.rrwwrrr.....ssss.yg.',
'..wwrrr..........syy.',
'.ww.rr............yg.',
'.....................'
],{y:'#ffd57c',g:'#b96939',s:'#97afcf',w:'#e3fbff',c:'#62d8ff',b:'#4486ec',r:'#fb6351'});
const charm=sprite([
'....v...........v....',
'....vv.........vv....',
'.....vv.......vv.....',
'......vv.....vv......',
'.......vv...vv.......',
'........vy.yv........',
'.........yyy.........',
'........yyvyy........',
'.......yvvpvvy.......',
'......yvpwwppvy......',
'.....yvppwwpppvy.....',
'....yvpppwppppvvy....',
'....yppppppppvvvy....',
'.....yppppppvvvy.....',
'......yppppvvvy......',
'.......yppvvvy.......',
'........ypvvy........',
'.........yvy.........',
'..........y..........',
'..........v..........'
],{v:'#754bcd',p:'#bc93ff',w:'#fff0fe',y:'#ffd07e'});
function icon(i,a,b){
 if(!i)return draw('M3 5h5V3h5V1h6v2h5v2h5v13h-2v4h-3v3h-3v2h-3v2h-4v-2h-3v-2H8v-3H5v-4H3Z',b)+
  draw('M3 5h5V3h5V1h6v2h5v2h5v13h-2v4h-3v3h-3v2h-3v2h-4v-2h-3v-2H8v-3H5v-4H3ZM6 8v9h2v4h3v2h3v2h4v-2h3v-2h3v-4h2V8h-4V6h-4V4h-4v2h-4v2Z',a)+
  draw('M15 7h6v2h-2v2h-2v2h6v2h-2v2h-2v2h-2v2h-2v2h-3v-3h2v-4H9v-2h2v-3h2V9h2Z','#e1ffff');
 if(i===1)return draw('M1 6h2V4h26v2h2v19h-2v2H3v-2H1Z',b)+rect(3,9,26,15,ink)+rect(3,4,26,3,a)+
  draw('M6 12h3v2h2v2h2v2h-2v2H9v2H6v-2h2v-2h2v-2H8v-2H6Z','#e5daff')+rect(15,20,9,2,a)+rect(5,5,2,1,ink)+rect(9,5,2,1,ink);
 return draw('M13 1h3v2h3v3h2v3h2v5h2v-4h2v4h2v9h-2v3h-3v2h-4v2H10v-2H7v-2H5v-3H3v-8h2v-4h2V8h2v5h2v-3h2Z',b)+
  draw('M14 1h2v3h2v5h2v4h2v5h3v-3h2v8h-2v2h-3v2h-3v2h-8v-2H8v-3H6v-8h2v3h3v-5h2v-3h2V5h-1Z',a)+draw('M16 15h2v4h2v3h1v4h-2v3h-7v-3h-2v-4h3v-2h3Z','#ffeeb0');
}

function title(label,w,y){
 const x=w/2,half=label.length*9+26;
 const arm=rect(42,0,x-half-60,2,'#3b506e')+rect(x-half-59,0,35,2,bronze)+gem(x-half-10,1,.78);
 return at(arm+mirror(arm,w,0,-1,1)+text(x,9,label,23,gold,620,'text-anchor="middle" letter-spacing="4"'),0,y);
}
function slot(i,w,h,small){
 const [name,sub]=technologies[i];
 const item=[blade,staff,bow,charm][i];
 const x=small?89:110;
 const size=small?2.6:3.1;
 const mount=at(inset(21*size+14,21*size+14,'#0a1428','#273854','#425372')+at(item,7,7,size),small?11:14,(h-21*size-14)/2);
 return inset(w,h,'#101c33','#2b405d','#3c5474')+mount+
  text(x,h/2-2,name,small?30:31,white,650)+text(x,h/2+29,sub,small?20:19,muted,450);
}
function profile(w,small){
 const margin=small?30:42, gap=14, box=small?111:118, height=box*2+gap;
 const y=80+bio.length*40;
 let s=bio.map((line,i)=>text(w/2,41+i*40,line,24,white,500,'text-anchor="middle"')).join('');
 s+=title('TECHNOLOGIES',w,y-39);
 if(!small){
  const img=picture(skies[4],6,6,222,height-12);
  const face=at(sprite(avatar,colors),19,height-188,7);
  s+=at(inset(234,height,'#0c172b','#7e684c',gold)+img+face+rect(6,height-6,222,2,bronze),margin,y);
 }
 const xx=small?margin:margin+234+20;
 const cell=(w-margin-xx-gap)/2;
 technologies.forEach((t,i)=>{s+=at(slot(i,cell,box,small),xx+i%2*(cell+gap),y+Math.floor(i/2)*(box+gap))});
 s+=title('SELECTED PROJECTS',w,y+height+56);
 return [y+height+94,s];
}
function project(i,w,small){
 const {name,detail,short,stack,a,b}=projects[i];
 const m=small?30:42, width=w-2*m, height=184;
 const image=picture(skies[i+(small?5:0)],6,4,width-12,176);
 const arrow=draw('M2 0h14v16h-3V5h-2v2H9v2H7v2H5v2H3v2H0v-4h2V9h2V7h2V5h2V3H2Z',white);
 const x=small?22:30;
 let card=inset(width,height,'#101b32','#425473','#536887')+image;
 card+=at(icon(i,a,b),x,26,small?1.32:1.62)+text(x+(small?56:70),64,name,small?29:35,white,670);
 card+=text(x,107,small?short:detail,small?21:20,white,430);
 card+=text(x,151,stack,small?19:20,a,520);
 card+=at(rect(0,0,38,38,'#0a142c')+at(arrow,11,11),width-55,17);
 return [height+16,at(card,m,0)];
}
function footer(w){
 const h=204;
 const sparks='<style>@media (prefers-reduced-motion:no-preference){.ember{animation:up 2.8s steps(12) infinite}@keyframes up{0%{opacity:0}20%{opacity:1}100%{opacity:0;transform:translate(8px,-36px)}}}</style>'+
   [0,1,2,3].map(i=>'<g class="ember" style="animation-delay:-'+i*.7+'s">'+rect(447+i*4,149+i%2*3,3,3,'#ffb653')+'</g>').join('');
 const bg='<svg x="21" y="0" width="'+(w-42)+'" height="182" viewBox="'+((920-w+42)/2)+' 0 '+(w-42)+' 182" overflow="hidden">'+
  picture(skies[3],0,0,920,184)+sparks+at(draw(scarves[2],'#fb4945')+traveler,421,168,2)+'</svg>';
 const fade='<defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="'+ink+'"/><stop offset=".27" stop-color="'+ink+'" stop-opacity="0"/></linearGradient></defs>';
 return [h,fade+bg+rect(21,0,w-42,182,'url(#fade)')+cap(h,true,w)+rect(w/2-32,h-18,64,16,ink)+gem(w/2,h-11)];
}

function renderPanels(){
 const out={};
 function image(name,alt,url){
  let tag='<picture><source media="(max-width: 600px)" srcset="./assets/'+name+'-small.svg" /><img align="left" width="100%" src="./assets/'+name+'.svg" alt="'+escape(alt)+'" /></picture>';
  return url?'<a href="https://github.com/'+url+'">'+tag+'</a>':tag;
 }
 for(const w of [960,640]){
  const small=w===640;
  const save=(name,[h,content])=>{
   out['assets/'+name+(small?'-small':'')+'.svg']='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">\n'+rect(0,0,w,h,ink)+rails(h,w)+'\n'+content+'\n</svg>\n';
  };
  save('profile',profile(w,small));
  projects.forEach((p,i)=>save(p.file,project(i,w,small)));
  save('camp',footer(w));
 }
 const tags=['<img align="left" width="100%" src="./assets/dailen.svg" alt="Dailen" />',
  image('profile',[...bio,'Technologies',...technologies.map(t=>t[0]+' — '+t[1]),'Selected projects'].join(' · ')),
  ...projects.map(p=>image(p.file,p.name+' — '+p.detail+' '+p.stack,p.repo)),image('camp','')];
 out['README.md']='<div>\n  '+tags.join('\n  ')+'\n</div>\n';
 return out;
}
module.exports={renderPanels};
if(require.main===module){
 for(const [name,content] of Object.entries(renderPanels()))fs.writeFileSync(path.join(__dirname,'..',name),content);
}
