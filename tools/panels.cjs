const fs=require('node:fs'),path=require('node:path');
const {ink,gold,bronze,blue,pale,rect,draw,at,mirror,gem,rails,cap,inset}=require('./frame.cjs');
const {vista}=require('./vistas.cjs');
const {traveler,scarves}=require('./hero.cjs');

const data=require('../profile.json');
const {observatory,landmarks}=require('./atlas.cjs');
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
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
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
 return at(arm+mirror(arm,w,0,-1,1)+text(x,9,label,w===640?25:23,gold,620,'text-anchor="middle" letter-spacing="4"'),0,y);
}
const center='text-anchor="middle"';
const arrow=draw('M2 0h14v16h-3V5h-2v2H9v2H7v2H5v2H3v2H0v-4h2V9h2V7h2V5h2V3H2Z',white);
function slot(i,w,h,small){
 const [name,sub]=technologies[i];
 const item=[blade,staff,bow,charm][i];
 const base=inset(w,h,'#101c33','#2b405d','#3c5474');
 if(small){
  const mount=inset(69,69,'#0a1428','#273854','#425372')+at(item,7,7,2.6);
  return base+at(mount,11,(h-69)/2)+text(90,h/2-2,name,30,white,650)+text(90,h/2+29,i===0?'Backend':i===1?'AI · Automation':sub,22,muted,450);
 }
 const color=['#3cd9ff','#569fff','#ffb463','#bd76ff'][i],x=w/2;
 const glow='<defs><radialGradient id="a'+i+'"><stop stop-color="'+color+'" stop-opacity=".22"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs>';
 return base+glow+rect(x-72,4,144,98,'url(#a'+i+')')+
   at(item,x-31,20,3)+text(x,121,name,30,white,650,center)+text(x,151,sub,19,muted,450,center);
}

