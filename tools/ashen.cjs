// The two shores share the same molten light, reflected below row 112.
module.exports=function ashen({pixel:p,rect:r,line:l,disk:d,glow:g},I){
 const K=0x100d24,B=0x29132d,V=0x572037,R=0x9c3030,
 iron=0x63506a,steel=0xb59491,F=0xff5119,A=0xff9a25,Y=0xffec87;
 function column(x,y,w,h){
  for(let i=-w;i<=w;i++){
   const v=y+Math.floor(Math.abs(i)*.55);
   r(x+i,v,1,h,i<-w*.4?V:i<=1?B:K);
   r(x+i,v,1,2,i<1?R:V);
   if(I(4)===0)r(x+i,v+3,1,3+I(9),R,.43);
   if(i===-w)r(x+i,v,1,4+I(13),F,.65);
  }
  for(let j=11;j<h;j+=11+I(8)){
   l(x-w,y+j+1,x,y+j-1,K);l(x,y+j-1,x+w,y+j+2,K);
  }
 }
 for(let [x,y,w] of [[3,39,10],[17,51,8],[29,62,7],[43,56,9],[55,70,7],[68,77,9],[79,91,6],[300,97,7],[366,78,9],[379,60,9]])column(x,y,w,115-y);
 for(let [x,y,w] of [[22,58,8],[48,65,4],[61,83,2]]){
  for(let j=y;j<=112;j++){
   const a=x+Math.floor((j-y)*.075),b=w+I(2);
   r(a-b-1,j,2*b+3,1,R);
   for(let i=-b;i<=b;i++){
    const bright=(i+3*w+Math.floor(1.3*Math.sin(j*.23+i*.45)+.6*Math.cos(j*.43)))%5;
    p(a+i,j,bright===0?Y:bright<3?A:F);
    if(!I(8))r(a+i,j,1,2,Y,.54);
   }
   if(j%4===0)g(a,j,18,F,.27);
  }
  d(x,y,w+2,A,1,.37);l(x-w,y,x+w,y,Y);g(x,y,18,F,.52);
  d(x+3,111,w+5,F,1,.32);r(x-w,110,2*w+6,1,Y);
 }
 for(let [x,y,w] of [[4,73,8],[14,93,5],[38,85,6],[55,102,7],[76,97,5]])column(x,y,w,114-y);
 // Chains sag from the quillons to anchors in the basalt.
 const x=335;
 for(let s of [-1,1]){
  for(let j=0;j<34;j++){
   const u=x+s*(17+Math.floor(j*.46)),v=48+Math.round(2.12*j-.013*j*j);
   r(u-1,v,3,4,K);if(j%3===0){r(u-2,v,5,3,K);p(u,v+1,R);p(u-1,v,steel)}
  }
 }
 // Tapered fuller and polished bevels.
 for(let j=0;j<48;j++){
  const w=9-Math.floor(j/16),v=51+j;
  r(x-w,v,w*2+1,1,K);r(x-w+1,v,3,1,steel);r(x+w-3,v,3,1,iron);
  r(x-w+4,v,w-4,1,V);p(x-w+1,v,Y);p(x+w-1,v,A);
  if(j%9===0)l(x-w+1,v,x-w+3,v+2,iron);
 }
 r(x-1,56,3,39,F);r(x,56,1,39,Y);
 for(let v of [65,76,87])for(let a=-3;a<=3;a++){
  r(x+a,v+Math.abs(a),1,2,A);p(x+a,v+Math.abs(a)-1,K);
 }
 r(x-4,22,9,25,K);
 for(let j=0;j<6;j++){
  l(x-3,25+j*3,x+3,27+j*3,R);p(x-3,25+j*3,A);
 }
 for(let [v,size] of [[21,6],[49,10]]){
  for(let j=-size;j<=size;j++){
   const w=size-Math.abs(j);
   r(x-w,v+j,2*w+1,1,K);
   if(w>1)r(x-w+1,v+j,2*w-1,1,A);
   if(w>2)r(x-w+2,v+j,2*w-3,1,B);
   if(w>3)r(x-w+3,v+j,2*w-5,1,F);
   if(w>4){l(x-w+3,v+j,x,v+j,R);p(x,v+j,Y)}
  }
 }
 for(let s of [-1,1])for(let i=6;i<=23;i++){
  const u=x+s*i,v=46-Math.floor(((i-6)/6)**2);
  r(u,v,1,8,K);r(u,v+1,1,5,i%5?R:V);p(u,v+1,Y);p(u,v+5,A);
  if(i>20)r(u,v-4,1,6,K);
 }
 g(x,49,18,F,.34);
 for(let j=-3;j<=3;j++){
  const v=91+Math.abs(j)*4+I(3);
  column(x+10*j,v,5,114-v);
  g(x+10*j,v,10,F,.51);
 }
 for(let s of [-1,1]){
  l(x,94,x+9*s,99,Y);l(x+9*s,99,x+7*s,103,F);l(x+7*s,103,x+17*s,110,A);
 }
};
