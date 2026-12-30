// Reflected shore and overhanging blossom boughs use separate depth planes.
const K=0x21152f,N=0x421b41,V=0x802754,R=0xc6304d,A=0xff7757,Y=0xffd18c,W=0xffeee2;
function shore({pixel:p,rect:r,disk:d,line:l,glow:g},I){
 function lamp(x,y){
  r(x-3,y-4,7,9,K);r(x-2,y-3,5,7,A);r(x-1,y-3,3,7,Y);
  r(x-2,y,5,1,R);p(x,y+6,A);g(x,y,12,A,.65);
 }
 // Ridge finial, glazed tiles and bracketed eaves.
 const x=332;
 r(x,16,1,24,K);
 for(let i=0;i<5;i++)r(x-1-i%2,20+3*i,3+2*(i%2),1,Y);
 for(let j=0;j<5;j++){
  const y=40+j*15,b=16+3*j;
  r(x-b+4,y,2*b-7,17,N);
  for(let u=x-b+6;u<x+b-5;u+=5){
   r(u,y+4,3,7,I(3)?Y:A);r(u+1,y+4,1,7,V);r(u,y+7,3,1,V);
  }
  for(let a=-b;a<=b;a++){
   const q=Math.abs(a/b),v=y-Math.round(9*(1-q)**2+5*q**6);
   r(x+a,v,1,y-v+3,K);p(x+a,v,0xb16482);
   if(a%3===0)r(x+a,v+1,1,y-v,0x48305a);
   p(x+a,y+2,R);
  }
  for(let s of [-1,1]){
   const u=x+s*b;r(u,y-7,1,5,K);p(u,y-8,Y);
   l(u,y+2,u-7*s,y+7,K);r(u-2*s,y+3,1,4,K);
   if(j%2===0)lamp(u-2*s,y+9);
  }
 }
 // Vermilion gate with a braided rope, folded paper and lanterns.
 for(let u of [24,76]){
  r(u-4,51,9,62,K);r(u-3,54,7,51,R);r(u+2,54,2,50,A);
  for(let y of [61,72,99,104]){r(u-5,y,11,3,N);r(u-4,y,9,1,Y)}
 }
 for(let a=-41;a<=41;a++){
  const y=48-Math.round(6*(a/41)**6);
  r(50+a,y,1,6,K);p(50+a,y,0xf48489);
  if(Math.abs(a)<38)r(50+a,y+6,1,4,R);
  if(Math.abs(a)<26)p(50+a,73+Math.round(5*Math.cos(a/17)),Y);
 }
 r(15,67,70,5,N);r(15,67,70,3,R);r(15,67,70,1,A);
 r(45,55,11,14,Y);r(46,56,9,12,K);
 for(let i=-3;i<=3;i++){p(50+i,62+Math.abs(i),Y);p(50+i,62-Math.abs(i),Y)}
 for(let u of [34,44,56,66]){
  const y=73+Math.round(5*Math.cos((u-50)/17));
  r(u,y,1,3,W);r(u-1,y+3,2,2,W);r(u-1,y+5,1,2,W);
 }
 for(let u of [16,84]){r(u,71,1,9,K);lamp(u,82)}
 for(let i=0;i<3;i++){r(9-i*3,105+i*3,83+i*6,3,K);r(9-i*3,105+i*3,83+i*6,1,0xb45965)}
 for(let u=247;u<325;u++){
  const y=110-Math.round(10*Math.sin((u-247)/78*Math.PI));
  r(u,y,1,3,N);p(u,y,R);p(u,y-5,A);
  if(u%6===0)r(u,y-6,1,6,R);
  if(u%18===0)r(u,y+2,2,112-y,K);
 }
 for(let u of [259,294]){r(u,93,1,10,K);lamp(u,93)}
}
function blossom({pixel:p,rect:r,disk:d,line:l},I){
 for(let side of [1,-1]){
  const edge=side===1?0:383;
  for(let i=0;i<7;i++){
   const x=edge+side*(i*19),y=40-i*6;
   const root=edge+side*(i*18),base=42-i*9;
   for(let j=0;j<Math.max(1,6-i);j++)l(root,base+j,root+side*19,base-10+j,K);
   l(root,base,root+side*6,base-17,N);l(root,base,root+side*22,base-4,N);
   for(let j=0;j<19;j++){
    const u=x+side*(I(39)-11),v=y-I(35);
    if(u>311&&u<355&&v>12)continue; if(u<95&&v>32)continue;
    const c=[N,V,0xa93463,0xe76291,0xff9cb1][I(5)];
    d(u,v,3+I(5),c,1,.68);
    for(let k=0;k<7;k++){
     const a=u+I(12)-6,b=v+I(9)-4;
     r(a,b,2,1,0xff9fba);p(a,b-1,I(3)?0xff719e:W);
    }
   }
  }
 }
}
module.exports={shore,blossom};
