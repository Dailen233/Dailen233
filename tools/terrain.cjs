// Small clusters anchored to the painted contour. The seed is local so that
// adding a stem won't change the sky or a traveller's position.
function terrain(id,top,edge,{pixel:p,rect:r,line:l,disk:d,glow:g}){
 let seed=7481+id*663;
 const n=k=>Math.floor(((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)*k);
 const shade=0x0a1126,stone=[0,4,11,12,17].includes(id);
 for(let x=0;x<384;){
  const w=5+n(10),y=top[x];
  for(let j=0;j<w&&x+j<384;j++){
   const u=x+j,v=top[u],a=Math.min(j,w-j-1);
   const depth=stone?5:2+Math.min(a,3)+n(2);
   r(u,v+2,1,depth,edge,.12);
   if(a>0)r(u,v+2,1,depth-1,edge,.17);
   if(j===1)r(u,v+3,1,depth-1,edge,.32);
   if(j<w/2)p(u,v,edge,.8);
   if(id===2){r(u,v-1,1,2,0xe5fbff);r(u,v+1,1,1+n(2),0x72bcff)}
  }
  if(stone)r(x+2,y+8,w-2,1,edge,.34);
  if(id===3&&n(3)===0){l(x,y,x+3,y+4,0xff6e25);l(x+3,y+4,x+1,y+7,0xe63019);g(x,y,6,0xff780e,.56)}
  if(id===2&&n(2))l(x,y+2,x,y+4+n(6),0x9bd9ff);
  x+=w;
 }
 const highlights=[0x9ba4ef,0xa3f589,0xffffff,0xffbb55,0xf25076,0x79ffeb,0xffef96,0x61eaff,0xffcb60,0xffcadb,0xc4aaff,0xffdd95,0xff935b,0xbcdba6,0x96ffff,0xffcff1,0xffae48,0xffcd76,0x91dbe9];
 const sun=highlights[id];
 for(let x=4;x<380;x+=14+n(19)){
  if(Math.abs(x-192)<31||top[x]>144)continue;
  let y=top[x],h=4+n(7);
  if([1,5,6,9,13,15,18].includes(id)){
   // Paired leaves with a shadow underneath and a single lit edge.
   for(let j=-2;j<=2;j++){
    const b=x+j*2,t=top[b],k=2+n(h),u=b+(j<0?-2:2);
    l(b,t,u,t-k,shade);l(b+1,t,u+1,t-k,edge);p(u+1,t-k,sun,.8);
    r(u-1,t-k+2,3,1,edge);
   }
   if([1,6,9,15].includes(id)){
    const c=id===9?0xff98bc:n(2)?0xffbd73:0xff839e;
    l(x,y,x,y-h,edge);d(x,y-h,2,shade);r(x-2,y-h,5,1,c);r(x,y-h-2,1,5,c);p(x,y-h,0xfffaba);
   }
  }else if(id===14){
   for(let j=-1;j<=1;j++){
    const b=x+j*4,k=(j?4:8)+n(5),u=b+3*j,t=top[b];
    for(let m=0;m<k;m++){
     const a=b+Math.round(j*3*m/k);
     r(a-2,t-m,5,1,shade);r(a-1,t-m,2,1,j?0x463888:0x175c96);
     p(a-1,t-m,j?0xb497ff:0x71edff,.3+.6*m/k);
    }
    l(u-1,t-k,u,t-k-2,sun);p(u,t-k,0xeaffff);
   }
  }else if([3,8,16].includes(id)){
   for(let j=0;j<3;j++){
    const b=x+j*3,t=top[b],k=2+n(5);
    r(b-1,t-k+1,4,k,shade);r(b,t-k,2,k,edge,.74);l(b,t-k,b+1,t-k-2,sun);r(b,t-k+1,1,k-1,sun,.5);
   }
  }else if(id===7||id===10){
   r(x,y-4,10,5,shade);r(x+1,y-3,8,1,edge);r(x+1,y-2,3,1,sun);g(x+2,y-2,6,sun,.36);
  }else if(stone&&n(2)){
   r(x-2,y-5,5,6,shade);r(x-3,y-6,7,2,edge,.78);r(x-2,y-6,4,1,sun,.76);r(x-1,y-4,1,4,edge,.48);
  }
 }
}
module.exports=terrain;
