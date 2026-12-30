// Additional type treatments and choreography. The transformed origin of each
// letter is its left edge at the baseline. One 8-unit cue lasts 5 seconds.
const palette=[
 ['#ffffd6','#ffec83','#ffc650','#ff8d36','#ff4e3f','#aa2339'],
 ['#184042','#153336','#0f2931','#0b212a','#071b22','#be3626'],
 ['#ffffff','#c0fff7','#68f6fc','#799cff','#be87ff','#663aa3'],
 ['#fffdf1','#fff6ac','#ffd597','#ffa091','#f25f8b','#9c3970'],
 ['#fff4d2','#ffde9e','#ffbf60','#fc8a4b','#ed5736','#771e38'],
 ['#fffece','#ffe781','#ffc95b','#e5923e','#c85333','#6b1b34'],
 ['#fffdea','#ffedaf','#a1f7ff','#62cbea','#4d91dc','#234582'],
 ['#eefff0','#bcffd9','#7dffbf','#55efa6','#3be59b','#00756f']
];
const terminal=[
 'M0 0H7V2H9V15H7V17H0ZM2 2V15H6V13H7V4H6V2Z',
 'M1 5H7V7H9V17H2V16H0V11H2V10H7V7H1ZM2 12V15H7V12Z',
 'M3 0H6V3H3ZM1 5H6V15H9V17H0V15H4V7H1Z',
 'M1 0H6V15H9V17H1V15H4V2H1Z',
 'M2 5H7V7H9V12H2V15H8V17H2V16H0V7H2ZM2 7V10H7V7Z',
 'M0 5H7V7H9V17H7V8H6V7H2V17H0Z'
];

function arrive(id,i,ch,x,width,{anim,at,fill,rect,group,star,split}){
 const w=width*2.7;
 // Replace the moving halves with the full outline on the first settled
 // frame. This prevents subpixel clip edges at fractional browser zoom.
 function joined(parts,whole,t){
  return anim(parts,[[0,0,0,1],[t,0,0,0]],true)+anim(whole,[[0,0,0,0],[t,0,0,1]],true);
 }
 let t;
 switch(id){
 case 12: { // The six lanterns leave their warm cores inside the letters.
  t=.82+Math.abs(2.5-i)*.25;
  ch+=at(star(0,-7,'#fff6ac'),w*.52,-4,.30);
  return anim(ch,[[t-.61,w/2,29,0,.12],[t-.28,w*.28,9,.25,.48,.4,-7],[t+.13,0,-4,1,.99,1.06,2],[t+.44,0,0],[4+i*.15,0,-2],[6,0,0]]);
 }
 case 13: { // A calligraphic double stroke, slightly forward of the baseline.
  t=.57+i*.142;
  ch=group(ch,'transform="translate(-4 0) skewX(-10)"');
  const [upper,lower]=split(ch);
  return joined(anim(upper,[[t-.15,-39,5,0],[t+.08,1,-1],[t+.23,0,0]])+
   anim(lower,[[t,27,-7,0],[t+.17,-1,1],[t+.32,0,0]]),ch,t+.32);
 }
 case 14: { // Horizontal fracture. The two halves catch each other in mid-air.
  t=.92+Math.abs(i-2.5)*.17;
  const [upper,lower]=split(ch);
  return joined(anim(upper,[[t-.65,9,-78,0,1,1,21],[t-.13,0,-5],[t,0,1],[t+.18,0,0]])+
    anim(lower,[[t-.64,-16,54,0,.7,.72,-13],[t-.12,0,5],[t,0,-1],[t+.18,0,0]]),ch,t+.18)+
    anim(rect(-3,-22,w+5,1,'#f4ffff'),[[t-.1,0,0,0],[t+.04,0,0,1],[t+.25,0,0,0]]);
 }
 case 15: { // The whistle of the cloud whale lifts the name in one wave.
  t=.69+.148*i;
  ch+=at(fill('M-5 0h2v-2h3v-1h3v2h3v2h-11Z','#fff7d0'),w*.66,-1,.93);
  return anim(ch,[[t-.25,12,18,0,.7,.36,9],[t+.19,2,-9,1,1,1.14,-3],[t+.63,0,1],[t+1.19,0,-1],[t+2.15,0,-3],[t+4,0,1],[7.5,0,0]]);
 }
 case 16: { // A railway stamp, locked in by the passing engine.
  t=.74+i*.132;
  const cap=i===0||i===3||i===2?-46:-32;
  ch+=rect(0,cap,w-3,1.4,'#ffebae')+rect(0,-4,w-3,1,'#95332b',.65);
  return anim(ch,[[t-.23,-14,-7,0,1.23,1.47],[t,-2,3,1,1,.9],[t+.12,0,-2],[t+.22,0,0]]);
 }
 case 17: { // Thin pages turn around their inner spines.
  t=.56+Math.abs(2.5-i)*.25;
  const side=i<3?-1:1;
  ch+=at(star(0,-7,'#fff5b6'),w*.62,i===0||i===3||i===2?-46:-32,.58);
  return anim(ch,[[t-.2,-x,14,0,.025,.42,-side*30],[t+.12,-x*.3,-2,1,.08,1,side*4],[t+.42,0,0,1,1.1,1],[t+.6,0,0]]);
 }
 case 18: { // The lens pivots from the near rocks toward the horizon.
  t=.48+i*.218;
  ch+=rect(3,-1,w-4,1,'#d9fffa');
  return anim(ch,[[t-.12,0,0,0],[t+.12,0,0,1]]);
 }
 case 19: { // Terminal placement is intentionally discrete.
  t=.56+i*.215;
  return anim(ch,[[0,0,0,0],[t,0,0,1]],true);
 }
 }
}

