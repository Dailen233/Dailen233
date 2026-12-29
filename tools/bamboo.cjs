// Painted before the lake reflection. Keep both shorelines outside the title.
const ink=0x102b33,jade=0x28605a,bronze=0xc47646,cream=0xffe5a2;
function shore({rect:r,pixel:p,disk:d,line:l,glow:g},I){
 // Limestone lip and a split ribbon of falling water.
 for(let i=0;i<49;i++){
  const x=302+i,y=72-Math.floor(Math.sin(i*.087)*14)-Math.floor(i*.36)+I(3);
  r(x,y,1,108-y,0x315959);
  r(x,y,1,3+I(19),0x517570);
  r(x,y,1,1+I(4),0x799177);
  if(i%4===0)r(x,y+3,1,12+I(15),ink,.46);
 }
 for(let i=0;i<11;i++){
  const x=311+i,y=54+I(4);
  r(x,y,1,106-y,i===4||i===8?0x759e93:0xb0c9b1);
  r(x,y,1,5+I(32),0xfff4d7,.7);
  d(x,105+I(3),3+I(4),0xd9dfbf,.56,.48);
 }
 for(let [x,y] of [[333,60],[310,60],[75,100],[52,102]]){
  l(x,y,x-3,y-8,ink);l(x-3,y-8,x+2,y-16,ink);
  for(let k=0;k<6;k++){
   const u=x-8+I(16),v=y-10-I(7);
   l(x-2,y-8,u,v,ink);d(u,v,4+I(4),jade,1,.42);r(u-3,v-2,6,1,0x779379);
  }
 }
 // Lakeside pavilion with swept tile ridges, brackets and a lattice balustrade.
 r(29,101,54,3,ink);r(34,100,48,1,0xc3966c);
 for(let u of [39,47,52,70,76,81])r(u,103,2,7,ink);
 for(let u of [46,52,70,76]){
  r(u,78,3,22,ink);r(u+1,81,1,18,0x934833);
  r(u-2,81,7,2,ink);r(u-1,83,5,1,bronze);
 }
 for(let u=42;u<82;u+=3)if(u<56||u>65)r(u,94,1,6,ink);
 for(let u of [42,66]){r(u,94,15,1,ink);r(u,97,15,1,ink)}
 for(let j=-23;j<=23;j++){
  const a=Math.abs(j),x=62+j;
  const top=65+Math.round(13*(1-Math.exp(-a/7)))-Math.max(0,a-18);
  const edge=81-Math.round(a*a*.012);
  r(x,top,1,edge-top+1,ink);r(x,top+1,1,edge-top-2,j%3?0x244650:0x416867);
  p(x,top,0x789688);p(x,edge-1,bronze);
 }
 r(62,58,1,9,ink);d(62,62,2,ink);p(62,60,cream);
 for(let x of [43,80]){
  r(x,77,1,16,ink);r(x-2,82,5,1,bronze);
  d(x,86,3,0xaf241f,1,1.4);r(x-1,83,3,7,0xff672a);r(x,84,1,5,cream);
  r(x-2,90,5,1,ink);r(x,91,1,3,0xab3726);g(x,86,12,0xff8433,.54);
 }
 for(let j=0;j<4;j++)r(82+j*3,102+j*2,5,2,ink);
}
function grove({rect:r,pixel:p,line:l},I){
 // Segmented culms with curved, tapering lanceolate leaves.
 for(const [x,dx,w,c,lit] of [[9,.16,3,0x527d70,0x95ae81],[38,-.14,3,jade,0x608774],[338,.16,3,0x416b61,0x89a17a],[376,-.21,4,jade,0x80a173],[4,.12,6,ink,0x396563],[30,-.2,5,0x0a2330,0x315856],[357,.16,6,0x0a2330,0x386266],[384,-.26,5,ink,0x376362]]){
  const side=x<192?1:-1;
  for(let y=0;y<142;y++){
   const u=Math.round(x+dx*y);
   r(u,y,w,1,c);p(u+1,y,lit,.66);p(u+w-1,y,lit,.32);
   if((y+x)%29===0){r(u-1,y,w+2,2,c);r(u,y,w,1,lit);p(u+w,y-1,c)}
  }
  for(let y=29-x%29;y<134;y+=29){
   const u=Math.round(x+y*dx),s=I(4)?side:-side;
   const span=Math.min(13+I(29),y>48?Math.max(8,(side>0?25-u:u-337)):45);
   for(let j=1;j<=5;j++){
    const a=u+s*span*j/5,b=y-3*j+Math.floor(j*j*.22);
    l(u,y,a,b,c);
    for(let k=0;k<2;k++){
     const len=y>48?6+I(6):8+I(11),slope=k?-.8+I(4)*.18:.5+I(5)*.18;
     for(let n=0;n<len;n++){
      const t=n/len,h=Math.sin(t*Math.PI),v=b+n*slope-h*3;
      l(a+n*s,v,a+n*s,v+h*2.3,c);
      if(n>2&&n<len*.65)p(a+n*s,v+1,lit,.39);
     }
    }
   }
  }
 }
}
module.exports={shore,grove};
