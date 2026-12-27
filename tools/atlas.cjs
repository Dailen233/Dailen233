// Original pixel scenes. The same canvas is split into four parts for the
// directory so that a single landmark can become an independent README link.
const {canvas, gradient, mix, night} = require('./land.cjs');

function scene(width,height,seed) {
  const paint = canvas(width,height);
  const {pixel:p, rect:r, line:l, glow:g, disk:d} = paint;
  const rnd = () => (seed = (Math.imul(seed,1664525)+1013904223) >>> 0) / 4294967296;
  const int = n => Math.floor(n*rnd());
  function sparkle(x,y,size,color) {
    g(x,y,size*3,color,.52);
    r(x-size,y,size*2+1,1,color,.8);
    r(x,y-size,1,size*2+1,color);
    p(x,y,0xffffff);
  }
  function sky(stops,depth,count) {
    for (let y=0;y<height;y++) r(0,y,width,1,gradient(stops,y/depth));
    for (let i=0;i<count;i++) {
      const x=int(width), y=int(depth*.82);
      if (i%29===0) sparkle(x,y,1+int(2),0xffecbf);
      else p(x,y,0xdeeaff,.25+.69*rnd());
    }
  }
  function pine(x,y,h,c,light) {
    l(x,y,x,y-h,c);
    for(let i=2;i<h-1;i++) {
      const k=Math.floor(i*.23*(.52+.48*(i%5)/4)+rnd());
      l(x-k,y-h+i,x,y-h+i-1,c);
      l(x+k,y-h+i,x,y-h+i-1,c);
      if (i%2===1) p(x-k,y-h+i,light);
    }
  }
  function ridge(y,amp,color) {
    let n=0,ph=rnd()*8;
    for(let x=0;x<width;x++){
      n=.93*n+rnd()*2-1;
      const k=Math.floor(y+n+amp*(Math.sin(x*.039+ph)+.46*Math.sin(x*.106+ph)+.15*Math.sin(x*.248)));
      r(x,k,1,height-k,color);
      if(int(3)===1)p(x,k,0xffd59a,.15);
    }
  }
  return {...paint,rnd,int,sparkle,sky,pine,ridge};
}

