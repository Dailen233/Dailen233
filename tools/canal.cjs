// Light the waterfront before reflecting it in the canal.
module.exports=function canal({rect:r,line:l,disk:d,pixel:p,glow:g},I){
 const K=0x15132d,N=0x321935,B=0x70253d,R=0xba403c,
 A=0xf38442,Y=0xffd375,W=0xfff0ad,J=0x396075;
 function lamp(x,y){
  r(x,y-6,1,13,K);d(x,y,3,0xe8302b,1,1.32);
  r(x-1,y-3,3,7,A);r(x,y-3,1,7,W);r(x-2,y+4,5,1,K);p(x,y+6,Y);
  g(x,y,10,0xff5616,.6);
 }
 function roof(x,y,w,h){
  for(let j=-w;j<=w;j++){
   const a=Math.abs(j/w),v=y-Math.round(h*(1-a)**2+6*a**7);
   r(x+j,v,1,y-v+3,K);r(x+j,v+1,1,y-v,j%3?N:J);
   p(x+j,v,j<0?A:0x96607b);
   if(j%3===0)p(x+j,y+1,A);
  }
  r(x-w+3,y+2,w*2-5,1,R);
  for(let k of [-1,1]){
   r(x+k*w,y-9,1,5,K);p(x+k*w,y-10,Y);
   l(x+k*(w-2),y+2,x+k*(w-10),y+7,K);
  }
 }
 function gallery(x,y,w,h){
  r(x-w,y,w*2+1,h,N);
  for(let j=-w+2;j<w-2;j+=5){
   const u=x+j;
   r(u,y+3,4,h-5,[A,Y,R,A][I(4)]);r(u+1,y+3,1,h-5,B);
   r(u,y+5,4,1,B);r(u,y+h-4,4,1,B);
   for(let k=9;k<h-5;k+=5)r(u,y+k,4,1,N);
  }
  for(let j=-w;j<=w;j+=10){r(x+j-1,y,3,h,K);r(x+j,y,1,h,R)}
  r(x-w-3,y+h-1,2*w+7,2,K);r(x-w-3,y+h-2,2*w+7,1,A);
 }
 // Open belfry above a pair of screened galleries.
 const x=338;
 gallery(x,82,25,20);gallery(x,62,20,17);
 for(let a of [-16,16]){
  r(x+a-2,36,5,25,K);r(x+a-1,36,2,25,R);
  l(x+a,47,x+a/2,38,K);
 }
 r(x-16,39,32,2,K);r(x-1,39,3,6,K);
 for(let j=0;j<13;j++){
  const w=[2,4,5,6,6,6,6,6,6,6,7,8,8][j];
  r(x-w,43+j,w*2+1,1,K);r(x-w+1,43+j,w*2-1,1,j%4?0xa75932:Y);
  r(x-3,43+j,2,1,Y);p(x+w-1,43+j,R);
 }
 d(x,56,2,K);g(x,51,15,A,.34);
 for(const [y,w,h] of [[80,34,6],[60,29,5],[36,25,11]]){
  roof(x,y,w,h);
  for(let k of [-1,1])lamp(x+k*(w-4),y+7);
 }
 r(x,16,1,10,K);d(x,21,2,A);p(x,16,W);
 // Timber mill and riverside landing.
 gallery(35,68,29,31);gallery(35,50,20,16);
 roof(35,66,35,6);roof(35,48,26,10);
 lamp(14,55);lamp(56,55);lamp(67,73);
 for(let a=0;a<91;a+=10){r(a,94,3,12,K);l(a,103,a+9,95,K)}
 r(0,93,92,4,K);r(0,93,92,1,A);
 // The floor of the arch remains open all the way to the waterline.
 for(let u=0;u<384;u++){
  const t=(u-192)/67;
  if(Math.abs(t)>1){
   r(u,101,1,5,K);p(u,101,A);if(u%9)p(u,103,B);
   continue;
  }
  const v=104-Math.round(14*(1-t*t)),b=106-Math.round(10*Math.sqrt(Math.max(0,1-1.52*t*t)));
  r(u,b,1,106-b,0x552856);
  r(u,v,1,b-v,K);p(u,v,A);p(u,b-1,R);
  if(u%6)r(u,v+2,1,2,B);
  if(Math.abs(t)>.62){
   p(u,v-5,K);if(u%6===0)r(u,v-6,1,6,K);
  }
 }
 for(let u of [120,264]){r(u,93,2,10,K);lamp(u,92)}
};
