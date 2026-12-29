// The Stacks. A night observatory converted into a reading hall.
const {mix,gradient}=require('./land.cjs');
const {sin,cos,round,abs,sqrt,PI}=Math;
function stacks({rect:r,pixel:p,line:l,disk:d,glow:g},I){
 const K=0x100e23,B=0x26162c,M=0x68313b,O=0x995038,A=0xe29a4d,Y=0xffe899,T=0x5fdfcd;
 const pick=a=>a[I(a.length)];
 for(let y=0;y<156;y++)r(0,y,384,1,gradient([0x080e25,0x222448,0x10505f,0x183451],y/117));
 // Recessed lancets and gilded ribs.
 for(let x=78;x<316;x+=19){
  r(x,18,3,102,K);r(x,18,1,96,0x714359);
  for(let u=0;u<19;u++){
   let top=17+abs(u-9)**1.5;
   r(x+u,0,1,top,K);p(x+u,top,0x8b5853);
   if(u>4&&u<16)r(x+u,top+7,1,80-top,0x187284,.4);
  }
 }
 g(192,58,92,0x32cbbd,.57);
 // Leaded rose window. The luminous rim surrounds a dark blue nave.
 for(let y=0;y<119;y++)for(let x=130;x<=254;x++){
  const a=Math.atan2(y-60,x-192),v=Math.hypot(y-60,x-192);
  if(v>60)continue;
  const petal=abs(sin(a*8)),tip=abs(cos(a*8)),h=abs(sin(a*16));
  let c=0x142644;
  if(v>56)c=v>58?K:0x62404a;
  else if(v>51)c=h>.93?A:0x2b2038;
  else if(v>41)c=petal<.14?K:petal>.79?0xffba58:tip<.9?0x1bc3b8:0x266daf;
  else if(v>29)c=petal*v<1.4?K:petal*13>v-28?0x217398:0x60dccc;
  else c=petal>.9?0x195070:0x142e54;
  if(abs(v-55)<.57||abs(v-51)<.56||abs(v-41)<.58||abs(v-28)<.6)c=A;
  if(abs(v-49)<.8||abs(v-43)<.8||abs(46-v)+petal*7<2.6)c=K;
  if(v<50)c=mix(c,0x101831,.59*Math.max(0,1-abs(y-67)/36));
  p(x,y,mix(c,0x9efff0,I(7)*.011));
 }
 for(let j=0;j<16;j++){
  const x=192+round(46*cos((j+.5)*PI/8)),y=60+round(46*sin((j+.5)*PI/8));
  d(x,y,3,0x3e2943);d(x,y,2,j%2?T:Y);p(x,y-1,0xffffff);g(x,y,9,j%2?T:A,.44);
 }
 for(let j=0;j<120;j++)p(111+I(162),I(107),Y,.33);
 // Polished floor and a carpet descending towards the camera.
 for(let y=113;y<156;y++){
  const t=y-113,w=round(27+t*1.18);
  r(0,y,384,1,mix(0x174659,K,t/31));
  r(192-w,y,w*2,1,mix(0x9d3941,0x32162f,t/34));
  for(let s of [-1,1]){
   p(192+w*s,y,A);r(191+(w-5)*s,y,2,1,0xb3673c);
   if(t%6<3)p(192+(w-3)*s,y,Y);
  }
 }
 for(let j=0;j<5;j++){
  const y=115+j*j*2;
  r(0,y,384,1,K,.54);r(0,y+1,384,1,0xffb15e,.24);
 }
 for(let j=0;j<15;j++)l(192+(j-7)*17,114,192+(j-7)*42,154,K,.47);
 for(let j=0;j<200;j++)r(I(384),115+I(24),I(7)+1,1,I(2)?A:T,.13);
 function shelf(x,y,w){
  r(x,y,w,5,K);r(x,y,w,1,A);r(x,y+1,w,2,M);r(x+2,y+1,w-4,1,O);
 }
 const bindings=[0x206065,0x414986,0x943041,0xb85b35,0x275373,0x703867,0x93612a];
 for(let left of [0,289]){
  r(left,0,95,118,B);
  for(let x of [left+6,left+50])for(let y=25;y<116;y+=21){
   r(x,y-17,40,17,K);
   for(let u=x;u<x+38;){
    let w=3+I(4),h=10+I(8),c=pick(bindings);
    if(u+w>x+41)break;
    if(u>x+22&&I(4)===0){
     for(let k=0;k<3;k++){r(u,y-k*4-4,x+40-u,3,pick(bindings));r(u+2,y-k*4-3,x+37-u,1,0xc48754)}
     break;
    }
    r(u,y-h,w-1,h,c);r(u,y-h,1,h,K,.48);
    r(u,y-h+2,w-1,1,A,.75);r(u,y-3,w-1,1,A,.5);
    if(w>3){r(u+1,y-h+4,w-3,3,K,.5);p(u+2,y-h+5,Y,.65)}
    u+=w;
   }
   shelf(x,y,41);
  }
  for(let x of [left+2,left+47,left+92]){
   r(x-3,0,7,118,B);r(x-2,0,4,117,M);r(x-2,0,1,117,0xc16b43);r(x,0,1,117,O);
   for(let y of [8,69,109]){shelf(x-5,y,11);d(x,y+4,2,O);p(x,y+4,Y)}
  }
  shelf(left,2,95);
 }
 // Rolling ladder.
 for(let j=0;j<12;j++){
  const x=round(36-j*1.8),y=31+j*8;
  r(x,y,16,3,K);r(x,y,16,1,A);
 }
 for(let x of [34,50]){
  for(let k=0;k<4;k++)l(x+k,27,x+k-22,124,[K,A,O,B][k]);
  d(x+1,27,2,A);d(x-20,124,3,K);d(x-20,124,1,A);
 }
 // Hanging lanterns on chains of different lengths.
 for(const [x,y] of [[83,29],[111,15],[271,19],[299,35]]){
  for(let i=0;i<y;i+=3){r(x-1,i,3,2,O);p(x,i,A)}
  d(x,y,2,A);r(x-6,y+3,13,11,K);r(x-4,y+4,9,9,0xff8334);
  r(x-2,y+4,5,8,Y);r(x,y+3,1,11,O);
  for(let i=0;i<4;i++)r(x-i*2,y+i,i*4+1,1,O);
  for(let v of [3,13])r(x-6,y+v,13,1,A);
  d(x,y+15,1,Y);g(x,y+8,24,0xff872b,.76);
 }
 function volume(x,y,w,c){
  r(x,y,w,7,K);r(x,y,w,6,c);r(x+3,y+1,w-4,4,0xcf8b56);r(x+4,y+1,w-5,2,0xffdd90);
  r(x+7,y+3,w-13,1,0x97604a);p(x+1,y+2,Y);
 }
 for(let x of [41,300]){
  shelf(x,118,43);r(x+3,123,36,9,B);r(x+8,124,26,5,M);r(x+18,125,5,2,A);
 }
 volume(43,111,33,0x215362);volume(47,104,35,0xb3383a);
 volume(304,111,34,0x863437);volume(300,104,34,0x214565);volume(305,97,31,0x63355a);
 r(326,99,3,9,0xe6484b);
 // Brass armillary globe.
 r(58,93,5,11,A);r(51,102,19,2,O);d(60,87,15,A);d(60,87,14,K);d(60,87,12,0x17616d);
 for(let x=-11;x<=11;x++)for(let y=-11;y<=11;y++)if(x*x+y*y<135){
  const m=sin(x*.45+y*.3)+cos(y*.75)+sin(x*.67-y*.29);
  if(m>.5)p(60+x,87+y,m>1.5?0xe7aa56:0x719664);
 }
 l(44,94,76,80,Y);l(45,95,77,81,O);g(55,81,12,T,.48);
 // Inkwell, notched feather and wax seal.
 r(311,89,12,8,K);r(313,89,8,6,0x465097);r(313,87,8,2,A);r(314,91,2,3,T);
 for(let j=0;j<22;j++){
  const x=320+round(j*.62),y=86-j,w=round(4*sin(j*PI/21));
  r(x-w,y,w+1,1,0xdeb884);if(j%6!==2)r(x+1,y,w,1,0x6dcbc2);
 }
 l(317,91,333,65,0xfffacc);d(331,108,3,0xb52548);p(330,107,0xff9a6a);
 // Paired candle stands and worn stone plinth.
 for(let x of [103,281]){
  r(x-2,91,5,27,O);r(x,91,1,26,A);
  for(let i=-1;i<=1;i++){
   const u=x+8*i,y=i?91:84;
   l(x,101,u,96,A);r(u-1,y,3,96-y,0xffc272);r(u-1,y,1,6,Y);r(u-3,96,7,1,A);g(u,y-3,15,0xff791d,.64);
  }
  r(x-8,116,17,2,A);g(x,120,19,A,.46,.33);
 }
 for(let j=0;j<4;j++){
  const w=56+j*8,y=132+j*5;
  r(192-w,y,w*2,6,K);r(192-w,y,w*2,1,A);r(192-w+2,y+1,w*2-4,2,0x573247);
  const a=44+j*6; r(192-a,y,2*a+1,5,0x512035);r(192-a,y,2*a+1,2,0x802d40);
  for(let k of [-1,1]){const u=192+k*(a-2); r(u,y,1,5,A);r(u-4*k,y,1,5,0xaf5f42);p(u-2*k,y+1,Y);}
 }
}
module.exports={stacks};
