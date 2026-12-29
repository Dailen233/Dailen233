// Neon Rain. Far skyline, commercial canyon, viaduct, river and wet rooftop.
const {mix,gradient}=require('./land.cjs');
function city({rect:r,pixel:p,disk:d,line:l,glow:g,get},I){
 const K=0x080d22,B=0x141638,V=0x483670,P=0xff418b,T=0x38e7ff,G=0xffbc71,W=0xbafffe;
 const pick=a=>a[I(a.length)];
 for(let y=0;y<156;y++)r(0,y,384,1,gradient([0x080e2d,0x292062,0xa03380,0xff7678,0x342767],y/105));
 g(271,52,103,0xff525d,.74);
 for(let y=-35;y<=35;y++){
  const w=Math.floor(Math.sqrt(35*35-y*y));
  if(y>0&&y%6<1+y/15)continue;
  r(271-w,52+y,2*w+1,1,mix(0xffce9a,0xff488c,(y+35)/70));
 }
 for(let i=0;i<140;i++){
  const x=I(383),y=I(51);
  r(x,y,I(40)+1,1, y<17?0x8776ba:0x240f50,.16);
  if(i%4===0)p(x,y,W,.57);
 }
 // Break up the horizon with a communications mast and a stepped crown.
 for(const [x,y] of [[96,21],[311,12],[235,33]]){
  r(x-3,y+19,7,70,0x482062);r(x,y,1,25,0x281846);
  for(let j=0;j<3;j++)r(x-4-j,y+13+j*4,9+j*2,2,0x592060);
  r(x-4,y+13,9,1,P);g(x,y,6,P);p(x,y,0xffaaaa);
 }
 for(let layer=0;layer<3;layer++){
  for(let x=-4;x<384;){
   const w=8+I(16),y=Math.floor(48+layer*17-Math.abs(192-x)*.13+I(23)),col=[0x602961,0x281949,0x101330][layer],lit=pick([T,P,0xb386ff,G]);
   r(x,y,w,133-y,col);r(x,y,3,126-y,K,.24);
   r(x+2,y-4,w-5,5,col);r(x+3,y-5,w-6,1,lit,.52);
   if(I(2)){const h=7+I(10);r(x+4,y-h,1,h,col);p(x+4,y-h,P);g(x+4,y-h,3,P)}
   for(let v=y+3;v<124;v+=4){
    if(I(3)===0)r(x+1,v,w-2,2,K,.41);
    for(let u=x+2;u<x+w-2;u+=3)if(I(5)<2)r(u,v,2,1+I(2),I(4)?lit:W,.19+layer*.12);
   }
   if(layer&&I(2))r(x+w-2,y+2,1,6+I(28),lit,.85);
   if(layer===2){r(x,y,1,45,0xa14993,.5);for(let i=0;i<4;i++)r(x+2+i*3,y-2,2,1,K)}
   x+=w+I(2);
  }
 }
 g(177,77,93,0x3b2270,.64,.52);
 for(const flip of [false,true]){
  const X=u=>flip?383-u:u;
  const R=(x,y,w,h,c,a)=>r(flip?384-x-w:x,y,w,h,c,a);
  const A=flip?P:T;
  // Fire escapes, service ducts, water tanks, air conditioner fans.
  for(let [u,w,y] of [[0,21,flip?17:25],[25,16,flip?45:56],[51,13,flip?43:26]]){
   R(u,y,w,127-y,B);R(u,y,4,127-y,0x302047);
   R(u,y,w,1,A);R(u+w-1,y,1,102-y,A,.57);
   for(let j=0;j<4;j++)R(u+3+j*2,y-6,1,6,V);
   R(u+1,y-7,11,2,K);R(u+1,y-7,11,1,0x7167a2);
   for(let v=y+5;v<100;v+=13){
    R(u+1,v,w-3,8,K);
    for(let j=0;j<3;j++)R(u+2+j*3,v+1,2,5,pick([V,G,P,T]),.64);
    R(u-1,v+6,w+2,1,0x765883);R(u-1,v+8,w+3,2,K);
    for(let z=0;z<w;z+=4)R(u+z,v+4,1,5,K);
    if(I(2))l(X(u),v+9,X(u+10),v+17,K);
   }
   for(let j=0;j<2;j++){R(u+1+j*3,y+3,1,72,0x34355b);R(u+j*3,y+3,1,72,K)}
  }
  for(let j=0;j<3;j++){const v=26+j*9;R(1,v,10,8,V);d(X(5),v+4,3,K);d(X(5),v+4,2,0x48466e);p(X(5),v+4,K)}
 }
 // Bespoke lit shop pictograms. Shapes are expressed in pixels, never fonts.
 function panel(x,y,w,h,c){
  r(x-2,y-2,w+4,h+4,K);r(x,y,w,h,c);r(x+1,y+1,w-2,h-2,0x191033);
  g(x+w/2,y+h/2,w,c,.42,1.4);
  for(let i of [2,h-3]){p(x+2,y+i,W);p(x+w-3,y+i,W)}
 }
 panel(12,35,25,30,T);
 for(const x of [18,27]){
  for(let j=0;j<6;j++)r(x===18?x:x+4-j,42+j,j+1,1,T);
 }
 r(18,47,14,8,T);r(19,48,12,6,K);r(21,55,8,1,T);r(21,49,2,2,W);r(27,49,2,2,W);p(25,52,P);r(23,47,4,1,T);r(19,46,2,1,P);r(29,46,2,1,P);
 for(let i of [50,52]){r(15,i,4,1,T);r(31,i,4,1,T)}
 panel(49,33,19,47,P);
 const coffee=['..#..#..#..','...#..#..#.','..#..#..#..','...........','#########..','.#.....####','.#.....#..#','.#.....####','..#####....','...........','##########.'];
 coffee.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch==='#')p(53+x,40+y,0xffb79a)}));
 const letters={C:[7,4,4,4,7],A:[2,5,7,5,5],F:[7,4,6,4,4],E:[7,4,7,4,7]};
 [...'CAFE'].forEach((ch,i)=>letters[ch].forEach((row,y)=>{for(let j=0;j<3;j++)if(row&(4>>j))p(57+j,53+6*i+y,0xff9eae)}));
 panel(318,50,18,39,T);
 for(let j=0;j<3;j++){let y=55+j*10;l(322,y,327,y+5,T);l(327,y+5,331,y,T);l(322,y+1,327,y+6,W);l(327,y+6,331,y+1,W)}
 panel(349,28,24,34,P);d(361,45,9,0xff568c);d(361,45,8,B);d(361,45,6,0xbb458d);d(361,45,5,K);d(361,45,2,G);
 l(367,35,362,43,W);r(361,42,3,2,W);
 // Wires sag between insulators, each with a distinct catenary.
 for(let [a,b,h] of [[0,115,13],[115,206,7],[206,351,11],[351,384,3]]){
  for(let j=0;j<2;j++)for(let x=a;x<b;x++){
   const t=(x-a)/(b-a),y=5+j*4+Math.round(4*t*(1-t)*(h+j));
   p(x,y,K);if(x%27===0)r(x,y,2,3,K);
  }
  r(a,0,2,10,K);r(a-1,5,4,2,V);
 }
 // Steel viaduct, shadowed piers and a second row of lights below the track.
 r(0,109,384,8,K);r(0,110,384,1,0x83cce9);r(0,112,384,1,0x414476);
 for(let x=0;x<384;x+=32){
  r(x,114,5,15,K);r(x-3,116,11,2,B);
  l(x+3,124,x+11,116,K);l(x+1,124,x-7,116,K);
  r(x,114,1,13,0x584071);r(x+9,114,15,1,0x412d65);
  r(x+11,116,9,1,x%64?P:T);g(x+15,117,8,x%64?P:T,.45);
 }
 for(let y=126;y<156;y++)for(let x=0;x<384;x++){
  const u=Math.max(0,Math.min(383,x+I(7)-3+Math.round(2*Math.sin(y*2+x*.08))));
  p(x,y,mix(0x100e2c,get(u,125-(y-126)*3),.64));
 }
 for(let x of [24,58,327,361])for(let j=0;j<44;j++)r(x+I(21)-11,126+I(23),1+I(7),1,x===24||x===327?T:P,.25+I(5)/10);
 // Wet tiled roof, lit parapets and drains.
 for(let x of [0,278]){
  r(x,145,106,11,K);r(x,145,106,1,0x644583);
  for(let u=x;u<x+106;u+=18){r(u,139,1,7,K);r(u,139,18,1,B);p(u,139,T)}
 }
 r(111,131,162,25,K);
 for(let i=0;i<9;i++){
  const x=111+i*18;r(x,130,17,8,B);r(x,130,17,2,0x744d8e);r(x,132,17,1,0x2b3a61);
  r(x+2,134,13,2,K);r(x+2,134,5,1,i%2?0x2e7790:0x924073);
  for(let u=0;u<4;u++)r(x+u*4,139,2,7,0x191732);
 }
 for(let i=0;i<36;i++)r(112+I(151),129+I(3),I(10),1,I(2)?T:P,.67);
 for(let x of [109,265]){
  r(x,123,10,18,K);r(x,123,10,2,0x736da0);r(x+2,127,6,2,P);r(x,138,10,1,V);
  for(let i=0;i<4;i++)r(x+2,131+2*i,5,1,B);
 }
}
module.exports={city};

