// An eclipsed sun between two shrine pylons. Highlights face the centre.
const ink=0x291531,stone=0x50203c,rust=0x973948,red=0xcd563c,
 gold=0xf6a03c,light=0xffdf79;
function skyline({pixel:p,rect:r,line:l,disk:d,glow:g},I){
 for(let i=0;i<120;i++){
  const a=i*Math.PI/60,h=2+I(4)+(i%10===0?5:0);
  l(192+32*Math.cos(a),42+32*Math.sin(a),192+(32+h)*Math.cos(a),42+(32+h)*Math.sin(a),light,.48);
 }
 d(192,42,30,ink);
 for(let [x,y,s] of [[103,68,38],[61,44,56],[354,63,43],[308,48,53]]){
  const dir=x<192?1:-1;
  for(let i=0;i<s;i++){
   const w=Math.floor(i*.91),j=y+i;
   r(x-w,j,w*2+1,1,i<8?0xb75439:0x8a3c4b);
   l(x,j,x+dir*w,j,i<8?light:0xde7340);
   if(i%5===3){
    r(x-w,j,2*w+1,1,stone,.29);
    for(let z=I(8)-w;z<w;z+=5+I(6))r(x+z,j,1,5,stone,.23);
   }
   if(i>10){
    r(x+I(w)*dir,j,1+I(3),1,gold,.42);
    p(x+dir*w,j,light,.75);
   }
   if(i%3===0)r(x-2,j,5,1,gold,.66);
   p(x,j,light);
  }
  g(x,y,10,light,.55);
 }
}
function ruins({pixel:p,rect:r,line:l,disk:d,glow:g},I){
 function palm(x,y,h,s){
  for(let j=0;j<h;j++)r(x+Math.round(s*3*j*j/h/h),y-j,2,1,stone);
  const u=x+s*3,v=y-h;
  for(let k=-3;k<=3;k++){
   for(let i=0;i<10;i++){
    const b=u+Math.round(i*k*.39),a=v-Math.round(Math.sin(i*.32)*4+i*(3-Math.abs(k))*.26);
    r(b,a,2,1+i%3,stone);if(i%2===0)p(b,a,red);
   }
  }
 }
 for(const [x,y,h,s] of [[13,106,17,1],[52,110,14,1],[97,116,11,-1],[330,102,13,-1],[374,106,21,-1]])palm(x,y,h,s);
 for(let x of [28,355]){
  const s=x<192?1:-1,y=s>0?18:24;
  for(let j=0;j<121-y;j++){
   const w=j<13?Math.round(j*.66):8+Math.floor((j-12)/25),v=y+j;
   r(x-w,v,2*w+1,1,j<13?rust:ink);
   l(x+s*(w-1),v,x+s*Math.max(0,w-4),v,j<13?gold:rust);
   p(x+s*w,v,j<14?light:gold);
   if(j>13&&j%9===1)r(x-w,v,2*w,1,stone,.76);
   if(j>14)p(x-s*(w-1),v,rust,.74);
  }
  for(let v of [y+13,y+16,y+35,103,107]){
   r(x-10,v,21,2,stone);r(x-10,v,21,1,gold);r(x+6*s-1,v,3,1,light);
  }
  // Winged sun disk and inset turquoise enamel.
  const a=y+25;
  for(let k of [-1,1])for(let i=0;i<7;i++){
   const u=x+k*(4+i),v=a-1-Math.floor(i*.6);
   r(u,v,1,8-i,i%2?red:gold);p(u,v,light);p(u,v+2,0x54caba);
  }
  d(x,a,4,gold);d(x,a,3,ink);d(x,a,2,0x29a69e);p(x,a-1,0xadfff3);
  r(x-5,a+12,11,64-y,stone);
  for(let v=a+15,k=0;v<100;v+=10,k++){
   const glyph=['M','O','X','T'][(k+(s<0?1:0))%4];
   if(glyph==='O'){d(x,v,3,gold);d(x,v,2,stone);p(x,v,light)}
   if(glyph==='M'){l(x-3,v-2,x,v+1,gold);l(x,v+1,x+3,v-2,gold);r(x,v,1,5,gold)}
   if(glyph==='X'){l(x-3,v-2,x+3,v+3,gold);l(x+3,v-2,x-3,v+3,gold);p(x,v,light)}
   if(glyph==='T'){r(x-3,v,7,1,gold);r(x,v,1,5,gold);d(x,v-2,1,light)}
  }
  for(let j=0;j<4;j++){
   const w=12+2*j;r(x-w,110+4*j,2*w+1,5,ink);r(x-w,110+4*j,2*w+1,1,rust);
   r(x+s*w-2,110+4*j,4,1,gold);
  }
  g(x,y,10,gold,.62);
 }
 // Broken colonnades. The road runs in front of the sandstone blocks.
 for(let [x,y] of [[65,84],[79,74],[302,75],[317,86]]){
  r(x-5,y,11,111-y,stone);
  for(let j=-4;j<5;j+=3)r(x+j,y,1,111-y,rust);
  for(let j=0;j<4;j++)r(x-8+j,y+j,17-j*2,1,j===1?gold:ink);
  for(let j=y+9;j<110;j+=8)r(x-5,j,11,1,ink);
  r(x-7,108,15,3,ink);
 }
 for(let x=214;x<343;x++){
  const y=114+Math.round(Math.max(0,235-x)*.39+Math.max(0,x-328)*.55);
  r(x,y,1,134-y,0x702743);p(x,y,red);if(!I(4))r(x,y+I(6),2,1,rust);
 }
}
module.exports={skyline,ruins};
