// Both scales share the split scarf and paired ear fins.
// Polygons are rasterised on the sprite grid, then runs of one colour are joined.
const {at,draw,rect}=require('./frame.cjs');
const palette={
 k:'#060c1e',i:'#0c1530',v:'#16254b',p:'#233970',b:'#34519b',c:'#4978cb',d:'#73aafb',h:'#bcf4ff',
 l:'#ebffff',a:'#60f8ff',t:'#12bedc',u:'#166b9b',e:'#133451',
 r:'#c02a37',f:'#fd4931',m:'#ff8043',n:'#ffb260',j:'#771f38',q:'#481735',
 w:'#fff0b3',y:'#ffc55a',o:'#d58138',z:'#7e4535',s:'#4b2e3d'
};
function sprite(paint){
 const board=new Map();
 const pixel=(x,y,c)=>{const k=Math.round(x)+','+Math.round(y);board.set(k,c)};
 function block(x,y,w,h,c){
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)pixel(i,j,c);
 }
 function line(c,...xy){
  for(let j=0;j+3<xy.length;j+=2){
   const [x,y,u,v]=xy.slice(j,j+4),len=Math.max(1,Math.abs(u-x),Math.abs(v-y));
   for(let i=0;i<=len;i++)pixel(x+(u-x)*i/len,y+(v-y)*i/len,c);
  }
 }
 function polygon(c,...v){
  const yValues=v.filter((_,i)=>i%2);
  for(let y=Math.min(...yValues);y<=Math.max(...yValues);y++){
   const spans=[];
   for(let i=0;i<v.length;i+=2){
    let x1=v[i],y1=v[i+1],x2=v[(i+2)%v.length],y2=v[(i+3)%v.length];
    if((y1>y)!==(y2>y))spans.push(x1+(x2-x1)*(y-y1)/(y2-y1));
   }
   spans.sort((a,b)=>a-b);
   for(let i=0;i<spans.length;i+=2)for(let x=Math.ceil(spans[i]);x<=spans[i+1];x++)pixel(x,y,c);
  }
  line(c,...v,v[0],v[1]);
 }
 function disk(x,y,r,c){
  for(let j=-r;j<=r;j++){
   let w=Math.floor(Math.sqrt((r+.32)**2-j*j));
   block(x-w,y+j,1+2*w,1,c);
  }
 }
 paint({line,block,polygon,pixel,disk});
 const paths={};
 const points=[...board.entries()].map(([pos,c])=>[...pos.split(',').map(Number),c]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
 for(let i=0;i<points.length;){
  const [x,y,c]=points[i++];
  let width=1;
  while(i<points.length&&points[i][1]===y&&points[i][0]===x+width&&points[i][2]===c){i++;width++}
  if(!palette[c])throw Error('Unknown sprite colour '+c);
  paths[c]=(paths[c]||'')+'M'+x+' '+y+'h'+width+'v1h-'+width+'Z';
 }
 return Object.entries(paths).map(([c,d])=>draw(d,palette[c])).join('');
}

