// An elevated train crossing the office district. Same crop as the coastal cards.
const {canvas,gradient,mix,night}=require('./land.cjs');
const {at,rect,draw}=require('./frame.cjs');
const {lamp,glow,fade}=require('./motion.cjs');
function city(small){
 const {pixel,rect:r,disk,glow:g,line,get,png}=canvas(432,88);
 let seed=219;
 const rand=n=>Math.floor(n*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));
 for(let y=0;y<88;y++)r(0,y,432,1,gradient([0x081931,0x175061,0x54c8b2,0xffd39b],y/53));
 for(let i=0;i<126;i++)pixel(215+rand(217),rand(34),0xd7ffff,.4+rand(6)/10);
 g(346,26,30,0xb0fff1,.7);disk(346,26,12,0xfff4ce);
 for(let i=0;i<40;i++)r(218+rand(205),23+rand(20),rand(34),1,0xfff2ca,.32);
 for(let layer=0;layer<3;layer++){
  for(let x=211;x<432;){
   const w=7+rand(13),top=27+layer*12+rand(17),c=[0x29777c,0x164056,0x0a1c36][layer];
   r(x,top,w,88-top,c);r(x+2,top-2,w-4,2,c);
   if(rand(3)===0)r(x+4,top-6,1,6,c);
   for(let y=top+2;y<88;y+=4)for(let u=2;u<w-1;u+=3)if(rand(3)===0)r(x+u,y,2,1,rand(2)?0xffd893:0x7dfbea,.25+layer*.23);
   x+=w+rand(3);
  }
 }
 for(const [x,y,w] of [[303,23,15],[318,13,17],[368,30,13],[391,19,16]]){
  r(x,y,w,70,night);r(x+2,y-2,w-4,2,night);r(x+4,y-7,1,6,night);
  r(x+1,y,w-2,1,0x88ffda);r(x+w-2,y+1,1,54,0x2a9296);
  for(let j=y+3;j<75;j+=4)for(let k=2;k<w-2;k+=3)r(x+k,j,2,2,rand(4)?0x336477:0xffd593);
 }
 for(let x=210;x<432;x+=30){r(x,64,4,26,night);line(x,72,x+8,64,night);line(x+3,72,x-5,64,night)}
 r(200,63,232,5,night);r(200,64,232,1,0x68b9ba);
 for(let x=200;x<435;x++)r(x,82-rand(5),1,12,night);
 const img=canvas(small?284:432,88);
 for(let x=0;x<(small?284:432);x++){
  const t=Math.max(0,Math.min(1,small?(x-146)/62:(x-199)/89));
  for(let y=0;y<88;y++)img.pixel(x,y,mix(0x101b32,get(x+(small?106:0),y),t*t*(3-2*t)));
 }
 return img.png().toString('base64');
}
function commute(small,play){
 let car=draw('M0 0H19L23 5V7H0Z','#101832')+rect(0,5,22,1,'#64eed4');
 for(let i=0;i<5;i++)car+=rect(2+i*3.5,1,2.5,2.5,i%2?'#fff2b9':'#95fff3');
 const train=at(car,-24,0)+car+glow('headlight',22,4,6)+rect(21,4,2,1,'#fffef0');
 const start=small?285:251,end=small?415:458;
 const pass=play('commute',train,10,[[0,start,56,0],[12,start+22,56,.95],[71,end-15,56,1],[80,end,56,0],[100,end,56,0]],2);
 const beacon=play('rooftop',glow('headlight',322.5,6.5,6)+rect(322,6,1,1,'#fff'),4,fade([[0,.2],[25,1],[65,.2],[100,.2]]));
 return '<svg x="6" y="4" width="'+(small?568:864)+'" height="176" viewBox="'+(small?106:0)+' 0 '+(small?284:432)+' 88" overflow="hidden">'+lamp('headlight','#aeffdd')+pass+beacon+'</svg>';
}
module.exports={city,commute};
