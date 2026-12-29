const {gold,bronze,blue,rect,draw,at,inset,gem}=require('./frame.cjs');
// Five-bit scanlines. Trim side bearings for proportional pixel type.
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.,!?@\x27:-';
const rows=[
'0e11111f111111','1e11111e11111e','0f10101010100f','1e11111111111e','1f10101e10101f','1f10101e101010','0f10101711110f','1111111f111111','0e04040404040e','0702020212120c','11121418141211','1010101010101f','111b1515111111','11191513111111','0e11111111110e','1e11111e101010','0e11111115120d','1e11111e141211','0f10100e01011e','1f040404040404','1111111111110e','11111111110a04','1111111515150a','11110a040a1111','11110a04040404','1f01020408101f',
'00000e010f110f','1010161911111e','00000f1010100f','01010d1311110f','00000e111f100e','0609081c080808','00000f11110f010e','10101e11111111','04000c0404040e','020006020202120c','10101214181412','0c04040404040e','00001a15151515','00001e11111111','00000e1111110e','00001e11111e1010','00000f11110f0101','00001619101010','00000f100e011e','08081e08080906','0000111111130d','00001111110a04','0000111115150a','0000110a040a11','00001111110f010e','00001f0204081f',
'0e11131519110e','040c040404040e','0e11010204081f','1e01010e01011e','02060a121f0202','1f10101e01011e','0e10101e11110e','1f010204080808','0e11110e11110e','0e11110f01010e','00000000000004','0000000000040408','04040404040004','0e110102040004','0e11171517100f','04040800000000','00000400000400','0000000e000000'];
const font={' ':{d:'',w:3}};
for(const [i,s] of rows.entries()){
 const dots=[];
 s.match(/../g).forEach((r,y)=>{for(let x=0;x<5;x++)if(parseInt(r,16)&(16>>x))dots.push([x,y])});
 const xs=dots.map(p=>p[0]),l=Math.min(...xs);
 font[alphabet[i]]={w:Math.max(...xs)-l+2,d:dots.map(([x,y])=>'M'+(x-l)+' '+y+'h1v1h-1z').join('')};
}
function measure(s){return [...s].reduce((n,c)=>n+font[c].w,0)}
function type(s,x,y,k,color,delay){
 let body='',u=0;
 for(const [i,c] of [...s].entries()){
  const {d,w}=font[c];
  if(d)body+='<path transform="translate('+u+' 0)" '+(delay?'class="letter" style="animation-delay:'+delay(i)+'s" ':'')+'d="'+d+'"/>';
  u+=w;
 }
 return at('<g fill="'+color+'">'+body+'</g>',x,y,k);
}
function dialogue(lines,index,w,sky){
 const auto=index===null,small=w===640,m=small?30:42,b=w-2*m;
 const x=small?18:16,y=small?156:168,a=b-x-16,h=y+168;
 let art=inset(b,h,'#0c182f',bronze,gold)+sky;
 art+=at(inset(a,146,'#263957',bronze,gold)+at(inset(a-8,138,'#091529',blue,'#7691b2'),4,4),x,y);
 art+=at(inset(132,32,'#14233e',bronze,gold)+gem(15,16,.72)+type('Dailen',32,7,2.5,gold),x+14,y-10);
 art+=at(draw('M0 0h12v3H9v3H6v3H3v3H0Z',bronze),x+a-20,y+8);
 const total=lines.length*5;
 let css='@keyframes tap{50%{transform:translateY(4px)}}.tap{animation:tap 1s steps(2) infinite}';
 if(auto)css+='@keyframes page{0%{opacity:1}'+100/lines.length+'%,100%{opacity:0}}.page{animation:page '+total+'s steps(1,end) infinite}@keyframes key{0%{opacity:1}'+100/lines.length+'%,100%{opacity:0}}.letter{opacity:0;animation:key '+total+'s steps(1,end) infinite}';
 else css+='@keyframes key{from{opacity:0}to{opacity:1}}.letter{animation:key .04s steps(1,end) backwards}';
 art+='<style>@media (prefers-reduced-motion:no-preference){'+css+'}</style>';
 lines.forEach((s,i)=>{
  if(!auto&&index!==i)return;
  const words=s.split('|'),k=Math.min(3.5,(a-52)/Math.max(...words.map(measure)));
  let part='',n=0;
  for(const [j,row] of words.entries()){
   part+=type(row,x+24,y+36+j*36,k,'#edf6ff',z=>((auto?5*i:0)+.045*(n+z)).toFixed(3));n+=row.length;
  }
  lines.forEach((_,j)=>{part+=i===j?gem(x+29+j*16,y+121,.7):rect(x+26+j*16,y+119,6,4,blue)});
  art+=auto?'<g class="page" opacity="'+Number(!i)+'" style="animation-delay:'+5*i+'s">'+part+'</g>':part;
 });
 const hint=auto?'Click to read':index===lines.length-1?'Replay':'Next';
 art+=type(hint,x+a-48-measure(hint)*2,y+112,2,'#96d8ed')+at('<g class="tap">'+draw('M0 0h18v4H14v4h-4v4H8V8H4V4H0Z',gold)+'</g>',x+a-36,y+114);
 return [h,at(art,m,0)];
}
function contacts(w,label,value,right){
 const mobile=w===640,m=mobile?30:42,b=w/2-m-4,h=mobile?88:60;
 const k=Math.min(2.5,(b-(mobile?24:128))/measure(value));
 const card=inset(b,h,'#101f38',blue,'#435f81')+type(label,16,mobile?13:21,2.5,gold)+type(value,mobile?16:112,mobile?49:21,k,'#d3ecff');
 return [h+6,at(card,right?4:m,6)];
}
module.exports={dialogue,contacts};
