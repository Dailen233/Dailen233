// Small, deterministic landscapes. Each project owns a skyline and light source.
const {canvas,gradient,mix,night}=require('./land.cjs');
const palettes=[
 [0x081630,0x0e4678,0x1d9fbe,0xffdc98],
 [0x181333,0x392571,0x9658c9,0xffb495],
 [0x201634,0x793252,0xe96249,0xffdc87],
 [0x080f28,0x162957,0x4758a0,0xff926b],
 [0x0b1636,0x1b3961,0x347995,0xffc28c]
];
function vista(id,small=false){
 const portrait=id===4, end=id===3, W=portrait?112:end?460:432, H=portrait?120:end?92:88;
 let seed=41+id;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const int=n=>Math.floor(rand()*n);
 const {rect:r,pixel:p,line:l,glow:g,disk:d,png,get}=canvas(W,H);
 const sky=palettes[id],horizon=portrait?97:end?74:66;
 const X=[330,340,348,273,85][id],Y=[32,36,37,28,26][id];
 for(let y=0;y<H;y++)r(0,y,W,1,gradient(sky,y/horizon));
 for(let i=0;i<W*.65;i++){
  let x=int(W),y=int(horizon*.67);
  p(x,y,0xfff4df,.2+rand()*.75);
  if(i%35===0){l(x-2,y,x+2,y,0xffffff,.45);l(x,y-2,x,y+2,0xffffff,.6);p(x,y,0xffffff)}
 }
 const sun=id===2?0xffeb98:id===1?0xffdae5:0xc8faff;
 if(id!==0){
  const size=id===2?17:end?10:8;
  g(X,Y,size*3,sun,.6);
  d(X,Y,size,sun);
  if(id===1||portrait)d(X+4,Y-3,size-1,sky[1]);
  if(id===2)for(let i=4;i<17;i+=4)r(X-18,Y+i,36,1,sky[2],.7);
 }
 for(let i=0;i<W*.25;i++){
  const x=int(W), y=23+int(horizon-30), a=rand()*.3;
  for(let j=0;j<4;j++)r(x+int(14),y+int(3),int(25),1,sky[3],a);
 }
 function ridge(y,amp,tone){
  let n=0,off=int(700);
  for(let x=0;x<W;x++){
   n=n*.92+rand()*2-1;
   const top=Math.floor(y+amp*(Math.sin(x*.076+off)+.48*Math.sin(x*.177+off)+.24*Math.sin(x*.33))+n);
   r(x,top,1,H-top,tone); if(rand()<.55)p(x,top,sky[3],.25);
  }
 }
 function pine(x,y,h,c){
  l(x,y,x,y-h,c);
  for(let i=2;i<h*.91;i++){
   let w=Math.floor(i*.21*(.55+.45*(i%5)/4)+rand());
   l(x-w,y-h+i+1,x,y-h+i-1,c);l(x+w,y-h+i+1,x,y-h+i-1,c);
  }
 }
 ridge(horizon-13,7,mix(sky[1],sky[2],.58));
 ridge(horizon-7,5,mix(sky[1],night,.24));
 const dark=0x0a1228, mid=mix(sky[1],dark,.55),lamp=0xffca76;
 if(id===0){
  // Coast, lighthouse and shipping lane.
  for(let x=262;x<W;x++){
   const y=66-Math.max(0,16-Math.abs(x-X)*.28)+int(4);
   r(x,y,1,20,dark);r(x,y,1,int(5),0x255375);
  }
  for(let i=0;i<25;i++)pine(350+int(82),61+int(6),10+int(19),dark);
  for(let y=0;y<26;y++){
   const w=3+Math.floor(y/9);
   r(X-w,Y+3+y,2*w+1,1,y>9&&y<15?0xc45048:0xb9d2cb);
   r(X+1,Y+3+y,w,1,mid);if(y%8===5)r(X-2,Y+3+y,2,3,dark);
  }
  r(X-6,Y+3,13,2,dark);r(X-4,Y-3,9,6,dark);r(X-3,Y-2,7,5,0xffefa2);
  for(let k=0;k<4;k++)r(X-5+k,Y-4-k,11-2*k,1,dark);
  l(X,Y-7,X,Y-11,dark);
  for(let x=0;x<106;x++){
   const w=Math.floor(x*.16);
   r(X-x,Y-w,1,1+w*2,0xffedab,.52*(1-x/106));
   r(X+x,Y-w,1,1+w*2,0xffedab,.28*(1-x/106));
  }
  g(X,Y,19,0xffcd60,.84);d(X,Y,2,0xfffadd);
  for(let x of [306,348,358]){
   r(x,51,11,8,mid);for(let k=0;k<5;k++)r(x-2+k,51-k,15-2*k,1,dark);
   r(x+3,53,2,3,lamp);r(x+7,53,2,2,lamp);
  }
  for(let [x,y] of [[284,23],[274,20],[292,17]]){l(x-3,y-1,x,y+1,dark);l(x,y+1,x+3,y-1,dark)}
 }
 if(id===1){
  // Rooftops, relay masts and a satellite dish.
  for(let z=0;z<2;z++)for(let x=210;x<W;x+=8+int(9)){
   let w=8+int(15),y=42+z*13+int(13);
   r(x,y,w,33,z?dark:mid);r(x+3,y-3,w-6,4,z?dark:mid);
   if(int(2))l(x+5,y-3,x+5,y-10,dark);
   for(let u=1;u<w-1;u+=4)for(let j=y+3;j<68;j+=4)if(int(3)===0)r(x+u,j,2,1,int(2)?lamp:0xc29aff);
  }
  for(let [x,y] of [[375,12],[276,27],[390,30]]){
   l(x,y,x-6,59,dark);l(x,y,x+6,59,dark);l(x,y-6,x,58,dark);
   for(let i=0;i<5;i++){l(x-i,y+8*i,x+i+1,y+8*i+8,dark);l(x+i,y+8*i,x-i-1,y+8*i+8,dark)}
   r(x-4,y+10,9,2,dark);p(x,y-6,0xff98c5);g(x,y-6,6,0xff427d,.85);
  }
  r(313,42,6,16,dark);l(315,44,304,57,dark);l(318,44,328,57,dark);
  for(let i=-19;i<=19;i++){
   let x=314+i*.85,y=32+i*.56;
   l(x,y,x-(361-i*i)*.018,y+(361-i*i)*.028,dark);p(x,y,0xd5ceff);
  }
  l(305,28,323,19,dark);l(328,41,323,19,dark);r(321,17,5,4,dark);p(323,17,0xffebff);
  for(let i=0;i<34;i++)p(324+i,16-i*.43,0xffdbed,i%4?.35:.94);
 }
 if(id===2){
  for(let [x,y,w] of [[369,25,4],[382,31,3],[303,19,4]]){
   for(let i=0;i<22;i++)d(x+i*1.46,y-i*.67,2+int(4),0xffd3ae,.16);
   r(x,y,w,55,dark);r(x,y+3,w,2,0xde896f);r(x,y+9,w,2,0xde896f);p(x,y-1,lamp);
  }
  for(let [x,y,w] of [[322,29,9],[352,37,7]]){
   for(let i=0;i<25;i++)d(x+i*1.25,y-i*.78,2+int(6),0xffd7bb,.19);
   for(let i=0;i<58-y;i++){
    let a=w+Math.round(.018*(i-9)**2);
    r(x-a,y+i,a*2,1,mid);r(x-a,y+i,a,1,dark);r(x+a-2,y+i,2,1,0xc55841);
   }
   r(x-w-2,y,2*w+4,2,dark);
  }
  for(let x=250;x<432;x+=9){
   let y=51+int(11);r(x,y,11,18,dark);
   for(let i=0;i<3;i++)r(x+i*3,y+3,2,1,lamp,.45+rand()*.55);
  }
  for(let [x,y] of [[276,36],[404,20]]){
   l(x,y,x-8,68,dark);l(x,y,x+8,68,dark);
   for(let i=0;i<3;i++){
    r(x-7-i,y+i*5+3,15+2*i,1,dark);
    for(let j=-50;j<48;j++)p(x+j,y+3+i*5+Math.sin(Math.abs(j)*.064)*6,dark);
   }
  }
 }
 if(end||portrait){
  for(let i=0;i<W;i++){
   let x=int(W),h=Math.round(Math.abs(x-W/2)**2*100/(W*W))+int(9);
   pine(x,horizon+4,h,mid);
  }
 }
 for(let y=horizon;y<H;y++){
  const t=y-horizon;
  for(let x=0;x<W;x++){
   let a=get(Math.min(W-1,Math.max(0,x+int(3+t*.35)-1-Math.floor(t*.17))),horizon-t-1);
   p(x,y,mix(a,night,.29+t*.021));
  }
  for(let i=0;i<45;i++)r(int(W),y,int(9),1,sky[2],rand()*.32);
  r(X+int(15)-9,y,int(12),1,sun,rand()*.65);
 }
 if(end){
  for(let i=0;i<90;i++){
   const x=int(2)?int(144):W-int(125);
   pine(x,92,Math.floor(54*Math.pow(Math.abs(x-230)/230,3))+int(24),night);
  }
  d(228,96,62,night,1,.27);
  for(let i=0;i<55;i++){const x=167+int(125);l(x,90,x+int(5)-2,82+int(6),night)}
  g(228,77,25,0xff7433,.8);r(223,81,11,2,0x753948);
  for(let x=-4;x<=4;x++)l(228+x,80,229+x,69+Math.abs(x)*2+int(4),0xff6926);
  d(228,78,2,0xffef99,1,1.8);
  for(let i=0;i<9;i++)p(225+int(11),57+int(17),lamp);
  for(let k=0;k<20;k++)p(142-k,16+k*.43,0xffffff,1-k/20);
 }
 if(!end&&!portrait){
  // Crop the coastline around its landmark at phone widths.
  const width=small?284:W, offset=small?106:0;
  const img=canvas(width,H);
  for(let x=0;x<width;x++)for(let y=0;y<H;y++){
   let t=Math.min(1,Math.max(0,small?(x-146)/62:(x-199)/89));t=t*t*(3-2*t);
   img.pixel(x,y,mix(0x101b32,get(x+offset,y),t));
  }
  return img.png().toString('base64');
 }
 return png().toString('base64');
}
module.exports={vista};
