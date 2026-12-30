// Two lakeside clearings on the 384 x 156 grid.
module.exports=function grove({pixel:p,line:l,disk:d,rect:r,glow:g},I){
 const K=0x08152a,N=0x102942,T=0x125052,J=0x198165,G=0x6fbd60,
 B=0x533042,R=0x9e5142,A=0xff993f,Y=0xffef8b,C=0x64fdda,W=0xeeffec;
 function foliage(x,y,w,c){
  for(let i=0;i<13;i++){
   const u=x+I(w*2)-w,v=y+I(10)-5,b=3+I(7);
   d(u,v,b,c,1,.65);
   for(let k=0;k<4;k++)r(u+I(b)-b/2,v+Math.floor(b*.46)+I(3),2+I(3),1,c===K?T:J,.68);
  }
 }
 function lamp(x,y){
  r(x,0,1,y,K);r(x-3,y-4,7,8,K);r(x-2,y-3,5,6,A);
  r(x-1,y-2,3,4,Y);p(x,y,W);r(x-1,y+4,3,2,R);g(x,y,13,A,.54);
 }
 // The moon sits clear of the lettering even during the leaf reveal.
 g(194,21,43,0x84fff1,.45);d(194,21,12,0xc1fff1);d(199,17,11,0x22606b);
 for(const side of [1,-1]){
  const edge=side>0?0:383;
  for(let k=0;k<6;k++){
   let x=edge+side*(96-k*16),w=2+k;
   for(let j=0;j<115;j++){
    const u=x+Math.round(4*Math.sin(j*.046+k*2));
    r(u-w,j,w*2,1,k<3?T:N);p(u+w*side,j,J,.74);
   }
   for(let i=0;i<7;i++)l(x,62+i,x+side*28,24+i,k<3?T:N);
  }
  for(let j=0;j<15;j++){
   const x=edge+side*(4+I(105)),h=12+I(48);
   r(x,0,1,h,T);for(let i=5;i<h;i+=4+I(4))r(x+(I(2)?1:-2),i,2,2,J);
  }
 }
 // Bark ribbons and a wraparound stair.
 for(let j=0;j<120;j++){
  const x=32+Math.round(5*Math.sin(j*.05)),w=15+Math.floor(Math.max(0,j-92)*.56);
  r(x-w,j,2*w,1,K);
  for(let i=-3;i<=3;i++)r(x+i*4+Math.round(2*Math.sin(j*.14+i)),j,2,1,i<1?N:B);
 }
 for(let i=0;i<11;i++){
  const x=17+Math.round(30*Math.sin(i*.29)),y=111-i*3;
  r(x+2,y,3,6,N);r(x+17,y,3,6,B);
  r(x,y,24,3,K);r(x,y,23,1,R);r(x+2,y,6,1,A);
 }
 r(22,55,48,25,K);
 for(let j=56;j<79;j+=3)r(23,j,46,2,B);
 for(const x of [30,61]){
  d(x,65,6,K);d(x,65,5,A);d(x,65,3,Y);
  r(x,60,1,11,B);r(x-5,65,11,1,B);g(x,65,13,A,.42);
 }
 d(46,68,7,K);r(39,68,15,12,K);d(46,68,5,A);r(41,68,11,11,A);r(43,68,7,11,Y);
 r(46,64,1,14,R);r(41,69,11,1,R);
 for(let i=-32;i<=32;i++){
  const a=Math.abs(i),v=30+Math.floor(26*Math.sqrt(a/32));
  r(46+i,v,1,60-v,K);
  for(let y=v+1;y<58;y++)p(46+i,y,((y+32-v)%5===0)?B:i<0?R:0xc86037);
  r(46+i,v,1,2,G);p(46+i,57,A);
 }
 r(57,32,6,16,B);r(56,31,8,3,K);r(61,34,1,12,R);
 for(let u=15;u<=79;u+=6)r(u,73,2,8,K);
 r(14,73,25,1,R);r(54,73,25,1,R);r(12,79,68,4,K);r(12,79,68,1,A);
 for(let j=0;j<5;j++)l(20,82+j,33,97+j,B);
 lamp(81,61);lamp(282,28);lamp(366,48);
 for(let x=0;x<384;x+=17){
  if(x>148&&x<238)continue;
  const y=7+Math.floor(20*(Math.abs(x-192)/192)**3);
  foliage(x,y,13,T);foliage(x,y-10,12,K);
 }
 for(let x=0;x<384;x++){
  if(x>92&&x<285)continue;
  const u=x<100?x:383-x,v=108+Math.floor(8*(u/96)**3+2*Math.sin(u*.17));
  r(x,v,1,17+I(3),K);r(x,v,1,2+I(4),T);p(x,v,J);
  if(!I(3))r(x,v-I(4),1,3,G);
 }
 // A stag standing in profile. Far legs are shaded by the body.
 g(328,83,42,C,.34);
 const shape=(c,pts,w=1)=>{for(let j=1;j<pts.length;j++)for(let i=0;i<w;i++)l(pts[j-1][0]+i,pts[j-1][1],pts[j][0]+i,pts[j][1],c)};
 const ice=0x86cfd3;
 shape(ice,[[326,86],[330,98],[327,109]],2);
 shape(ice,[[342,86],[338,97],[342,108]],2);
 shape(W,[[321,86],[323,96],[321,109]],2);
 shape(W,[[344,85],[349,95],[347,108]],2);
 d(334,83,16,ice,1,.47);d(335,81,15,W,1,.43);
 d(345,83,6,W);shape(W,[[346,79],[354,74],[352,80]],2);
 for(let i=0;i<10;i++)l(317+i,65,320+i,85,i<3?ice:W);
 d(318,64,6,W,1,.82);shape(W,[[316,63],[309,68],[317,68]],3);
 r(310,66,7,3,W);r(307,67,3,2,N);r(315,63,2,2,K);
 shape(W,[[320,61],[329,57],[324,63],[320,64]],2);
 for(let s of [-1,1]){
  const x=319+s*2;
  shape(Y,[[x,60],[x+s*5,53],[x+s*13,48],[x+s*16,40],[x+s*15,35]],2);
  shape(Y,[[x+s*6,53],[x+s*7,43],[x+s*4,39]]);
  shape(Y,[[x+s*14,46],[x+s*21,43],[x+s*23,38]]);
  for(let [u,v] of [[15,35],[4,39],[23,38]]){
   d(x+s*u,v,1,W);g(x+s*u,v,7,Y,.72);
  }
 }
 for(let i=0;i<6;i++)r(328+3*i,80+i%2*3,2,2,ice);
 for(let i=0;i<11;i++){
  let x=84+I(220),y=116+I(16);
  if(Math.abs(x-192)<35)continue;
  d(x,y,6,T,1,.29);r(x-4,y-1,6,1,J);
  if(i%2){r(x-2,y-3,5,2,0xff83ac);r(x,y-5,1,4,Y)}
 }
};