// Keep the light trail and the static constellation on the same pixel centres.
function birdStars(small){
  const x=small?126:207,y=35,k=small?.74:1.07;
  const bird=[[-43,6],[-21,0],[-12,-8],[20,-21],[7,-4],[37,4],[16,8],[-7,7],[-20,21],[-16,6]];
  return bird.map(([u,v])=>[Math.round(x+k*u),Math.round(y+k*v)]);
}
// A brass telescope points to an origami bird traced in starlight.
// The constellation occupies the biography space only while that field is empty.
function observatory(small,empty) {
  const w=small?284:432,h=82;
  const {pixel:p,rect:r,line:l,disk:d,glow:g,get,png,int,rnd,sky,sparkle,pine,ridge}=scene(w,h,492);
  sky([0x080f26,0x142b56,0x23558c,0x5ab5be,0xffca94],63,Math.round(w*.44));
  for(let x=0;x<w;x++){
    const t=26+Math.sin(x*.035)*8+Math.sin(x*.061)*3;
    const v=.3+.14*Math.sin(x*.1)+.09*Math.cos(x*.047);
    for(let j=-22;j<8;j++)p(x,t+j,0x5ae1cd,v*(j<0?1+j/22:1-j/8));
  }
  for(let i=0;i<50;i++) r(int(w),39+int(22),int(22),1,0xffdda1,rnd()*.34);
  const moon=w-52;
  g(moon,17,30,0x8fe9ff,.68);d(moon,17,9,0xe6fffa);d(moon+4,15,8,0x244674);
  ridge(57,8,0x285080);ridge(61,6,0x183764);ridge(68,4,0x0e203e);
  for(let i=0;i<95;i++){
    let x=int(w);pine(x,80+int(4),5+int(14)+Math.max(0,17-Math.min(x,w-x)),0x0b162e,0x224365);
  }
  // Clockwork star finder on a wooden observation deck.
  const X=w-53,Y=39,black=0x080f25,wood=0x633b38,brass=0xffcb71,edge=0xffebab;
  r(w-113,76,113,6,black);r(w-113,74,113,2,wood);r(w-111,74,111,1,0xad6352);
  for(let i=0;i<5;i++){
    const x=w-100+i*24;
    r(x,58,3,16,black);r(x,58,1,16,wood);r(x-1,57,5,1,brass);
  }
  r(w-106,61,106,2,black);r(w-106,60,106,1,wood);
  for(const dx of [-18,1,19]){
    for(let x=-2;x<3;x++) l(X+x,Y+6,X+x+dx,74,black);
    l(X-1,Y+8,X-1+dx,72,0xb57445);l(X,Y+7,X+dx,73,wood);
    r(X+dx-2,71,5,3,black);r(X+dx-2,71,4,1,brass);
  }
  r(X-4,Y,9,13,black);r(X-5,Y+10,11,3,0xb77243);r(X-5,Y+10,9,1,brass);
  for(let i=-38;i<=25;i++){
    const y=Y+Math.round(i*.49),x=X+i;
    const k=i<-33?9:i<-9?7:i<9?5:i<18?3:2;
    const ring=[-37,-36,-33,-32,-28,-10,-9,-8,7,8,9,16,17,23,24].includes(i);
    r(x,y-k-1,1,2*k+3,black);
    r(x,y-k,1,k*2,ring?0xa35b38:0x203c5a);
    r(x,y-k+1,1,k,ring?brass:0x3f7798);
    r(x,y-k+1,1,1,ring?edge:0x9cebff);
    p(x,y+k-1,ring?brass:0x192337);
  }
  d(X-37,Y-18,3,black,1,2.8);d(X-38,Y-19,2,0x37bccc,1,3);r(X-39,Y-23,1,6,0xe1ffff);
  d(X,Y+4,6,black);d(X,Y+4,5,brass);d(X,Y+4,4,0x98503c);d(X,Y+4,2,0xffdf92);
  // Books, a small lantern, and a railing post.
  for(let i=0;i<3;i++){
    const x=w-103+int(4),y=70-i*4;
    r(x,y,16,4,[0x794635,0x643462,0x276592][i]);r(x,y+1,13,2,0xe1b071);
    p(x+14,y+1,edge);
  }
  r(w-20,57,13,17,black);r(w-21,56,15,2,wood);r(w-17,53,7,4,black);
  r(w-18,59,9,11,0xf8873d);r(w-16,61,5,8,0xffeb83);r(w-14,58,1,13,wood);
  g(w-14,65,23,0xff932f,.6);r(w-16,64,3,5,0xffedac);
  if(empty){
    const points=birdStars(small);
    for(const [a,b] of [[0,1],[1,2],[2,3],[3,4],[2,4],[4,5],[5,6],[6,7],[4,7],[7,8],[8,9],[9,0],[1,9],[7,9],[7,2]]){
      l(...points[a],...points[b],0x8fddff,.65);
    }
    for(const [i,point] of points.entries())sparkle(...point,[0,3,7].includes(i)?2:1,0xffe6ad);
  }else{
    for(let x=36;x<w-37;x++)for(let y=0;y<h;y++){
      const a=Math.min(1,Math.max(0,(w-35-x)/72));
      p(x,y,mix(get(x,y),night,.86*a));
    }
  }
  return png().toString('base64');
}