// Prefer word boundaries in Latin scripts and allow breaks between CJK characters.
function wrap(value,width,size){
 const lines=[];
 const length=s=>Array.from(s).reduce((n,c)=>n+(/[^\x00-\x7F]/u.test(c)?1.05:/[MW@%]/.test(c)?.99:/[A-Z]/.test(c)?.75:/[ilI .,:·]/.test(c)?.4:.65),0)*size;
 let line='';
 for(const word of value.trim().match(/[!-~]+|\s+|[^\s]/gu)||[]){
  if(length(line+word)>width&&line.trim()){lines.push(line.trim());line=''}
  for(const ch of word){
   if(!line&&!ch.trim())continue;
   if(length(line+ch)>width){lines.push(line.trim());line=''}
   line+=ch;
  }
 }
 if(line.trim())lines.push(line.trim());
 return lines;
}
function twinkle(points){
 const style='<style>@media (prefers-reduced-motion:no-preference){.glint{animation:star 4.8s steps(6) infinite}@keyframes star{0%,42%,100%{opacity:0}16%{opacity:1}}}</style>';
 const light=draw('M-1 -7H1V-2H3V-1H7V1H2V3H1V7H-1V2H-3V1H-7V-1H-2V-3H-1Z','#fffad9');
 return style+points.map(([x,y,delay])=>'<g class="glint" opacity="0" style="animation-delay:-'+delay+'s">'+at(light,x,y)+'</g>').join('');
}
function portrait(width,small,{about,focus}){
 const size=small?24:22;
 function copy(max){
  const lines=about.flatMap(s=>wrap(s,max,size).map(t=>[t,white]));
  if(focus.trim())for(const t of wrap('Focus · '+focus.trim(),max,size))lines.push([t,gold]);
  return lines;
 }
 const compact=copy(456);
 const inline=!small && compact.length<=4 && compact.length>0;
 const lines=inline?compact:copy(width-48);
 const extra=inline||!lines.length?0:lines.length*34+30;
 const scale=small?4.9:5.6;
 const sky=picture(observatory(small,!inline),6,4,width-12,164);
 const face=at(sprite(avatar,colors),small?15:19,168-26*scale,scale);
 const stars=inline?'':twinkle(small?[[195,83,0],[289,45,1.5],[249,85,3]]:[[329,87,0],[463,31,1.5],[407,89,3]]);
 const y=inline?94-(lines.length-1)*17:205;
 const copySvg=lines.map(([s,c],i)=>text(inline?187:24,y+34*i,s,size,c,500)).join('');
 return [172+extra,inset(width,172+extra,'#0e1a31','#7e684c',gold)+sky+face+stars+
  rect(6,168,width-12,2,bronze)+copySvg];
}
function profile(w,small,data){
 const margin=small?30:42, gap=small?14:16, box=small?111:174;
 const cols=small?2:4, width=w-2*margin,cell=(width-(cols-1)*gap)/cols;
 const [h,art]=portrait(width,small,data);
 let s=title('ABOUT',w,40)+at(art,margin,78);
 const y=78+h+90;
 s+=title('TECHNOLOGIES',w,y-38);
 technologies.forEach((t,i)=>{s+=at(slot(i,cell,box,small),margin+i%cols*(cell+gap),y+Math.floor(i/cols)*(box+gap))});
 const bottom=y+(small?2*box+gap:box);
 s+=title('SELECTED PROJECTS',w,bottom+52);
 return [bottom+90,s];
}
function project(i,w,small){
 const {name,detail,short,stack,a,b}=projects[i];
 const m=small?30:42, width=w-2*m, height=184;
 const image=picture(skies[i+(small?5:0)],6,4,width-12,176);
 const x=small?22:30;
 let card=inset(width,height,'#101b32','#425473','#536887')+image;
 card+=at(icon(i,a,b),x,26,small?1.32:1.62)+text(x+(small?56:70),64,name,small?31:35,white,670);
 card+=text(x,107,small?short:detail,small?24:20,white,430);
 card+=text(x,151,stack,small?22:20,a,520);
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

const destinations=[['website','Website'],['writing','Writing'],['resume','Résumé'],['contact','Contact']];
const islands=landmarks();
function destination(i,w,small,enabled){
 const {center:cx,src}=islands[i];
 const tile=w/4, k=tile/120, height=108*k;
 const [key,label]=destinations[i],x=cx*k;
 const [dx,dy]=[[0,42],[-14,20],[10,49],[-13,16]][i];
 const sparkle=twinkle([[(cx+dx+.5)*k,(dy+.5)*k,i*1.18]]);
 const y=height+(small?21:24);
 const name=text(x-(enabled?12:0),y,label,small?22:24,enabled?gold:muted,enabled?650:520,center);
 const jump=enabled?at(arrow,x+(key==='writing'?35:41),y-14,.8):'';
 return [y+24,picture(src,0,0,tile,height)+sparkle+name+jump];
}

// A branch for merges, a four-pointed star for milestones, a notebook for writing.
const badges={
 contributions:draw('M4 3h2v6h5V8h2V6h2V4h2v4h-2v2h-2v1H6v6H4Z','#c8a7ff')+
   [[5,4],[16,4],[5,16]].map(([x,y])=>at(draw('M-2-3H2V-2H3V2H2V3H-2V2H-3V-2H-2Z','#d7c3ff')+rect(-1,-1,2,2,'#402966'),x,y)).join(''),
 highlights:draw('M9 0h2v4h2v3h3v2h4v2h-4v2h-3v3h-2v4H9v-4H7v-3H4v-2H0V9h4V7h3V4h2Z',gold)+rect(8,8,4,4,'#fff8ce'),
 articles:rect(2,2,15,17,'#3d87ae')+rect(4,1,14,16,'#91ebf4')+rect(6,2,1,14,'#327795')+
   [4,7,10].map(y=>rect(9,y,y===10?4:7,1,'#2b567e')).join('')
};
function entry(kind,row,i,count,w,small){
 const m=small?30:42,x=m+(small?79:95),cy=52;
 const accent={contributions:'#c6acfe',highlights:gold,articles:'#91ebf4'}[kind];
 const size=small?24:26, label=small&&row.short?row.short:row.title;
 const lines=wrap(label,w-m-x-54,size);
 const subs=wrap(row.meta,w-m-x-28,small?20:21);
 const height=Math.max(106,49+lines.length*34+subs.length*26);
 const mid=height/2;
 const badge=inset(cy,cy,'#111c36','#344969','#516585')+at(badges[kind],8,8,1.8);
 let s=at(badge,m+8,mid-cy/2);
 const track=(a,b)=>rect(m+33,a,2,b-a,'#455c81');
 if(i>0)s+=track(0,mid-cy/2);
 if(i<count-1)s+=track(mid+cy/2,height)+rect(x,height-1,w-m-x,1,'#263652');
 const base=mid-(lines.length*34+subs.length*26)/2+25;
 s+=lines.map((line,j)=>text(x,base+j*34,line,size,white,590)).join('');
 s+=subs.map((line,j)=>text(x,base+lines.length*34+j*26,line,small?20:21,accent,480)).join('');
 if(row.url)s+=at(arrow,w-m-31,mid-9,1.1);
 return [height,s];
}
function checkedUrl(url,mail=false){
 if(!url)return '';
 if((/^https:\/\/[^/\s]+/i.test(url)||(mail&&/^mailto:[^@\s]+@[^@\s]+$/i.test(url)))&&!/[\s<>"\\]/.test(url)){
  const parsed=new URL(url);
  if(!parsed.username&&!parsed.password)return url;
 }
 throw Error('Use a public HTTPS URL, or mailto: for contact.');
}
function prepare(kind,item){
 if(!item.title?.trim())throw Error(kind+' needs a title.');
 if(kind==='contributions'){
  const {repo,pr}=item;
  if(!/^[\w.-]+\/[\w.-]+$/.test(repo)||!Number.isSafeInteger(pr)||pr<1)throw Error('Invalid repository or PR number.');
  return {...item,meta:repo.split('/')[1]+' #'+pr+' · Merged',url:'https://github.com/'+repo+'/pull/'+pr};
 }
 const url=checkedUrl(item.url);
 if(kind==='articles'&&!url)throw Error('Please supply an article URL.');
 return {...item,meta:item.date||'',url};
}

function renderPanels(config=data){
 const out={},tags=['<a href="./scenes/README.md" title="Choose a scene"><img align="left" width="100%" src="./assets/dailen.svg" alt="Dailen · Open the scene gallery" /></a>'];
 function image(name,alt,art,url='',tile=null){
  for(const w of [960,640]){
   const small=w===640,width=tile===null?w:w/4;
   const [h,content]=art(w,small);
   const border=tile===null?rails(h,w):at(rails(h,w),-tile*width,0);
   out['assets/'+name+(small?'-small':'')+'.svg']='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+h+'" viewBox="0 0 '+width+' '+h+'">\n'+rect(0,0,width,h,ink)+(tile===null?border:'')+'\n'+content+(tile===null?'':border)+'\n</svg>\n';
  }
  const layout=tile===null?'align="left" width="100%"':'align="top" width="25%"';
  const pic='<picture><source media="(max-width: 959px)" srcset="./assets/'+name+'-small.svg" /><img '+layout+' src="./assets/'+name+'.svg" alt="'+escape(alt)+'" /></picture>';
  return url?'<a href="'+escape(url)+'">'+pic+'</a>':pic;
 }
 const intro=['About',...config.about,config.focus&&'Focus · '+config.focus,'Technologies',
  ...technologies.map(t=>t[0]+' — '+t[1]),'Selected projects'].filter(Boolean);
 tags.push(image('profile',intro.join(' · '),(w,s)=>profile(w,s,config)));
 projects.forEach((p,i)=>tags.push(image(p.file,p.name+' — '+p.detail+' '+p.stack,(w,s)=>project(i,w,s),'https://github.com/'+p.repo)));

 for(const [kind,heading] of [['contributions','Open source'],['highlights','Highlights'],['articles','Recent writing']]){
  const rows=config[kind].map(item=>prepare(kind,item));
  if(!rows.length)continue;
  tags.push(image(kind,heading,w=>[74,title(heading.toUpperCase(),w,40)]));
  rows.forEach((row,i)=>tags.push(image(kind+'-'+(i+1),[row.title,row.meta].filter(Boolean).join(' — '),
   (w,s)=>entry(kind,row,i,rows.length,w,s),row.url)));
 }
 tags.push(image('elsewhere','Elsewhere',w=>[70,title('ELSEWHERE',w,47)]));
 // Keep the four pictures adjacent so the landscape spans one line.
 tags.push(destinations.map(([key,label],i)=>{
  const url=checkedUrl(config.links[key],key==='contact');
  return image(key,label,(w,s)=>destination(i,w,s,!!url),url,i);
 }).join(''));
 tags.push(image('camp','',footer));
 out['README.md']='<div>\n  '+tags.join('\n  ')+'\n</div>\n';
 return out;
}
module.exports={renderPanels};
if(require.main===module){
 for(const [name,content] of Object.entries(renderPanels()))fs.writeFileSync(path.join(__dirname,'..',name),content);
}
