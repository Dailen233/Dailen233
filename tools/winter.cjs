// Two inhabited shores of the frozen lake.
module.exports=function winter({rect:r,line:l,pixel:p,disk:d,glow:g},I){
 const K=0x10152f,B=0x283461,M=0x485d9a,S=0x87a9e8,L=0xbde4ff,W=0xf1fcff,
 wood=0x583048,R=0x9b524a,A=0xff9a43,Y=0xffe294;
 function fir(x,y,h){
  r(x-1,y-h,3,h,K);
  for(let j=1;j<=7;j++){
   let v=y-h+Math.round(j*h/9),w=2+Math.floor(h*j/29);
   for(let k=-w;k<=w;k++){
    const a=v+Math.floor(Math.abs(k)*.75)+I(2);
    r(x+k,a,1,3+I(4),K);
    if(I(6))r(x+k,a,1,1+I(2),k<0?M:S);
    if(k>0&&I(3))p(x+k,a,L);
   }
  }
 }
 for(let [x,h] of [[5,58],[24,72],[42,54],[76,48],[91,31],[294,26],[321,37],[349,55],[366,69],[383,58]])fir(x,114,h);
 const drift=[];
 for(let x=0;x<384;x++){
  let u=Math.abs(x-192),y=Math.round(120+6*Math.sin(x*.043)+3*Math.cos(x*.097));
  if(u>96)y=Math.min(y,109+Math.round(3*Math.cos(x*.09)));
  drift[x]=y;
  r(x,y,1,156-y,M);r(x,y,1,6+I(4),S);r(x,y,1,2,L);
  if(!I(4))r(x,y+I(6),2+I(5),1,W,.56);
 }
 function pane(x,y){
  r(x-4,y-5,9,11,K);r(x-3,y-4,7,8,A);r(x-2,y-3,5,6,Y);
  r(x,y-4,1,8,wood);r(x-3,y-1,7,1,wood);r(x-4,y+4,9,1,L);
  g(x,y,14,0xff7521,.57);
 }
 // Log walls, gable boards, snow overhang and glazed porch.
 r(31,88,52,25,K);
 for(let y=90;y<111;y+=3){
  r(31,y,51,2,wood);r(32,y,25,1,R);r(58,y,24,1,0x73404b);
  for(let x of [31,56,81])r(x,y,3,2,0x372137);
 }
 for(let j=0;j<19;j++){
  r(44-j,73+j,2*j+1,1,j%3?wood:K);
  r(44+j,73+j,26,1,B);
  if(j%4===0)r(44+j,73+j,26,1,M);
  if(j<6)r(44+j,72+j,27,1,j<3?W:S);
  r(40-j,71+j,6,1,W);r(45+j,71+j,5,1,L);
  r(41-j,73+j,4,1,S);
 }
 r(60,89,29,3,K);r(60,88,28,2,L);
 for(let x=61;x<88;x+=3)r(x,90,1,I(5),L);
 r(66,67,6,14,wood);r(66,68,2,13,R);r(65,66,8,3,K);r(65,65,8,1,W);
 d(44,84,4,K);d(44,84,3,A);p(44,84,W);g(44,84,10,A,.55);
 pane(37,100);pane(52,100);pane(74,100);
 r(60,95,8,16,K);r(61,96,5,14,R);r(62,97,3,5,Y);p(65,105,Y);
 for(let i=0;i<3;i++){r(57-i,110+i*2,14+i*2,2,B);r(57-i,110+i*2,14+i*2,1,L)}
 g(64,113,21,A,.5,.4);
 // A slit dome, equatorial telescope, brass bands and circular gallery.
 d(331,86,21,K);d(331,86,20,M);
 for(let j=-19;j<=19;j++){
  let h=Math.floor(Math.sqrt(400-j*j));
  r(331+j,86-h,1,h,j<-7?S:j<0?B:j<10?M:B);
  r(331+j,86-h,1,2,j<0?W:L);
  if(j%7===0)r(331+j,88-h,1,h,K,.48);
 }
 r(326,67,7,20,K);
 for(let i=0;i<26;i++){
  let x=329-i,y=79-Math.round(i*.71);
  r(x,y-4,1,10,K);r(x,y-3,1,6,i%10<2?A:B);p(x,y-3,L);
 }
 l(301,65,308,54,K);l(300,65,307,54,Y);l(299,64,306,53,L);
 r(312,87,39,25,K);r(315,91,33,18,B);
 for(let x=310;x<354;x+=5)r(x,82,1,7,K);
 r(309,82,45,1,W);r(307,88,49,4,K);r(307,88,49,1,S);
 for(let x of [320,331,342])pane(x,100);
 r(308,109,47,4,K);r(307,109,49,2,L);
 fir(12,119,46);fir(362,120,40);fir(377,118,50);
 // Wind-sculpted snow and a winding trail back to the cabin.
 for(let j=0;j<22;j++){
  let x=69+j*5,y=Math.max(drift[x]+3,117+Math.round(j*.58+Math.sin(j*.42)*3))+(j%2?1:-1);
  r(x,y,3,2,B);r(x,y+2,3,1,S);
 }
 // Parked sleigh with a folded red blanket.
 r(252,130,32,1,K);l(252,130,249,127,K);r(249,126,2,2,L);
 for(let x of [257,277])r(x,126,2,4,K);
 r(254,124,28,3,wood);r(254,124,28,1,A);r(280,119,2,7,wood);
 r(261,121,14,4,0xa52e46);r(264,121,2,4,Y);r(260,120,14,1,W);
 for(let x of [84,99,114,272,287,302]){
  let y=x<192?116:119;
  r(x,y-6,2,12,K);r(x-1,y-7,4,2,W);
  if(x!==114&&x!==302){r(x,y-3,16,2,B);r(x,y-4,16,1,L)}
 }
};
