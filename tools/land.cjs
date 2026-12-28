// Hand-built pixel landscapes. Only Node built-ins are used.
const {deflateSync}=require('node:zlib');
const u32=n=>{const b=Buffer.alloc(4);b.writeUInt32BE(n>>>0);return b};
function chunk(name,data){
 const bytes=Buffer.concat([Buffer.from(name),data]);let crc=-1;
 for(let c of bytes){crc^=c;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
 return Buffer.concat([u32(data.length),bytes,u32(~crc)]);
}
const clamp=n=>Math.min(1,Math.max(0,n)),round=Math.round;
function mix(a,b,t){
 t=clamp(t);
 return ((round((a>>16)*(1-t)+(b>>16)*t)<<16)|
 (round((a>>8&255)*(1-t)+(b>>8&255)*t)<<8)|round((a&255)*(1-t)+(b&255)*t));
}
function gradient(colors,v){
 const p=clamp(v)*(colors.length-1),i=Math.floor(p);return mix(colors[i],colors[Math.min(i+1,colors.length-1)],p-i);
}
let seed=42;
function rnd(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
const int=n=>Math.floor(rnd()*n),pick=a=>a[int(a.length)];
function canvas(w,h){
 const data=new Uint32Array(w*h);
 function pixel(x,y,c,a=1){
   x=round(x); y=round(y);
   if(x<0||x>=w||y<0||y>=h)return;
   const i=y*w+x;
   data[i]=a===1?c:mix(data[i],c,a);
 }
 const get=(x,y)=>data[round(y)*w+round(x)];
 function rect(x,y,b,d,c,a){for(let j=0;j<d;j++)for(let i=0;i<b;i++)pixel(x+i,y+j,c,a)}
 function line(x,y,x2,y2,c,a){
   let n=Math.ceil(Math.max(Math.abs(x2-x),Math.abs(y2-y),1));
   for(let i=0;i<=n;i++)pixel(x+i/n*(x2-x),y+i/n*(y2-y),c,a);
 }
 function disk(x,y,r,c,a=1,ratio=1){
   for(let j=-Math.floor(r*ratio);j<=r*ratio;j++){
     const s=Math.floor(Math.sqrt(r*r-(j/ratio)**2));
     rect(x-s,y+j,s*2+1,1,c,a);
   }
 }
 function glow(x,y,r,c,power=.6,ratio=1){
  for(let i=Math.max(0,x-r);i<=Math.min(w-1,x+r);i++)for(let j=Math.max(0,y-r*ratio);j<=Math.min(h-1,y+r*ratio);j++){
   const t=Math.hypot(i-x,(j-y)/ratio)/r;
   if(t<1)pixel(i,j,c,power*(1-t)**2);
  }
 }
 function png(compact=false){
  if(compact){
   const {table,bytes}=require("./palette.cjs")(data,w,h);
   return Buffer.concat([Buffer.from("89504e470d0a1a0a","hex"),chunk("IHDR",Buffer.concat([u32(w),u32(h),Buffer.from([8,3,0,0,0])])),chunk("PLTE",table),chunk("IDAT",deflateSync(bytes,{level:9})),chunk("IEND",Buffer.alloc(0))]);
  }
  const bytes=Buffer.alloc(h*(w*3+1));let k=0;
  for(let y=0;y<h;y++){
   k++;
   for(let x=0;x<w;x++){
    let c=data[y*w+x];bytes[k++]=c>>>16;bytes[k++]=c>>>8;bytes[k++]=c;
   }
  }
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([u32(w),u32(h),Buffer.from([8,2,0,0,0])])),chunk('IDAT',deflateSync(bytes,{level:9})),chunk('IEND',Buffer.alloc(0))]);
 }
 return {pixel,rect,line,disk,glow,png,get};
}
const W=384,H=156,night=0x070e20;
function landscape(id){
 seed=713+id*914;
 const ground=[],ctx=canvas(W,H); const {pixel:p,rect:r,line:l,disk:d,glow:g,png,get}=ctx;
 const castle=id===0,woods=id===1,snow=id===2,fire=id===3;
 const palettes=[
 [0x100e31,0x2e2159,0x79407e,0xf66970,0xffb56a],
 [0x061635,0x103f54,0x107676,0x35b194,0xffed91],
 [0x0b1237,0x203484,0x4746a5,0x946cc4,0xffacab],
 [0x1c0d2f,0x501739,0xa82741,0xfc5425,0xffc555]];
 const ice=[0x071435,0x1b306e,0x3061a7,0x37bfe3,0xb3ffff];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const t=(y+2*Math.sin(x*.035))/111;
  const c=gradient(palettes[id],t);
  p(x,y,castle?mix(gradient(ice,t),c,clamp(.5+(x-192)/95)):c);
 }
 function moon(x,y,s,c){
  g(x,y,s*4,c,.44);d(x,y,s,c);
  for(let i=0;i<10;i++){
   const a=int(s)-s*.5,b=int(s)-s*.6;d(x+a,y+b,int(3),0xef9faf,.18);
  }
 }
 if(snow){
  for(let q=0;q<2;q++)for(let x=0;x<W;x++){
   let y=27+13*Math.sin(x*.024+q*1.5)+5*Math.sin(.049*x+1)-q*18;
   const a=.3+rnd()*.2+.15*Math.sin(.16*x);
   for(let i=0;i<42;i++)p(x,y-i,0x45ffdd,(1-i/42)**2*a);
  }
  moon(310,32,16,0xe2ffff);
 }else if(castle){
  moon(110,37,17,0xb8eeff);
  moon(274,40,19,0xffcc88);
 }else if(fire)moon(78,40,21,0xff9851);
 else{
  for(let x=0;x<380;x++)for(let y=0;y<111;y++){
   const k=x+y*.56;
   if((k>142&&k<162)||(k>166&&k<172)||(k>205&&k<216)||(k>218&&k<222))p(x,y,0xa6fff1,.16-y*.0007);
  }
  g(190,100,100,0xdfff72,.6);
 }
 for(let i=0;i<228;i++){
  let x=int(W),y=int(75);
  p(x,y,0xfff8cf,rnd()*.8);
  if(i%29===0){l(x-1,y,x+1,y,0xfff1c5,.66);l(x,y-1,x,y+1,0xffffff,.8)}
 }
 function cloud(x,y,w,c,t){
  for(let j=0;j<14;j++){
   let u=int(w),s=(1-Math.abs(2*u/w-1))*w*.085+1;
   d(x+u,y-int(4),s,c,t,.52);
  }
  for(let j=0;j<5;j++)r(x+int(w*.9),y+int(5)-2,int(w/2),1,c,t);
 }
 if(!woods)for(let i=0;i<24;i++){
  let x=int(450)-60,y=26+int(63);
  cloud(x,y,20+int(55),castle&&x<154?0x234b94:fire?0x3b1535:0x573774,.4);
  if(i%2)r(x,y+3,10+int(27),1,castle&&x<154?0x97e7ff:0xffcd9a,.4);
 }
 // Staggered silhouettes followed by lit faces and branching rock strata.
 function ridge(y,amp,col,phase,rough=1){
   let walk=0;
   for(let x=0;x<W;x++){
    walk=walk*.925+(rnd()-.5)*rough*3;
    const h=round(y+amp*(Math.sin(x*.052+phase)*.65+Math.sin(x*.13)*.32)+walk);
    r(x,h,1,120-h,col);
   }
 }
 const mountains=[[0x524a87,0x3a386e,0x222354],[0x177070,0x115769,0x0c3e50],[0x7f6fbc,0x534ea5,0x2b327c],[0xc43c36,0x81203d,0x4e1735]][id];
 ridge(89,14,mountains[0],id,1.4);
 function peak(x,y,span,shade,light,cap){
  for(let i=-span;i<=span;i++){
   let u=i/span,h=round(y+Math.abs(u)*(119-y)+3*Math.sin(i*.33)+int(3));
   for(let j=h;j<119;j++){
    const side=Math.sin((i+(j-y)*.45)*.23)*6;
    const face=i<side-(j-y)*.24;
    const dust=(j-h)<(cap-1.4*Math.abs(i)+9*Math.sin(i*.68)+int(5));
    p(x+i,j,dust?(face?0xf1edff:0x9daff4):face?light:shade);
   }
  }
 }
 if(snow){
  for(const a of [[13,43,63],[72,54,67],[117,79,43],[244,78,39],[285,64,42],[356,40,71]])peak(...a,0x363e94,0x736fd2,32);
 }else if(!woods){
  for(let x=-15;x<W+10;x+=30+int(50))peak(x,61+int(35),54,mountains[1],mountains[0],-25);
 }
 if(fire){
  g(192,54,85,0xff7324,.98);
  for(let i=-103;i<=103;i++){
    let dx=Math.max(0,Math.abs(i)-15);
    let top=54+round(dx*.68)+int(3)+round(2*Math.sin(i*.15));
    for(let j=top;j<119;j++){
      let hue=Math.sin((i-Math.sign(i)*(j-53)*.66)*.27);
      p(192+i,j,hue>.33?0x72213c:0x451333);
      if(j-top<3)p(192+i,j,0xff551e);
    }
  }
  for(const x of [-14,-8,4,10,15]){
   let curr=x;
   for(let y=56;y<119;y++){
    curr+=Math.sign(x)*rnd()*1.2+int(3)-1;
    g(192+round(curr),y,5,0xff3018,.36);r(192+curr,y,1+int(3),1,0xff7e1a);p(192+curr,y,0xffdf56);
   }
  }
  for(let j=0;j<34;j++){
   let y=51-int(42);d(192+int(54-y)-((54-y)>>1),y,3+int(9),pick([0x321332,0x402040,0x551c3e]),.76);
  }
  g(192,53,27,0xff6227,.99);d(192,54,14,0xffde64,1,.17);
 }
 ridge(98,10,mountains[1],id+1,1);
 ridge(106,8,mountains[2],id+3,1);
 function pine(x,base,h,c,lit){
   r(x,base-h,1,h,c);
   for(let y=2;y<h-2;y++){
    let w=Math.floor(y*.22*(.5+(y%5)*.16));
    l(x-w,base-h+y+1,x,base-h+y,c);l(x+w,base-h+y+1,x,base-h+y,c);
    if(lit&&y%5<2)l(x-w,base-h+y+1,x,base-h+y,lit);
   }
 }
 if(woods||snow)for(let i=0;i<175;i++)pine(int(384),113,7+int(27),woods?0x0b414c:0x252d70);
 // The water mirrors the horizon, interrupted by short ripples.
 for(let y=113;y<H;y++){
   let s=(y-113);
   for(let x=0;x<W;x++){
    let c=get(Math.max(0,Math.min(W-1,x+int(7)-3)),112-s);
    c=mix(c,night,.15+s*.014);
    p(x,y,c);
   }
   for(let i=0;i<20;i++){
    let x=int(W);
    r(x,y,1+int(11),1,fire?0xff5624:woods?0x55ffc3:castle&&x>190?0xffab87:0x98ddff,.15+rnd()*.35);
   }
 }
 function tower(x,base,w,h,c,light,flag){
   let y=base-h;
   r(x-w,y,2*w+1,h,c);r(x-w,y,2,h,light,.5);
   r(x-w-1,y,w*2+3,2,c);
   for(let i=0;i<=w+1;i++){
    r(x-i,y-(w+1-i)*2-1,1,(w+1-i)*2+1,light);
    r(x+i,y-(w+1-i)*2-1,1,(w+1-i)*2+1,c);
   }
   const top=y-(w+1)*2;
   if(flag){l(x,top,x,top-8,c);r(x+1,top-8,6,3,flag);r(x+5,top-7,4,3,flag)}
   for(let j=y+3;j<base-2;j+=6)for(let i=x-w+2;i<x+w;i+=3)if(int(4))r(i,j,1,2,pick([0xffd893,0xfff7c3,light]));
 }
 if(castle){
  for(let q=0;q<2;q++){
   let x=q?337:47,c=q?0x291537:0x101d4a,light=q?0x88324a:0x2056a1;
   for(let i=0;i<15;i++)tower(x-36+int(70),92,2+int(4),12+int(21),light,c);
   tower(x,90,7,53,c,light,q?0xff644b:0x4de7ff);
   tower(x-15,93,4,41,c,light);tower(x+13,93,4,38,c,light);
   r(x-28,76,57,19,c);
   for(let i=-28;i<29;i+=4)r(x+i,74,2,3,c);
   for(let i=-24;i<25;i+=4)r(x+i,80,1,3,0xffe799);
   tower(x+26,95,5,30,c,light);tower(x-25,95,5,26,c,light);
   for(let i=-53;i<=53;i++){
    const y=87+round(Math.max(0,Math.abs(i)-27)*.96)+int(3);
    r(x+i,y,1,118-y,c);if(int(4)===0)r(x+i,y,1,int(16),light,.58);
   }
   for(let i=0;i<7;i++)pine(x-50+int(103),112,15+int(23),c);
  }
 }
 if(woods){
  for(let q=0;q<2;q++)for(let k=0;k<5;k++){
   let x=q?381-k*18:3+k*18;
   const c=[0x07142a,0x092539,0x0a3443,0x0b4150,0x11605e][k];
   const b=k<2?17:5;
   for(let j=0;j<118;j++){
    let xx=x+Math.sin(j*.05+k)*4;
    r(xx,j,b+Math.max(0,17-j)*.7+Math.max(0,j-95)*.4,1,c);
    if(int(4))p(xx+(q?0:b),j,0x23b283,.4);
   }
   for(let m=0;m<8;m++){
    let y=int(68),s=int(2)?-1:1;
    for(let i=0;i<4;i++)l(x+b/2,y+i,x+s*28,y-18+i,c);
    for(let i=0;i<8;i++)d(x+s*28+int(29)-14,y-22+int(12),3+int(10),c,1,.6);
   }
   for(let j=0;j<9;j++){
    let u=x+int(39)-18,a=int(80);
    r(u,0,1,a,c);
    for(let y=4;y<a;y+=3+int(6))r(u+(int(2)?1:-1),y,1,2,c);
   }
  }
  for(let x=0;x<W;x+=6){
   if(x>140&&x<247)continue;
   let y=10+int(15)-12*Math.sin(x*.05);
   d(x,y,6+int(8),pick([0x092331,0x07333a,0x0b4545]));
  }
 }
 if(snow){
  for(let i=0;i<80;i++){
   let x=int(W),h=Math.abs(x-192)/4+int(27);
   if(Math.abs(x-192)>94)pine(x,122,h,0x101940,0x8598de);
  }
  for(let x=0;x<W;x++){
   let y=round(124+8*Math.sin(x*.045)+5*Math.cos(x*.1));
   r(x,y,1,165-y,0x647cce);r(x,y,1,3,0xb0daf2);
  }
  for(const x of [46,79,310]){
   r(x,101,18,13,0x231a40);r(x+3,98,3,6,0x20132b);
   for(let j=0;j<9;j++){r(x+8-j,94+j,j*2+2,1,0x231a40);r(x+7-j,94+j,3,1,0xeafaff);r(x+8+j,94+j,3,1,0xa2c4fa)}
   for(let i=0;i<3;i++){r(x+2+i*5,105,3,5,0xffb858);g(x+4+i*5,108,10,0xff7932,.5)}
  }
 }
 // Foreground silhouette and the traveller's ledge.
 for(let x=0;x<W;x++){
   let edge=Math.abs(x-192)/192;
   let y=round(142-32*edge**4-10*Math.exp(-(((x-192)/33)**2))+Math.sin(x*.134)*1.7)+int(3);
   if(Math.abs(x-192)<12)y=132;
   ground[x]=y;
   r(x,y,1,H-y,night);
   let light=[0x3d406e,0x148368,0xa5d9ff,0xe84922][id];
   r(x,y,1,1+int(3),light,.85);
   if(int(4)===0)r(x,y+3,1,int(12),light,.19);
   if(edge>.3&&int(3)===0)l(x,y,x+int(4)-2,y-int(6),night);
 }
 for(let i=0;i<40;i++){
   let x=int(W);if(Math.abs(x-192)<55)continue;
   let y=132+int(18);
   if(woods){d(x,y,3+int(8),night);p(x,y-10,0x91f167)}
   if(fire)l(x,y,x+int(7),y-int(30),night);
   if(castle||snow)pine(x,y,Math.floor(42*(Math.abs(x-192)/192)**4)+int(12),night);
 }
 require("./terrain.cjs")(id,ground,[0x5965a4,0x16885d,0x6398ee,0xe84922][id],ctx);
 for(let i=0;i<8;i++)r(0,148+i,384,1,night,i/7);
 return png(true);
}
module.exports={landscape,canvas,mix,gradient,night};
