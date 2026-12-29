// Sunset hits the seaward side of the tower. Keep the optical axis at (53,36).
module.exports=function tempest({pixel:p,rect:r,line:l,disk:d,glow:g},I){
 const K=0x0b142b,N=0x1a2944,B=0x385070,S=0x7b94a2,T=0x397386,
 A=0xe69356,Y=0xffce73,W=0xfff9cf;
 // Distant headlands, scattered cottages and a receding cliff path.
 for(let [x,y] of [[10,94],[18,92],[24,93],[89,102],[97,104],[354,100],[363,99],[376,101]]){
  r(x-2,y,5,6,N);for(let i=0;i<3;i++)r(x-i,y-3+i,i*2+1,1,N);
  p(x,y+1,Y);g(x,y,4,A,.45);
 }
 for(let i=0;i<59;i++){
  const y=44+i,b=Math.round(5+i*.114),red=i%24<12,
  c=red?[0x481e3a,0x7b2946,0xb13b46,0xf06143]:[0x41445d,0x888396,0xe1c7a6,0xffe3b2];
  for(let j=-b;j<=b;j++){
   const v=j/b;
   p(53+j,y,c[v<-.68?0:v<.05?1:v<.76?2:3]);
   if(i%4===0||((j+Math.floor(i/4)*3)%7===0))p(53+j,y,K,.12);
   if(!I(13))p(53+j,y,Y,.18);
  }
  if(i%12===0)r(53-b,y,b*2+1,1,K,.48);
 }
 for(const y of [52,66,80,93]){
  d(53,y,2,K);r(51,y,5,5,K);r(52,y,2,4,Y);p(52,y,W);
  r(50,y+5,7,1,B);r(54,y+5,3,1,A);g(53,y+1,6,A,.47);
 }
 // Cast-iron gallery, braced balcony and copper cupola.
 for(let j=0;j<4;j++)r(41+j*2,43+j,25-4*j,1,j===1?B:K);
 for(let u of [43,63])l(u,45,53+(u-53)*.6,50,K);
 r(45,29,17,14,K);r(47,31,13,10,A);
 for(let i=0;i<4;i++)r(48,32+i*2,11,1,Y);
 r(51,31,5,10,W);for(let u of [47,50,56,59])r(u,30,1,11,N);
 for(let i=0;i<=8;i++){
  let b=Math.floor(Math.sqrt(64-(8-i)**2)*1.25);
  r(53-b,21+i,2*b+1,1,K);r(53,21+i,b,1,T);
  p(53+b,21+i,A);p(53-Math.floor(b*.45),21+i,B);
 }
 r(42,29,23,2,K);r(54,29,11,1,A);
 r(53,12,1,10,K);d(53,20,2,K);p(53,18,Y);r(49,15,9,1,K);l(58,15,56,13,A);
 for(let u=41;u<=65;u+=4)r(u,38,1,5,K);
 r(41,38,25,1,K);r(41,42,25,1,B);
 g(53,36,27,0xffb347,.77);g(53,36,10,W,.86);r(51,34,5,4,W);
 // Keeper's cottage, slate courses, chimney and warm mullioned windows.
 r(59,89,23,14,N);r(60,90,6,13,B);r(78,90,4,13,0x925046);
 r(74,78,4,10,N);r(73,77,6,2,K);r(77,79,1,7,A);
 for(let i=0;i<13;i++){
  let b=Math.floor(i*1.18);
  r(70-b,78+i,2*b+1,1,K);r(70,78+i,b,1,i%3?0xa53743:0x752840);
  l(70-b,78+i,70-b+1,78+i,S);p(70+b,78+i,Y);
 }
 d(70,86,2,K);p(70,86,Y);
 for(let u of [63,71,78]){
  r(u-2,93,5,7,K);r(u-1,94,3,4,Y);r(u,94,1,4,0x843b38);
  r(u-2,95,5,1,0x843b38);g(u,96,7,A,.56);
 }
 for(let u=8;u<41;u+=6){r(u,94,1,7,K);r(u,95,7,1,K);p(u,94,S)}
 // Fractured basalt with wet upper facets.
 for(let [a,b,base] of [[0,105,100],[345,384,111]]){
  for(let x=a;x<b;){
   let w=4+I(9),y=base+Math.floor(Math.max(0,x-78)*.4)*(a?0:1)+I(4);
   for(let i=0;i<w;i++){
    let top=y+Math.floor(i*.27);
    r(x+i,top,1,Math.max(1,128-top),K);
    r(x+i,top,1,2+I(5),i<w*.6?N:B);
    r(x+i,top,1,1,i<w*.6?B:S);
    if(i>w*.7)p(x+i,top,A);
   }
   x+=w;
  }
 }
};
