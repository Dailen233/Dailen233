// The track stays at y=108 so all wheels share the same contact line.
module.exports=function depot({pixel:p,rect:r,disk:d,line:l,glow:g},I){
 const K=0x1c142c,N=0x422039,B=0x743043,R=0xbd4935,A=0xf69041,Y=0xffdf87;
 // Steel trestles and riveted bearing plates.
 for(let x=-10;x<390;x+=33){
  for(let i=0;i<2;i++){
   l(x,113+i,x+33,139+i,K);l(x+33,113+i,x,139+i,K);
   l(x+i,111,x+i-4,152,K);l(x+i+5,111,x+i+9,152,K);
  }
  r(x-2,112,10,5,K);r(x-1,113,7,1,B);p(x,114,A);p(x+5,114,A);
 }
 // Telegraph lines in the valley.
 for(let x=0;x<384;x++){
  const h=79+Math.floor(5*Math.sin((x%64)*Math.PI/64));
  p(x,h,N);p(x,h+3,N);
  if(x%64===0){r(x,76,2,32,N);r(x-4,77,10,2,N);p(x-3,76,Y)}
 }
 // Cedar water tank with hoops, depth gauge, ladder and delivery pipe.
 for(let x of [14,37]){
  r(x-2,66,5,42,K);r(x-1,66,1,41,B);
 }
 for(let y of [70,87]){
  l(14,y,38,y+17,K);l(38,y,14,y+17,K);
 }
 r(8,66,36,4,K);r(9,66,35,1,A);
 for(let i=-14;i<=14;i++){
  const x=26+i,v=Math.floor(2*(i/14)**2);
  r(x,39-v,1,27,i%4===0?N:i<-4?B:i<7?R:A);
  for(let y of [40,48,61,65]){r(x,y-v,1,2,K);p(x,y-v,i>4?Y:B)}
  r(x,29+Math.floor(Math.abs(i)*.54),1,10-Math.floor(Math.abs(i)*.54),i<0?K:N);
 }
 r(9,37,35,2,K);r(26,26,1,5,K);p(26,26,Y);
 r(12,43,1,36,K);r(7,43,1,36,K);for(let y=44;y<80;y+=4)r(7,y,6,1,K);
 r(39,56,19,4,K);r(41,56,15,1,Y);r(55,57,4,12,K);r(54,67,6,3,B);
 d(26,55,6,N);d(26,55,5,Y);d(26,55,4,B);l(24,55,28,55,Y);r(26,53,1,5,Y);
 // Signal box with a projecting bay and a small station clock.
 r(312,56,65,50,K);r(313,58,62,38,N);
 for(let y=59;y<98;y+=4)r(313,y,61,1,B);
 for(let i=0;i<16;i++){
  r(320-i,40+i,49+2*i,1,K);r(321-i,40+i,46+2*i,1,i%4?B:N);
  p(320-i,40+i,Y);
 }
 r(303,55,79,4,K);r(305,55,75,1,A);r(357,33,6,16,N);r(356,32,8,3,K);
 for(let x of [316,326,352,362]){
  r(x,61,9,13,K);r(x+1,62,7,10,A);r(x+2,62,5,8,Y);
  r(x+4,62,1,11,B);r(x,66,9,1,B);g(x+4,67,8,A,.46);
 }
 r(335,46,16,30,K);
 for(let i=0;i<=12;i++)r(343-i,35+i,2*i+1,1,i%3?R:N);
 d(343,55,9,N);d(343,55,8,A);d(343,55,7,K);d(343,55,6,Y);
 l(343,55,340,52,N);l(343,55,347,53,N);
 r(304,74,78,5,K);r(305,74,75,1,Y);
 for(let x=308;x<380;x+=16){
  r(x,79,2,28,K);l(x,86,x+6,79,K);r(x+7,81,4,6,A);r(x+8,81,2,5,Y);g(x+8,84,10,A,.45);
 }
 r(0,108,384,5,K);r(0,108,384,1,Y);r(0,118,384,2,K);
 for(let x=0;x<384;x+=5){r(x,106,3,2,K);p(x,111,R)}
};
