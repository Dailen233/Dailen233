// Original backgrounds. Paint from sky to foreground, leaving the middle clear
// for the title and keeping the same foothold at (192,132) in all twenty maps.
const {canvas,mix,gradient,night}=require('./land.cjs');
const {sin,cos,PI,sqrt,abs,round,max,min}=Math;
const W=384,H=156;
function expanse(id){
 const ctx=canvas(W,H);
 const {pixel:p,rect:r,line:l,disk:d,get,glow:g}=ctx;
 let seed=45671+id*9734;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const I=n=>Math.floor(n*random()),pick=a=>a[I(a.length)];
 function sky(palette,h=130){
  for(let y=0;y<H;y++)r(0,y,W,1,gradient(palette,y/h));
 }
 function stars(n,h,tint){
  for(let i=0;i<n;i++){
   let x=I(W),y=I(h);p(x,y,tint,.2+.78*random());
   if(i%24===0){g(x,y,5,tint,.34);r(x-1,y,3,1,tint,.72);r(x,y-1,1,3,tint,.8)}
  }
 }
 function haze(y,h,n,color,strength=.35){
  for(let i=0;i<n;i++){const x=I(420)-30,t=y+I(h);r(x,t,I(52),1,color,strength*random());if(i%4===0)r(x-5,t+2,6+I(14),1,color,strength*.57)}
 }
 function ridge(y,amp,c,scale=.04){
  let z=random()*5,b=0;
  for(let x=0;x<W;x++){
   b=b*.87+(random()-.5)*2;
   const t=round(y+amp*(sin(x*scale+z)+.38*sin(.104*x-z))+b);
   r(x,t,1,H-t,c);
  }
 }
 function lagoon(y,tint,a,light){
  for(let j=y;j<H;j++){
   const dy=j-y;
   for(let x=0;x<W;x++)p(x,j,mix(get(max(0,min(383,x+I(5)-2)),y-dy-1),tint,a+dy*.003));
   for(let k=0;k<16;k++)r(I(W),j,2+I(13),1,light,.03+.3*random());
  }
 }
 function ledge(top,edge,c=night){
  const ground=[];
  for(let x=0;x<W;x++){
   const h=abs(x-192)<16?132:min(151,round(top(x))+I(3),round(127+.35*abs(x-192))+I(2));
   ground[x]=h;
   r(x,h,1,156-h,c);r(x,h,1,1+I(2),edge,.78);if(I(3)===0)r(x,h+3,1,I(8),edge,.2);
  }
  require("./terrain.cjs")(id,ground,edge,ctx);
 }
 function cloud(x,y,s,c1,c2,c3){
  const clumps=[];
  for(let i=-4;i<=4;i++){
   const sz=round(s*(.25+.28*random())*(1-abs(i)/7));
   clumps.push([x+round(i*s*.25),y-I(6),sz]);
  }
  for(const [u,v,z] of clumps)d(u,v,z,c1);
  for(const [u,v,z] of clumps)d(u+1,v+2,z,c2);
  for(const [u,v,z] of clumps)d(u+4,v+7,z,c3,.87);
  for(const [u,v,z] of clumps)r(u+I(4),v+3,z*1.2,1,c2,.67);
  r(x-s-7,y+4,s*2+13,2,c3);r(x-s,y+7,s*2,1,c2);
 }
 function roof(cx,y,w,color,light){
  for(let i=-w;i<=w;i++){
   const e=abs(i/w),v=round(y-3*e**5-(1-e)**3*w*.31);
   r(cx+i,v,1,y+3-v,color);p(cx+i,v,light);
   if(i%3===0)r(cx+i,v+1,1,max(0,y-v),light,.28);
  }
  r(cx-w+2,y+2,w*2-3,1,light,.8);
 }
 if(id===12){
  // Lantern Reach. A bell tower above the canal and a moon bridge.
  sky([0x0c1537,0x352557,0xa04c72,0xff9b70],108);
  stars(170,68,0xffdba6);g(105,44,45,0xff9243,.72);d(105,44,15,0xffdda4);d(110,40,13,0x79405c);
  haze(24,61,93,0xffb58b,.37);ridge(79,12,0x834064);ridge(90,7,0x552856);
  const dark=0x19162f,beam=0x9b3941,amber=0xffb04f;
  function lamp(x,y,z){
   r(x,y-z-2,1,2*z+6,0xd34532);d(x,y,z,0xf43624,1,1.22);
   r(x-1,y-z,2,2*z,0xff9445);r(x-z,y,2*z+1,1,0xffd67e);g(x,y,z*4,0xff4b16,.6);
  }
  function hall(x,y,w,levels){
   r(x-w+6,y,w*2-11,105-y,dark);
   for(let j=0;j<levels;j++){
    const q=w-j*3,t=y-j*14;
    r(x-q+5,t,2*q-9,14,0x421c37);r(x-q+6,t+5,2*q-11,7,beam);
    for(let a=x-q+7;a<x+q-5;a+=5){
     r(a,t+6,3,5,pick([0xffc467,0xfe7949,0xe75735]));r(a+1,t+6,1,6,dark,.75);r(a-1,t+4,1,10,dark);
    }
    r(x-q+4,t+8,q*2-8,1,0x823233);
    roof(x,t,q,dark,0xf37656);
    for(const sign of [-1,1]){l(x+sign*q,t-5,x+sign*(q-4),t,dark);lamp(x+sign*(q-3),t+5,1)}
   }
   const top=y-14*(levels-1);
   r(x,top-13,1,11,0x27172d);d(x,top-11,1,amber);
  }
  for(let x=-10;x<W;x+=11+I(9))hall(x,91-I(10),12+I(6),1);
  for(const [x,y,w,h] of [[39,87,26,3],[83,91,18,1],[340,85,30,5],[290,92,24,2],[373,90,20,2],[1,91,24,2]])hall(x,y,w,h);
  for(let x=0;x<W;x++){
   const u=(x-188)/61,top=round(108-28*sqrt(max(0,1-u*u))),bottom=round(108-21*sqrt(max(0,1-(u*1.25)**2)));
   if(abs(u)<.77)r(x,bottom,1,104-bottom,0x653459);if(abs(u)<1){r(x,top,1,bottom-top,dark);p(x,top,0xf78652);p(x,top-4,dark);if(x%7===0)r(x,top-5,1,6,dark)}
  }
  r(0,103,W,3,0x2a1733);r(0,102,W,1,0xff9552);
  for(const sign of [1,-1])for(let i=0;i<117;i++){
   const x=sign===1?i:383-i,y=round(9+21*sin(i/131*PI));
   p(x,y,dark);if(i%18===7){r(x,y,1,7,dark);lamp(x,y+8,3)}
  }
  lagoon(106,0x401d48,.34,0xfa8440);
  for(const x of [38,84,286,344])for(let i=0;i<25;i++)r(x+I(23)-13,106+I(34),I(8)+2,1,0xff9f3a,.58);
  ledge(x=>150-12*(abs(x-192)/192)**3,0x77374e);
  for(let i=-1;i<=1;i++){
   r(173-i*3,132+i*5+5,39+i*6,5,night);r(173-i*3,132+i*5+5,39+i*6,1,0xaa614e);
  }
 }
 if(id===13){
  // Bamboo Rain. Mineral ink, mountains fading into paper, vermilion sun.
  sky([0x8cb1ae,0xc0d4c4,0xffefd1,0xd0d7bd],106);
  g(270,42,42,0xffeed2,.85);d(270,42,22,0xd34b36);haze(30,43,98,0xffefd3,.55);
  for(let plane=0;plane<3;plane++){
   const col=[0x8eaaa1,0x547a78,0x204853][plane];
   for(let i=0;i<10;i++){
    const x=I(384),y=38+I(30)+plane*14,w=9+I(29),s=I(12)-6;
    let rough=0;
    for(let j=-w;j<=w;j++){
     rough=.82*rough+(random()-.5)*3;
     const q=round(y+rough+(abs(j)/w)**2.6*46+s*j/w);
     for(let t=q;t<=112;t++)p(x+j,t,col,(.82-.74*((t-q)/(114-q))**.8)*(j>w*.25?.69:1));
     if(I(4)===0)r(x+j,q,1,I(9),0x264248,.19);
    }
   }
   haze(76+plane*10,17,50,0xfff5d9,.29);
  }
  const dark=0x132d36;
  ridge(107,4,0x416662);
  for(let i=0;i<36;i++){
   const x=I(380),y=102+I(7),h=4+I(15);
   for(let u=0;u<h;u++)r(x-u*.23,y-h+u,1+.46*u,1,0x375f58);
  }
  for(let x of [82,102,109])r(x,84,2,24,dark);
  r(77,101,37,2,dark);roof(96,83,22,dark,0x25414a);r(95,73,2,8,dark);d(96,74,1,0xaff0da);
  for(let x of [85,106]){r(x,87,1,5,dark);d(x,92,2,0xd13223,1,1.4)}
  lagoon(110,0x5f9087,.35,0xfff5db);
  function bamboo(x,dx,thick,c,tone){
   for(let y=0;y<145;y++){
    const u=round(x+dx*y);
    r(u,y,thick,1,c);p(u+1,y,tone,.55);
    if((y+x)%27===0){r(u-1,y,thick+2,2,c);r(u,y,thick,1,tone)}
   }
   for(let j=0;j<7;j++){
    const y=I(120),q=x+dx*y,side=I(2)?1:-1,span=16+I(31);
    l(q,y,q+span*side,y-18,c);
    for(let i=1;i<=7;i++){
     const u=q+i/7*span*side,v=y-i/7*18,dir=(i%2?15:-5)+I(9);
     for(let k=0;k<15;k++)r(u+side*k,v+dir*k/15-3*sin(k*.2),1,1+3*sin(k*.21),c);
    }
   }
  }
  for(let x of [13,45,335,357,382])bamboo(x,(I(25)-12)/100,3,0x265053,0x66917b);
  for(let x of [-3,28,363,377])bamboo(x,x<100?.17:-.19,6,0x0a2330,0x30555b);
  ledge(x=>142-28*(abs(x-192)/192)**2+sin(.1*x)*3,0x2c5c56);
  for(let i=0;i<25;i++)d(I(2)?I(69):318+I(67),129+I(15),4+I(13),night,1,.68);
 }
 if(id===14){
  // Prism Hollow. Faceted mineral veins, reflected in an underground lake.
  sky([0x090d26,0x24215a,0x3555ae,0x1ed5da],112);
  for(let x=0;x<384;x++){
   const u=abs(x-192)/192;
   const b=round(36*u*u+7*sin(x*.06)+I(5));
   r(x,0,1,b,0x192048);
   if(x%8===0){const h=I(33);for(let k=-6;k<6;k++)r(x+k,0,1,b+h*(1-abs(k/6)),0x172048)}
   if((x%105)<9)l(x,0,x-49,109,0x88d9fa,.11);
  }
  ridge(93,17,0x253378);ridge(110,9,0x182352);g(192,95,86,0x0cfeff,.48);
  function gem(x,y,h,w,slant,dir,kind){
   const colors=[[0x12376d,0x207fdd,0x2ae4fa,0xeaffff],[0x32204f,0x643bca,0xc68aff,0xffd9ff],[0x113859,0x1788b1,0x48fed4,0xcdfff6]][kind];
   for(let j=0;j<h;j++){
    const v=j/h,q=round(x+slant*v),b=round(min(1,(1-v)*4)*w),t=y-dir*j;
    for(let k=-b;k<=b;k++){
     const a=(k+b)/(b*2+1),col=a<.22?2:a<.63?1:0;
     const cap=v>.63+abs(a-.32)*.35;
     p(q+k,t,mix(colors[min(3,col+(cap?1:0))],night,.8*(1-v)**2));
    }
    p(q-b,t,colors[3],v*.9);p(q+b,t,colors[2],v*.63);
   }
   g(x+slant,y-dir*h,24,colors[2],.42);
  }
  for(let i=0;i<44;i++)gem(I(384),114,14+I(28),3+I(6),I(24)-12,1,I(3));
  for(let s of [-1,1])for(const [x,h,w,k,col] of [[10,94,15,-9,1],[23,76,13,14,0],[39,66,16,-12,1],[54,82,9,14,2],[53,47,10,38,0],[79,27,7,22,1],[91,21,6,9,0]]){
   const u=s===1?x:383-x;
   gem(u,112,h,w,s*k,1,col);gem(u,-5,h*.55,w*.77,s*k*.55,-1,(col+1)%3);
  }
  stars(132,111,0xd4ffff);lagoon(111,0x051634,.45,0xa0ffff);
  ledge(x=>141-22*(abs(x-192)/192)**3+sin(x*.07)*5,0x148097);
  for(let i=0;i<33;i++){const x=I(2)?I(75):309+I(75);gem(x,146,8+I(28),2+I(5),I(21)-10,1,I(3))}
 }
 if(id===15){
  // A sky harbour at the top of a sunlit sea of clouds.
  sky([0x274390,0x7474ca,0xe689aa,0xffc990,0xfff7b4],118);
  stars(103,58,0xfffdee);g(294,68,85,0xffdb6e,.78);d(294,68,26,0xfff4bd);
  haze(31,50,44,0xffd9ab,.56);
  for(let j=0;j<3;j++){
   for(let x=-32;x<453;x+=31+I(24)){
    const y=round(98+18*j-36*(abs(x-190)/190)**2)+I(15);
    cloud(x,y,32+I(27),0xfff5bc,0xffb698,[0xdf82a3,0xa7629b,0x494282][j]);
   }
  }
  for(let x of [34,351]){
   const y=x===34?90:69;
   r(x-4,y,9,65,0x302857);r(x-7,y+1,15,3,0x643966);
   for(let j=-5;j<6;j++)r(x+j,y-2*(6-abs(j)),1,2*(6-abs(j)),0x452650);
   r(x-1,y-24,1,20,night);r(x,y-24,9,4,0xff6244);r(x+5,y-23,8,3,0xfe9760);
   for(let u=0;u<3;u++)r(x-2,y+7+10*u,2,4,0xffdc87);
   for(let j=0;j<41;j++)p(x+(x<100?j:-j),y+4+15*sin(j/40*2),0x493153);
  }
  ledge(x=>144-9*cos(x*.05)-13*(abs(x-192)/192)**2,0xd06877,0x251e44);
  for(let i=0;i<97;i++){
   const x=I(2)?I(90):294+I(94),y=130+I(21);
   const u=I(5)-3;l(x,y,x+u,y-I(13),0x211d45);if(I(3)===0)d(x+u,y-11,1,0xffbd6c);
  }
 }
 if(id===16){
  // A wild west railway cutting across the mesas at sundown.
  sky([0x4b305b,0xc14f59,0xff883e,0xffdb76,0xffad53],103);
  g(80,51,58,0xff9b3e,.79);d(80,51,29,0xffed91);haze(18,54,107,0xff9e50,.7);
  for(let i=0;i<5;i++)r(48,55+4*i,60,1+I(2),0xff9f49,.74);
  ridge(88,9,0xdf6640);
  function mesa(x,y,w,c,t){
   for(let i=-w*2;i<w*2;i++){
    const a=abs(i/w),b=round(y+(a<.58?0:a<.75?7:a<1?12:45+(a-1)*23))+I(2);
    r(x+i,b,1,150-b,c);r(x+i,b,1,2,t,.57);
    if((i+w*2)%8<4&&i>0)r(x+i,b,1,36+I(12),0x491938,.26);
    if(i<0&&i%4===0)r(x+i,b,1,10+I(21),t,.38);
   }
   for(let i=0;i<4;i++)r(x-w,y+14+i*6,2*w,1+I(2),t,.21);
  }
  mesa(303,55,25,0xaf3f3a,0xff993e);mesa(245,68,11,0xbf5140,0xff8448);
  mesa(155,72,23,0xc95141,0xfe9142);mesa(30,51,27,0x913749,0xe95a38);
  mesa(335,36,10,0x7e2740,0xde5332);mesa(365,25,18,0x6b2a49,0xbd4633);
  ridge(106,10,0x7e2b42);ridge(132,10,0x411c3c);
  const rail=0x221630;
  for(let x=-1;x<391;x+=22){
   for(const u of [0,2,19,21])l(x+u,109,x+u+(u<3?-5:5),149,rail);
   l(x,111,x+20,137,rail);l(x+20,111,x,137,rail);
  }
  r(0,108,W,5,rail);r(0,108,W,1,0xff9a36);r(0,118,W,2,rail);
  for(let x=0;x<W;x+=5)r(x,107,3,1,rail);
  ledge(x=>143-40*(abs(x-192)/192)**4+sin(x*.07)*6,0xe45d28,0x1d1129);
  function cactus(x,y,s){
   r(x-s,y,s*2,124-y,0x1d1129);r(x-s+1,y-1,s*2-2,2,0x27142c);r(x-s,y+2,1,31,0xbc4b32);
   for(let side of [-1,1]){
    let a=x+s*side*3,b=y+13+I(16);r(a-s+1,b,2*s-2,14,0x1d1129);r(min(x,a),b+12,3*s,4,0x1d1129);
   }
  }
  cactus(20,60,4);cactus(365,76,3);cactus(45,94,2);
 }
 if(id===17){
  // The Stacks. An apsidal reading room with a stained-glass astrolabe.
  sky([0x0b112c,0x163146,0x087479,0x194857],128);
  const brass=0xe9a255,wood=0x351c30,mahogany=0x702f34;
  g(192,57,76,0x44e7dd,.56);
  for(let y=0;y<117;y++)for(let x=96;x<289;x++){
   const u=x-192,v=y-61,s=sqrt(u*u+v*v),a=Math.atan2(v,u),b=abs(sin(8*a));
   if(s<53){
    if(s>51||abs(s-39)<1||abs(s-22)<1||s*b<4)p(x,y,0x33263c);
    else if(abs(s-49)<.7||abs(s-36)<.6||abs(s-25)<.8)p(x,y,brass);
    else if((s>40&&s<48&&b>.86)||s<20)p(x,y,0xfeb957,.84);
    else p(x,y,b<.6?0x1aa7aa:0x9bfff1,.54);
   }else if((x-96)%17<3)r(x,y,1,1,0x19182b);
  }
  for(let k=0;k<2;k++){
   const left=k?282:0;
   r(left,0,102,131,wood);r(left,0,102,7,mahogany);
   for(let i=0;i<6;i++){
    const y=25+19*i;
    for(let x=left+2;x<left+100;){
     const w=2+I(5),h=8+I(10);
     const col=pick([0x175052,0x263855,0x903340,0xc55f36,0x265675,0x68405d,0xba793e]);
     r(x,y-h,w-1,h,col);r(x,y-h,1,h,0x1a1124,.35);
     for(let o of [2,h-3])r(x,y-h+o,w-1,1,brass,.68);
     x+=w;
    }
    r(left,y,102,4,wood);r(left,y,102,1,brass);r(left,y+1,102,2,mahogany);
   }
   for(let x of [left+4,left+52,left+95]){
    r(x-4,0,8,133,wood);r(x-3,0,1,133,0xbb633d);r(x,0,2,133,mahogany);
    for(let y of [9,95,101]){r(x-6,y,12,5,mahogany);r(x-6,y,12,1,brass)}
   }
   const x=left+23;
   for(let i=0;i<2;i++)for(let a of [0,1,2])l(x+14*i+a,41,x+14*i-18+a,134,a?0x5a3233:brass);
   for(let i=0;i<12;i++)r(x+1-1.6*i,44+8*i,14,2,0xa25534);
  }
  for(let j=0;j<12;j++){
   const a=j<6?j:11-j,x=83+19*j;
   const y=round(32-35*sin(j/11*PI));
   r(x,0,1,y+6,0x302139);
   if(a<4){r(x-4,y+5,9,9,wood);r(x-2,y+6,5,7,0xffc36b);r(x-1,y+7,2,5,0xfff8be);g(x,y+9,15,0xff7a18,.85)}
  }
  r(0,117,W,39,0x140f24);r(0,118,W,3,0x6e332e);r(0,118,W,1,brass);
  for(let i=0;i<8;i++)r(0,121+i*2,W,1,mahogany,.38);
  for(let x of [25,82,305,346]){
   for(let j=0;j<4;j++){
    const t=x+I(9)-5,y=113-j*7;
    r(t,y,29,7,pick([0x7b2031,0x133643,0x6b4e42]));r(t+2,y+1,25,4,0xda9952);r(t+1,y+1,26,1,0xffdd90);
   }
   r(x+11,82,5,10,0xffd69c);d(x+13,79,2,0xff9519,1,1.6);p(x+13,80,0xffffdd);g(x+13,80,17,0xff9519,.84);
  }
  ledge(x=>135-8*sin(x*.029),0x9a4434);
 }
 if(id===18){
  // Tempest Point. A striped lighthouse on a basalt breakwater.
  sky([0x151634,0x26365e,0x406983,0xffa791,0x764969],125);
  haze(8,51,140,0x161739,.65);
  for(let i=0;i<16;i++){
   const x=I(440)-19,y=I(26);
   d(x,y,14+I(42),0x101731,.36,.33);r(x-47,y,100,2,0x191a3d,.42);
  }
  g(282,79,46,0xffb395,.5);d(282,79,16,0xffd9aa);haze(61,49,94,0x576488,.66);
  ridge(103,6,0x314366);
  for(let x=0;x<W;x++){
   for(let y=107;y<H;y++)p(x,y,gradient([0x237693,0x153864,0x07192c],(y-107)/29));
   for(let i=0;i<10;i++){const y=108+I(34);r(x,y,1+I(8),1,abs(x-280)<20?0xffcf96:0x56dada,random()*.48)}
  }
  function rock(x,y,w,c){
   for(let i=-w;i<=w;i++){
    const top=y+round(23*(abs(i)/w)**2)+I(3);
    r(x+i,top,1,133-top,c);
    if(I(5)===0)r(x+i,top,1,3+I(12),0x607399,.36);
   }
  }
  const dark=0x11152e;
  rock(43,93,72,0x132449);rock(366,98,41,0x132149);
  for(let i=0;i<59;i++){
   const y=44+i,b=round(5+i*.114);
   r(53-b,y,b*2+1,1,i%24<12?0xa4384b:0xe2d3be);
   r(53-b,y,b-1,1,0x201e44,.5);r(53+b-1,y,2,1,0xffbc74,.6);
   if(i%18<5)r(55,y,2,1,0x1f3250);
  }
  r(42,42,23,4,dark);r(46,29,15,13,dark);r(48,32,11,8,0xffbe59);r(51,32,4,8,0xffffcf);
  r(42,38,23,1,dark);for(let x=42;x<=64;x+=5)r(x,38,1,5,dark);
  for(let i=0;i<12;i++)r(53-i,21+i,1+i*2,1,dark);
  r(53,13,1,10,dark);p(53,13,0xff4851);g(53,36,24,0xffc33f,.83);g(53,36,11,0xffedaa,.87);
  r(59,87,23,17,0xe9b384);r(61,92,20,12,0x273248);
  for(let x=61;x<82;x+=6)r(x+1,95,3,4,0xffaf46);
  for(let i=0;i<15;i++)r(70-i,76+i,2*i,1,0x862e45);
  rock(30,100,68,night);rock(349,111,43,night);
  for(let i=0;i<4;i++){
   const t=118+i*6;
   for(let x=0;x<W;x++){
    const u=round(t+sin(x*(.095-i*.01)+i*4)*3+sin(x*.19));
    r(x,u,1,8,0x083259,.69);r(x,u,1,1+I(2),0x52b3ce,.75);if(I(5)===0)p(x,u-1,0xa1f6ff);
   }
  }
  ledge(x=>145-17*(abs(x-192)/192)**2+4*cos(x*.097),0x21587e);
 }
 if(id===19){
  // Midnight Shell. City through the blinds, amber desk lamp and bottle-green CRT.
  sky([0x181531,0x513966,0xd16d78,0x885173]);
  stars(94,74,0xffdacb);d(332,25,11,0xffdda6);d(336,21,10,0x78466b);
  for(let j=0;j<2;j++)for(let x=0;x<W;x+=10+I(11)){
   const y=44+I(46)+j*13,c=j?0x14182f:0x302442;
   r(x,y,10+I(12),80,c);r(x+4,y-3,6,6,c);r(x+6,y-I(22),1,24,c);
   for(let v=y+3;v<112;v+=5)for(let u=x+2;u<x+11;u+=4)if(I(3))r(u,v,2,2,pick([0xffb767,0xd57069,0x4898ab]));
  }
  for(let x of [6,25,309,371])r(x,0,4,129,0x080f20);
  for(let j=0;j<4;j++)r(0,j*7,384,3,0x0f1027,.8);
  r(0,108,384,5,0x713948);r(0,113,384,43,0x371d34);
  for(let i=0;i<120;i++)r(I(384),115+I(34),I(46),1,0xc56845,.3);
  const dark=0x0e0e21,edge=0x6a5870;
  function bezel(x,y,w,h,c,k){
   r(x+k,y,w-k*2,h,c);r(x+2,y+2,w-4,h-4,c);r(x,y+k,w,h-k*2,c);
  }
  r(81,107,222,12,dark);r(83,115,218,2,edge);
  bezel(66,10,252,104,dark,7);bezel(68,12,248,99,0x504256,7);bezel(69,12,246,96,0x88767b,7);
  bezel(72,15,240,92,0x41394d,6);bezel(76,19,232,85,dark,5);bezel(79,22,226,79,0x062630,4);
  for(let x=80;x<304;x++)for(let y=23;y<100;y++){
   const u=max(0,1-((x-192)/113)**2-((y-61)/43)**2);
   p(x,y,0x20b999,(y%2?.36:.28)*u);
  }
  for(let j=0;j<6;j++)r(84+j*3,27,1,21-j*3,0x9cf2cd,.13);
  r(274,105,9,2,0x1b152d);r(288,105,4,2,0x28ffa6);g(290,106,6,0x1cee9a,.5);
  for(let i=0;i<6;i++)r(88+i*6,105,4,2,0x171931);
  for(let i=0;i<5;i++){
   let x=14+I(9),y=112-i*6;
   r(x,y,46,6,dark);r(x+2,y,40,4,pick([0x3b6978,0xc95052,0xe3a775,0x61355e]));r(x+6,y,2,4,0xffcc78);
  }
  r(22,65,24,19,0x924543);r(20,64,28,5,0xf17851);
  for(let i=0;i<15;i++){
   const x=34,y=64,u=I(42)-21,v=I(26)+8;
   for(let k=0;k<v;k++){
    const b=round(3*sin(k/v*PI));
    r(x+u*k/v-b,y-k,b*2+1,1,i%2?0x286263:0x168078);p(x+u*k/v-b,y-k,0x7bcf95);
   }
  }
  // Machined lamp and a ceramic coffee cup.
  l(373,108,376,54,dark);l(376,54,349,41,dark);l(370,109,373,55,0xf6784a);l(373,55,349,44,0xcc6e51);
  for(let i=0;i<13;i++)r(345-i,40+i*1.3,2*i+9,2,0x9b3c48);
  r(331,56,34,3,0xff9b49);d(348,60,4,0xffdf84);g(348,62,37,0xff9636,.85);
  for(let y=61;y<=113;y++)r(332-(y-61)*.24,y,32+(y-61)*.48,1,0xffc148,.24*(115-y)/54);
  d(356,104,8,0xe9935b);d(356,104,5,0x25172e);r(333,95,23,20,0xbf5749);r(335,96,7,17,0xf08a54);r(333,95,23,2,0xffc773);
  for(let i=0;i<12;i++)r(113-i,119+i,159+2*i,1,dark);
  for(let j=0;j<3;j++)for(let i=0;i<22;i++){
   const x=114+7*i+j,y=120+j*3;r(x,y,6,2,pick([0x685775,0x62899c,0x457b83]));
  }
  r(141,129,102,2,0x947983);r(0,132,W,24,night);r(0,132,W,2,0x9a5059);
  for(let i=0;i<24;i++){const x=I(380),y=134+I(10);r(x,y,3+I(19),1,0xa9554a,.29)}
  for(let x of [261,267,273]){r(x,113,4,2,0x162136);p(x+1,113,0x78ffbc)}
 }
 for(let i=0;i<10;i++)r(0,146+i,W,1,night,i/9);
 return ctx.png(true);
}
module.exports={expanse};