// Half portrait in a 52 x 46 cell. Looking to the right, toward the telescope.
const head=sprite(({line:L,block:B,polygon:P,pixel:p,disk:D})=>{
 // Pauldrons, bandolier and high collar.
 P('k',5,45,9,39,15,34,20,31,36,31,42,36,45,41,49,45);
 P('v',8,45,12,39,20,34,36,34,41,37,46,45);
 P('b',9,45,12,39,18,37,13,45);
 P('p',24,45,29,38,37,38,41,45);L('c',38,38,41,42,41,44);L('d',42,41,45,44);
 P('k',12,45,18,37,22,37,18,45);L('o',15,44,19,38);L('y',16,42,17,40);
 P('i',22,45,28,38,33,38,29,45);
 L('d',10,42,13,39,15,39);
 // The shell has swept, asymmetrical ears with brass inserts.
 P('k',8,19,5,1,6,0,20,8,27,6,33,7,43,0,44,1,42,18);
 P('p',32,9,42,2,41,17);L('h',35,7,42,2,42,5);P('o',36,10,41,5,40,15);L('y',38,10,40,7);
 P('d',7,2,20,10,12,18,9,16);P('b',8,4,20,11,12,19);
 P('i',9,6,17,11,11,15);P('o',10,8,15,11,12,14);L('w',11,10,12,12);L('h',7,2,8,8);L('c',8,9,9,14);
 P('k',9,18,14,11,21,7,30,6,37,8,42,13,45,20,45,28,41,33,13,34,8,27);
 P('c',10,18,16,12,22,8,30,7,36,9,41,14,43,20,12,27);
 P('p',11,22,16,15,23,10,32,9,38,12,42,17,44,25,39,32,15,32);
 P('b',14,17,18,12,25,9,34,9,38,12,27,13,20,17,14,24);
 L('h',11,17,16,12,23,8,30,7);L('d',23,9,31,8,36,10);L('d',18,14,24,11,27,11);
 P('v',14,24,20,16,28,13,36,13,40,15,44,22,41,31,16,32);
 // Double outline of the dark faceplate, with a reflected skyline along its rim.
 P('d',16,23,21,17,27,14,36,14,41,17,44,21,44,28,40,32,20,32,16,29);
 P('k',17,23,22,18,27,15,36,15,41,18,44,22,44,29,40,32,20,32,17,29);
 P('i',19,23,23,19,29,16,36,16,41,19,42,21,30,19,24,21,20,26);
 L('p',21,21,25,18,29,17,32,17);B(22,21,3,1,'v');p(23,22,'v');
 // Earpiece and short sighting marks.
 D(13,25,6,'k');D(13,25,5,'b');D(13,25,4,'p');D(13,25,3,'k');D(13,25,2,'o');
 L('d',9,24,11,21,14,21);B(12,24,2,3,'y');B(12,24,2,1,'w');B(9,28,2,2,'c');
 L('y',15,20,17,17,18,17);L('y',18,20,19,18);
 // Brass lens. White light is deliberately offset from the cyan iris.
 D(37,25,6,'k');D(37,25,5,'o');D(37,25,4,'y');D(37,25,3,'e');
 B(42,24,2,2,'y');B(31,24,2,1,'y');L('w',33,24,35,21,38,21);
 L('z',35,30,39,30,42,27);L('t',35,26,37,28,39,27);
 B(37,23,2,4,'a');B(37,23,2,1,'l');p(35,23,'l');B(38,26,1,1,'t');p(39,25,'t');
 L('y',30,15,31,14,32,15,31,16,30,15);p(31,15,'w');
 // The short rear fold of the scarf and its long torn ends.
 P('k',1,40,4,34,13,30,19,30,21,36,12,38,7,42,8,38);
 P('r',2,38,5,34,14,31,17,34,12,37,9,40,10,36);L('f',3,37,6,34,13,32,14,31);
 L('m',6,34,11,32);L('y',5,36,6,37);
 P('k',11,32,16,29,23,31,33,32,43,30,44,35,40,39,34,40,31,45,27,45,27,39,18,38);
 P('j',13,32,16,30,28,33,42,31,43,35,38,38,33,39,30,45,28,45,28,38,20,37);
 P('f',14,32,17,30,28,32,42,31,40,34,32,36,26,35,20,34);
 L('m',16,31,27,32,41,31);L('n',19,31,25,32);L('r',17,34,23,36,30,36);
 L('m',33,36,40,34);L('r',32,39,29,44);
 // Diamond clasp.
 D(29,36,3,'q');P('y',26,36,29,33,32,36,29,39);
 P('s',28,36,29,35,30,36,29,37);p(29,36,'a');p(29,34,'w');
});
const eye=sprite(({block:b,pixel:p})=>{
 b(24,23,4,5,'e');b(25,22,2,6,'t');b(24,23,3,4,'a');b(25,23,2,1,'l');p(26,27,'u');
});
const glint=draw('M-3 0H0V-3H1V0H4V1H1V4H0V1H-3Z','#ffffff');
const portrait='<style>@media(prefers-reduced-motion:no-preference){.visor{transform-origin:26px 25px;animation:blink 6.4s steps(2) infinite}.lens{animation:shine 6.4s steps(5) infinite}@keyframes blink{0%,72%,76%,100%{transform:scaleY(1)}74%{transform:scaleY(.16)}}@keyframes shine{0%,18%,32%,100%{opacity:0}24%{opacity:1}}}</style>'+
 head+'<g class="visor">'+eye+'</g><g opacity="0" class="lens">'+at(glint,35,22)+'</g>';

