const {at,rect,draw,mirror}=require('./frame.cjs');
const {spark,fade}=require('./motion.cjs');
const dark='#070e20';
function shoreline(i,small,play){
 const edge=small?390:432;
 let s='';
 if(i===0){
  const boat=draw('M-12 -3H12V-2H10V0H-9V-1H-11Z',dark)+rect(-4,-7,9,4,dark)+rect(-2,-6,3,2,'#ffcc85')+
   rect(2,-6,2,2,'#ffecbc')+rect(-5,-8,11,1,'#6e9eae')+rect(-2,-14,1,7,dark)+rect(-4,-12,6,1,dark)+rect(-2,-14,1,1,'#ff9967');
  s+=at(play('moored',boat,4.6,[[0,0,0,1],[50,1,-1,1],[100,0,0,1]],0,1,'steps(2)')+
   rect(-10,1,16,1,'#477793')+rect(0,3,3,1,'#d59c6a')+rect(-2,5,3,1,'#8b7265'),small?291:262,76);
 }
 if(i===1){
  for(let j=0;j<3;j++){
   let y=74+j*3;
   s+=rect(edge-33+j*9,y,15,88-y,dark)+rect(edge-33+j*9,y,15,1,'#755b97');
  }
  s+=rect(edge-28,58,2,16,dark)+rect(edge-32,62,11,1,'#ab8ac7')+rect(edge-30,65,7,1,'#705f99');
  s+=at(play('receiver',spark(0,0,.74,'#ffaacc'),4.9,fade([[0,.2],[7,1],[15,.2],[100,.2]]),0,.5),edge-27,58);
  for(let j=0;j<5;j++)s+=rect(edge-30+j*2,79,1,2,j===3?'#ffd6bc':'#634477');
 }
 if(i===2){
  for(const [dx,h] of [[35,11],[27,20],[19,15],[10,31],[1,24]]){
   const x=edge-dx;
   s+=rect(x,88-h,1,h,dark);
   for(let j=2;j<h;j++){
    const r=Math.floor(j*.29)-(j%5===0?1:0);
    if(r>0)s+=rect(x-r,88-h+j,r*2+1,1,dark)+(j%4===0?rect(x-r,88-h+j,1,1,'#aa5953'):'');
   }
  }
 }
 if(i===3){
  for(let j=0;j<29;j++){
   const x=edge-7-j*37%111;
   const drop=rect(0,0,1,3+j%4,'#b7e6ff');
   s+=at(play('drizzle',drop,1.73,[[0,0,-6,0],[18,-2,11,.28],[82,-10,72,.15],[100,-12,90,0]],j*.229,0,'steps(10)'),x,0);
  }
  for(let j=0;j<6;j++)s+=rect(edge-78+j*13,79,2,9,dark);
  s+=rect(edge-79,79,79,2,dark)+rect(edge-79,78,79,1,'#49728b');
 }
 return '<svg x="6" y="4" width="'+(small?568:864)+'" height="176" viewBox="'+(small?106:0)+' 0 '+(small?284:432)+' 88" overflow="hidden">'+s+'</svg>';
}
function trim(w,h,c){
 const corner=draw('M0 24V7H4V4H7V0H28V2H10V6H6V10H2V24Z',c)+rect(7,7,3,3,c)+rect(31,0,4,2,c);
 return at(corner,1,1)+mirror(corner,w-1,h-1,-1,-1);
}
function evening(play){
 const cup=rect(-5,0,11,2,dark)+rect(-4,-6,7,6,'#89acc4')+rect(-4,-6,2,5,'#527593')+rect(1,-6,2,5,'#ffe3ac')+
  rect(-5,-7,9,1,'#ffdfa2')+rect(-4,-7,7,1,'#47282b')+draw('M3 -5H6V-1H3V-2H5V-4H3Z','#ffb367');
 let s=mirror(cup,243,86,-1,1);
 for(let j=0;j<2;j++)s+=at(play('coffee',draw('M0 0h1v-2h1v-2H1v-2H0v2h1v2H0Z','#fbe9d2'),3.9,
  [[0,0,0,0],[24,1,-2,.63],[58,-1,-5,.3],[100,3,-10,0]],j*1.93,0,'steps(4)'),242+j,78);
 for(const [i,x] of [120,145,156,179,253,292,311,328].entries()){
  s+=at(play('firefly',rect(-1,-1,3,3,'#f7de6a33')+rect(0,0,1,1,'#ffefa7'),8.6,
   [[0,0,0,0],[24,3,-3,.84],[43,7,0,.13],[65,4,3,.8],[91,0,0,0],[100,0,0,0]],i*3.31),x,61+i*11%21);
 }
 return s;
}
module.exports={shoreline,trim,evening};
