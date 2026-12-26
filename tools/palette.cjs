// Each map gets its own 8-bit palette. Split the cluster with the highest
// aggregate error along its most variable channel. Weight dense, flat fills
// less heavily so one-pixel edge colours and small lights survive as well.
module.exports=function indexed(data,w,h){
 const colors=new Map();
 for(const col of data)colors.set(col,(colors.get(col)||0)+1);
 const samples=Array.from(colors,([col,n])=>[col>>>16,(col>>>8)&255,col&255,Math.sqrt(n),col]);
 function cluster(items){
  const sum=[0,0,0],squared=[0,0,0];
  let mass=0;
  for(const x of items){
   mass+=x[3];
   for(let j=0;j<3;j++){sum[j]+=x[j]*x[3];squared[j]+=x[j]*x[j]*x[3]}
  }
  const rgb=sum.map(a=>a/mass);
  const cost=squared.map((s,j)=>s-sum[j]*rgb[j]);
  const variance=Math.max(...cost);
  return {items,rgb,axis:cost.indexOf(variance),variance:items.length>1?variance:0};
 }
 const groups=[cluster(samples)];
 while(groups.length<256){
  let k=0;
  for(let i=1;i<groups.length;i++)if(groups[i].variance>groups[k].variance)k=i;
  const {items,axis,variance,rgb}=groups[k];
  if(!variance)break;
  const lo=[],hi=[];
  for(const x of items)(x[axis]<rgb[axis]?lo:hi).push(x);
  if(!lo.length||!hi.length)throw Error('Empty colour cluster');
  groups[k]=cluster(lo);
  groups.push(cluster(hi));
 }
 const table=Buffer.alloc(groups.length*3);
 for(const [i,group] of groups.entries()){
  for(const x of group.items)colors.set(x[4],i);
  group.rgb.forEach((c,j)=>table[i*3+j]=Math.round(c));
 }
 const bytes=Buffer.alloc(h*(w+1));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)bytes[y*(w+1)+1+x]=colors.get(data[y*w+x]);
 return {table,bytes};
};
