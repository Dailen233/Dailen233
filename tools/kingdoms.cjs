// Two courts on the same lake. The inner piers mark the limits of each realm.
module.exports=function kingdoms({pixel:p,rect:r,line:l,disk:d,glow:g},int){
 for(const east of [false,true]){
  const [x,s,ink,wall,face,tile,rim,jewel]=east?
   [337,-1,0x210f2c,0x45203e,0x813550,0xb54844,0xffb258,0xff7548]:
   [47,1,0x0c1231,0x192956,0x34518a,0x2776ad,0x8fdfff,0x45e7ff];
  const fire=0xffcf74,white=0xfff7cb;
  function lamp(u,y){
   r(u-1,y-1,3,4,ink);r(u,y,1,2,white);g(u,y,6,fire,.66);
  }
  // Distant rooftops, then the keep and its outlying turrets.
  for(let a=-43;a<44;a+=5){
   let u=x+a,y=59+int(15)-Math.floor((44-Math.abs(a))*.3);
   r(u-3,y,7,36,face);for(let i=0;i<4;i++)r(u-i,y-10+i*3,2*i+1,11-i*3,face);
   for(let j=0;j<4;j++)r(u+int(3)-1,y+j*5,1,2,int(3)?wall:fire);
  }
  function tower(u,y,w,main=false){
   r(u-w,y,2*w+1,90-y,ink);r(u-w+1,y,2*w-1,88-y,wall);
   r(u+(s>0?w-3:1-w),y,3,87-y,face);
   for(let j=y+2;j<84;j+=9){
    r(u-w,j,2*w+1,2,ink);r(u-w,j,2*w+1,1,face);
    for(let a=2-w;a<w;a+=3){
     r(u+a,j+3,1,4,ink);
     if(int(4))r(u+a,j+3,1,2+int(2),int(3)?fire:jewel);
    }
   }
   const h=main?21:w*3;
   for(let i=0;i<h;i++){
    const t=i/h,b=Math.floor((w+2)*(east?Math.sqrt(1-(1-t)**2):t**1.32));
    const v=y-h+i;
    r(u-b,v,2*b+1,1,ink);r(u-b*s,v,1,1,wall);
    l(u,v,u+b*s,v,i%4===2?face:tile);p(u+s*b,v,rim);
    if(east&&b>3)p(u-s*Math.floor(b*.55),v,fire,.72);
   }
   r(u-w-2,y,2*w+5,2,ink);r(u-w-1,y,2*w+3,1,rim);
   if(east)for(let i=-w;i<=w;i+=3)r(u+i,y-3,2,3,face);
   r(u,y-h-5,1,6,ink);p(u,y-h-5,fire);
   if(main){
    r(u,13,1,y-h-12,ink);
    d(u,y+10,7,ink);d(u,y+10,6,rim);d(u,y+10,5,wall);
    for(let k=0;k<8;k++){
     let a=k*Math.PI/4;
     l(u+2*Math.cos(a),y+10+2*Math.sin(a),u+4*Math.cos(a),y+10+4*Math.sin(a),k%2?fire:jewel);
    }
    d(u,y+10,1,white);g(u,y+10,12,jewel,.45);
   }
  }
  tower(x,40,9,true);tower(x-16*s,52,5);tower(x+16*s,56,5);
  // Curtain wall, gatehouse and vertical silk standards.
  r(x-31,74,63,22,ink);r(x-31,76,63,9,wall);
  for(let a=-30;a<=30;a+=4){
   r(x+a,71,2,4,ink);r(x+a,71,2,1,face);lamp(x+a,79);
  }
  for(let k of [-1,1]){
   tower(x+k*28,66,5);
   const u=x+k*12;
   r(u-3,69,7,16,ink);r(u-2,70,5,13,tile);d(u,76,2,rim);p(u,76,white);
   for(let i=0;i<3;i++)r(u-i,85-i,2*i+1,1,tile);
  }
  for(let j=8;j>0;j--){
   const c=[ink,fire,tile,ink,face,wall,rim,ink][j-1];
   d(x,81,j,c);r(x-j,81,j*2+1,10,c);
  }
  for(let a=-2;a<=2;a+=2)r(x+a,79,1,9,ink);
  for(let a=-46;a<47;a++){
   let y=87+Math.floor(Math.max(0,Math.abs(a)-29)*.97)+int(3);
   r(x+a,y,1,117-y,ink);
   if(int(3))r(x+a,y,1,2+int(14),wall);
   if(int(4)===0)r(x+a,y,1,1+int(5),face);
  }
  // Arched causeway with broken reflections.
  for(let i=0;i<4;i++){
   const u=x+s*i*16;
   for(let j=0;j<16;j++){
    const a=u+s*j,b=103+Math.floor(10-Math.sqrt(Math.max(0,49-(j-8)**2))*1.25);
    r(a,98,1,b-98,ink);r(a,99,1,2,face);p(a,b-2,face);
    if(j%4===0)r(a,96,1,3,ink);
   }
   r(u,93,1,6,ink);lamp(u,93);
   for(let j=0;j<6;j++)r(u-4+int(5),114+j*2,2+int(6),1,fire,.52-j*.07);
  }
  const end=x+s*64;
  r(end-3,97,7,16,ink);r(end-4,99,9,1,face);r(end,92,1,7,ink);lamp(end,93);
 }
};
