// Small project landscapes. Run with node tools/scenes.cjs
const fs=require('node:fs'),path=require('node:path');
let seed=59;
const roll=n=>Math.floor(n*(seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const rect=(x,y,w,h)=>'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'z';
for(const [name,palette] of Object.entries({
  parser:'050818 0c1440 112566 1a439b 166fbf 249de1 40d8ff 87f4ff e7ffff',
  fire:'110c25 2e1642 5a2255 993554 e9574d ff834b ffb058 ffe28a fffacb',
  gallery:'090621 211047 421874 6e29ad 9c42ee c771ff f49aff fccafa fffaff'
})){
  const pal=palette.split(' ');
  const layers=[];
  function draw(c,d){layers.push('<path fill="#'+pal[c]+'" d="'+d+'"/>')}
  const block=(c,...args)=>draw(c,rect(...args));
  block(0,0,0,128,52);
  for(let i=0;i<5;i++)block(i+1,0,[12,21,28,34,39][i],128,40);
  for(let i=0;i<58;i++){
    let x=roll(127),y=roll(27);
    if(x>38&&x<90)continue;
    if(i%9===0)draw(7,rect(x-1,y,3,1)+rect(x,y-1,1,3));
    else block(roll(4)+3,x,y,1,1);
  }
  function ridge(c,h,amp){
    let d='',y=0;
    for(let i=0;i<128;i+=2){
      y=Math.min(5,Math.max(-4,y+roll(5)-2));
      const v=Math.round(h-amp*Math.abs(i-64)/64)+y;
      d+=rect(i,v,2,55-v);
    }
    draw(c,d);
  }
  if(name==='fire'){
    for(let i=-14;i<=14;i++){
      const half=Math.round(Math.sqrt(14.5**2-i*i));
      if(i===6||i===10)continue;
      block(i<0?8:i<8?7:6,64-half,21+i,half*2,1);
    }
  }
  ridge(2,43,16);
  ridge(1,46,13);
  if(name==='parser'){
    for(let y=0;y<6;y++)block(3,0,39+y*2,128,1);
    for(let x=-6;x<=6;x++){
      for(let y=0;y<=12;y++)block(4,64+x*10+Math.round(x*y*.62),39+y,1,1);
    }
    const r=[];
    for(let i=-4;i<=4;i++){
      const c=i<0?8:i<2?7:6;
      for(const dir of [-1,1])r.push([c,64+(20-2*Math.abs(i))*dir-3,21+2*i,6,2]);
    }
    for(let i=0;i<7;i++)r.push([i<2?8:i<4?7:6,66-i*2,10+3*i,5,4]);
    for(const [,x,y,w,h] of r)block(1,x-1,y-1,w+2,h+4);
    for(const [,x,y,w,h] of r)block(4,x,y+2,w,h);
    for(const args of r)block(...args);
  }
  if(name==='fire'){
    for(let i=0;i<16;i++){
      const x=24+roll(80),y=36+roll(7);
      block(0,x,y,10,8);
      block(6,x+2,y+2,2,1);
    }
    for(const [x,y] of [[43,20],[80,15]]){
      for(let i=0;i<5;i++){
        block(2,x-3+i*i,y-i*3-4,8+i*3,3);
        block(3,x+i*i,y-i*3-5,6+i*3,1);
      }
      for(let i=y;i<44;i++){
        const w=5+Math.floor(((i-y-7)/7)**2);
        block(0,x-w,i,2*w,1);
        block(3,x+(x>64?-w:w-3),i,3,1);
        block(5,x+(x>64?-w:w-1),i,1,1);
      }
      block(0,x-6,y,12,2);
      block(6,x-6,y,12,1);
    }
    block(0,58,29,4,14);
    block(0,65,31,3,11);
    block(7,58,28,4,1);
    block(7,65,30,3,1);
    for(let i=0;i<12;i++)block(6,30+roll(65),41+roll(5),roll(3)+1,1);
  }
  if(name==='gallery'){
    for(const dir of [-1,1]){
      for(let i=0;i<4;i++){
        const x=64+dir*(22+i*12);
        block(0,x-4,17-i*5,8,42);
        block(4,x+(dir===1?-4:3),17-i*5,1,25+i*5);
        block(6,x-4,17-i*5,8,1);
      }
    }
    block(0,50,7,28,34);
    block(4,52,9,24,31);
    block(7,54,11,20,29);
    block(8,56,13,16,27);
    for(let i=0;i<8;i++)block(2,56+i,13+i,15-2*i,27-i*2);
    block(0,56,13,15,26);
    for(let i=0;i<5;i++)block(3+i,56,25+i*3,16,3);
    draw(8,rect(63,17,2,7)+rect(61,19,6,2));
    for(let i=0;i<6;i++){
      block(1,48-i*4,39+i*2,32+i*8,2);
      block(5,48-i*4,39+i*2,32+i*8,1);
      block(7,56-i*2,39+i*2,16+i*4,1);
    }
  }
  ridge(0,56,13);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="512" height="208" viewBox="0 0 128 52" shape-rendering="crispEdges">'+layers.join('')+'</svg>\n';
  fs.writeFileSync(path.join(__dirname,'../assets/'+name+'.svg'),svg);
}
