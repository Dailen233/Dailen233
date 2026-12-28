// Additional maps use the same pixel grid, horizon and traveller anchor.
const {canvas,mix,gradient,night}=require('./land.cjs');
const skies=[
 [0x0b0b24,0x351136,0x901843,0xfd3c55,0x401332],
 [0x68fff0,0x0bb4c5,0x096397,0x1c3471,0x08162d],
 [0x114e9d,0x4297dc,0x86ddff,0xffefcc,0x555798],
 [0x0c0a32,0x31226f,0x9f359a,0xff718e,0x0b1640],
 [0x252053,0x9c4576,0xff945c,0xffdc86,0x9c3636],
 [0x292262,0x985aa8,0xf396b4,0xffdd9b,0x793964],
 [0x080723,0x210d4e,0x482477,0xbe509c,0x352266],
 [0x091327,0x164453,0x2c8086,0xffc170,0x64332c]
];
function map(id){
 const ctx=canvas(384,156); const {pixel:p,rect:r,line:l,disk:d,glow:g,png,get}=ctx;
 let seed=id*3017;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const I=n=>Math.floor(rand()*n),pick=a=>a[I(a.length)],{sin,cos,abs,round,sqrt,PI}=Math;
 const loop=(n,f)=>{for(let i=0;i<n;i++)f(i)};
 const sky=skies[id-4];
 loop(156,y=>r(0,y,384,1,gradient(sky,y/142)));
 function starfield(n,c,h=79){
  loop(n,i=>{let x=I(384),y=I(h);p(x,y,c,rand());
   if(i%26===0){r(x-1,y,3,1,c,.66);r(x,y-1,1,3,c,.73)}
  });
 }
 function mist(n,c,y,h,weight=.5){
  loop(n,()=>{let x=I(422)-30,b=I(h)+y;r(x,b,I(63),1,c,rand()*weight);
   if(I(3)===0)r(x+I(12),b+2,I(21),1,c,rand()*weight)});
 }
 function hills(y,c,amp=10,freq=.04){
  let v=0,k=rand()*7;
  loop(384,x=>{v=v*.92+rand()*2-1;const h=round(y+sin(x*freq+k)*amp+sin(x*.093-k)*amp*.36+v);
   r(x,h,1,156-h,c)});
 }
 function reflection(y,c,light){
  for(let j=y;j<156;j++){
   for(let x=0;x<384;x++)p(x,j,mix(get(Math.max(0,Math.min(383,x+I(7)-3)),y-1-(j-y)),c,.47));
   loop(13,()=>r(I(384),j,1+I(13),1,light,rand()*.42));
  }
 }
 function cloud(x,y,s,lit,shade){
  for(let j=0;j<13;j++){
    let u=I(2*s)-s,z=round(s*.35*(1-abs(u/s))+.1*s);
    d(x+u,y-I(4),z,lit);d(x+u,y+2,z,shade);
  }
  r(x-s-9,y+3,s*2+13,2,shade);r(x-s,y+6,s*2+18,1,lit);
 }
 function ring(x,y,rad,c,n=600,view=1,angle=0){
  loop(n,i=>{let u=cos(i*PI*2/n)*rad,v=sin(i*PI*2/n)*rad*view;p(x+u*cos(angle)-v*sin(angle),y+u*sin(angle)+v*cos(angle),c)});
 }
 function arch(x,y,w,h,c){
  r(x,y,w,4,c);r(x,y,5,h,c);r(x+w-5,y,5,h,c);
  for(let i=0;i<w/2;i++){
   let s=round(w/2-sqrt(w*w/4-(w/2-i)**2));
   r(x+i,y+4,1,s,c);r(x+w-i,y+4,1,s,c)
  }
 }
 function ledge(c,edge,shape){
  const ground=[];
  loop(384,x=>{
   let u=abs(x-192),y=u<15?132:Math.min(150,round(shape(x,u))+I(3));
   ground[x]=y;
   r(x,y,1,156-y,c);r(x,y,1,1+I(3),edge,.79);
   if(I(4)===0)r(x,y+4,1,I(11),edge,.25);
  });
  require("./terrain.cjs")(id,ground,edge,ctx);
 }
 if(id===4){
  // Blood moon, spires, a broken viaduct and ravens' perches.
  starfield(138,0xffb1ae);g(101,48,89,0xff2044,.93);d(101,48,34,0xff493d);
  loop(33,()=>{const a=rand()*PI*2,u=I(29);d(101+u*cos(a),48+u*sin(a),1+I(6),0xb80d39,.2)});
  ring(101,48,34,0xff9673);mist(94,0x450d38,19,76,.68);
  hills(96,0x641638,11);hills(107,0x3d1234);
  const black=0x100c23;
  for(let i=-1;i<15;i++)if(i!==7&&i!==8)arch(i*29,100,30,46,0x22102d);
  const spire=(x,y,w,c)=>{
   r(x-w,y,w*2+1,114-y,c);r(x-w-1,y,w*2+3,3,c);
   for(let i=-w-2;i<=w+2;i++){
    const h=round((w+2-abs(i))*2.9);
    r(x+i,y-h,1,h,i<0?mix(c,0xb31c47,.23):c);
   }
   r(x,y-w*3-14,1,13,c);r(x-2,y-w*3-11,5,1,c);
   for(let j=y+5;j<98;j+=9)for(let i=x-w+2;i<x+w-1;i+=4)if(I(3))r(i,j,1,4,pick([0xff354b,0xff8d63,0xac264a]));
   r(x-w,y+3,1,110-y,0x9c1b46,.7);
  };
  loop(12,()=>spire(266+I(107),60+I(32),3+I(6),0x411033));
  spire(316,44,8,black);spire(339,54,7,black);spire(291,63,5,black);spire(359,73,6,black);
  spire(41,67,7,black);spire(57,83,5,black);spire(21,77,4,black);
  d(320,83,12,black);ring(320,83,9,0xfc3453);ring(320,83,6,0xcf204e);
  loop(8,i=>l(320,83,320+9*sin(i*PI/4),83+9*cos(i*PI/4),0xff624d));
  mist(76,0xd33563,103,30,.33);hills(134,0x240f30);
  ledge(night,0x9b2143,(x,u)=>133+13*sin(u*.037)-32*(u/192)**4);
  for(let x of [3,14,27,75,349,367,380]){
   let y=98+I(19);r(x,y,2,143-y,night);r(x-3,y+5,8,2,night);p(x,y,0xff4040);
  }
 }
 if(id===5){
  // Submerged colonnade.
  loop(384,x=>{
    const v=sin(x*.09)+sin(x*.24)*.5;
    r(x,0,1,round(5+v*2),0x48d8d7);p(x,6+v*2,0xabfff6);
    for(let y=0;y<114;y++){
     let k=x+y*.48;
     if(k%69<13||k%69>64||k%115<5)p(x,y,0xc5ffe4,(1-y/114)*.23);
    }
  });
  mist(115,0xd7ffff,0,12,.75);hills(108,0x105579);
  for(let x of [3,35,73,256,289,321,353])arch(x,78+I(11),33,48,0x134466);
  hills(118,0x102a54);
  for(let [x,y] of [[6,21],[42,59],[80,79],[294,60],[336,36],[366,24]]){
   r(x,y,13,138-y,0x103356);r(x-3,y,19,5,0x1f6282);r(x-4,y-2,21,2,0x75cdc6);
   for(let j=0;j<3;j++)r(x+j*4+1,y+6,1,128-y,0x2f7090);
   loop(11,()=>r(x-4+I(20),y-2,1,1+I(11),0x106369));
  }
  ledge(night,0x129db2,(x,u)=>138-30*(u/192)**3+sin(x*.055)*6);
  for(let j=0;j<85;j++){
    let x=I(2)?I(85):310+I(75),y=136,h=I(39)+3,c=pick([0x194577,0x137c94,0x088b98,0xfc6594]);
    for(let i=0;i<h;i++){let a=x+3*sin(i*.25+j);r(a,y-i,2,1,c);if(i%6===0)l(a,y-i,a+I(10)-4,y-i-5,c)}
  }
  loop(26,()=>{const x=I(384),y=58+I(47);r(x,y,4,1,0x0b375c);p(x+4,y-1,0x0b375c);p(x+4,y+1,0x0b375c)});
 }
 if(id===6){
  // Floating islands, windmills and waterfalls.
  g(249,55,86,0xffeeaf,.65);d(249,55,21,0xfff0c5);
  for(let y of [55,90,117,137])for(let x=-20;x<421;x+=49+I(42))cloud(x,y+I(16),25+I(34),0xfff5e8,0xa9cfee);
  function island(x,y,s,fall){
   for(let i=-s;i<=s;i++){
    let h=round((s-abs(i))*.77+sin(.38*i)*3+I(4));
    r(x+i,y,1,h, i%5?0x534874:0x3c3c66);r(x+i,y,1,h*.48,0x925d62);
    r(x+i,y-2,1,3+I(4),0x217463);r(x+i,y-3,1,2,0xc9df58);
   }
   for(let j=-s+5;j<s;j+=6+I(6)){
    r(x+j,y-9,2,6,0x72495d);d(x+j,y-11,5,0x157164);d(x+j+2,y-13,4,0x72cb75);
   }
   if(fall){r(x+10,y,6,160-y,0x54ceed,.8);r(x+10,y,2,160-y,0xeaffff,.76);r(x+18,y+3,1,160-y,0xc5fdff)}
  }
  island(119,102,19,false);island(280,96,20,false);island(46,80,42,true);island(330,62,35,true);
  for(let [x,y] of [[39,80],[327,62]]){
   for(let i=0;i<26;i++)r(x-5-i*.09,y-29+i,9+i*.2,1,0xffe3b3);
   for(let i=0;i<10;i++)r(x-i,y-38+i,2*i+1,1,0xa63e48);
   r(x-2,y-13,4,9,0x463865);r(x-2,y-22,3,4,0x463865);
  }
  ledge(night,0x7bcc80,(x,u)=>132+17*sin(u*.04)-13*(u/192)**2);
 }
 if(id===7){
  // Rain city with elevated rail and cables.
  d(271,62,39,0xfa79a6);for(let j=57;j<103;j+=5)r(230,j,81,2,0x9c408a);
  for(let layer=0;layer<3;layer++){
   for(let x=-6;x<390;){
    let w=6+I(19),y=57+layer*19-abs(x-192)*.16+I(27),c=[0x522568,0x2a1854,0x101539][layer];
    r(x,y,w,147-y,c);r(x+4,y-I(10),w/2,12,c);r(x+5,y-14,1,16,c);p(x+5,y-14,0xff4374);
    for(let j=y+3;j<132;j+=4)for(let i=1;i<w-2;i+=4)if(I(3)===0)r(x+i,j,2,2,pick([0x50d7fd,0xf36ca4,0x9140ca,0xffad77]),.42+.2*layer);
    if(layer>0)r(x,y,1,I(56),pick([0x19f6ff,0xeb3cba]));
    x+=w+I(3);
   }
  }
  for(let x of [17,56,326,359]){
    let y=25+I(29),c=x%2?0x33e7f1:0xff38a1;
    r(x,y,15,41,night);r(x,y,14,1,c);r(x,y,1,41,c);r(x+14,y,1,41,c);r(x,y+40,15,1,c);
    for(let j=0;j<3;j++){let a=y+6+j*11;r(x+3,a,9,2,c);r(x+4+I(6),a-2,2,8,c);r(x+4,a+4,6,1,c)}
    g(x+7,y+20,24,c,.3);
  }
  for(let x=0;x<384;x++){let y=12+16*abs(sin(x*.018));p(x,y,night);p(x,y+4,night)}
  r(0,110,384,6,night);r(0,110,384,1,0x52e7ff);for(let x=0;x<384;x+=42)r(x,115,5,22,night);
  reflection(125,night,0xfa41ab);
  ledge(night,0x35789b,(x,u)=>u>65?145:132);
 }
 if(id===8){
  // The eclipse aligned above a sandstone gate.
  g(192,42,80,0xffca77,.9);d(192,42,32,0xfff2a3);d(192,42,30,0x301530);ring(192,42,37,0xffae62);
  mist(93,0xfeb57a,47,38,.65);
  for(let [x,y,s] of [[61,51,66],[111,72,54],[286,44,91],[353,70,52]]){
   for(let i=0;i<s;i++){
    r(x-i,y+i,i,1,0x8e424e);r(x,y+i,i+1,1,0xd96b43);
    if(i%7===0)r(x-i,y+i,i*2,1,0x6a3249,.42);
   }
  }
  for(let j=0;j<4;j++)hills(89+j*12,[0xfda952,0xc66442,0x89304a,0x451d3d][j],8,.025);
  for(let [x,y] of [[35,21],[77,69],[312,60],[352,29]]){
   for(let j=0;j<108;j++){
    let w=round(j<12?j*.61:7+j*.035);r(x-w,y+j,2*w,1,0x391533);r(x-w,y+j,3,1,0x93353f);
   }
   for(let j=y+16;j<110;j+=10){
    r(x-2,j,5,1,0xffb13b);r(x-1+I(3),j-1,1,6,0xf78431);p(x-2,j+3,0xffdb68);
   }
   r(x-12,119,24,6,0x411737);
  }
  mist(47,0xffaa65,97,31);ledge(night,0xbe6338,(x,u)=>131+sin(x*.047)*6-u*.03);
 }
 if(id===9){
  // Shrine, lake and cherry trees.
  d(244,45,31,0xffecd8);mist(68,0xffd3eb,38,43);
  hills(82,0xb7729f,16);hills(98,0x784b8c,11);hills(109,0x432b60,7);
  for(let k=0;k<4;k++){
   let x=310,y=46+k*16,b=16+k*3;
   r(x-b+6,y,2*b-12,18,0x3e224a);
   for(let j=-b;j<b;j++)r(x+j,y-8+sin(abs(j/b)*2.5)*6,1,5,0x231b43);
   for(let i=-b+8;i<=b-8;i+=5)r(x+i,y+5,2,5,0xffb880);
  }
  r(310,24,1,18,0x191834);d(310,30,2,0x29213f);
  for(let x of [68,72,260]){r(x,72,3,42,0x441b3f);r(x-1,71,5,8,0xff7138);g(x,75,12,0xffb238,.8)}
  for(let x of [34,81]){r(x,59,7,54,0x701d3e);r(x+4,59,3,54,0xd44242);r(x-1,99,9,15,0x321536)}
  r(23,60,76,5,0xac293b);r(27,72,67,4,0xaf243a);
  for(let j=-43;j<44;j++)r(60+j,55-Math.pow(abs(j/43),5)*6,1,6,0x261232);
  reflection(113,0x20194c,0xffb7bb);
  for(let q of [-1,1]){
   let x=q>0?383:0;
   for(let y=0;y<8;y++)l(x,65+y,x-q*84,9+y,0x23162f);
   for(let j=0;j<120;j++){
    let u=I(128),y=I(51)-u*.32;
    d(x-q*u,y,I(9)+3,pick([0x621f54,0x942554,0xc5436b,0xee6090,0xff9bb0]));
    for(let k=0;k<6;k++)r(x-q*u+I(18),y+I(13),2,1,0xffb6af);
   }
  }
  ledge(night,0xd44a79,(x,u)=>138+cos(.06*x)*5-u*.038);
 }
 if(id===10){
  // Ringed gas giant over an abandoned observatory.
  for(let i=0;i<24;i++)g(I(384),I(96),I(37)+10,pick([0xa353ed,0x3d59ee,0xc948bc]),.29);
  starfield(680,0xfed9ff,116);
  const rings=()=>{for(let j=0;j<8;j++)ring(298,54,66+j*2,j%3?0x998eff:0xe5ceff,600,.225,-.42)};
  rings();d(298,54,44,0x752892);
  for(let y=-43;y<=43;y++)for(let x=-43;x<=43;x++)if(x*x+y*y<44*44){
   let k=(y+x*.17+sin(x*.09)*2+43)/86;
   const c=gradient([0xc7eeff,0x9698fc,0x7446ae,0x612694,0xbe549f],k);
   p(298+x,54+y,mix(c,0x130e42,(x-y+21)/61+(sin(k*65)>.8?.14:0)));
  }
  for(let i=0;i<680;i++){
   let t=i/680*PI;
   for(let j=0;j<8;j++){let a=66+j*2,u=a*cos(t),v=a*.225*sin(t);
    p(298+u*cos(-.42)-v*sin(-.42),54+u*sin(-.42)+v*cos(-.42),j%3?0x998eff:0xf6beff)}
  }
  d(73,40,13,0x81a7ff);d(78,42,12,0x38246c);
  hills(111,0x432173,13);hills(121,0x241845,8);
  for(let x of [38,340]){
   r(x-3,91,6,41,night);
   for(let i=-21;i<21;i++)l(x+i,91-i*.35,x+i,103-i*i*.026-i*.35,night);
   l(x-18,98,x-9,74,night);l(x-9,74,x+16,86,night);d(x-9,74,2,0xff4766);
  }
  ledge(night,0x9274eb,(x,u)=>138+sin(x*.087)*4-u*.045);
 }
 if(id===11){
  // Hanging bridges and a pair of clockwork towers.
  mist(90,0xe9b666,36,58,.43);
  for(let j=0;j<2;j++)for(let x=-5;x<384;x+=9+I(14)){
   let y=70+I(35)+j*16;
   r(x,y,14,140-y,j?0x17253c:0x2b4752);r(x+4,y-I(22),4,24,0x354450);
   for(let q=0;q<4;q++)r(x+I(12),y+I(27),2,2,0xffc475);
  }
  for(let x of [48,336]){
   r(x-22,37,45,99,0x172237);
   for(let i=0;i<22;i++)r(x-i,13+i,2*i+1,2,0x182438);
   r(x,5,1,11,0xe3a760);r(x-25,34,51,4,0xb56c43);
   for(let j=-1;j<=1;j++)r(x+j*13-2,86,5,31,0xae6042);
   d(x,60,21,0x482439);d(x,60,20,0xffa845);d(x,60,18,0xffdf92);
   ring(x,60,15,0x764436);
   loop(12,j=>l(x+13*cos(j*PI/6),60+13*sin(j*PI/6),x+17*cos(j*PI/6),60+17*sin(j*PI/6),0x532539));
  }
  for(let x=0;x<384;x++)p(x,66+41*sin(x/384*PI),night);
  r(0,113,384,5,night);for(let i=0;i<12;i++)arch(i*32,116,33,39,night);
  ledge(night,0xc78a57,(x,u)=>132+11*sin(u*.024));
 }
 loop(10,j=>r(0,146+j,384,1,night,j/9));
 return png(true);
}
module.exports={map};