function action(id,{anim,at,fill,rect,rep,int,spark,star,cycle,group,ink,define,use,focusOn}){
 let back='',front='';
 const mark=(name,body)=>{define('<g id="'+name+'">'+body+'</g>');return use(name)};
 const lantern=markIf(12,'paper',()=>rect(-4,-4,8,9,'#ea3c19')+rect(-3,-6,6,11,'#ff8944')+rect(-2,-5,4,9,'#ffd35b')+
   rect(-1,-1,2,5,'#ffffde')+rect(-2,5,4,1,'#9c223a')+rect(-.5,6,1,2,'#ff5924'));
 function markIf(n,key,paint){return id===n?mark(key,paint()):''}
 if(id===12){
  for(let i=0;i<6;i++){
   const x=[110,150,180,204,233,271][i],t=.82+Math.abs(2.5-i)*.25;
   front+=anim(lantern,[[.14,x,117,0,.44],[t-.47,x-5,105,1],[t,x,69,1,1.32],[t+.18,x+2,45,.65,.88],[t+.58,x+6,20,0,.35]]);
  }
  for(let j=0;j<3;j++){
   const drift=rep(7,()=>at(lantern,13+int(359),int(68),.28+.11*j));
   back+=anim(drift,[[0,0,52,0],[1,1,45,.9],[4,10,19],[7,5,-19],[8,7,-33,0]]);
   const streaks=rep(16,()=>{const x=24+int(349),y=107+int(17),w=2+int(9);return 'M'+x+' '+y+'h'+w+'v1h-'+w+'Z'});
   back+=cycle(fill(streaks,'#ffa247','opacity=".55"'),'wink',2+j,-j,'opacity=".7"');
  }
  const paddle=mark('millPaddle',rect(-1,-21,2,21,ink)+rect(-4,-20,8,3,'#8d4343')+rect(-4,-20,8,1,'#ffc06b'));
  const wheel=rep(12,j=>group(paddle,'transform="rotate('+30*j+')"'))+
   '<circle r="16" fill="none" stroke="#25152e" stroke-width="4"/><circle r="16" fill="none" stroke="#de7952"/>'+
   rect(-4,-4,8,8,ink)+rect(-2,-2,4,4,'#ffbe55');
  back+=anim(wheel,[[0,36,87,1,1,1,0],[8,36,87,1,1,1,150]]);
  const boat=fill('M-21 -6L-14 -4H14L21 -7L16 -1L10 1H-12Z',ink)+
   rect(-14,-4,29,1,'#bd542f')+rect(-11,-10,21,6,ink)+
   rep(4,j=>rect(-10+j*5,-9,4,4,j%2?'#ffb048':'#ffdd86'))+
   fill('M-15 -12L-9 -11L-5 -14H4L9 -11L15 -12L11 -9H-12Z','#341630')+
   rect(-6,-13,12,1,'#cb6749')+rect(15,-12,1,8,ink)+rect(14,-11,3,4,'#ff5225')+rect(15,-10,1,2,'#fff4a1')+
   rect(-13,2,22,1,ink,.7)+rect(12,3,6,1,'#ffa446')+rect(-23,1,10,1,'#ffc17d');
  back+=anim(boat,[[0,74,118],[2,90,117],[4,108,119],[6,126,117],[8,142,118]]);
 }
 if(id===13){
  const leaf=mark('leaf',fill('M-5 1l4 -3h4l3 1l-4 2h-4Z','#b52a21')+rect(-1,-1,3,1,'#ff8955'));
  for(let j=0;j<4;j++){
   let leaves=rep(6,()=>at(leaf,int(419)-35,int(122)-44,.35+int(4)*.14));
   front+=anim(leaves,[[0,0,0,.16],[2.2,23,28,1,1,.48,4],[4,15,52,.86,.89,1,-2],[6,42,70,.86,1,.36,2],[8,77,107,0]]);
  }
  const cut=fill('M-100 7L-65 3L-22 -2L9 -1L18 -4L28 -3L24 0L39 -2L42 1L-14 4Z','#17252b')+rect(-34,5,42,1,'#be392c');
  front+=anim(cut,[[.3,34,82,0,.2],[.57,99,75,1],[1.39,306,55,1],[1.83,420,45,0]]);
  front+=anim(fill('M-135 1L-13 -2L137 0L88 2L-120 3Z','#db3125'),[[1.36,277,95,0,.01],[1.63,192,97,.86,.82,.56],[2.3,184,98,.35,.72,.39],[6.9,184,98,.35,.72,.39],[7.8,184,98,0,.74,.42]]);
  const bird=fill('M-4 -2L0 0L5 -3L1 1H-1Z','#1b3643');
  back+=anim(bird+at(bird,12,-5,.69)+at(bird,16,2,.45),[[0,118,43],[4,165,29],[8,211,24]]);
 }
 if(id===14){
  const shard=mark('shard',fill('M-3 2L0 -10L4 2L0 7Z','#777cff')+fill('M-3 2L0 -10V7Z','#84fbff')+fill('M0 -10L4 2L0 -1Z','#c8ffff'));
  for(let j=0;j<3;j++){
   const pieces=rep(6,()=>at(shard,39+int(301),int(50),.14+int(6)*.11));
   back+=anim(pieces,[[0,0,79,0],[1.7,-4,56,.91],[4,3,34,1],[7,-1,10,.77],[8,2,-1,0]]);
  }
  for(let j=0;j<6;j++){
   const x=[43,76,87,315,37,349][j],y=[37,59,91,64,71,64][j],t=.4+j*.76;
   front+=anim(star(0,-7,'#e8ffff'),[[t,x,y,0,.3],[t+.31,x,y,1,1.3],[t+.78,x,y,0,.2]]);
  }
  back+=anim('<ellipse rx="99" ry="10" fill="none" stroke="#73ebff"/>',[[1.1,192,117,0,.05],[1.46,192,117,1,.78],[2.17,192,117,0,1.63]]);
 }
 if(id===15){
  // The tail stock and the two lobes rotate separately around the tail joint.
  const tail=fill('M1 -2Q-8 0 -18 -8L-25 -8Q-24 -1 -15 3Q-19 7 -28 7Q-22 15 -13 11L1 2Z','#244379')+
   fill('M-24 -7L-18 -6L-10 0L-19 -4ZM-25 8Q-17 8 -11 4L-16 9Z','#659acc');
  const stock=fill('M1 -4Q-14 1 -27 -4L-28 0Q-17 6 2 6Z','#122456');
  const flap=(shape,q)=>anim(shape,[[0,0,0,1,1,1,-q],[1.8,0,0,1,1,1,q],[4,0,0,1,1,1,-q],[5.8,0,0,1,1,1,q],[8,0,0,1,1,1,-q]]);
  const city=require('./whalecity.cjs')({at,fill,rect,rep,cycle,anim,star});
  const wake=fill('M-55 0Q-85 -4 -125 7Q-91 -1 -55 3ZM-45 4Q-73 14 -112 12Q-76 17 -45 5Z','#72eaff','opacity=".58"');
  const whale=wake+at(flap(stock+at(flap(tail,13),-26,-2),9),-29,0)+city+
   fill('M-33 -4Q-20 -7 -11 -12Q18 -21 40 -15Q53 -11 50 1Q44 17 12 15Q-5 14 -22 7L-33 6','#122456','stroke="#86faff" stroke-width=".65"')+
   fill('M-31 4Q-4 3 16 -3Q39 -9 50 -3Q47 15 14 15Q-10 12 -31 4Z','#b1eafa')+
   fill('M-29 -4Q12 -23 43 -13Q22 -15 10 -10L-12 -5Z','#26579b')+
   fill('M-30 -4Q0 -19 29 -17Q-5 -14 -30 -4ZM-31 4Q-2 2 17 -4Q36 -10 50 -3Q36 -7 14 -1L-19 5Z','#79fff7')+
   fill('M11 4Q35 7 49 -2Q40 8 11 4ZM12 8Q33 11 46 4Q34 12 12 8ZM10 11Q30 14 40 9Q30 15 10 11Z','#5880b4')+
   fill('M-19 -3L-5 -7L3 -4L12 -10L20 -8L30 -13L39 -10','none','stroke="#69a6ec" stroke-width=".5"')+
   cycle(fill('M-20 -4h2v2h-2ZM-6 -8h2v2h-2ZM2 -5h2v2H2ZM11 -11h2v2h-2ZM19 -9h2v2h-2ZM29 -14h2v2h-2ZM38 -11h2v2h-2Z','#acffff'),'wink',1.9,-.3,'opacity=".9"')+
   at(star(0,-7,'#fff5ad'),12,-10,.58)+at(star(0,-7,'#fff5ad'),-5,-7,.37)+
   rect(25,-2,5,4,'#112248')+rect(26,-1,2,2,'#ffe278')+rect(27,-1,1,1,'#fff')+
   at(flap(fill('M-6 1Q-9 11 -23 15Q-11 18 6 4Z','#284985','stroke="#66eeff" stroke-width=".7"')+fill('M-5 3Q-10 10 -20 15Q-7 15 3 5Z','#518bd7'),8),8,0);
  back+=anim(whale+focusOn(27,0,4.98,1),[[0,-55,23,1,.7,.57],[1.4,47,20,1,.86,.54],[2.45,127,31,1,1.21,.83],[3.6,180,36,1,1.53,.96],[4.6,213,36,1,1.58,.96],[5.45,258,32,1,1.3,.86],[6.5,339,18,1,.91,.48],[8,479,19,1,.87,.53]]);
  for(let i=0;i<3;i++)back+=anim(rep(5,()=>rect(int(96),int(28),11+int(29),1,'#fff0e0',.45)),[[0,339,18+i*25],[8,-111,15+i*25]]);
 }
 if(id===16){
  const iron='#21132b',brass='#ffc061',rust='#a83132',cream='#fff3a2';
  const wheel=mark('wheel','<circle r="3.5" fill="#291734" stroke="#e59b55" stroke-width="1"/>'+rect(-3,-.5,6,1,brass)+rect(-.5,-3,1,6,brass));
  const rolling=anim(wheel,[[0,0,0,1,1,1,0],[7,0,0,1,1,1,10027]]);
  const coach=mark('car',rect(0,-21,49,16,iron)+rect(1,-18,47,11,rust)+rect(-1,-22,51,2,iron)+
   rect(2,-23,45,1,'#944445')+rect(1,-8,47,1,brass)+
   rep(7,i=>rect(3+i*6,-17,5,8,iron)+rect(4+i*6,-16,3,6,i%3?cream:'#ff9847'))+
   rect(2,-14,44,1,'#7b2630')+rect(-2,-6,54,2,iron)+rep(4,i=>at(rolling,[5,13,36,44][i],-3,.8)));
  const boiler=rect(-51,-17,43,12,iron)+rect(-48,-16,38,4,'#873345')+
   rect(-48,-16,37,1,'#e2733e')+rep(4,j=>rect(-45+10*j,-17,2,11,brass))+
   rect(-39,-21,7,5,iron)+rect(-38,-22,5,2,brass)+
   rect(-22,-26,6,10,iron)+rect(-24,-28,10,4,iron)+rect(-24,-26,10,1,brass)+
   rect(-10,-20,5,6,iron)+rect(-8,-19,3,4,cream)+
   fill('M-6 -18L40 -25V-8Z','#fff6a9','opacity=".28"')+
   rect(-68,-9,63,3,iron)+rect(-67,-9,60,1,brass)+fill('M-7 -7L1 0H-10Z',rust);
  const cab=rect(-69,-24,20,18,iron)+rect(-71,-25,24,3,rust)+rect(-71,-25,24,1,brass)+
   rect(-66,-20,14,9,'#ffae42')+rect(-60,-20,2,9,iron)+rect(-66,-20,14,1,cream);
  const rod=rect(-55,-5,26,1.5,'#ffe29c')+rect(-56,-6,3,3,brass)+rect(-31,-6,3,3,brass);
  const train=rep(3,j=>at(coach,-225+j*52,0))+cab+boiler+
   rep(3,j=>at(rolling,-55+j*12,-5,1.4))+at(rolling,-16,-3,.85)+
   cycle(rod,'piston',.224,0,'');
  const puff=mark('steam',fill('M-9 0V-4H-5V-7H2V-5H7V-2H10V3H5V5H-5V3H-9Z','#ffe6b4','opacity=".72"'));
  // Stack at -19, rail y=107. Each puff detaches at the moving chimney.
  for(let j=0;j<11;j++){
   const t=.54+j*.34,x=100*t-39;
   back+=anim(puff,[[t,x,79,0,.25],[t+.22,x-2,73,.85,.64],[t+.7,x-11,61,.54,1.23],[t+1.58,x-33,44,0,1.85]]);
  }
  back+=anim(train,[[0,-20,107],[7,680,107]]);
  const birds=rep(4,i=>at(fill('M-6 -2L0 0L6 -2L1 2H-1Z',iron),i*11,i%2*6,1-i*.14));
  back+=anim(birds,[[0,304,26],[4,160,20],[8,13,37]]);
  for(let i=0;i<3;i++)front+=anim(rep(6,()=>rect(int(180),int(18),int(20)+2,1,'#ffb453',.49)),[[0,-189,95+9*i],[8,470,90+5*i]]);
 }
 if(id===17){
  // Gold-trimmed cover, ribbons and several exposed signatures.
  const gilt='#ffc361',cream='#fff0b0',sepia='#b96931';
  const leaf=mark('page',fill('M-7 -10H4L8 -6V8L-7 10Z',cream)+fill('M4 -10V-6H8Z',gilt)+
   rect(-5,-7,3,4,'#ba4430')+rect(-1,-6,4,1,sepia)+rep(4,i=>rect(-5,-1+i*2,10-i%2*3,.8,sepia)));
  for(let j=0;j<8;j++){
   const side=j%2?-1:1,t=.23+j*.125;
   back+=anim(leaf,[[t,192,96,0,.3],[t+.4,192+side*31,71,1,.55,.85,side*40],[t+1.25,192+side*(75+j*6),26+j*2,.8,.91,1,side*162],[t+3.17,192+side*(143+j*7),73+j,0,.3,.6,side*264]]);
  }
  const half=fill('M0 -7L32 -11V-2L0 2Z','#441427','stroke="#261130" stroke-width="1"')+
   fill('M0 -6Q11 -11 31 -10V-3Q14 -5 0 0Z','#ac4833')+
   fill('M0 -8Q11 -14 29 -12V-5Q12 -6 0 -1Z','#ffbd5f')+
   rep(2,i=>'<path d="M1 '+(-3-i*2)+'Q12 '+(-7-i*2)+' 28 '+(-6-i*2)+'" fill="none" stroke="#bc6b30" stroke-width=".65"/>')+
   fill('M0 -8Q10 -16 29 -15L28 -9Q12 -11 0 -4Z',cream)+
   rep(3,i=>'<path d="M6 '+(-8-i)+'Q13 '+(-11-i)+' '+(24-i*3)+' '+(-10-i)+'" fill="none" stroke="#c88545" stroke-width=".5"/>')+
   rect(29,-5,3,2,gilt);
  let book=half+group(half,'transform="scale(-1 1)"')+
   fill('M13 -6h3v11l-2 -2 -2 2Z','#e53c48')+rect(-2,-5,4,7,sepia)+rect(-1,-5,2,5,gilt);
  const turn=fill('M0 0Q10 -9 28 -7L27 -3Q10 -5 0 2Z','#fff8d1','stroke="#d69246" stroke-width=".6"')+rect(15,-5,8,.7,sepia);
  for(const t of [1.92,3.9,5.8]){
   book+=anim(turn,[[t,0,-7,0,1,1],[t+.17,0,-7,1,.88,1,-9],[t+.49,0,-7,1,.07,1,-64],[t+.51,0,-7,1,-.07,1,64],[t+.87,0,-7,1,-.87,1,8],[t+1,0,-7,0,-1,1]]);
  }
  back+=anim(book,[[0,192,103,1,.05,.83],[.61,192,102,1,1,.89],[3.2,192,101,1,1,.89],[5.4,192,104,1,1,.89],[7.3,192,102,1,1,.89],[7.98,192,103,1,.05,.83]]);
  for(let i=0;i<3;i++)front+=anim(rep(13,()=>rect(int(196)-98,-int(57),1.1,1.1,'#fff897')),[[0,192,132,0],[2,183,102,1],[6,203,54,.48],[8,192,43,0]]);
 }
 if(id===18){
  const beam=fill('M0 -1L342 -18V18L0 1Z','#fff9c4','opacity=".24"')+fill('M0 0L342 -5V5Z','#fff4b4','opacity=".19"');
  back+=anim(beam,[[0,53,36,0,1,1,86],[.37,53,36,.91,1,1,46],[.68,53,36,1,1,1,30],[1.04,53,36,1,1,1,15],[1.85,53,36,1,1,1,6],[3.2,53,36,.53,1,1,-8],[5.3,53,36,.72,1,1,-2],[7.8,53,36,0,1,1,23]]);
  // A cutter running before the squall. The beam catches the canvas on both passes.
  const canvas='M-2 -34L-3 -8H-17L-14 -16L-9 -25ZM2 -31L10 -24L15 -16L17 -9H2Z';
  const rig=fill('M-21 -6L20 -6L16 0H-13Z',ink)+
   fill('M-18 -5H18L16 -3H-15Z','#9f483b')+rect(-19,-6,38,1,'#ffc675')+
   rect(-1,-39,2,34,ink)+rect(-2,-36,1,28,'#d4975a')+
   fill('M-2 -37L-19 -6M1 -35L19 -6M-5 -8L-14 -5M2 -8L11 -5','none','stroke="#23394b" stroke-width=".7"')+
   fill(canvas,'#ffdeb0')+fill('M-2 -34L-3 -8H-17L-14 -13H-6ZM2 -31L5 -15L17 -9H2Z','#88a6b5')+
   fill('M2 -28L10 -23L14 -16L7 -18ZM-5 -25L-7 -14H-13Z','#fff4d2')+
   fill('M2 -23L10 -22M2 -16L15 -15M-10 -21L-3 -20M-14 -15L-3 -14','none','stroke="#af7759" stroke-width=".6"')+
   anim(fill(canvas,'#fffbc5'),[[.84,0,0,0],[1.14,0,0,.76],[1.61,0,0,0],[6.42,0,0,0],[6.96,0,0,.49],[7.39,0,0,0]])+
   rect(4,-10,10,4,ink)+rect(3,-11,12,1,'#a34032')+rep(3,i=>rect(5+i*3,-9,2,2,'#ffd974'))+
   rep(4,i=>rect(-10+4*i,-4,2,1,'#ffe4a6'))+
   anim(fill('M0 0L6 -1L13 1L8 2L12 4L5 3H0Z','#ef4835')+rect(1,0,2,3,'#ffc368'),
    Array.from({length:17},(_,i)=>[i/2,1,-38,1,i%2?.78:1,i%2?1:.7,i%2?-8:6]));
  const wake=anim(rep(3,i=>rect(i*6,i,14-i*2,1,'#a2faff',.9-i*.18)),
   Array.from({length:17},(_,j)=>[j/2,11+(j%2)*4,1+(j%2),j%2?.42:.84]));
  const bow=anim(fill('M0 0h3v1H0ZM4 2h2v1H4ZM-2 3h3v1h-3ZM1 4h8v1H1Z','#dbffff'),
   Array.from({length:17},(_,j)=>[j/2,-17+(j%2)*2,j%2?-5:-2,j%2?.95:.52,1,j%2?1:.46]));
  back+=anim(wake+rig+bow,[[0,360,114,1,.81,.81,-4],[2,346,111,1,.85,.85,5],[4,330,115,1,.88,.88,-5],[6,312,111,1,.93,.93,6],[8,300,114,1,.97,.97,-3]]);
  for(let j=0;j<4;j++){
   let rain=rep(39,()=>'M'+int(448)+' '+(int(280)-120)+'l-2 5');
   front+=anim('<path d="'+rain+'" stroke="#c3e6ff" stroke-width=".58" opacity=".48"/>',[[0,int(20),0],[8,-54,111+j*12]]);
   front+=anim(rep(14,()=>rect(int(438),int(13),int(7)+1,1,'#a8eaff',.7)),[[0,1,111+3*j,0],[1,-12,110+4*j,1],[7,-76,112+3*j,1],[8,-88,109,0]]);
  }
 }
 if(id===19){
  // Glass beads follow each pane, never passing over the bezel or the lamp.
  for(const [x,y,t,h] of [[18,24,.3,32],[50,26,1,23],[61,34,2.8,32],[6,45,1.9,47],[326,21,2,25],[366,18,.7,23],[382,31,3,45]]){
   const bead=rect(0,-6,1,6,'#96cfff',.33)+rect(0,0,1,2,'#d5faff');
   back+=anim(bead,[[t,x,y,0],[t+.55,x,y+2,.88],[t+2,x,y+4,.56],[t+2.7,x,y+h*.74,.93],[t+3.9,x,y+h,0]]);
  }
  for(let j=0;j<5;j++){
   let t=.3+j*.79,x=331+j*8;
   front+=anim(rect(0,0,1,1,'#fff6bc'),[[t,x,92,0],[t+1,x+3,81,.91],[t+2.9,x-1,68,0]]);
  }
  // The face of the tube brightens with the keystrokes.
  const phase=[[0,0,0,0]];
  for(let j=0;j<6;j++)phase.push([.56+j*.215,0,0,.14+j*.07]);
  phase.push([3,0,0,.42],[6,0,0,.47],[7.95,0,0,0]);
  back+=anim('<ellipse cx="192" cy="66" rx="107" ry="33" fill="url(#tubeBloom)"/>',phase);
  define('<radialGradient id="tubeBloom"><stop stop-color="#40ffc2" stop-opacity=".46"/><stop offset="1" stop-color="#16ceab" stop-opacity="0"/></radialGradient>');
  front+=anim(rect(289,105,7,4,'#9effd2'),[[0,0,0,0],[1.8,0,0,.1],[2,0,0,.86],[2.4,0,0,0],[5,0,0,.4],[8,0,0,0]]);
  const keys=[[0,103,85,0],[.22,103,85,1]];
  for(let j=0;j<6;j++)keys.push([.56+j*.215,103+29.7*(j+1),85,1]);
  for(let j=0;j<10;j++)keys.push([2.06+j*.6,281,85,j%2]);
  front+=anim(rect(0,0,17,4,'#98ffcb'),keys,true);
  front+=anim(rect(0,0,217,3,'#a3f7d8',.075),[[0,84,23],[8,84,95]]);
  for(let j=0;j<2;j++){
   const steam=fill('M0 0H2V-5H4V-9H2V-15H0V-9H2V-5H0Z','#fff3bf');
   front+=anim(steam,[[.23+j,341+6*j,95,0],[2.1+j,343+4*j,87,.76],[5+j,338+4*j,77,0]]);
  }
  for(let j=0;j<6;j++){
   const t=.44+j*.215,key=[0,3,12,17,14,5][j],x=114+key*7+Math.round((key-10)*.25);
   front+=anim(rect(0,0,6,2,'#adffed'),[[t,x,123,0],[t+.09,x,123,1],[t+.28,x,123,0]]);
  }
 }
 return [back,front];
}
module.exports={palette,terminal,arrive,action};
