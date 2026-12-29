// Render with node tools/panels.cjs. All scenery is drawn at 360 x 166.
const {canvas,gradient,mix}=require('./land.cjs');
const {motion,lamp,glow,fade}=require('./motion.cjs');
const {at,rect,draw,cap}=require('./frame.cjs');
const {traveler}=require('./traveler.cjs');

const c=canvas(360,166),{rect:r,line:l,glow:g,pixel:p,disk:d}=c;
let seed=1709;
const n=k=>Math.floor(k*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));
const K=0x090e21,B=0x172141,H=0x394672,A=0xffb466,Y=0xffecad,T=0x70dfff;
const play=motion();
let fx='';
function plank(x,y,w,h){
 r(x,y,w,h,K);r(x,y,w,1,0xb66b53);r(x,y+1,w,2,0x67394a);
 for(let i=0;i<w/5;i++)r(x+n(w-4),y+n(3),4,1,0xed9661,.3);
}
function plant(x,y,size){
 for(let j=0;j<18;j++){
  let a=x+n(size*2)-size,b=y-3-n(size);
  l(x,y,a,b,0x17404a);d(a,b,1+n(2),[0x236365,0x227a70,0x1c4858][n(3)],1,1.4);r(a,b-2,2,1,0x7bc795,.7);
 }
 r(x-6,y,13,3,0xb15f52);r(x-5,y+3,11,6,0x612d40);r(x-4,y+3,3,5,0x974550);
}
function records(x,y,num){
 for(let i=0;i<num;i++){
  let h=13+n(9),col=[0x5b3960,0x256276,0x8c454d,0xb68063,0x3c467a][n(5)];
  r(x,y-h,3,h,col);r(x,y-h,1,h,K,.5);r(x+1,y-h+3,2,1,Y,.6);p(x+1,y-4,Y,.6);x+=3;
 }
}
r(0,0,360,166,0x211b36);
for(let j=0;j<360;j+=10){r(j,0,1,166,K,.42);r(j+1,0,1,166,0x513449,.32)}
g(40,78,84,0x954054,.53);g(318,55,80,0x81403c,.48);
// River, apartment lights, suspension bridge and reflections.
r(78,0,204,121,K);
for(let y=0;y<114;y++)r(83,y,194,1,gradient([0x101d4e,0x37508e,0x8783ae,0xf29199,0x274a7b],y/82));
for(let i=0;i<180;i++)r(83+n(170),n(44),n(23),1+n(3),0x132457,.14);
g(216,33,60,0x98f1ff,.64);d(216,32,12,0xa3daef);d(221,29,10,0x638abb);
for(let j=0;j<2;j++)for(let x=83;x<272;){
 let w=5+n(13),y=31+j*12+n(25),col=j?0x1e3462:0x495786;
 r(x,y,w,78-y,col);r(x+2,y-3,w-4,3,col);r(x,y,1,78-y,0x91b4d1,.4);
 if(n(3)===0){r(x+3,y-9,1,7,col);p(x+3,y-9,0xff7379);g(x+3,y-9,4,0xff394c)}
 for(let i=x+2;i<x+w-1;i+=3)for(let b=y+3;b<75;b+=4)if(n(3))r(i,b,2,2,[Y,T,0xf39091][n(3)],.2+n(6)/10);
 x+=w+1;
}
for(let x of [122,246]){
 r(x-3,41,6,36,B);r(x-2,45,4,19,0x5b7396);r(x,38,1,4,Y);
 for(let i=-32;i<=32;i++){let y=42+Math.round(21*(1-(1-Math.abs(i)/32)**2));p(x+i,y,B);if(i%4===0)l(x+i,y,x+i,65,B);if(i%3===0)p(x+i,y-1,Y)}
}
r(83,65,194,4,B);r(83,65,194,1,0xe29182);
for(let j=0;j<60;j++)p(84+n(191),64,Y);
for(let y=74;y<114;y++)r(83,y,194,1,mix(0x32558b,0x0f2142,(y-74)/30));
for(let i=0;i<420;i++)r(83+n(188),74+n(25),1+n(6),1,[T,Y,0xf28abb][n(3)],.32);
for(let j=0;j<280;j++){let x=84+n(190),y=3+n(86);r(x,y,1,n(4)+1,0xcbfaff,.22);p(x,y,0xdafaff,.45)}
for(let j=0;j<85;j++){
 const x=90+n(184);
 fx+=at(play('rain',draw('M0 0v5h-1v4h-1V5h1V0Z','#bbfaff'),1.9,[[0,0,-10,0],[15,-2,5,.48],[80,-9,65,.31],[100,-12,82,0]],j*.637,0,'steps(12)'),x,0);
}
for(let j=0;j<12;j++){
 const x=93+j*15,y=24+n(17);
 const bead=rect(0,-7,1,7,"#bcf6ff44")+rect(0,0,1,2,"#e4faff");
 fx+=at(play("bead",bead,10,[[0,0,0,0],[12,0,2,.64],[46,0,6,.48],[62,0,22,.76],[78,0,23,.72],[100,0,36,0]],j*3.7,0,"steps(7)"),x,y);
}
// EXTERIOR
// Clip exterior movement to the three panes. Passing lights reflect below the bridge.
const traffic=rect(-4,0,1,1,'#ff7169')+rect(-3,0,3,1,'#263057')+rect(0,0,2,1,'#fff2c2')+glow('warm',1,0,4);
for(let j=0;j<3;j++)fx+=play('crossing',traffic,18,[[0,85,64,0],[6,96,64,1],[95,263,64,1],[100,276,64,0]],j*5.4,0,'steps(56)');
for(let i=0;i<11;i++)fx+=at(play('river',rect(0,0,4,1,i%2?'#f8ce91':'#88edff'),4.9,[[0,0,0,0],[45,2,0,.68],[100,5,0,0]],i*1.87),95+15*i,74+i%4);
fx='<defs><clipPath id="panes"><path d="M88 22h55v56H88Z M148 22h84v56h-84Z M237 22h36v49h-36Z"/></clipPath></defs><g clip-path="url(#panes)">'+fx+'</g>';
for(let x of [83,143,232,273]){r(x,0,4,113,0x101730);r(x+4,0,1,112,0x699dd7,.6)}
r(83,18,194,3,B);r(83,21,194,1,0x7dbff1);
for(let i=0;i<8;i++)r(83,i*2,194,1,0x0e1535,.7);
for(let j=0;j<17;j++){
 let x=84+j*12,y=5+Math.round(8*Math.sin(j*Math.PI/8)**2);
 if(j<16)l(x,y,x+12,5+Math.round(8*Math.sin((j+1)*Math.PI/8)**2),K);
 r(x,y,1,3,K);d(x,y+3,1,Y);g(x,y+3,7,A,.8);
 fx+=at(play('bulb',glow('warm',0,0,7),5,fade([[0,.08],[50,.56],[100,.08]]),j*.32),x,y+3);
}
// Framed sky-blue kits, miniature trophy shelf.
function shirt(x,y,num){
 r(x-16,y-4,33,38,K);r(x-15,y-3,31,36,0x6d4853);r(x-14,y-2,29,34,0x131931);
 for(let i=-12;i<=12;i++){
  let z=Math.abs(i),t=y+Math.max(0,z-6),h=z>8?13-z+6:27;
  r(x+i,t,1,h,z===8?0x4074a3:mix(0x4b99cb,0x96d9f1,(i+12)/24));
  r(x+i,t,1,1,0xdfffff);r(x+i,t+h-2,1,1,0xe2eeff);
 }
 r(x-3,y,7,2,B);r(x-2,y+2,5,1,0xe3ffff);
 let u=x-(num.length===2?7:3);
 for(let ch of num){
  const rows={'1':[2,6,2,2,7],'7':[7,1,2,2,2],'9':[7,5,7,1,7]}[ch];
  rows.forEach((v,j)=>{for(let i=0;i<3;i++)if(v&(4>>i))r(u+i*2,y+9+j*2,2,2,B)});u+=8;
 }
}
shirt(22,16,'17');shirt(57,16,'9');
plank(4,55,72,7);records(9,86,11);plant(57,77,12);plank(4,86,72,6);
for(let x of [285,351])r(x,0,5,163,K);
records(291,38,12);plant(339,29,10);
for(let y of [38,79,115,145])plank(286,y,66,6);
for(let x of [293,333]){
 r(x,50,14,29,K);for(let y of [57,70]){d(x+7,y,6,H);d(x+7,y,5,B);d(x+7,y,2,0x885052)}
}
r(309,49,22,30,0x975358);r(310,50,20,27,0x271e43);d(320,62,9,0xb45c65);d(320,62,6,0xffc579);
for(let i=0;i<8;i++)r(310,64+i*2,20,1,0x271e43);
records(289,145,20);
plank(291,106,55,9);d(314,101,18,K,1,.27);d(314,101,14,H,1,.24);d(314,101,13,K,1,.22);d(314,101,5,0xec906a,1,.4);
fx+=play('vinyl',rect(0,0,2,1,'#ffeead'),2.5,[[0,304,101],[25,314,99],[50,324,101],[75,314,103],[100,304,101]],0,1,'steps(6)');
l(339,94,328,103,0xc8a6a0);r(337,93,4,4,H);
for(let i=0;i<8;i++)fx+=at(play('meter',rect(0,-5,2,5,'#77ebcd'),1.2,[[0,0,0,.7,1,.3],[34,0,0,1,1,1],[75,0,0,.8,1,.5],[100,0,0,.7,1,.3]],i*.43,1,'steps(3)'),296+i*3,114);
// Walnut desk and warm articulated lamp.
r(4,128,347,38,K);plank(4,118,346,13);
for(let i=0;i<10;i++)r(5,118+i,345,1,mix(0x925455,0x38213a,i/10));
for(let i=0;i<130;i++)r(6+n(329),118+n(10),n(16),1,0x221737,.4);
r(6,128,342,1,0xbc7860);
for(let x of [12,259]){
 r(x,132,40,34,B);
 for(let j=0;j<3;j++){plank(x,132+j*12,40,10);r(x+15,136+j*12,10,2,0x805257)}
}
plant(30,111,16);plant(340,112,7);
for(let j=0;j<3;j++){r(44+j,114+j*4,28,4,0x3b3751);r(46+j,115+j*4,24,2,0x9f7769)}
r(83,103,194,15,0x101731);plank(83,114,194,4);for(let x of [111,180]){
 r(x+28,110,6,12,B);r(x+20,120,22,2,K);r(x-2,78,67,39,K);r(x,80,63,34,0x132744);r(x,80,63,3,0x344568);
 for(let i=0;i<3;i++)p(x+2+2*i,81,[A,T,Y][i]);
 g(x+31,100,53,0x42c9ff,.23);
}
for(let j=0;j<10;j++){
 let x=119+n(3)*3;
 p(114,85+j*3,H);
 for(let i=0;i<3;i++){let w=3+n(9);r(x,85+j*3,w,1,[T,0xf6bc84,0xad93fc,0x90f8c0][n(4)]);x+=w+2}
}
for(let i=0;i<32;i++){let h=5+n(10);r(180+2*i,114-h,2,h,0x356790);r(180+2*i,115-h,2,h-1,B)}
d(226,92,6,0xffdf9c);d(228,90,5,0x1b4567);
for(let j=0;j<26;j++)p(182+n(58),85+n(13),T,.7);
for(let j=0;j<3;j++)r(184,87+j*4,12+n(16),1,j===1?Y:T);
fx+=at(play('cursor',rect(0,0,3,1,'#84ffed'),1.2,fade([[0,1],[50,0],[100,1]]),0,1,'steps(1)'),127,112);
r(137,121,73,6,K);for(let j=0;j<2;j++)for(let i=0;i<18;i++)r(138+4*i,122+j*2,3,1,i<9?0x78b7e4:0xb492cb);
d(222,124,5,B,1,.52);r(221,122,1,2,T);
for(let j=0;j<3;j++){l(277+j,119,285+j,83,K);l(285+j,83,264+j,72,K)}
d(286,83,3,0x644355);d(286,83,1,Y);r(271,118,16,3,B);
for(let i=0;i<11;i++)r(258-i,73+i,10+i,1,0x763748);
r(247,84,22,2,A);d(258,86,6,Y,1,.55);
g(258,93,43,0xff843c,.56);g(258,87,14,0xffec88,.79);r(247,83,22,1,0x88402e);r(248,84,20,1,Y);
g(255,121,39,0xff983d,.87,.25);
r(252,112,7,7,K);r(253,113,5,5,0xe8a657);r(241,110,13,12,0xffd08d);r(241,111,4,11,0xb2533d);
r(242,110,11,2,0x452234);r(247,115,4,3,0x854539);
for(let j=0;j<3;j++)fx+=at(play('steam',draw('M0 0v-3h1v-2H0v-2h-1v2h1v2h-1v3Z','#fff8df'),4,[[0,0,0,0],[25,1,-3,.72],[70,-2,-9,.36],[100,2,-14,0]],j*1.33,0,'steps(4)'),245+j*2,109);
fx+=lamp('warm','#ffba62')+at(play('pool',glow('warm',0,0,16),7,fade([[0,.18],[55,.33],[100,.18]]),0,.18),258,88);
const hood=traveler({companion:false,firelight:()=>''});
// Desk light catches the keys, book spines and the brass drawer pulls.
for(const x of [12,259])for(let y=136;y<166;y+=12){
 r(x+14,y,12,3,K);r(x+15,y,10,1,0xaf7064);r(x+16,y+1,8,1,0x573845);
}
for(let j=0;j<3;j++){
 r(49+j,115+j*4,2,2,0xa24f40);r(65+j,115+j*4,1,2,0x935048);
}
r(137,124,74,1,0x334261);g(145,123,36,0x57bfff,.28,.23);
g(218,124,28,0x6bdafa,.26,.22);
r(244,109,7,1,0xffeabc);r(246,114,1,3,0xfff3b6);
r(248,116,2,1,0x733c37);r(247,118,4,1,0x733c37);
for(let i=0;i<6;i++)fx+=at(play('dust',rect(0,0,1,1,'#fff3b6'),7.4,[[0,0,0,0],[38,3,-3,.86],[92,1,-11,0],[100,0,-12,0]],i*1.31),250+i*5,105+i%3*4);
// A scuffed football tucked into the shadow under the desk.
d(105,160,18,0x04081a,1,.19);
d(105,149,12,0x11182c);d(105,149,11,0x384765);d(103,147,9,0x697b97);
for(const [x,y] of [[104,148],[96,143],[110,140],[115,151],[103,158]]){
 l(104,148,x,y,0x27324a);d(x,y,3,0x16213d);
}
g(102,141,11,0x90ceff,.23);
for(let i=0;i<3;i++)r(245+i*3,117,1,1,0xffdb98);
// Ginger tabby asleep beside the left monitor. Tail pivots at the desk edge.
function tabby(){
 const colors={k:'#251932',s:'#a24a3a',o:'#e98648',h:'#ffbd72',w:'#fff0c7',p:'#f38483',b:'#b4d8ee'};
 function fur(rows){
  return rows.map((row,y)=>[...row].map((v,x)=>colors[v]?rect(x,y,1,1,colors[v]):'').join('')).join('');
 }
 const back=fur([
 '......kkkkkkkkkkk......',
 '....kkhhsshhsshhhkk....',
 '...khhoohsoohsoohhhk...',
 '..khsoooosooosooooohk..',
 '.khosssooooooooooooohk.',
 '.khoooooooooooooooooook',
 'khoossooooooooooooooook',
 'khooosssooooooooooooosk',
 'khooooooooooooooooossk.',
 'koooooooooooosssssssk..',
 '.kssssssssswwwwwwwwk...',
 '..kkkkkkkkkkkkkkkkk....']);
 const faceRows=[
 '.kk............kk.',
 '.khk..........kbk.',
 '.khhk........kbbk.',
 '.khphkkkkkkkkbpbk.',
 '.khpphhsshhshppbk.',
 '.khoooohsoosooobk.',
 'khoooooosooooooobk',
 'khooohoowwoohooobk',
 'khoooooowwoooooobk',
 'kosokkowwwwokkoobk',
 'kookwwkwwwwkwwkoob',
 '.kowwwwwppwwwwwbk.',
 '..kswwwwkkwwwwbk..',
 '...ksswwwwwwbbk...',
 '.....kkkkkkkk.....'];
 const flick=faceRows.slice();
 flick.splice(0,4,'...............kk.','..............kbk.','kkk..........kbbk.','.kphhkkkkkkkkbpbk.');
 const face=play('earsStill',fur(faceRows),11,fade([[0,1],[68,0],[70,1],[100,1]]),0,1,'steps(1)')+
  play('earFlick',fur(flick),11,fade([[0,0],[68,1],[70,0],[100,0]]),0,0,'steps(1)');
 const paw=fur(['.kkkkk.','kwwwwwk','kwbwbwk','.kkkkk.']);
 const tail=fur(['..kkkk','.khoosk','khooosk','khosssk','khsssk.','khoook.','khoook.','khosok.','kssssk.','khoook.','.khoook','..kwwwwkk','...kwwwwwk','....kkkkk']);
 const breath=play('purr',at(back,0,-12),3.8,[[0,0,0,1,1,1],[43,0,0,1,1,1.09],[90,0,0,1,1,1],[100,0,0,1,1,1]],0,1,'ease-in-out');
 const swish=play('tailTip',at(tail,-4,0),8,[[0,0,0,1,1,1,0],[62,0,0,1,1,1,0],[70,0,0,1,1,1,16],[80,0,0,1,1,1,-9],[91,0,0,1,1,1,0],[100,0,0,1,1,1,0]],0,1,'steps(4)');
 return at(rect(-2,-1,37,2,'#281528')+breath+at(swish,2,-3)+at(face,15,-16)+at(paw,16,-3)+at(paw,25,-3),73,124);
}
fx+=tabby();
const phones=rect(-5,-21,11,1,'#8cbce7')+draw('M-10 -12V-17H-8V-19H-5V-20H6V-19H9V-17H11V-12H9V-16H7V-17H-6V-16H-8V-12Z','#101329')+
 [-10,8].map(x=>rect(x,-15,4,7,'#0a1026')+rect(x+1,-14,2,5,'#50759b')+rect(x+1,-13,1,3,'#8bf8ff')).join('');
fx+=at(play('listen',hood+phones,5.2,[[0,0,0],[50,0,-.55],[100,0,0]],0,1,'ease-in-out'),174,144,2);
fx+=draw('M147 166V145H151V139H197V145H201V166Z','#060a19')+rect(152,141,44,24,'#20294c')+rect(156,143,36,22,'#111930')+rect(160,145,28,1,'#39456b');
const scene=play.css()+'<image width="360" height="166" style="image-rendering:pixelated" xlink:href="data:image/png;base64,'+c.png().toString('base64')+'"/>'+fx+at(cap(0,false,960)+cap(442,true,960),0,0,.375);
function room(w,small,title){
 const m=small?24:42,width=w-2*m,h=Math.round(width*166/360);
 const view='<svg x="'+m+'" y="68" width="'+width+'" height="'+h+'" viewBox="0 0 360 166" overflow="hidden">'+scene+'</svg>';
 return [68+h,title('AFTER HOURS',w,35)+view];
}
module.exports={room};
