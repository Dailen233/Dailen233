// Both banks are painted before the lake samples its reflection.
module.exports=function banks({pixel:p,rect:r,line:l,disk:d,glow:g},I,gem){
 const K=0x080e28,N=0x151735,B=0x303563,S=0x497197,
 T=0x51cde0,W=0xbcfcff,A=0xd07f46,Y=0xffda80;
 for(const [x,h,w,k,col] of [[4,93,14,13,0],[25,64,11,4,1],[82,43,6,-9,2],[88,26,6,8,0],[304,40,6,8,1],[374,92,13,2,1],[363,68,10,6,0],[354,50,6,11,2]]){
  gem(x,111,h,w,k,1,col);
 }
 for(const [x,h,w,k,c] of [[2,54,9,10,1],[25,37,8,7,2],[42,21,6,7,0],[72,29,5,-8,1],[85,15,4,4,0],[295,22,5,4,2],[307,32,7,8,0],[331,18,5,6,1],[369,37,8,-10,2],[382,56,7,-4,0]])gem(x,-2,h,w,k,-1,c);
 function rock(x,y,w){
  for(let i=0;i<w;i++){
   const u=x+i,v=y+Math.floor(Math.abs(i-w*.5)*.22);
   r(u,v,1,111-v,K);r(u,v,1,2+I(5),i<w*.38?B:N);
   p(u,v,i<w*.5?S:B);if(!I(6))p(u,v+1,T);
  }
 }
 for(let x=0;x<384;x+=8)if(x<82||x>301)rock(x,97+I(9),13);
 // The old lift: timbers, metal straps, wheel and a lantern beside the track.
 for(let x of [27,58]){
  r(x-3,39,7,62,K);r(x-1,40,2,58,0x55334a);r(x+2,40,1,59,S);
  for(let y of [46,69,91]){r(x-4,y,9,4,K);r(x-4,y,9,1,S);p(x,y+2,A)}
 }
 for(let i=0;i<3;i++){
  l(27,59+i,44,40+i,K);l(58,59+i,41,40+i,K);
  l(58,62+i,79,42+i,K);
 }
 for(let y of [64,86]){
  l(28,y,57,y-20,N);l(28,y-20,57,y,N);
  r(25,y,36,2,K);r(25,y,36,1,B);
 }
 r(17,38,66,5,K);r(18,38,64,1,S);r(18,40,63,1,0x6b4048);
 for(let a of [12,11,9,8])d(43,37,a,a%2?0x9c5143:K);
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  l(43,37,43+10*Math.cos(a),37+10*Math.sin(a),A);
 }
 d(43,37,4,K);d(43,37,2,Y);p(43,37,W);
 l(43,25,76,36,K);l(43,26,76,37,A);d(76,39,4,K);d(76,39,2,A);
 r(76,41,1,13,K);r(71,53,11,2,K);r(72,55,9,10,K);
 r(73,55,7,8,0xef6936);r(75,55,3,8,Y);r(76,56,1,6,0xfffee0);
 r(72,59,9,1,A);g(76,59,23,0xff833e,.74);
 for(let x=5;x<84;x+=11){r(x,94,3,17,K);l(x,105,x+10,95,K)}
 r(0,92,88,5,K);r(0,92,88,1,S);r(0,95,88,1,0x6a4451);
 for(let x of [34,49]){d(x,89,3,K);d(x,89,1,A)}
 for(let x=32;x<54;x+=5)gem(x,81,6+I(7),3,I(7)-3,1,I(3));
 for(let j=0;j<9;j++){const w=14-Math.floor(j/2);r(42-w,78+j,w*2,1,K);r(43-w,78+j,w*2-3,1,j%4?B:S)}
 for(let x of [35,48]){r(x,78,2,9,N);p(x,80,Y)}
 // Split stone socket on the eastern shore.
 for(let k=0;k<5;k++){
  const w=13+k*3,y=83+k*5;
  r(332-w,y,w*2+1,6,K);r(332-w,y,w*2+1,1,S);r(332-w+2,y+1,w*2-3,2,B);
  r(332-w+4,y,3,1,T);r(332+w-6,y,3,1,T);
 }
 for(let side of [-1,1]){
  for(let j=0;j<20;j++){
   const u=332+side*(17-Math.floor(j*j/31)),y=64+j;
   r(u-3,y,7,1,K);r(u-1,y,3,1,B);p(u-side*3,y,T);p(u+side,y,S);
  }
  const x=332+17*side;d(x,64,4,K);d(x,64,2,T);p(x,64,W);
 }
 g(332,64,30,0x47fcff,.48);
 for(let [x,y] of [[11,95],[19,100],[303,105],[369,105],[378,109]])gem(x,y,17+I(14),5,I(11)-5,1,I(3));
};