// The train and its broken reflection travel together. Only the first and
// last cars have a cab. Keep the narrow band above the track clear of type.
function commute({anim,fill,rect:r,rep,at,ink}){
 const T='#6df5ff',P='#ff458d',W='#fff9d2',B='#22294c';
 const pane=(j,k)=>at(r(0,0,6,5,(j+k)%3?T:W)+r(0,0,6,1,'#8da6da')+
  r(3,0,1,5,B)+((j+2*k)%3?r(1,2,1,2,B)+r(0,4,3,1,B):''),0,0);
 const cars=rep(4,j=>{
  let body=r(0,-1,61,1,'#8999af')+r(0,0,61,12,ink)+r(0,0,61,1,T)+r(0,8,61,2,'#ac2b70')+
   r(0,8,61,1,P)+r(1,10,59,1,'#495581')+r(13,-3,17,2,B)+r(37,-2,12,1,'#517394')+r(60,4,3,5,B);
  for(let k=0;k<7;k++){
   const x=3+k*8;
   if(k===1||k===5)body+=r(x,1,6,10,'#555d81')+r(x+1,2,4,4,W)+r(x+3,2,1,9,ink);
   else body+=at(pane(j,k),x,2);
  }
  return at(body,j*62,0);
 });
 const nose=fill('M246 -1h4l8 7v4h-12Z','#989bbc')+fill('M246 0h4l6 5h-10Z','#172343')+
  r(254,6,5,2,W)+r(256,7,16,1,W,.6)+fill('M259 7l35 -5v9Z',W,'opacity=".12"');
 const lights=rep(4,j=>at(r(0,0,59,1,P,.65)+r(4,2,48,1,T,.37)+rep(6,k=>r(k*9,3,5,1,W,.54)),j*62,0));
 const run=[[0,-302,98],[3.55,402,98]];
 const transit=anim(cars+nose+r(-3,6,5,2,P)+r(-38,7,36,1,P,.56),run)+
  '<defs><clipPath id="riverBanks"><path d="M0 126h109v10H0Z M275 126h109v10H275Z"/></clipPath></defs>'+
  '<g clip-path="url(#riverBanks)">'+anim(at(lights,0,29),run)+'</g>';
 let ambience='';
 for(let j=0;j<3;j++){
  const glow=r(322,55+j*10,10,6,'#83fbff',.14)+fill('M322 0l5 5 4-5h-2l-2 2-2-2Z',W,'transform="translate(0 '+(55+j*10)+')"');
  const t=2.8+j*.32;
  ambience+=anim(glow,[[t,0,0,0],[t+.22,0,0,.96],[t+.55,0,0,0],[t+2.2,0,0,0],[t+2.42,0,0,.9],[t+2.75,0,0,0]]);
 }
 // Record label glints and the cafe cat blinks after the train goes by.
 ambience+=at(anim(r(-1,-7,2,1,W),[[0,0,0,1],[8,0,0,1,1,1,720]]),361,45);
 ambience+=anim(r(20,49,10,1,ink),[[0,0,0,0],[4.4,0,0,1],[4.63,0,0,0],[6.1,0,0,1],[6.29,0,0,0]],true);
 for(let x of [24,58,327,361]){
  const col=x===58||x===361?P:T;
  for(let j=0;j<2;j++){
   const mark=rep(4,k=>r(k%2*4,k*2,8-k,1,col,.78));
   const t=.23+j*3.7+x%5*.19;
   ambience+=anim(mark,[[t,x-9,128,0],[t+1.1,x-6,130,.8],[t+2.4,x-3,133,0]]);
  }
 }
 for(const x of [96,311,235]){
  const y=x===96?21:x===311?12:33;
  ambience+=anim(r(x-1,y,3,1,P)+r(x,y-1,1,3,W),[[0,0,0,0],[2,0,0,1],[2.45,0,0,0],[6,0,0,1],[6.45,0,0,0]]);
 }
 return ambience+transit;
}
module.exports.commute=commute;