// The bottom row is the contact line, shared by both poses.
const hood=[
 'kk.............kk',
 'kdk...........kdk',
 'kcdkk.......kkdck',
 '.kbcchhhhhhhccbk.',
 '.kpcddcccccccbpk.',
 '.kbccbbbbbbbbcbk.',
 'kdcbbbbbbbbbbbpck',
 'kcbpbbbbbbbbpppbk',
 'kbppppbbbbppppppk',
 'kpppppppppppppvvk',
 '.kvvppppppppvvvk.',
 '..kivvvvvvvvvik..',
 '..kffrrrrrrrffmk.',
 '..kjrfffffffrrjk.',
 '...kqjjjrrrjjqk..'
];
const hike=[
 '....kcbppppbck...',
 '...kdpbpppppbck..',
 '...kbbppvvpppbk..',
 '..kcbppvvvvpppbk.',
 '..kbppvvivvvppbk.',
 '..kipvviiivvvvik.',
 '.kibvviiiivvppvik',
 '.kbppbbbccbbpppvk',
 '..kkvvvkkkvvvkk..',
 '...kipik.kipik...',
 '..kbvvvk.kvvvbk..',
 '..kkkkkk.kkkkkk..'
];
const rest=[
 '.....kcbpppppbck.....',
 '....kcbpppppppbok....',
 '...kkkkdbpppvvvpppbkkkk..',
 'kccbvkiippvvvvvppiikbyynk',
 'kbppvkipvvvivvivvvikpppok',
 '.kvvviivvvviivvvviivvvvk.',
 '..kiiippbbbbbbbpppiiiik..',
 '..kkkkkkkkkkkkkkkkk..'
];
function back(rows,lit=false){
 return sprite(({pixel})=>rows.forEach((row,i)=>{
  const edge=row.lastIndexOf('k');
  [...row].forEach((c,j)=>{
   if(c==='.')return;
   if(lit){
    if(j===edge-1&&i>1)pixel(j-(row.length>>1),i-rows.length+1,'n');
    if(j===edge&&i>5&&i<rows.length-2)pixel(j-(row.length>>1),i-rows.length+1,'y');
   }else pixel(j-(row.length>>1),i-rows.length+1,c);
  });
 }));
}
const standing=back(hood.concat(hike)),seated=back(hood.concat(rest));
const rim=back(hood.concat(rest),true);
// The drone is also the optic in the CV card. The iris and blades keep
// separate silhouettes even when rendered at a single pixel per cell.
const optic=sprite(({line:L,disk:D,block:B,pixel:p,polygon:P})=>{
 for(const s of [-1,1]){
  const wing=(c,...points)=>P(c,...points.map((v,i)=>i%2?v:v*s));
  wing('k',4,-4,7,-4,12,-9,12,-3,9,0,10,0,8,3,4,3);
  wing('o',5,-3,8,-3,11,-6,11,-3,7,1,5,1);
  L('w',s*6,-3,s*8,-3,s*11,-6);L('y',s*6,2,s*8,1,s*9,0);
 }
 D(0,0,6,'k');D(0,0,5,'o');D(0,0,4,'y');D(0,0,3,'i');D(0,0,2,'u');
 L('w',-4,-2,-2,-4,1,-4);L('z',-2,5,2,5,5,2);B(-1,-1,3,3,'t');p(0,0,'a');p(-1,-1,'l');
 P('y',0,5,2,7,0,10,-2,7);p(0,7,'a');
});
const scout=at(optic,0,0,.65);
const tails=[
 'M4 -13H9V-15H13V-17H20V-16H18V-14H16V-13H21V-12H14V-11H9V-10H4Z',
 'M4 -14H9V-15H14V-16H20V-15H17V-13H21V-12H14V-13H12V-11H8V-10H4Z',
 'M4 -14H10V-16H15V-14H19V-13H22V-12H18V-11H20V-10H15V-12H11V-11H8V-10H4Z',
 'M4 -14H8V-15H12V-14H15V-13H22V-12H19V-11H17V-10H14V-11H12V-12H9V-10H4Z',
 'M4 -13H8V-14H13V-13H17V-14H22V-13H20V-11H16V-10H13V-11H9V-10H4Z',
 'M4 -13H9V-14H13V-15H17V-17H21V-16H20V-14H17V-12H19V-11H15V-12H11V-11H8V-10H4Z'
];
const fold=[
 'M8 -15h5v-2h6v1h-5v2H8Z','M8 -15h6v-1h5v1h-4v1H8Z','M9 -15h5v1h4v1h-5v-1H9Z',
 'M8 -15h4v1h4v1h-5v-1H8Z','M8 -14h5v1h4v1h-5v-1H8Z','M8 -14h5v-1h4v1h-3v1H8Z'
];
const scarf=i=>'<path d="'+tails[i]+'" stroke="#481735" stroke-width="1.5" fill="#ff4629" paint-order="stroke"/>'+draw(fold[i],'#ffb35b');
const loopCss='<style>@media(prefers-reduced-motion:no-preference){.foxFold{animation:foxWind .84s steps(1,end) infinite}.scout{animation:watch 5s ease-in-out infinite}.campBack .foxFold{animation-duration:1.8s}.campBack .scout{animation-duration:7s}@keyframes foxWind{0%{opacity:1}16.6667%,100%{opacity:0}}@keyframes watch{0%,100%{transform:translate(-21px,-14px)}19%{transform:translate(-24px,-19px)}43%{transform:translate(-22px,-16px)}76%{transform:translate(-20px,-12px)}}}</style>';
function traveler({animate=false,frame=0,companion=true,firelight=null}={}){
 const camp=!!firelight;
 const tail=animate?tails.map((_,i)=>'<g class="foxFold" opacity="'+(i===0?1:0)+'" style="animation-delay:-'+((6-i)%6*(camp ? .3 : .14)).toFixed(2)+'s">'+scarf(i)+'</g>').join(''):scarf(frame%6);
 const friend=companion?'<g class="scout" transform="translate(-22 -16)">'+scout+'</g>':'';
 const body=camp?'<ellipse rx="13" ry="1.5" fill="#040716"/>'+
  '<g transform="translate(0 2) scale(-.82 .75)">'+tail+'</g>'+seated+firelight(rim):tail+standing;
 return (animate?loopCss:'')+'<g class="'+(camp?'campBack':'trailBack')+'">'+(camp?at(friend,-4,0):friend)+body+'</g>';
}
module.exports={portrait,traveler,optic,scout,sprite};
