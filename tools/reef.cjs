// Sunken Halls. The surface is reconstructed from intersecting wave trains.
// Each row below the waterline samples the same shafts at a different depth.
const {mix,gradient}=require('./land.cjs');
const {sin,cos,abs,round,sqrt}=Math;
function reef({pixel:p,rect:r,line:l,disk:d,glow:g},I){
 const K=0x080f29,C=0x87fbe1,W=0xe0fff2;
 const pick=a=>a[I(a.length)];
 for(let y=0;y<156;y++){
  const c=gradient([0x127d9b,0x1ac5c8,0x0c789e,0x154278,0x132758,0x080e2c],y/144);
  for(let x=0;x<384;x++){
   const k=x+y*.45+1.7*sin(y*.13+x*.05);
   const beam=(.5+.5*sin(k*.074+2*sin(k*.027)))**6+.46*(.5+.5*cos(k*.38))**8;
   const v=y+sin(x*.082+y*.24)*2+sin(x*.24-y*.53);
   let col=mix(c,0xb3ffdf,beam*.24*Math.max(0,1-y/120));
   if(y<21){
    const lace=abs(sin(v*1.16)+cos(x*.114-y*.81)+.35*sin(x*.36+y));
    col=mix(col,lace<.25?0xcbffec:0x075178,(1-y/21)*(lace<.25?.94:.55));
   }
   p(x,y,col);
  }
 }
 g(217,10,82,0x8cffe2,.57,.66);
 for(let i=0;i<116;i++)r(I(384),2+I(12),1+I(10),1,W,.3);
 // Receding basilica behind the title.
 for(let j=0;j<2;j++){
  const shade=j?0x102e59:0x10517a;
  for(let x=-6;x<384;){
   const w=13+I(19),y=59+I(22)+j*18+round(10*cos(x*.034));
   for(let u=0;u<w;u++){
    const a=2*u/w-1,b=Math.floor(w*.45*(1-sqrt(1-a*a)));
    r(x+u,y+I(3),1,5+b,shade,.73);
    p(x+u,y+b+5,0x428b9c,.47);
   }
   r(x-2,y,5,130-y,shade,.83);r(x-3,y+4,7,2,shade);
   r(x+1,y+7,1,116-y,0x3b7492,.58);x+=w;
  }
  for(let x=0;x<384;x++){
   const v=round(103+j*13+sin(x*.061)*7+cos(x*.031)*9)+I(3);
   r(x,v,1,156-v,shade);
  }
 }
 // Stair rising out of silt; chipped flagstones, clouds of suspended plankton.
 for(let i=0;i<9;i++){
  const x=172-i*6,y=99+i*3;
  r(x,y,40+i*12,3,0x112c50);r(x,y,40+i*12,1,0x295478);
  for(let j=0;j<5;j++)r(x+I(40+i*12),y,2,1,0x102548);
 }
 for(let i=0;i<390;i++)p(I(384),I(134),C,.14+I(45)/100);
 function column(x,y,w,lit,broken){
  const stone=0x123456,hi=0x39889c;
  for(let u=-w;u<=w;u++){
   let top=broken?y+round(4*sin(u*.48)+u*.54)+I(3):y;
   let c=mix(stone,hi,(.42+lit*u/(2*w))*(u%4===0?.24:.9));
   r(x+u,top,1,138-top,c);r(x+u,top,1,1+I(2),0x6db8b1);
  }
  for(let j=y+16;j<124;j+=17+I(13)){
   r(x-w,j,w*2+1,2,0x0a2444);r(x-w,j+2,w*2,1,hi,.7);
   l(x-3,j,x+1,j+4,K,.6);l(x+1,j+4,x-2,j+9,K,.6);
  }
  for(let j=0;j<92;j++){
   const u=x-w+I(2*w),v=y+10+I(114-y);
   r(u,v,1+I(3),1,I(2)?K:0x6ce5cc,.32);
  }
  if(!broken){
   for(const [dy,pad,h,col] of [[9,1,2,0x103254],[7,2,2,0x4a919c],[2,4,5,0x184967],[0,6,3,hi],[-2,5,2,0x76cebb]]){
    r(x-w-pad,y+dy,2*(w+pad)+1,h,col);r(x-w-pad,y+dy,2*(w+pad)+1,1,C,.46);
   }
   for(let v=-w;v<=w;v+=4)r(x+v,y+4,2,3,K,.66);
   for(let s of [-1,1]){d(x+s*w,y+5,3,0x69aaab);d(x+s*w,y+5,2,stone);p(x+s*w,y+5,C)}
   for(let j=0;j<13;j++){
    let a=x-w-5+I(w*2+10);
    for(let k=0,n=3+I(12);k<n;k++)r(a+sin(k*.5),y+k-3,1+I(2),1,k<2?0x5fd8ae:0x178477);
   }
  }
  for(let j=0;j<9;j++){
   const a=x-w+I(w*2),b=y-(broken?4:2);
   l(a,b,a+I(6)-3,b-I(7),0x166655);
  }
 }
 for(let a of [[74,78,6,1,true],[303,64,7,-1,true],[47,50,8,1,false],[341,42,8,-1,false],[11,22,11,1,false],[376,16,12,-1,false]])column(...a);
 // Stone span, missing voussoirs and a carved keystone at either end.
 for(let side of [0,1])for(let i=0;i<53;i++){
  let x=side?383-i:i,y=round(9+(i/49)**2*(side?34:42));
  if(i>47||i>29&&i<35)continue;
  r(x,y,1,6,0x123653);r(x,y,1,1,0x77dbc6);
  if(i%8===0)r(x,y,1,6,K);
  if(I(3)===0)r(x,y+6,1,I(7),0x186669);
 }
 function rock(x,y,w,h){
  for(let u=-w;u<=w;u++){
   let t=round(h*sqrt(1-(u/w)**2)*(.9+.07*sin(u*.5)))+I(2);
   r(x+u,y-t,1,t+2,0x0a1b3b);
   r(x+u,y-t,1,round(t*.5),u<0?0x15395a:0x102948);
   r(x+u,y-t,1,1+I(3),pick([0x278295,0x226580,0x369e99]));
  }
 }
 for(let x=0;x<384;x++){
  const h=round(142-35*(abs(x-192)/192)**2+4*sin(x*.084));
  r(x,h,1,156-h,K);
 }
 for(let x=0;x<403;x+=9){
  const y=round(148-32*(abs(x-192)/192)**2+5*sin(x*.082));
  rock(x,y,10+I(12),8+I(16));
 }
 for(let j=0;j<4;j++){
  let w=27-j*3,y=144-j*4;
  r(192-w,y,w*2,4,K);r(192-w,y,w*2,2,j===3?0x55b7bb:0x26546b);
  for(let x=193-w;x<191+w;x+=6)r(x,y,1,3,0x0f2e48);
 }
 // Branching sea fans grow from a common trunk with lit terminal polyps.
 function fan(x,y,len,a,depth,pal){
  const u=round(x+sin(a)*len),v=round(y-cos(a)*len);
  l(x,y,u,v,pal[0]);l(x+1,y,u+1,v,pal[1]);
  if(depth>2)l(x-1,y,u-1,v,pal[0]);
  if(!depth){p(u,v,pal[2]);return}
  for(let k of [-1,1])fan(u,v,len*(.57+I(16)/100),a*.62+k*(.32+I(24)/100),depth-1,pal);
 }
 const rose=[0x982e68,0xff6581,0xffc398],blue=[0x393f99,0x9473ed,0xf3caff],sea=[0x0b5561,0x22b4a8,0x98ffbf];
 for(let s of [0,1]){
  const X=x=>s?383-x:x;
  for(let i=0;i<45;i++){
   const x=I(147),y=round(118+x*.21),h=4+I(29);
   for(let k=0;k<h;k++){
    const u=X(x+sin(k*.26+x)*2);
    r(u,y-k,2,1,mix(0x0c254b,0x229698,k/h));if(k%4===0)l(u,y-k,u+(k%8?3:-3),y-k-3,0x26a18d);
   }
  }
  for(const [x,y,h,pal] of [[8,109,14,sea],[28,112,10,rose],[53,123,14,blue],[75,134,9,rose],[121,140,6,sea],[13,129,8,blue],[100,136,5,sea]])fan(X(x),y,h+I(5)-2,(I(7)-3)*.1,4,pal);
  for(let j=0;j<28;j++){
   const u=I(139),y=round(123+u*.17)+I(10);
   rock(X(u),y,4+I(8),5+I(7));
  }
  for(const [x,y] of (s?[[63,131],[15,119]]:[[36,121],[95,138]])){
   for(let j=0;j<4;j++){
    const u=X(x+5*j),h=5+I(9);
    for(let z=0;z<h+2;z++){
     const v=u+round((j-2)*z*.14),b=y-h+z;
     r(v-2,b,5,1,mix(0xe07248,0x502e59,z/h));r(v-1,b,2,1,mix(0xffbc63,0x853469,z/h));
     if(z%3===1)p(v+1,b,0xffbd7a);
    }
    d(u,y-h,3,0xffd177,1,.52);r(u-1,y-h,3,1,0x753554);
   }
  }
  for(let i=0;i<18;i++){
   const x=I(124);rock(X(x),130+round(x*.18),5+I(5),4+I(10));
  }
  for(let i=0;i<27;i++){
   let x=I(164),u=X(x),v=120+x*.16+I(10);
   d(u,v,I(2),pick([0x2ee4ce,0x539dc5,0xff737b]));p(u,v,C);g(u,v,4,C,.42);
  }
 }
}
module.exports={reef};
