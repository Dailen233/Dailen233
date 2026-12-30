// Celestial clocks share their axle positions with the moving hands.
module.exports=function clocks({rect:r,line:l,disk:d,glow:g,pixel:p},I){
 const K=0x0a122a,N=0x19223e,B=0x394567,V=0x703d38,
 brass=0xc57239,A=0xffb855,Y=0xffedab,C=0x88f3f5,T=0x23899a;
 // Sagging cables end at masonry anchors, behind the dials.
 for(let x=48;x<=336;x++){
  const y=72+Math.round(33*Math.sin((x-48)/288*Math.PI));
  p(x,y,K);p(x,y+1,K);
  if(x%12===0){r(x,y,1,113-y,K);r(x-1,y+1,3,2,A);g(x,y+2,5,A,.62)}
 }
 for(let x of [48,336]){
  const sun=x===48,c=sun?A:C,patina=sun?V:T;
  r(x-23,34,47,87,K);
  // Curved copper dome in the west, tiered spire in the east.
  for(let i=0;i<21;i++){
   const w=Math.round(22*(sun?Math.sqrt(1-(1-i/21)**2):(i/21)**1.3));
   const y=13+i;
   r(x-w,y,2*w+1,1,K);
   if(w>1){
    r(x-w+1,y,w,1,patina);r(x+1,y,w-1,1,sun?0x482e41:N);
    for(let a of [-.72,-.35,0,.53])p(x+Math.round(a*w),y,a===-.72?c:brass);
    if(!sun&&i%5===0)r(x-w-2,y,w*2+5,1,C);
   }
  }
  r(x,4,1,12,brass);d(x,10,3,c);if(!sun)d(x+1,9,2,N);
  for(let k of [-1,1]){
   const u=x+k*24;
   r(u-4,31,9,84,K);
   for(let i=0;i<8;i++)r(u-Math.floor(i*.65),23+i,1+2*Math.floor(i*.65),1,patina);
   p(u,22,c);
   for(let j=37;j<103;j+=13){
    r(u-2,j,5,9,B);r(u-1,j,3,7,c);r(u,j,1,8,patina);r(u-2,j+3,5,1,N);
    r(u-4,j+10,9,1,brass);
   }
  }
  for(let y of [33,82]){
   r(x-30,y,61,4,K);r(x-30,y,61,1,c);r(x-28,y+2,57,1,brass);
   for(let u=-26;u<=26;u+=4)p(x+u,y+3,Y);
  }
  for(let u of [-16,-12,12,16]){r(x+u,86,3,28,V);r(x+u,86,1,28,brass)}
  for(let [rad,color] of [[23,K],[22,brass],[21,V],[20,c],[19,K],[18,sun?0xffcb73:0x1e3962],[14,sun?Y:0x195077]])d(x,60,rad,color);
  for(let i=0;i<60;i++){
   const a=i*Math.PI/30,h=i%5?17:14;
   l(x+h*Math.sin(a),60+h*Math.cos(a),x+18*Math.sin(a),60+18*Math.cos(a),sun?V:C);
   if(i%5===0)p(x+21*Math.sin(a),60+21*Math.cos(a),Y);
  }
  if(sun){
   for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    l(x+7*Math.cos(a),60+7*Math.sin(a),x+13*Math.cos(a),60+13*Math.sin(a),A);
   }
   d(x,60,7,A);d(x,60,5,Y);
  }else{
   d(x-2,60,11,C);d(x+2,57,10,0x195077);
   for(let i=0;i<14;i++)p(x+I(15)-5,50+I(15),Y);
  }
  g(x,60,34,c,.16);
 }
 // Brass-edged viaduct, with recessed stone courses.
 for(let x=0;x<384;x++){
  const a=x%32-16,v=120+Math.round(15-Math.sqrt(Math.max(0,169-a*a)));
  r(x,113,1,v-113,K);if(Math.abs(a)>=13)r(x,120,1,35,K);
  if(x%6)p(x,v-2,B);p(x,113,brass);
  if(x%16===0){r(x,108,1,6,K);r(x-1,107,3,3,Y);g(x,108,7,A,.74)}
 }
};
