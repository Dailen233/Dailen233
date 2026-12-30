// Scene-specific motion. The lettering lives between the two returned layers.
module.exports=function events(id,{anim,at,fill,rect,rep,int,spark,star,cycle,group,ink,focusOn,define,use}){
 let behind='',over='';
 const pivot=(s,x,y,k,angle)=>at(anim(s,[[0,0,0,1,k,k,0],[8,0,0,1,k,k,angle]]),x,y);
 if(id===4){
  // An original night courier with a long scalloped cloak crosses the moon.
  const bat=fill('M-8 -3h4v1h2v2h1v-2h2v2h1v-2h2v-1h4v1H6v2H4v2H2v-1H1v3h-2V1h-2v1h-1V0h-2v-2h-2Z','#10091d');
  const cape=fill('M5 -8L-5 -12L-3 -7Q-14 -14 -30 -4L-45 -1L-35 0L-41 6L-28 4L-31 9L-15 6L-10 9L4 2Z','#17091d')+
    fill('M1 -3L-16 -4L-32 2L-22 1L-25 5L-8 2L-6 6L0 3Z','#9e0a2e')+
    fill('M0 -11H8V-9H11V-4H9V-2H5V0H13V3H5V6H-5V-5H0Z','#090819')+
    fill('M5 -8H9V-6H10V-4H7V-5H5Z','#ffe2cb')+rect(7,-7,2,1,'#ff1145');
  over+=anim(cape,[[.22,-38,44],[.62,77,59,1,1.3,1.3,9],[1.02,192,71,1,1.7,1.7,-4],[1.47,324,48,1,1.1,1.1,-12],[1.85,453,29]]);
  for(let j=0;j<6;j++){
   const t=j*.12,s=.36+.1*j;
   behind+=anim(bat,[[t,-25,36+j*6,1,s],[.8+t,128,58-j*5,1,s,.15],[1.6+t,316,25+j*9,1,s,s],[2.2+t,405,44,1,s,.13]]);
  }
  for(let j=0;j<3;j++){
   const flock=rep(4,()=>at(bat,int(53),int(23),.22+int(3)*.1));
   behind+=anim(flock,[[0,300+j*26,24,0],[1.7,275+j*19,19,1],[4,156-j*25,11+j*8,1],[6.2,62-j*38,30,1],[8,-84,23,0]]);
  }
  const red='#ef153e';
  const tips=[[100,86],[113,83],[144,87],[158,85],[185,87],[207,87],[231,87],[263,87],[286,87]];
  for(const [j,[x,y]] of tips.entries()){
   let a=1.3+j*.18,h=4+(j*13)%9;
   over+=anim(rect(-.9,0,1.8,h,red)+rect(-1.6,h-1,3.2,2,red),[[a,x,y,0,1,.01],[a+.61,x,y,1,1,.43],[a+1.36,x,y],[a+1.55,x,y,1,.85,.45],[6.86,x,y,1,.9,.68],[7.7,x,y,0,.3,.04]]);
   over+=anim(fill('M-1 -3h2v2h1v3h-4v-3h1Z',red)+rect(-1,-1,.7,1,'#ff9893'),[[a+1.25,x,y+h,0,.2],[a+1.36,x,y+h,1],[a+1.76,x,y+10+h,1],[a+2.22,x,143,0,.75,1.4]]);
  }
 }
 if(id===5){
  const flap=(body,offset,angle)=>anim(body,Array.from({length:9},(_,j)=>{
   const v=Math.sin(j*Math.PI/2+offset);
   return [j,0,0,1,1,.78+.26*v,angle*v];
  }));
  const tail=at(flap(fill('M0 0Q-19 -1 -31 7Q-17 2 0 3Z','#08273d'),1.6,5),-22,0);
  const far=flap(fill('M-22 0Q-13 -4 -12 -20L-8 -17Q-3 -9 18 -5L22 0Z','#124269')+
   fill('M-12 -20Q-8 -12 11 -7L-4 -9Z','#3485a0'),0,-12);
  const near=flap(fill('M-21 0Q-8 5 -12 20Q-4 13 14 5L18 1Z','#0c3255')+
   fill('M-11 19Q-4 12 16 3L4 5Z','#59c4cb')+
   fill('M-9 12L-10 5L-2 6Z','#1b5974'),.6,10);
  const body=fill('M-29 1L-17 -3Q1 -11 20 -5L27 -6L24 -3L29 -1L24 0Q9 7 -10 4Z','#092942')+
   fill('M-19 0Q-1 -9 17 -5L7 -1L-5 -2Z','#206282')+
   fill('M-7 3Q13 4 23 -1L28 -1Q19 5 2 5Z','#96e5d6')+
   rep(9,i=>rect(-12+i*3,-3-Math.sin(i*.35)*2+i%2,1.2,1,'#75c9d6'))+
   rect(17,-4,3,2,'#63c8cf')+rect(18,-4,1,1,'white');
  behind+=anim(tail+far+body+near+focusOn(18,-3,2.55),[[0,-54,53],[1.4,84,39,1,1.16,.82,-8],[3.4,185,24,1,1,.94,2],[5.7,282,30,1,.89,.78,7],[8,440,15,1,.8,.86,-7]]);
  // Group bubbles into rising plumes emanating from the reef.
  for(const [x,y] of [[39,107],[102,125],[321,116],[364,104]]){
   for(let j=0;j<3;j++){
    const bubble=rep(3,i=>{
     const a=4-int(9),b=i*7,R=1+int(3)*.6;
     return '<circle cx="'+a+'" cy="'+b+'" r="'+R+'" fill="#75faff" fill-opacity=".09" stroke="#91f9ee" stroke-width=".5"/>'+rect(a-R*.65,b-R*.7,.9,.8,'#ecffff');
    });
    const t=j*1.72;
    behind+=anim(bubble,[[t,x,y-12,0,.25],[t+.8,x+4,y-23,.74,.72],[t+2,x-4,y-51,.9,1],[t+4,x+6,y-102,0,1.22]]);
   }
  }
  for(let j=0;j<4;j++){
   const x=46+j*97;
   behind+=anim(fill('M0 0H5L-33 104H-57Z','#afffeb'),[[0,x,0,0],[2,x+6,0,.09],[5,x-2,0,.035],[7,x+4,0,.1],[8,x,0,0]]);
  }
  behind+=anim('<ellipse rx="100" ry="18" fill="none" stroke="#caffff" stroke-width="1.3"/>',[[.45,192,112,0,.04],[1.32,192,96,1,.7],[2.3,192,79,0,1.7]]);
 }
 if(id===6){
  for(const [x,y] of [[39,52],[327,34]]){
    const sail=rect(-1,-24,2,24,'#613244')+rect(1,-23,5,16,'#fff5ce')+
     rect(5,-23,1,16,'#d88a4b')+rect(1,-22,4,2,'#e55b3a')+
     rep(4,k=>rect(1,-19+4*k,5,1,'#b37858',.74))+rect(0,-23,1,19,'#ba744a');
    const blades=rep(4,j=>group(sail,'transform="rotate('+(90*j+17)+')"'));
    behind+=pivot(blades+rect(-3,-3,6,6,'#612c3d')+rect(-2,-2,4,4,'#ee8c37')+rect(-1,-1,2,2,'#fff6ac'),x,y,.88,360);
  }
  const hull=fill('M-27 -6L-18 -3V4L-27 7L-25 0Z','#78364c')+
   fill('M-23 -3H-20V-6H-15V-9H-9V-10H10V-9H16V-7H20V-5H23V-2H25V3H22V6H17V8H11V10H-13V8H-18V6H-21V3H-23Z','#692f44')+
   fill('M-21 -3H-18V-5H-14V-7H-8V-9H9V-8H15V-6H19V-4H22V3H19V5H15V7H9V8H-12V6H-17V4H-20Z','#e65434')+
   fill('M-19 -3H-13V-5H-8V-7H9V-6H15V-4H19V-2H-19ZM-19 1H21V3H-19Z','#ffbf49')+
   rect(-10,-6,14,1,'#fff7b9')+
   rep(5,j=>rect(-14+j*7,-7,1,14,'#922e34',.68))+
   fill('M-14 7L-8 14H7L14 7M0 9V14','none','stroke="#502d46" stroke-width="1"')+
   rect(-11,13,21,5,'#4c2b45')+rect(-9,18,16,1,'#a64638')+
   rep(5,j=>rect(-8+j*3,14,2,2,'#ffdf83'))+rect(-14,15,4,1,ink)+
   pivot(rect(-1,-4,2,8,'#fff4c9'),-14,15,1,1440);
  over+=anim(hull+focusOn(0,14,2.5,1.16),[[0,-34,38],[1.8,129,27,1,.91,.91,-4],[4.4,223,18,1,.72,.72,3],[8,423,29,1,.56]]);
  for(let x of [56,340])behind+=anim(rep(8,()=>rect(int(6),int(56),1,3,'#fff',.72)),[[0,x,83,0],[1,x,90,.8],[8,x,140,0]]);
  for(let j=0;j<3;j++)over+=anim(rep(4,()=>rect(int(100),int(20),14+int(33),1,'#fff',.64)),[[.1+j*.3,-160,49+j*13],[1.5+j*.3,395,44+j*12]]);
 }
 if(id===7){
  behind+=require('./neon.cjs').commute({anim,fill,rect,rep,at,ink});
  for(let j=0;j<6;j++){
   const x=[123,263,147,236,108,272][j],t=1.7+j*.91;
   over+=anim(fill('M-4 -3h1v2h1v1h-1v-1h-1ZM2 -2h1v-2h1v3H2Z','#85eaff'),[[t,x,130,0,.3],[t+.12,x,130,.95],[t+.4,x,130,0,1.5,.3]]);
  }
  for(let j=0;j<4;j++)over+=anim(rep(56,()=>rect(int(410),int(251)-119, .55,3+int(6),'#91f5ff',.46)),[[0,int(8),0],[8,-28,108+j*17]]);
  for(let i=0;i<5;i++){
   let t=.56+i*.19;
   over+=anim(rect(0,0,60,2,i%2?'#ff63d5':'#6cfcff')+rect(18,3,96,1,'#fff'),[[t,70,50+i*9,0],[t+.09,148,52+i*9,.9],[t+.26,282,58+i*9,0]]);
  }
 }
 if(id===8){
  for(let i=0;i<3;i++)behind+=pivot('<circle r="'+(40+i*4)+'" stroke="#fff3b2" stroke-width=".8" stroke-dasharray="1 5 7 6" fill="none"/>',192,42,1,i%2?120:-120);
  const dust=fill(rep(65,()=>'M'+int(97)+' '+int(33)+'h'+(int(5)+1)+'v1h-1Z'),'#ffe497');
  for(let i=0;i<3;i++)over+=anim(dust,[[.09+i*.2,-94,95,0],[.7+i*.22,92,73,.87],[1.5+i*.27,226,47,.78],[2.27+i*.3,391,26,0]]);
  behind+=anim(star(0,-7,'#fffde7'),[[.22,192,10,0,.5],[1,192,10,1,2],[2,192,10,.26,.5],[5,192,10,1,1.2],[7.6,192,10,0]]);
 }
 if(id===9){
  const crane=fill('M-19 -5L-4 0L-11 -15L2 -3L13 -12L9 -4L13 -5L17 -11L21 -8L17 -8L12 2L1 6Z','#fff6ec')+fill('M-10 -14L2 -3L10 0L-3 1Z','#fab1cc')+fill('M-3 0L10 0L1 6Z','#bb6897');
  over+=anim(crane+focusOn(0,-3,1.82,1.95),[[0,406,92],[.71,280,52,1,1.1,1,-13],[1.64,123,41,1,1.25,.75,9],[2.7,66,22,1,.6,.6],[5.6,-29,19,1,.43]]);
  for(let i=0;i<6;i++){
   const petals=['',''];
   for(let j=0;j<13;j++){
    const x=int(460)-62,y=int(214)-76;
    petals[int(2)]+='M'+x+' '+y+'h2l-1 1.6h-2Z';
   }
   over+=anim(fill(petals[0],'#ff82b8')+fill(petals[1],'#ffe4ec'),[[0,0,-3,.34],[3.4,12+i*5,42,.9],[5.2,39+i*5,48,.95],[8,64+i*5,103,.28]]);
  }
 }
 if(id===10){
  let links='';
  const pts=[[58,48],[101,36],[164,36],[206,18],[251,33],[302,34],[337,70]];
  for(let j=0;j<pts.length;j++){
   const [x,y]=pts[j];links+=spark(x,y,'#ebf6ff');
   if(j>0)links+='<path d="M'+pts[j-1]+'L'+x+' '+y+'" stroke="#b6caff" stroke-width=".6"/>';
  }
  behind+=anim(links,[[0,0,0,0],[1,0,0,.18],[2.4,0,0,.46],[6,0,0,.65],[7.5,0,0,.09]]);
  const rocket=fill('M-15 0L-4 -3V-6L4 -3H10L16 0L10 3H4L-4 6V3Z','#f7efff')+rect(4,-1,6,2,'#6545aa')+rect(-22,-1,14,2,'#72ffff')+rect(-52,0,31,1,'#35b7ff');
  over+=anim(rocket,[[.15,-31,109,1,1,1,-11],[1.28,195,49,1,1,1,-19],[2.4,450,2,1,.6,.6,-6]]);
  for(let i=0;i<4;i++)behind+=anim(rect(0,0,39,1,'#ded4ff'),[[2+i,19+int(304),-10,0,1,1,-35],[2.38+i,12+int(160),57,1,1,1,-35],[3+i,-32,110,0,1,1,-35]]);
 }
 if(id===11){
  // A shared twelve-tooth wheel and an eight-tooth pinion.
  const circle=(rad,c,sw)=>'<circle r="'+rad+'" fill="none" stroke="'+c+'" stroke-width="'+sw+'"/>';
  const wheel=(n,rad)=>rep(n,i=>group(rect(-1.6,-rad-1,3.2,3,'#df9047')+(i%2?'':rect(-.8,-rad,1.6,rad,'#b16a37')),'transform="rotate('+360*i/n+')"'))+
   circle(rad-2,'#82402e',3)+circle(rad-1,'#ffca6c',1.5)+circle(3,'#ffb955',2)+rect(-1,-1,2,2,'#fff4c6');
  define('<g id="brassWheel">'+wheel(12,16)+'</g><g id="pinion">'+wheel(8,11)+'</g>');
  for(const x of [48,336]){
   const a=x===48?1:-1,c=a===1?ink:'#fffad2';
   behind+=pivot(rect(-.8,-14,1.6,17,c),x,60,1,720*a)+pivot(rect(-1,-10,2,12,a===1?'#85302c':'#ffbd58'),x,60,1,60*a)+rect(x-2,58,4,4,ink)+rect(x-1,59,2,2,c);
   behind+=pivot(use('brassWheel'),x-a*25,103,1,240*a)+pivot(use('pinion'),x-a*5,120,1,-360*a);
  }
  // A tilted pair of orbits. The bodies pass behind and in front of the sun.
  const orbit=(rx,ry,a)=>'<ellipse rx="'+rx+'" ry="'+ry+'" fill="none" stroke="#f3bd77" stroke-width=".65" transform="rotate('+a+')"/>';
  behind+=at(orbit(52,10,-8)+orbit(32,13,13)+circle(12,'#d78a4a',.8),192,22);
  const sun=at(star(0,-7,'#ffb243'),0,0,1.45)+circle(6,'#ff9f36',4)+rect(-5,-5,10,10,'#ffdf74')+rect(-3,-3,6,6,'#fffad3');
  for(const a of [1,-1]){
   const keys=Array.from({length:13},(_,i)=>{
    const t=i*Math.PI/6*a,u=(a>0?52:32)*Math.cos(t),v=(a>0?10:13)*Math.sin(t);
    return [8*i/12,192+u,22+v+u*(a>0?-.14:.23),1,1+v*.017];
   });
   behind+=anim(rect(-3,-3,6,6,a>0?'#50dce9':'#fb7756')+rect(-2,-4,4,8,a>0?'#50dce9':'#fb7756')+rect(-2,-2,2,2,'#fffdd0'),keys);
  }
  behind+=at(sun,192,22);
 }
 return [behind,over];
};
