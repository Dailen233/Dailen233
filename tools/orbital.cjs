// Two outposts share the same lunar horizon. Feed at (58,48), dome at (337,83).
module.exports=function orbital({rect:r,pixel:p,line:l,disk:d,glow:g},I){
 const K=0x090c28,N=0x24204c,V=0x514589,M=0x9784dc,L=0xdedfff,
 C=0x62ffff,T=0x298daf,A=0xff9851,Y=0xffefad;
 // Ridge lights, seams and craters.
 for(let j=0;j<85;j++){
  const x=I(384),y=120+I(17);
  d(x,y,2+I(6),N,1,.26);r(x,y,2+I(4),1,V);
 }
 for(let x=0;x<384;x++){
  const u=Math.abs(x-192);
  if(u<77)continue;
  const y=124+Math.round(Math.sin(x*.16)*2);
  r(x,y,1,16,K);p(x,y,M);
  if(x%13===0){r(x,y-4,1,5,N);r(x-1,y-5,3,2,C);g(x,y-4,6,C,.73)}
 }
 function module(x,y,w){
  r(x,y,w,125-y,K);r(x+2,y+2,w-4,119-y,V);
  r(x+2,y+3,w-4,3,M);r(x+2,y+7,w-4,7,K);
  for(let u=x+4;u<x+w-5;u+=6){
   r(u,y+8,4,4,I(3)?C:Y);r(u,y+11,4,1,T);
   r(u,y+15,4,3,N);
  }
  for(let a of [x,x+w-4]){r(a,y,4,125-y,N);r(a,y,1,122-y,L)}
  r(x-1,y-1,w+2,2,M);r(x+2,y-2,w-4,1,L);
 }
 module(9,103,67);module(299,105,76);
 // Cross-braced azimuth mount.
 for(const s of [-1,1]){
  for(let j=-2;j<=2;j++)l(41+j,80,41+s*16+j,102,K);
  l(41+s*2,82,41+s*17,102,M);
  l(41+s*6,91,41-s*12,101,V);
 }
 r(21,99,41,4,K);r(21,99,41,1,L);
 d(41,81,8,K);d(41,81,6,V);d(41,81,4,N);d(41,81,2,C);
 // Parabola tilted toward the satellite, with a segmented inner reflector.
 for(let i=-31;i<=31;i++){
  const x=39+i,y=62+Math.round(i*.43),h=Math.floor(20*(1-(i/31)**2));
  for(let j=0;j<=h;j++){
   const t=j/(h||1);
   p(x,y+j,t<.32?L:t<.46?M:t<.78?V:N);
  }
  p(x,y,C);p(x,y+h,K);
  if(i%8===0)l(x,y+Math.round(h*.36),41+i*.7,81+i*.3,N);
 }
 for(let x of [12,37,68])l(x,62+(x-39)*.43,58,48,N);
 l(38,61,58,48,M);d(58,48,4,K);d(58,48,2,A);p(58,48,Y);g(58,48,10,A,.63);
 // Biosphere, silhouetted foliage behind a geodesic shell.
 const x=337,y=103,h=33;
 for(let i=-h;i<=h;i++){
  const v=Math.round(Math.sqrt(h*h-i*i));
  for(let j=0;j<=v;j++)p(x+i,y-j,j>v-3?T:j>v*.6?0x214976:0x102a52);
  p(x+i,y-v,C);
 }
 g(x,96,32,0x2effc9,.64);
 for(let [u,b] of [[315,11],[323,17],[335,25],[345,15],[356,17],[363,9]]){
  r(u,y-b,2,b,K);
  for(let j=0;j<8;j++){
   const a=u+I(11)-5,v=y-b+I(7);
   l(u,y-b+9,a,v,N);d(a,v,3,0x126574);d(a,v-1,2,0x51d5a4);p(a,v-3,0xcdffaf);
  }
 }
 for(let k of [-1,1]){
  l(x,70,x+k*16,85,L);l(x+k*16,85,x+k*31,92,L);
  l(x+k*16,85,x+k*22,78,C);l(x+k*16,85,x+k*22,103,L);
  l(x+k*16,85,x,102,C);l(x+k*31,92,x+k*22,103,C);
  d(x+k*16,85,1,L);
 }
 r(303,102,69,3,N);r(304,102,67,1,C);
 for(let u of [14,72,301,375]){
  r(u,88,1,15,L);r(u-1,93,3,5,V);p(u,87,A);g(u,87,5,A,.58);
 }
 // Stepped access lamps.
 for(let i=0;i<5;i++){
  r(122+i*9,120+i*2,4,1,C);r(255-i*9,120+i*2,4,1,C);
 }
};
