// Terraced limestone and orchards. The two mill axles are also animation pivots.
module.exports=function isles({pixel:p,rect:r,line:l,disk:d},I){
 const K=0x302b51,P=0x644358,R=0xa55246,A=0xeb8b44,W=0xffefbc,
 green=0x197062,leaf=0x7eb94b,light=0xe2e568;
 function tree(u,v,h){
  r(u,v-h,2,h,P);l(u,v-3,u-3,v-7,P);
  for(const [a,b,w] of [[-3,0,4],[2,-1,5],[0,-4,4]]){
   d(u+a,v-h+b,w,green);d(u+a+1,v-h+b-1,w-1,leaf);
   r(u+a,v-h+b-w,3,1,light);
   p(u+a+1,v-h+b,0xff903e);
  }
 }
 function island(x,y,s,fall){
  const top=y-3;
  for(let i=-s;i<=s;i++){
   const u=x+i,h=Math.max(3,Math.floor((s-Math.abs(i))*.68+4*Math.sin(i*.39))+I(4));
   r(u,top,1,h,K);
   for(let j=1;j<h-1;j++){
    const band=Math.floor((i+55+j*.25)/5);
    const c=j<6?0x9e664e:j<h*.59?0x784f63:0x4c4166;
    p(u,top+j,c);if(band%2)p(u,top+j,0xf9a876,.25);
    if((j+Math.floor(i/7))%6===0)p(u,top+j,K,.45);
   }
   r(u,top,1,2+I(4),green);r(u,top-1,1,1+I(2),leaf);p(u,top-1,light);
   if(I(7)===0){
    let t=3+I(11);r(u,top+2,1,t,green);
    for(let j=2;j<t;j+=3)p(u+(j%2?1:-1),top+2+j,leaf);
   }
   if(!I(4))p(u,top-2,I(2)?W:0xff6043);
  }
  if(!fall){tree(x-7,top,7);tree(x+6,top,5);return}
  for(let a of [-s+7,-s+15,s-12,s-5])tree(x+a,top,5+I(6));
  const f=x+10;
  for(let j=0;j<72;j++){
   const v=top+j,b=I(3);
   r(f,v,6,1,0x52c6e0,.87);r(f,v,2,1,0xdfffff,.91);
   p(f+4,v,0xb3ffff);if(!b)p(f+6,v,W);
   if(j>4&&I(5)===0)r(f+8,v,1,3,0xf5ffff);
  }
  for(let i=-2;i<7;i++)r(f+i,top-1,1,1+I(4),0xe7ffff);
 }
 island(119,102,19,false);island(280,96,20,false);
 island(46,80,42,true);island(330,62,35,true);
 for(let [x,y] of [[39,52],[327,34]]){
  // Timber framing, shaded plaster, red shingles and a walk-around balcony.
  for(let j=0;j<25;j++){
   const w=5+Math.floor(j/6);
   r(x-w,y+j,2*w+1,1,P);r(x-w+1,y+j,2*w-1,1,0xce8764);r(x-2,y+j,w+1,1,W);
   if(j%4===0)r(x+I(6)-3,y+j,2,1,0xd9a071);
  }
  for(let j=0;j<13;j++){
   const w=Math.floor(j*.79);
   r(x-w,y-11+j,w*2+1,1,K);
   r(x-w+1,y-11+j,w,1,0x9d3442);r(x,y-11+j,w,1,j%3?0xe45734:0xab3943);
   p(x+w,y-11+j,W);
  }
  r(x-10,y+2,21,2,P);r(x,y-15,1,5,P);r(x+1,y-15,6,2,0xf05035);
  for(const u of [x-3,x+2]){r(u,y+5,3,5,P);r(u+1,y+6,1,3,0x75cad6)}
  for(const k of [-1,1]){
   l(x+k*11,y+14,x+k*6,y+19,P);
   for(let i=0;i<4;i++)r(x+k*i*4,y+10,1,5,P);
  }
  r(x-12,y+10,25,1,R);r(x-13,y+14,27,2,K);r(x-12,y+14,25,1,A);
  d(x,y+20,3,P);r(x-3,y+20,7,5,P);r(x-2,y+20,4,5,K);p(x+1,y+22,W);
  for(let i=-20;i<=20;i++)if(Math.abs(i)>5&&Math.abs(i+x-(x===39?58:342))>4){
   p(x+i,y+23,light);if(i%2===0)r(x+i,y+22-I(2),1,3,0xd09742);
  }
 }
};
