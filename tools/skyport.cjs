// Mooring quay and beacon, seen against the evening cloud bank.
module.exports=function skyport({pixel:p,line:l,rect:r,disk:d,glow:g}){
 const K=0x211c47,B=0x473062,M=0x80446a,R=0xc65b58,
 A=0xff995e,Y=0xffdb86,W=0xfffbd6,T=0x4485a5;
 function quay(x,y,w){
  for(let j=x;j<x+w;j+=14){
   r(j,y,4,145-y,K);r(j+3,y,1,140-y,M);
   if(j+14<x+w){
    for(let i=0;i<2;i++){l(j+2,y+3+i,j+15,y+16+i,B);l(j+2,y+16+i,j+15,y+3+i,K)}
   }
   r(j,y-8,2,9,K);p(j,y-9,Y);
  }
  r(x,y-6,w,1,B);r(x-2,y,w+4,5,K);r(x-2,y,w+4,1,A);
  for(let j=x;j<x+w;j+=5)r(j,y+1,4,1,M);
 }
 quay(2,108,85);quay(300,106,84);
 for(let [x,y] of [[16,101],[25,101],[21,94],[68,101],[310,99],[369,99]]){
  r(x,y,9,7,K);r(x+1,y+1,7,5,M);l(x+1,y+1,x+7,y+5,R);l(x+1,y+5,x+7,y+1,R);r(x,y,9,1,A);
 }
 // Tethered silk envelope, alternating curved panels and brass bands.
 for(let i=-18;i<=25;i++){
  const y=61+i,w=i<4?Math.round(Math.sqrt(18*18-Math.min(324,i*i))):Math.round(18-(i-4)*.61);
  for(let j=-w;j<=w;j++){
   const a=j/(w||1),u=44+j;
   const c=Math.abs(a)<.26||Math.abs(a)>.72?(a<0?R:0xed7954):(a<0?0xe5a268:Y);
   p(u,y,Math.abs(j)===w?B:c);
   if(i===4||i===7||i===20)p(u,y,B);
   if(i===5||i===6)p(u,y,j%4?A:W);
   if(j===w-1)p(u,y,W);
  }
 }
 r(40,42,9,2,B);r(43,39,2,4,K);r(45,39,9,2,R);r(50,40,6,2,A);
 r(38,85,13,3,K);r(40,86,9,1,A);
 for(let s of [-1,1]){
  l(44+5*s,87,44+4*s,95,K);
  l(44+12*s,74,44+28*s,107,B);
 }
 r(38,95,13,8,K);r(39,96,11,5,M);r(38,95,13,1,A);
 for(let x of [40,44,48])r(x,96,1,5,R);
 r(42,91,5,4,A);r(43,89,3,5,W);g(44,91,11,A,.67);
 // Copper cupola, glazed lantern and striped masonry.
 for(let i=0;i<42;i++){
  const w=7+Math.floor(i/8),y=64+i;
  r(343-w,y,2*w+1,1,K);r(344-w,y,w,1,i%18<9?R:0xffbc8a);
  r(344,y,w-1,1,i%18<9?B:M);p(344-w,y,Y);
  if(i%5===0)r(344-w,y,2*w-1,1,B,.32);
 }
 for(let y of [71,85,99]){
  d(343,y,3,K);r(340,y,7,5,K);r(342,y-1,2,5,Y);p(342,y,W);
 }
 r(331,61,25,4,K);r(331,62,25,1,A);
 for(let u=331;u<=355;u+=4)r(u,57,1,5,K);
 r(331,57,25,1,B);r(335,46,17,14,K);r(337,48,13,11,A);
 r(340,48,7,11,W);
 for(let x of [338,347])r(x,47,1,13,B);
 for(let i=0;i<10;i++){
  const w=Math.round(Math.sqrt(100-(10-i)**2));
  r(343-w,36+i,2*w+1,1,K);r(344-w,36+i,w,1,T);p(343-w,36+i,Y);
 }
 r(332,46,23,2,K);r(332,46,23,1,A);r(343,31,1,6,K);d(343,35,2,B);p(343,33,Y);
 g(343,53,23,Y,.85);
 for(const s of [-1,1])for(let i=0;i<=36;i++){
  const x=343+s*i,y=65+Math.round(35*Math.sin(i*Math.PI/72));
  p(x,y,B);if(i%6===0&&i>10&&i<36){r(x,y,1,3,K);d(x,y+3,1,Y)}
 }
};
