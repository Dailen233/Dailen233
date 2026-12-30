// Secondary action stays clear of the lettering. Coordinates use the 384x156 map.
module.exports=function encounters(id,{anim,at,fill,rect:r,rep,spark,ink}){
 let s='';
 const add=(body,k)=>{s+=anim(body,k)};
 const shine=(x,y,t,col,size=1)=>add(spark(0,0,col),[[t,x,y,0,.2],[t+.28,x,y,1,size],[t+.8,x,y,0,.15]]);
 const gold='#ffe498',white='#e8ffff';
 function ring(x,y,t,color){
  add('<ellipse rx="9" ry="1.8" fill="none" stroke="'+color+'" stroke-width=".8"/>',[[t,x,y,0,.1],[t+.16,x,y,.85,.42],[t+1.32,x,y,0,1.55]]);
 }
 const flock=(col)=>rep(3,i=>at(fill('M-5 -2h3v1h2v1h1v-1h2v-1h3v1H4v1H2v1h-3V0h-2v-1h-2Z',col),i*12,i===1?-5:2,1-i*.15));
 if(id===0){
  // A pair of pennants and a spreading fault in the water after impact.
  for(const [x,c] of [[47,'#67ddff'],[337,'#ff8962']]){
   add(fill('M0 0h4v1h5v3H5V3H0Z',c),[[0,x,13,1,.9,1],[2,x,13,1,1.3,.7],[4,x,13,1,.72,1],[6,x,13,1,1.25,.8],[8,x,13,1,.9,1]]);
   shine(x,13,3+x/120,c);
  }
  // The strike travels back from the inner piers to both rose windows.
  for(const [x,dir,col] of [[47,1,"#91faff"],[337,-1,"#ffad61"]]){
   for(let j=4;j>=0;j--){
    const u=x+16*j*dir,t=1.12+(4-j)*.19;
    shine(u,93,t,gold,.82);
    add(r(-3,0,7,1,col)+r(-1,2,4,1,gold),[[t,u,114,0],[t+.28,u,115,.94],[t+.93,u+dir*2,119,0]]);
   }
   shine(x,50,2.09,col,1.46);
  }
  for(let j=0;j<3;j++)ring(192,107+j*2,.93+j*.24,gold);
  add(flock(ink),[[2,60,29,0],[3,87,22,1],[6,175,33,.88],[7.7,235,19,0]]);
 }
 if(id===1){
  for(const [x,y] of [[22,111],[301,116],[366,111]]){
   s+=at(r(-1,-5,3,6,'#d2e9c3')+fill('M-6 -4v-3h2v-2h2v-1h5v1h2v2h1v3Z','#ee6a65')+r(-3,-8,2,2,white)+r(2,-7,1,1,white),x,y);
  }
  const wing=fill('M0 0L-6 -5V-1L-3 3H-1V1H1V3H4L6 -4Z','#a1ffed')+r(0,-2,1,5,'#104355');
  add(anim(wing,Array.from({length:21},(_,i)=>[i*.4,0,0,1,i%2?.22:1,1])),[[0,68,77,0],[1,83,55],[2,115,29],[3,166,20],[4,217,33],[5,268,20],[5.9,303,27],[6.35,313,36],[7.3,313,36],[8,314,29,0]]);
  for(const s of [-1,1])for(const [u,v,t] of [[4,39,6],[15,35,6.35],[23,38,6.68]])shine(319+s*(2+u),v,t,gold,1);
 }
 if(id===2){
  const smoke=fill('M-5 0v-2h3v-2h5v2h3v3H2v2h-5V1Z','#ffe9d4');
  for(let t of [0,1.5,3,4.5,6]){
   add(smoke,[[t,69,65,0,.22],[t+.45,69,60,.62,.55],[t+1.3,64,55,.38,.87],[Math.min(8,t+2.7),53,46,0,1.48]]);
  }
  const trail=fill('M0 0L-41 -10L-4 -2Z','#90dbff')+r(-2,-1,3,1,white);
  add(trail,[[2.25,183,8,0],[2.75,216,15,.95],[3.38,259,25,.87],[3.77,283,31,0]]);
  shine(259,25,3.1,white,1.2);
  shine(303,59,3.5,'#affaff',1.35);
 }
 if(id===3){
  // Three currents fall at different rates, then the vents ignite in sequence.
  for(const [x,y,h] of [[22,59,49],[48,66,43],[61,84,25]]){
   const flow=r(-1,0,1,6,'#ffef81')+r(1,-4,1,5,'#ff6319')+r(0,4,1,2,gold);
   const keys=[];
   for(let j=0;j<4;j++){
    const t=j*2+(x%5)*.09;
    keys.push([t,x,y,0],[t+.34,x+1,y+h*.2,.94],[t+1.53,x+3,y+h-5,0]);
   }
   add(flow,keys);
  }
  for(const [i,x] of [29,105,157,238,289].entries()){
   const t=1.2+i*.78;
   add(fill('M-9 0h18l-5 -3H3L1 -10L0 -5L-3 -7L-4 -3Z','#ff5321')+r(-1,-4,2,4,gold),[[t,x,111,0,.1],[t+.29,x,111,1],[t+.8,x,111,0,.8,.1]]);
   for(let j=-1;j<=1;j++)add(r(0,0,2,2,gold),[[t+.15,x,108,0],[t+.46,x+5*j,99+3*j,1],[t+.73,x+9*j,101+2*j,.95],[t+1,x+12*j,111,0]]);
  }
  add(r(-1,-7,3,9,'#fff8bc')+r(-2,1,5,2,gold),[[4.5,335,94,0],[4.75,335,90,1],[5.42,335,57,1],[5.58,335,54,0]]);
  shine(335,49,5.18,'#fffec7',2);
  for(const u of [313,357])shine(u,42,5.54,gold,1.15);
 }
 if(id===4){
  // An ember travels through the stained glass just before the flock emerges.
  const rose=fill(rep(12,j=>'M'+(Math.round(9*Math.cos(j*Math.PI/6))-1)+' '+(Math.round(9*Math.sin(j*Math.PI/6))-1)+'h2v2h-2Z'),'#ffce94');
  add(rose,[[1.76,325,79,0],[2.14,325,79,.93],[2.84,325,79,.18],[3.36,325,79,0]]);
  shine(325,79,2.05,'#fff1bb',1.45);
  const bat=fill('M-8 -3h4l3 2h2l3-2h4L5 1H2L0 4L-2 1H-5Z','#1a0a25');
  const wing=anim(bat,Array.from({length:17},(_,i)=>[i/2,0,0,1,1,i%2?-.65:1]));
  add(at(wing,0,0)+at(wing,15,-6,.62)+at(wing,22,3,.8),[[2.4,325,79,0],[3.6,307,38],[5.3,199,23],[7,94,36],[7.9,60,16,0]]);
 }
 if(id===5){
  // Independent tail flicks and vertical offsets keep the school from sliding as one sprite.
  const fish=rep(6,j=>{
   const body=fill('M0 0L3 -3H9L13 0L9 3H4Z','#ff8849')+
    fill('M1 0L5 1H10L8 3H4Z','#ffd379')+r(5,-3,1.6,6,white)+r(9,-2,1,4,white)+
    r(2,-1,1.5,1.5,ink)+r(4,-4,4,1,'#ffca61');
   const fin=anim(fill('M0 0L5 -3V3Z','#ff9951'),Array.from({length:17},(_,i)=>[i/2,0,0,1,(i+j)%2?.48:1,1]));
   const y=[2,10,-3,5,14,0][j];
   return at(anim(body+at(fin,12,0),Array.from({length:9},(_,i)=>[i,0,2*Math.sin(j+i*Math.PI/2)])),[0,12,22,30,34,46][j],y,[.96,.72,.63,.84,.54,.51][j]);
  });
  add(fish,[[.7,396,90,0],[2.5,305,101,.94],[4.8,182,98],[7.9,-65,103,0]]);
 }
 if(id===6){
  for(const [x,y] of [[56,80],[340,62]])for(let j=0;j<3;j++){
   const t=j*.49,drop=r(0,0,1,9,white,.83)+r(1,-3,1,2,white);
   add(drop,Array.from({length:4},(_,k)=>[[t+k*1.5,x+j*2,y,0],[t+k*1.5+.32,x+j*2,y+9,.93],[t+k*1.5+1,x+j*2,y+35,0]]).flat());
  }
  add(flock('#494463'),[[1,392,31,0],[2,344,20],[6,117,31],[8,-24,11,0]]);
 }
 if(id===7||id===18){
  for(let j=0;j<9;j++)ring((id===7?[42,312,87,296,16,339,68,362,51]:[42,312,87,247,139,339,68,278,117])[j],id===7?128+j%3*3:106+j*7%13,.5+j*.7,id===7?(j%2?'#fd7bce':'#65faff'):white);
 }
 if(id===8){
  // Keep the hooves on the ridge at y=114 and alternate the two leg pairs.
  const plum='#2d152e';
  const bodies=rep(3,j=>at(
   fill('M-3 -10H0V-12H2V-9L4 -6H6L8 -10H11L14 -6H16L17 -2H16L15 -4L12 -3H5L2 -5L0 -9H-3Z',plum)+
   r(6,-7,7,2,j===0?'#e15d2f':'#b43c37')+r(7,-5,5,1,gold)+r(9,-6,1,2,'#51d8cc')+
   (j===0?r(7,-13,3,5,plum)+r(7,-15,3,2,gold)+r(6,-14,1,2,'#f17d33'):
    r(6,-10,7,2,'#78303a')+r(7,-10,1,2,gold)+r(11,-10,1,2,gold)),j*23,0,1));
  const legs=[-1,1].map(dir=>anim(rep(3,j=>at(fill('M4 -5H6L5 0H4ZM13 -5H15L16 0H14Z',plum),23*j,0,1)),
   Array.from({length:17},(_,i)=>[i/2,(i%2?1:-1)*dir,0]))).join('');
  const tethers=fill('M15 -5Q18 -4 23 -9M38 -5Q41 -4 46 -9','none','stroke="#502039" stroke-width=".6"');
  add(legs+bodies+tethers,[[0,275,114,0],[1.5,262,114,1],[6.4,220,114,1],[8,207,114,0]]);
  for(const [x,y,t] of [[28,43,1.45],[355,49,2.1]]){
   shine(x,y,t,'#afffff',1.6);
   add(r(-1,0,3,1,gold)+r(0,-1,1,3,white),[[t,x,y,0],[t+.36,x,y,1],[t+1.8,x,102,.93],[t+2,x,105,0]]);
  }
 }
 if(id===13){
  const pole=anim(r(-.45,-6,.9,19,'#50382a')+r(-.45,8,.9,4,'#a87b46'),
   [[0,1,-9,1,1,1,24],[1.7,1,-9,1,1,1,-29],[2.2,1,-10,1,1,.72,24],[4,1,-9,1,1,1,-29],[4.5,1,-10,1,1,.72,24],[6.6,1,-9,1,1,1,-24],[8,1,-9,1,1,1,-22]]);
  const skiff=fill('M-19 -5L-12 -3H12L18 -5L12 0H-11Z',ink)+r(-13,-3,26,1,'#945337')+
   fill('M2 -4L3 -12H6L9 -4Z',ink)+r(3,-12,2,2,'#d99d67')+
   fill('M-1 -12L4 -16L10 -12Z','#67372c')+r(-1,-13,11,1,'#d7974d')+
   fill('M1 -10H6L5 -8H0Z','#98402f')+pole+
   r(-11,-10,1,7,ink)+r(-12,-9,3,4,'#e64a1f')+r(-11,-8,1,2,gold)+
   r(-10,1,23,1,ink,.46)+r(-13,3,4,1,gold,.84)+r(-10,5,2,1,gold,.64);
  add(skiff,[[0,156,114,0],[1,145,116,1],[3,128,114,1],[5,107,116,1],[6.8,90,114,1],[8,87,114,0]]);
  for(const [x,t] of [[275,.7],[63,3],[244,5.5]])ring(x,119,t,white);
  for(const [x,t] of [[151,1.6],[125,3.9],[98,6.4]])ring(x,116,t,white);
  for(const x of [43,80]){
   const shimmer=r(-2,0,4,1,gold)+r(0,3,3,1,'#ec733c')+r(-1,6,2,1,gold);
   add(shimmer,Array.from({length:9},(_,i)=>[i,x+i%2,122,(i+x)%2?.25:.82,1,i%2?.6:1]));
  }
  for(let j=0;j<3;j++){
   const drops=rep(24,i=>'M'+((i*79+j*33)%411)+' '+((i*47+j*13)%270-136)+'l-1 5');
   add('<path d="'+drops+'" stroke="#fff8df" stroke-width=".53"/>',[[0,20,0,0],[1,16,19,.39],[7,-6,133,.39],[8,-10,152,0]]);
  }
  const streams=rep(3,j=>r(j*3,j*4,1,7,"#fff6d1")+r(j*3+1,j*4-5,1,2,white));
  add(streams,Array.from({length:5},(_,i)=>[[i*1.57,311,57,0],[i*1.57+.5,311,70,.75],[i*1.57+1.4,311,92,0]]).flat());
 }
 if(id===9){
  const fur='#ffefce',red='#c52949';
  const tail=fill('M0 0Q11 0 12 -9L10 -15Q18 -10 16 -4Q14 2 0 2Z',fur)+fill('M11 -5L16 -7Q18 -1 8 1Z','#ffad69');
  const body=fill('M-7 0L-6 -8L-2 -12L3 -9L6 -4L6 0Z',fur)+r(-4,-5,1,5,'#efae8d')+r(1,-5,1,5,'#efae8d');
  const head=fill('M-7 -1L-7 -9L-3 -6H2L7 -10L6 -2L3 2L0 4L-4 2Z',fur)+
   fill('M-6 -7L-4 -5H-6ZM4 -5L6 -8V-5ZM-6 -2L-2 0H-5ZM3 0L6 -2L5 0Z',red)+
   r(-4,-2,2,1,ink)+r(2,-2,2,1,ink)+r(-1,1,2,1,ink);
  const fox=anim(tail,[[0,1,-2,1,1,1,0],[2,1,-2,1,1,1,-19],[4,1,-2],[6,1,-2,1,1,1,-9],[8,1,-2]])+
   body+anim(head,[[0,0,-10],[1.45,0,-10,1,1,1,8],[2.7,-1,-11,1,1,1,-17],[4,0,-10],[8,0,-10]])+
   r(-5,-8,10,2,red)+r(-1,-7,2,2,gold);
  s+=at(fox,48,105);
  shine(48,99,2.35,gold,.75);
  const hull=fill('M-16 -3H16L11 0H-9Z',ink)+r(-4,-10,1,8,ink)+r(-5,-7,3,4,gold)+r(3,-8,3,5,ink)+fill('M0 -8l4-4 5 4Z',id===9?'#b4384c':ink);
  add(hull+r(-8,2,11,1,gold,.5),[[0,161,119,0],[2,147,118],[5,123,120],[8,106,118,0]]);
 }
 if(id===10){
  const panel=r(0,-5,18,10,ink)+r(1,-4,16,8,'#535be3')+
   rep(4,i=>r(1+i*4,-4,1,8,'#8fbfff'))+r(0,0,18,1,ink)+r(0,-5,18,1,white);
  const probe=at(panel,-24,0)+at(panel,6,0)+r(-6,-5,12,11,ink)+
   r(-5,-4,10,8,'#dc813a')+r(-4,-3,8,3,gold)+r(-2,1,4,2,white)+
   r(0,5,1,4,gold)+fill('M-5 7H6L3 10H-2Z','#efffff')+r(-1,10,2,2,'#65efff');
  add(probe,[[0,56,13,0,.52,.52,15],[1.55,114,23,1,.78,.78,10],[3.1,164,24,1,1,1,0],[5.1,229,19,1,.85,.85,-8],[7,280,11,0,.58,.58,-19]]);
  const pulse=spark(0,0,'#9affff')+r(-1,-1,2,2,white);
  add(pulse,[[1.65,58,48,0],[2,58,48,1],[2.55,101,36],[3.1,164,36],[3.85,206,18],[4.55,251,33],[5.3,302,34],[6,337,70],[6.3,337,70,0]]);
  shine(58,48,1.7,gold,1.55);shine(337,70,5.74,white,1.65);
  for(const x of [321,353])shine(x,85,6.18,'#a2ffdc',1.15);
 }
 if(id===11){
  for(const x of [48,336]){
   add(r(0,0,1,19,gold)+r(-3,17,7,6,'#c17836')+r(-2,17,4,2,gold),Array.from({length:9},(_,i)=>[i,x,85,1,1,1,(i%2?1:-1)*15]));
   shine(x,60,x===48?3:5,gold,1.6);
  }
 }
 if(id===12){
  for(let j=0;j<4;j++)add(r(-9,0,15,1,gold,.66)+r(-16,2,10,1,'#ff9345',.75),[[1+j,42,106,0],[2+j,46,108,.96],[3.7+j,49,111,0]]);
 }
 if(id===14){
  // Light enters through a crack, then splits into a fan behind the word.
  const rays=['#ae80ff','#4ccfff','#87fff3'].map((c,i)=>
   fill('M332 54L'+(225+i*22)+' 114h11Z',c,'opacity=".31"')).join('');
  add(fill('M353 0H360L332 54Z','#cffeff','opacity=".3"')+rays,
   [[.4,0,0,0],[1.15,0,0,1],[2.25,0,0,.12],[4,0,0,.79],[5.2,0,0,0],[6.7,0,0,.67],[8,0,0,0]]);
  const jewel=fill('M0 -21L12 -4L9 6L0 19L-10 5L-12 -4Z','#131942')+
   fill('M0 -19L11 -4L8 5L0 17L-9 4L-11 -4Z','#856aff')+
   fill('M0 -19L-11 -4L-4 -6L0 17L3 -5Z','#56eefd')+
   fill('M0 -19L3 -5L11 -4L6 -6Z','#ffddff')+
   fill('M-11 -4L-4 -6L0 17Z','#3362d0')+
   fill('M3 -5L11 -4L0 17Z','#5c39ba')+
   fill('M0 -19L-4 -6L-11 -4ZM-3 -4L3 -5L0 3Z','#eaffff');
  add(jewel,[[0,332,63,.7,.75],[1.14,332,54],[2.6,332,50],[4,332,54],[5.4,332,49],[6.7,332,54],[8,332,63,.7,.75]]);
  shine(332,52,.85,white,1.4);shine(327,47,3.74,white,1.15);
  for(let j=0;j<3;j++)ring(230+j*22,114,1.17+j*.13,white);
 }
 if(id===15){
  const fin=anim(fill('M0 1Q-4 -1 -8 -4L-6 0L-9 4Q-4 4 0 2Z','#315490'),
    [[0,0,0,1,1,1,16],[2,0,0,1,1,1,-24],[4,0,0,1,1,1,22],[6,0,0,1,1,1,-18],[8,0,0,1,1,1,16]]);
  const calf=fin+fill('M-1 0L6 -2L8 -5L10 -4Q22 -9 25 -2Q26 4 16 5Q9 6 -1 2Z','#34537b')+
   fill('M1 1Q19 0 25 -2Q24 5 15 5Z','#c5efff')+
   fill('M5 -1Q14 -7 22 -4L14 -4ZM11 1L6 7L15 2Z','#679eda')+
   r(19,-1,2,2,ink)+r(19,-1,1,1,white)+r(13,-2,2,1,'#95faff');
  add(calf,[[1,-35,48,0],[3,27,25,1,.91,.91,-7],[4.7,88,22,1,.94,.94,-8],[6.2,203,23,1],[8,310,36,0]]);
  add(fill('M0 -2L-157 -14V8L0 2Z','#fff4b7'),[[4.73,343,53,0,1,1,17],[5.4,343,53,.26,1,1,12],[6.4,343,53,.08,1,1,-4],[7,343,53,0]]);
  shine(343,53,5.19,white,1.65);
  shine(44,91,.53,gold,.87);
 }
 if(id===16){
  for(let x of [42,342])s+=at(r(-1,-20,2,20,ink)+r(-4,-27,8,13,ink)+r(-2,-25,4,4,'#63dfbb')+anim(r(-2,-25,4,4,ink)+r(-2,-19,4,4,'#ff5b47'),[[0,0,0,0],[x===42?2.87:5.87,0,0,0],[x===42?2.95:5.95,0,0,1],[7.5,0,0,1],[8,0,0,0]]),x,106);
 }
 if(id===17){
  for(const x of [103,281])for(let j=-1;j<=1;j++){
   const u=x+j*8,y=j?91:84;
   add(fill('M-1 0H1V-2H2L0 -7L-2 -2H-1Z',gold)+r(0,-3,1,3,white),Array.from({length:25},(_,i)=>[i/3,u,y,1,1,.86+.14*Math.sin(i*2+u),11*Math.sin(i*Math.PI/2+u)]));
  }
  // A glint moves from one jewel to the next on the rose window.
  for(let i=0;i<8;i++){
   const a=(i+8.5)*Math.PI/8;
   shine(192+46*Math.cos(a),60+46*Math.sin(a),1.5+i*.68,white,1.4);
  }
  for(const [x,y] of [[83,37],[111,23],[271,27],[299,43]]){
   add(r(-3,-3,7,6,'#fff2a4'),Array.from({length:17},(_,j)=>[j/2,x,y,.2+.15*Math.sin(x+j*Math.PI/4)]));
  }
  shine(55,81,4.2,gold);shine(331,108,5.35,gold);
 }
 if(id===18){
  add(flock(ink),[[1,380,57,0],[3,303,36],[6,146,21],[8,83,31,0]]);
 }
 if(id===19){
  const fur={k:ink,o:'#ea8542',s:'#ad4832',h:'#ffbe6a',w:'#ffedcf',b:'#83ddda',p:'#fc9485'};
  const rows=[
   '..kk..............kk..',
   '..khk............kbk..',
   '..khhk..........kbbk..',
   '..khphkkkkkkkkkkbpbk..',
   '..khpphhsshsshhbppbk..',
   '..khoooohsoshooooobk..',
   '.khoooooowwoooooooobk.',
   '.khooooowwwwooooooobk.',
   '.ksooooowwwwoooooosbk.',
   '.koooowwwppwwwwoooobk.',
   '..kswwwwwwwwwwwwwwbk..',
   '..kwwwkkwwwwwwkkwwwk..',
   '..kwbwkwkkkkkkwkwbwk..',
   '...kkkk........kkkk...'];
  let cat=Object.entries(fur).map(([c,col])=>fill(rows.map((row,y)=>[...row].map((ch,x)=>ch===c?'M'+(x-11)+' '+(y-13)+'h1v1h-1Z':'').join('')).join(''),col)).join('');
  const eye=r(-1,-1,3,3,ink)+r(0,-1,1,1,white);
  cat+=anim(at(eye,-5,0)+at(eye,5,0),[[0,0,-6],[3.48,0,-6,1,1,.2],[3.66,0,-6],[5.73,0,-6,1,1,.2],[5.9,0,-6]],true);
  add(cat,[[2,81,122,0,.6,.1],[2.8,81,122,1,1,1],[4,81,122,1,1,1,-5],[6,81,122,1,1,1,4],[7,81,122,1],[7.55,81,122,0,1,.1]]);
 }
 return s;
};