function landmarks(){
  const W=480,H=108;
  const {pixel:p,rect:r,line:l,disk:d,glow:g,get,int,rnd,sky,pine,sparkle}=scene(W,H,7329);
  const centers=[69,183,297,411];
  const outline=0x0b1429,shine=0xffecaa,amber=0xe19a54,shade=0x7e4747;
  sky([night,0x16264e,0x444783,0xa96895,0xffbf84],78,181);
  // Clouds have blocky highlights and violet undersides.
  for(let j=0;j<38;j++){
    const x=int(W),y=30+int(57),s=6+int(10);
    for(let i=0;i<5;i++){
      const a=x+int(23),b=y+int(4);
      d(a,b,s,0xf5a792,.44,.37);d(a,b+2,s,0x604b89,.83,.37);
    }
    r(x-16,y+4,55,1,0xffc896,.4);r(x-3,y+6,18,1,0xffc896,.42);
  }
  for(let i=0;i<32;i++){
    const x=int(W),y=46+int(43),z=3+int(6);
    for(let a=-z;a<=z;a++){
      r(x+a,y,1,Math.floor((z-Math.abs(a))*.89)+int(4),0x353564,.7);
      p(x+a,y,0xf4ae8b,.7);
    }
    for(let a=0;a<3;a++)r(x-3+int(7),y-int(6),1,6,0x373663,.77);
  }
  for(let j=1;j<centers.length;j++){
    for(let t=0;t<=1;t+=.045){
      const x=centers[j-1]+114*t,y=60-23*Math.sin(t*Math.PI);
      d(x,y,1,0xffd397,.95);
    }
  }

  function island(x,j){
    const top=[0x6bd7a3,0x86ddba,0xf1ae66,0x97daa2][j];
    const turf=[0x366e67,0x306377,0x974453,0x396d67][j];
    for(let i=-38;i<=38;i++){
      const y=60+int(2)+Math.floor(4*(i/38)**2),b=1-Math.abs(i/39);
      const depth=Math.floor(3+b*20+Math.sin(i*.43)*3+int(9));
      const stone=[0x211e41,0x191c38,0x353256,0x504068][Math.floor((i+38)/4)%4];
      r(x+i,y,1,depth,outline);
      r(x+i,y,1,Math.max(1,depth-2),stone);
      r(x+i,y,1,6+int(5),turf);
      r(x+i,y,1,3+int(3),top);
      p(x+i,y,shine);
      if(int(5)===0)r(x+i,y+4,1,8+int(12),0x347780);
      if(int(4)===0)d(x+i,y+8+int(6),1,0x906082,.6);
    }
    // Water falls off the far rocks into the haze.
    const f=x+[-24,20,-22,21][j];
    for(let i=-3;i<=3;i++){
      r(f+i,64,1,26+int(8),[0x4770ae,0x54aece,0xa3f6e8,0x74d9e5,0x46aec4,0x4188bc,0x2a4e88][i+3]);
      for(let a=0;a<3;a++)p(f+i,66+int(23),0xe2ffff);
    }
    for(let i=0;i<9;i++){
      const a=x+(i%2?1:-1)*(19+int(15));
      pine(a,61,5+int(16),0x132441,0x56b8ab);
    }
    for(let i=0;i<45;i++){
      const a=x+int(69)-34,b=58+int(7);
      if(Math.abs(a-x)<16)continue;
      d(a,b,1+int(2),turf);r(a-1,b-1,2,1,top);
      if(i%3===1)p(a,b-2,i%2?0xff9080:shine);
    }
    r(x-20,61,41,3,outline);r(x-18,60,37,2,0x615570);r(x-16,60,33,1,0xb7a09d);
  }
  centers.forEach(island);

  // Website · a cut stone arch with a pool of light.
  function gate(x){
    g(x,37,39,0x1feacb,.7);
    for(let i=-19;i<=19;i++){
      const y=39-Math.floor(Math.sqrt(361-i*i));
      r(x+i,y,1,60-y,outline);
      if(Math.abs(i)<18)r(x+i,y+2,1,58-y,i<0?0x5876a0:0x334563);
      if(Math.abs(i)<=13){
        const b=39-Math.floor(Math.sqrt(169-i*i));
        r(x+i,b,1,60-b,0x8efbff);
        r(x+i,b+2,1,58-b,0x2774a5);
        if(Math.abs(i)<12)r(x+i,b+3,1,57-b,0x123160);
      }
      if(i%5===0&&Math.abs(i)<=16)l(x+i,y+1,x+i*.76,y+6,outline);
    }
    for(let j of [-1,1]){
      const a=x+j*16;
      for(let y of [36,44,51,57]){
        r(a-4,y,9,3,outline);r(a-4,y,8,1,0xa8c8d5);
        if(y===36||y===57)r(a-3,y+1,6,1,amber);
      }
      for(let y of [39,46,53])r(a-2,y,1,4,0x8ca4ca);
    }
    for(let i=0;i<4;i++){
      r(x-11-i*2,56+i*2,23+i*4,2,0x334666);
      r(x-11-i*2,56+i*2,23+i*4,1,0x8db4c6);
    }
    for(let j=0;j<5;j++)r(x-1-j,15+j,3+2*j,10-j,amber);
    d(x,21,3,outline);d(x,21,2,0x52fbf0);p(x,20,0xffffff);
    g(x,44,18,0x27ffff,.81);sparkle(x,42,4,0xeaffff);
    for(let i=0;i<13;i++)p(x+int(19)-9,33+int(20),0xf1ffec);
  }
  // Writing · an open volume and a peacock-blue quill.
  function volume(x){
    for(let i=-24;i<=24;i++){
      const a=Math.abs(i),t=35-Math.round(Math.sin(Math.PI*a/24)*4)-Math.floor(a/7);
      r(x+i,t,1,60-t,outline);
      r(x+i,t+2,1,57-t,0xa8545f);
      r(x+i,t+4,1,53-t,0x693953);
      if(a<22){
        r(x+i,t,1,21,0x99574a);
        r(x+i,t+1,1,18,a<3?0xd39b76:0xffd993);
        r(x+i,t+1,1,2,0xfff7c8);
        if(a>3&&a<18)for(let j=0;j<3;j++)p(x+i,t+6+4*j,0xbe7459);
      }
    }
    r(x-1,36,2,23,0xb96b50);r(x-12,49,4,13,0xdf3946);r(x-12,49,1,13,0xff9265);
    for(let i=0;i<28;i++){
      const u=x+8+i*.72,v=42-i;
      const s=Math.round(6*Math.sin(Math.PI*i/28));
      const k=[9,10,15,20].includes(i)?2:0;
      l(u-s,v,u+s-k,v,outline);
      l(u-s+1,v,u+.1,v,0x46c7dd);l(u+1,v,u+s-k,v,0x5361b7);p(u-s,v,0xb7fcff);
    }
    l(x+4,48,x+26,18,0xffefa4);sparkle(x-14,20,2,shine);
  }
  // Résumé · parchment, cylindrical rollers and a wax seal.
  function scroll(x){
    r(x-17,22,34,37,outline);r(x-15,22,30,36,0xe49c60);
    r(x-12,23,25,34,0xffe2a0);r(x-10,25,2,32,0xffefbb);
    for(let y of [22,56]){
      r(x-22,y-2,44,7,outline);r(x-20,y-1,40,5,shade);
      r(x-18,y-2,36,5,amber);r(x-18,y-1,36,2,shine);
      for(let u of [-19,19])r(x+u,y-2,2,6,amber);
    }
    for(let i=0;i<5;i++)r(x-8,29+4*i,[12,18,15,16,10][i],i?1:2,0x9b614f);
    r(x+4,50,5,14,0xab2342);r(x+11,51,5,12,0xc33149);
    d(x+10,50,8,0x742743);d(x+10,49,7,0xe43d47);d(x+10,49,5,0xa82546);
    sparkle(x+10,49,3,shine);
  }
  // Contact · a red post box with a winged envelope.
  function post(x){
    r(x-4,43,8,17,outline);r(x-3,43,5,17,0x985342);r(x-3,47,1,13,0xf0a564);
    r(x-22,44,44,5,outline);r(x-21,45,42,2,0xb36140);r(x-20,45,41,1,shine);
    r(x-10,24,21,20,outline);d(x-10,34,11,outline);d(x+10,34,11,outline);
    r(x-20,33,41,11,outline);
    r(x-10,25,21,18,0xe55248);d(x+10,34,9,0xe55248);r(x+8,34,12,9,0xe55248);
    r(x,37,20,6,0xb93446);r(x-10,25,23,2,0xffae64);
    d(x-10,34,9,0xff8051);r(x-19,34,19,9,0xff8051);d(x-10,34,7,0x402043);
    r(x-17,34,15,9,0x402043);r(x+6,14,2,19,outline);
    r(x+7,14,12,7,0xff5351);r(x+7,14,12,2,0xffbd70);d(x+7,33,2,shine);
    r(x-27,32,24,13,outline);r(x-26,33,22,11,0xfff4c9);
    l(x-26,34,x-15,40,shade);l(x-15,40,x-5,34,shade);d(x-15,40,1,0xee3743);
    for(let j=0;j<3;j++)r(x-34+j*2,30+j*3,9-j,2,0xc3fdfa);
    sparkle(x-13,16,2,shine);
  }
  [gate,volume,scroll,post].forEach((draw,i)=>draw(centers[i]));
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const a=Math.min(1,Math.max(0,(y-73)/30));
    const edge=Math.min(x,W-x-1);
    p(x,y,mix(get(x,y),night,Math.max(a*a,1-(edge-10)/26,1-y/14)));
  }
  return centers.map((cx,i)=>{
    const tile=canvas(120,H);
    for(let y=0;y<H;y++)for(let x=0;x<120;x++)tile.pixel(x,y,get(x+120*i,y));
    return {center:cx-120*i,src:tile.png().toString('base64')};
  });
}

module.exports={observatory,landmarks,birdStars};
