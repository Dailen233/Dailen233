// West watchtower and east chapel. Coordinates are in the native 384px grid.
module.exports=function citadel({pixel:p,rect:r,line:l,disk:d,glow:g},I){
 const K=0x0d0920,B=0x21102e,M=0x451337,V=0x802043,R=0xca2146,F=0xff584c,Y=0xffaa76;
 function lancet(x,y,h){
  r(x-2,y,5,h,K);r(x-1,y,3,h-1,R);r(x,y-2,1,h+1,F);
  r(x,y+1,1,h-3,Y);r(x-1,y+3,3,1,M);g(x,y,6,R,.34);
 }
 function spire(x,y,w,side){
  const h=Math.floor(w*3.1);
  r(x-w,y,w*2+1,122-y,K);
  for(let j=0;j<h;j++){
   const b=Math.floor((w+2)*(j/h)**1.35);
   r(x-b,y-h+j,2*b+1,1,K);
   l(x,y-h+j,x+side*b,y-h+j,j%5?M:B);
   p(x+side*b,y-h+j,V);
  }
  r(x,y-h-8,1,10,K);r(x-2,y-h-5,5,1,K);p(x,y-h-8,F);
  r(x-w-2,y,2*w+5,3,K);r(x-w-1,y,2*w+3,1,V);
  for(let j=y+3;j<113;j++){
   r(x-w+2,j,w-2,1,B);p(x+side*w,j,V);
   if(!(j%4))r(x-w+I(w),j,3,1,M);
  }
  for(let j=y+6;j<102;j+=15){
   for(let a of (w>=7?[-4,3]:[0]))lancet(x+a,j,8);
   r(x-w-1,j+9,2*w+3,2,K);r(x-w,j+9,2*w,1,M);
  }
 }
 // Uneven far skyline.
 for(let x=272;x<384;x+=9){
  const y=59+I(25);
  for(let j=0;j<15;j++)r(x-Math.floor(j/3),y+j,1+2*Math.floor(j/3),1,M);
  r(x-4,y+15,9,38,M);
  for(let j=0;j<4;j++)r(x+I(7)-3,y+17+I(18),1,2,R);
 }
 // Broken bridge, recessed masonry and parapet torches.
 for(let n=0;n<7;n++){
  const x=n*29;
  for(let j=0;j<29;j++){
   const u=x+j,h=105+Math.round(16-Math.sqrt(Math.max(0,121-(j-14)**2))*1.43);
   r(u,99,1,h-99,B);p(u,h-2,M);
   if(j%4===0)r(u,97,2,3,K);
   if(j%5)p(u,100,V);
  }
  if(n<6){r(x,94,1,6,K);r(x-1,93,3,2,F);p(x,92,Y);g(x,94,8,R,.66)}
 }
 for(let i=0;i<12;i++)r(191+i,99,1,2+I(7),B);
 spire(15,80,5,1);spire(38,58,8,1);spire(56,79,5,1);
 // Crenellated gate with a lowered iron grille.
 r(21,87,30,32,K);
 for(let x=21;x<52;x+=5)r(x,84,3,5,K);
 r(21,89,30,1,V);
 for(let a=9;a>0;a--){
  let c=a===9?M:a===7?V:a===5?R:a===4?F:K;
  d(36,103,a,c);r(36-a,103,2*a+1,14,c);
 }
 r(32,101,9,12,R);g(36,107,9,F,.63);
 for(let x=32;x<42;x+=2)r(x,101,1,12,K);
 spire(294,66,5,-1);spire(308,47,8,-1);spire(342,54,7,-1);spire(361,75,5,-1);
 // Gabled rose window: two rings of glass inside a pointed stone arch.
 for(let i=-17;i<=17;i++){
  const y=45+Math.round(Math.abs(i)*1.36),x=325+i;
  r(x,y,1,122-y,K);r(x,y,1,3,M);p(x,y,V);
  if(i%4===0)r(x,y+5,1,12,B);
 }
 r(325,37,1,10,K);r(322,40,7,1,K);p(325,37,Y);
 for(let [a,c] of [[16,M],[15,K],[13,V],[12,F],[11,B],[7,R],[6,K]])d(325,79,a,c);
 for(let j=0;j<12;j++){
  const a=j*Math.PI/6,b=a+Math.PI/12;
  const x=325+9*Math.cos(a),y=79+9*Math.sin(a);
  d(x,y,2,j%2?R:F);p(x,y,Y);
  l(325,79,325+12*Math.cos(b),79+12*Math.sin(b),K);
 }
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4;
  l(325+2*Math.cos(a),79+2*Math.sin(a),325+5*Math.cos(a),79+5*Math.sin(a),F);
 }
 d(325,79,2,Y);g(325,79,21,R,.46);
 for(let x=313;x<=337;x+=6)lancet(x,99,11);
 for(let x of [305,345]){
  for(let k=0;k<8;k++){
   let y=89+k*3,u=x+(x<325?-1:1)*k;
   r(u-2,y,5,30-k*3,K);r(u-2,y,5,1,V);
  }
 }
 // Buttress footings disappear into a broken slope.
 for(let x=288;x<369;x++){
  const y=110+I(6),h=16+I(7);
  r(x,y,1,h,K);r(x,y,1,I(7),B);
  if(x%5===0)r(x,y+4,2,1,V);
 }
 for(let i=0;i<6;i++){
  r(313-i*2,111+i*3,25+i*4,3,K);
  r(313-i*2,111+i*3,25+i*4,1,i%2?M:V);
  r(322-i,111+i*3,7+i*2,1,R,.56);
 }
};
