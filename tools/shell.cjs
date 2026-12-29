// Midnight Shell. Keep the glass, cursor, keyboard and traveller on the same grid.
const {mix,gradient}=require('./land.cjs');
module.exports=function shell({pixel:p,rect:r,line:l,disk:d,glow:g,get},I){
 const K=0x090e22,A=0xffb464,Y=0xffefac,T=0x74ffe0;
 const oval=(x,y,w,h,c,a)=>d(x,y,w,c,a,h/w);
 function round(x,y,w,h,k,c){
  for(let j=0;j<h;j++){
   const t=Math.max(0,k-Math.min(j,h-1-j));
   const a=Math.round(k-Math.sqrt(k*k-t*t));
   r(x+a,y+j,w-a*2,1,c);
  }
 }
 // A rainy skyline seen through two panes.
 for(let y=0;y<110;y++)r(0,y,384,1,gradient([0x151737,0x32427c,0x99638a,0xf48572],y/94));
 g(337,26,40,0x83cbff,.64);d(336,26,11,0xffecbe);d(340,22,10,0x556399);
 for(let i=0;i<60;i++)r(I(380),I(52),I(20)+2,1,0xffcebb,.12);
 for(let j=0;j<3;j++)for(let x=0;x<384;){
  let w=7+I(15),y=35+j*20+I(30),b=[0x484371,0x20294d,0x101731][j];
  r(x,y,w,110-y,b);r(x,y,w,1,0xf58baf,.55);r(x+2,y-3,w-5,3,b);
  if(I(2)){r(x+4,y-11,1,10,b);p(x+4,y-11,0xff837e);g(x+4,y-11,4,0xf75982)}
  for(let v=y+3;v<108;v+=4)for(let u=x+1;u<x+w-2;u+=3)if(I(3))r(u,v,2,2,[A,0x9bbcff,0xf1789a][I(3)],.25+I(6)/10);
  x+=w;
 }
 for(let i=0;i<380;i++){
  const x=I(384),y=I(98);
  r(x,y,1,1+I(5),0x9cceff,.24);p(x,y,0xdfffff,.52);
 }
 for(let x of [9,54,321,378]){r(x,0,4,110,K);r(x+4,0,1,110,0x7678a5,.5)}
 for(let y of [1,7,13]){r(0,y,384,4,0x0d132b);r(0,y+3,384,1,0x454066)}
 r(0,104,384,6,K);r(0,104,384,1,0xc27d90);
 // Walnut boards and reflected light.
 for(let y=109;y<156;y++)r(0,y,384,1,gradient([0x7d4453,0x422336,0x542d39,0x24182d,0x0a1023],(y-109)/38));
 for(let j=0;j<460;j++)r(I(384),110+I(32),I(24)+1,1,I(2)?0xf59c66:K,.08+I(4)*.04);
 for(let y of [117,127,134]){r(0,y,384,1,K,.68);r(0,y+1,384,1,0xffaa75,.23)}
 r(0,132,384,1,0xd88465);r(0,133,384,1,0x86414d);
 g(183,115,146,0x2fdec0,.46,.18);g(346,118,60,0xff9241,.94,.31);
 oval(191,116,139,5,K,.77);
 // Cast plastic, recessed vents, separate glass and chamfered surround.
 round(79,106,228,12,3,K);r(83,114,218,2,0x585169);
 for(let j=0;j<29;j++)r(87+j*4,114,2,2,0x201932);
 round(65,8,254,106,10,K);round(67,9,250,103,9,0x514050);
 round(68,10,248,100,8,0xa29393);round(69,11,246,98,8,0x796e80);
 round(71,13,242,96,8,0x494258);round(73,15,238,90,7,0x2d293f);
 round(75,17,234,87,7,0x111126);round(78,20,228,81,6,0x092333);
 for(let x=80;x<304;x++)for(let y=22;y<99;y++){
  const u=Math.max(0,1-((x-192)/120)**2-((y-61)/45)**2);
  p(x,y,0x1ccea3,(y%2?.39:.29)*u);
 }
 for(let j=0;j<5;j++)l(86+j*4,25,82+j*4,40-j*3,0xc5fff9,.18);
 for(let j=0;j<3;j++)l(283+j*5,96,298,81+j*5,0x63ead7,.14);
 for(let j=0;j<36;j++)r(140+j*3,11,2,2,0x252234);
 for(let x of [70,312])for(let y of [17,101]){d(x,y,2,0x282139);r(x-1,y,3,1,0xab8990)}
 for(let x of [68,314])for(let y=35;y<89;y+=4)r(x,y,2,2,0x252139);
 r(82,102,219,1,0x6bbeb0,.43);r(82,103,219,1,0x121429);
 for(let x of [90,98,106,114,122,130]){r(x,105,6,4,K);r(x,105,5,2,0xb0a0a0)}
 for(let x of [263,272,281]){d(x,107,3,K);d(x,106,2,0x947f89);p(x,105,Y)}
 r(288,105,9,4,K);r(290,106,5,2,T);g(292,107,8,0x26ffb1,.8);
 // Old floppy and twisted keyboard lead.
 for(let i=0;i<3;i++)l(255,117+i,287,121+i,K);
 round(286,117,26,13,2,K);r(288,118,22,10,0x303251);r(294,118,11,4,0x9ba3b2);r(300,118,2,3,K);
 r(290,124,17,4,0xf2c8a4);r(290,124,17,1,0xda5153);r(292,126,8,1,0x786075);
 for(let i=0;i<14;i++)r(111-i,118+i,163+2*i,1,K);
 for(let j=0;j<3;j++)for(let i=0;i<22;i++){
  const x=114+7*i+Math.round((i-10)*j*.25),y=119+4*j;
  r(x,y,6,3,i===0||i===21?0xd37850:0x3a485e);r(x,y,6,1,i===0||i===21?A:0x95a8be);
  p(x+1,y+1,T,.65);
 }
 r(152,130,80,1,0xaeacb3);g(186,125,80,T,.21,.14);
 // Cloth spines with gold tooling, dog-eared pages, ribbon.
 oval(39,118,35,3,K,.79);
 for(let i=0;i<5;i++){
  const x=[10,15,12,17,14][i],y=111-i*7;
  const col=[0x2f7479,0xb65246,0x435e92,0x885571,0x34706e][i];
  r(x,y,51,7,K);r(x+1,y,48,5,col);r(x+2,y,46,1,0xffdfa3,.36);
  if(i%2){r(x+6,y+1,43,4,0xe4b783);r(x+9,y+3,38,1,0xaa705b)}
  else{for(let u of [5,8,41,44])r(x+u,y,1,5,Y);r(x+16,y+2,15,1,0xffde9a)}
 }
 r(49,93,4,12,0xcb4655);r(50,93,1,12,0xff865d);
 // Glazed planter and individual leaves.
 for(let y=0;y<17;y++)for(let x=-14;x<=14;x++)if(Math.abs(x)<14-y*.22)p(36+x,65+y,gradient([0x57223e,0xc35543,0xe48751,0x713444],(x+14)/28));
 for(let x=26;x<47;x++)p(x,74+Math.abs(x%6-3),Y);
 r(20,63,32,5,0x9d473f);r(20,63,32,1,0xffbe78);r(22,66,28,1,0x53263b);
 oval(36,62,15,2,0x211a32);
 for(let j=0;j<18;j++){
  const u=I(47)-23,v=10+I(27);
  for(let k=0;k<v;k++){
   const t=k/v,x=36+u*t,y=62-k,b=Math.round((2+j%4)*Math.sin(Math.PI*t));
   r(x-b,y,b*2+1,1,[0x114456,0x167970,0x256461][j%3]);
   r(x,y,b,1,0x64cc99,.38);p(x+b,y,0x96f5bc,.88);
  }
 }
 for(let j=0;j<19;j++){const x=17+Math.round(2*Math.sin(j*.4));p(x,60+j,0x50b58c);if(j%4===0)d(x+(j%8?2:-2),61+j,2,0x4faa79)}
 // Articulated enamel lamp and a warm pool on the saucer.
 oval(370,112,13,3,K);r(362,109,17,3,0x9f534b);
 for(let i=0;i<5;i++){
  const col=[K,0xb75c49,0x613248,0x291c34,K][i];
  l(369+i,109,373+i,51,col);l(373+i,51,345+i,38,col);
 }
 for(let [x,y] of [[375,51],[346,38],[371,108]]){d(x,y,4,K);d(x,y,3,0x9c5147);d(x,y,1,Y)}
 for(let i=0;i<16;i++){
  const w=5+i*.85;
  for(let x=-Math.floor(w);x<=w;x++)p(345+x,40+i,gradient([0x542539,0xb94832,0xf08745,0xb94430,0x692539],(x/w+1)/2));
 }
 r(326,55,38,3,0x582239);r(327,56,36,1,A);oval(345,58,16,2,Y);d(345,60,4,Y);
 for(let j=0;j<54;j++)r(330-j*.28,60+j,31+j*.56,1,0xffb944,.31-j*.003);
 g(345,62,41,0xff9d36,.86);g(345,61,13,0xffefa4,.88);
 oval(345,117,22,4,K,.78);oval(345,116,20,3,0xc36942);oval(345,115,18,2,0xffbc75);
 d(357,105,8,0xf59952);d(357,105,5,0x442533);
 round(332,95,24,21,4,0x793543);
 for(let x=333;x<356;x++)r(x,96,1,17,gradient([0x923c41,0xdb6241,0xff9852,0x9a3540],(x-333)/22));
 oval(344,95,12,2,Y);oval(344,95,10,1,0x502137);r(350,99,2,9,0xffc378);
 // A paw-print in the glaze.
 d(343,106,3,Y,1,.7);for(let [x,y] of [[339,104],[341,101],[345,101],[347,104]])d(x,y,1,Y);
 g(306,79,32,A,.21);g(80,90,35,T,.15);
};
