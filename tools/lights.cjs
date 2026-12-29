const {evening}=require('./foreground.cjs');
// All effects use source pixels, before the desktop / phone crop. Anything
// with a zero resting opacity disappears when the viewer requests still art.
const {at,draw,rect,mirror}=require('./frame.cjs');
const {fade,lamp,glow,spark}=require('./motion.cjs');
const {birdStars}=require('./atlas.cjs');

function nightSky(small,empty,play){
 const w=small?284:432;
 const lantern=play('lantern',glow('honey',w-13.5,64.5,18,20)+rect(w-17,61,6,8,'#ffe586'),3.7,
  fade([[0,.18],[22,.38],[35,.28],[49,.45],[61,.31],[79,.4],[100,.18]]));
 const lens=play('finder',glow('aqua',0,0,9)+spark(0,0,1.2,'#e1ffff'),10,
  fade([[0,0],[2,0],[7,.92],[14,0],[100,0]]),5);
 let sky=lamp('honey','#ffa142')+lamp('aqua','#69f7ff')+lantern+at(lens,w-90.5,19.5);
 if(empty){
  const stars=birdStars(small);
  // A brief glint in the finder precedes the light moving over both wings.
  const flight=[5,4,3,2,1,0,9,8,7,6,5].map((number,i)=>{
   const [x,y]=stars[number];
   return [[10,15,20,29,32,36,41,45,49,54,59][i],x+.5,y+.5,1];
  });
  const keys=[[0,...flight[0].slice(1,3),0],[8,...flight[0].slice(1,3),0],...flight,
   [64,...flight.at(-1).slice(1,3),0],[100,...flight.at(-1).slice(1,3),0]];
  for(let i=3;i>=0;i--){
   const light=i?rect(-.65,-.65,1.3,1.3,'#e8ffff'):glow('aqua',0,0,8)+spark(0,0,1.04);
   sky+='<g opacity="'+[1,.73,.46,.25][i]+'">'+play('birdFlight',light,10,keys,5-i*.099)+'</g>';
  }
  for(const [i,delay] of [[3,3.45],[0,1.85],[8,.95]]){
   const [x,y]=stars[i];
   const flare=play('starBloom',glow('honey',0,0,10)+spark(0,0,1.4),10,
    fade([[0,0],[4.5,.84],[11,0],[100,0]]),delay);
   sky+=at(flare,x+.5,y+.5);
  }
 }
 return at(sky,6,4,2);
}

// Light breaks up into short horizontal dashes on the water. The layers
// drift in opposite directions along the same reflected column.
function ripples(play,x,y,color,advance){
 const a=draw('M-4 1h6v1h-6ZM2 5h5v1H2ZM-1 9h8v1h-8ZM-7 13h9v1h-9Z',color);
 const b=draw('M1 2h5v1H1ZM-5 6h6v1h-6ZM-8 10h5v1h-5ZM2 15h6v1H2Z',color);
 const wave=[[0,-2,0,0],[24,0,0,.62],[62,1,1,.22],[100,3,1,0]];
 return at(play('waterline',a,3.6,wave,advance)+mirror(play('waterline',b,3.6,wave,advance+1.8),0,0,-1,1),x,y);
}
function beacon(play,small){
 // Two opposite cones foreshorten as the lens turns toward the viewer.
 const reach=small?55:91;
 const beam='<defs><linearGradient id="cone"><stop stop-color="#fffbcb" stop-opacity=".76"/>'+
  '<stop offset=".67" stop-color="#ffdf92" stop-opacity=".25"/><stop offset="1" stop-color="#fff8c0" stop-opacity="0"/></linearGradient></defs>'+
  lamp('lamp','#ffdb72');
 const fan=draw('M0 -1L'+reach+' -12V12L0 1Z','url(#cone)')+
  draw('M0 -.5L'+reach+' -3V3L0 .5Z','url(#cone)');
 const turn=[[0,0,0,.63,1,1,-3],[25,0,0,.16,.05,1,0],[50,0,0,.7,-1,1,4],[75,0,0,.05,-.05,1,0],[100,0,0,.63,1,1,-3]];
 const sweep=play('beamTurn',fan,8.2,turn,1.13,.35,'ease-in-out');
 const flare=play('lampTurn',glow('lamp',0,0,19)+spark(0,0,1.7),8.2,
  fade([[0,.03],[18,.1],[25,.96],[32,.22],[50,.04],[70,.08],[75,.34],[85,.02],[100,.03]]),1.13);
 return beam+at(sweep+'<g opacity=".39">'+mirror(sweep,0,0,-1,1)+'</g>'+flare,330.5,32.5)+
  ripples(play,330,67,'#ffefb4',.3);
}
function relay(play){
 let layer=lamp('pulse','#cabaff')+lamp('relayLamp','#ff4c87');
 const wave=draw('M-3 -5H1V-4H3V-3H4V-2H5V1H4V-1H3V-2H2V-3H0V-4H-3Z','#e4dbff');
 for(let i=0;i<2;i++){
  layer+=at(play('uplink',wave,7.6,[[0,0,0,0,.48],[4,0,0,.8,1],[13,0,0,0,2.48],[100,0,0,0,2.48]],.65-i*.36),323.5,17.5);
 }
 const packet=glow('pulse',0,0,5)+spark(0,0,.63,'#ffffff');
 layer+=play('packet',packet,7.6,[[0,323,17,0],[4,323,17,1],[14,351,5,.95],[17,357,2,0],[100,357,2,0]],.48);
 for(const [x,y,advance] of [[375.5,6.5,6.95],[276.5,21.5,6.21],[390.5,24.5,5.47]]){
  layer+=at(play('answer',glow('relayLamp',0,0,8)+rect(-.7,-.7,1.4,1.4,'#ffe1f6'),7.6,
   fade([[0,0],[4,.96],[10,.16],[15,.75],[26,0],[100,0]]),advance),x,y);
 }
 return layer+ripples(play,340,68,'#efc7ff',1.9);
}
function station(play){
 let layer=lamp('charge','#ffb45a');
 // A fleck of sunlight moves with the plume at the lip of each cooling tower.
 const vapor=draw('M-4 -2h2v-2h3v1h2v1h2v3H2v2h-4V2h-3v-3h1Z','#ffead1')+
  rect(3,-4,2,1,'#ffddb4')+rect(-6,0,1,1,'#ffddb4');
 for(const [x,y,delay] of [[322,29,0],[352,37,.76]]){
  for(let i=0;i<3;i++){
   layer+=at(play('steam',vapor,6.3,[[0,0,-1,0,.4],[22,5,-4,.28,.86],[57,13,-9,.2,1.3],[100,26,-17,0,1.7]],delay+i*2.1),x,y-1);
  }
 }
 // Track the sag in the existing transmission lines, including the portion
 // of the right-hand pylon which is outside the narrow crop.
 for(const [x,y,dir,delay] of [[276,36,1,4.4],[404,20,-1,2.7]]){
  const path=[0,8,16,24,32,40,48].map((d,i)=>[i*4,dir*d,6*Math.sin(d*.064),i===6||i===0?0:.94]);
  const flash=glow('charge',0,0,4.5)+rect(-1,-.53,2,1.06,'#fff6c3');
  layer+=at(play('grid'+x,flash,7.3,[...path,[100,0,0,0]],delay),x+.5,y+3.5);
 }
 return layer+ripples(play,348,68,'#ffd891',2.9);
}
function projectLights(i,small,play){
 const source=[()=>beacon(play,small),()=>relay(play),()=>station(play)][i]();
 const w=small?284:432;
 // Same crop as vista(). The nested viewport contains the light at both
 // edges, even when GitHub places the small card inside a wide monitor.
 return '<svg x="6" y="4" width="'+w*2+'" height="176" viewBox="'+(small?106:0)+' 0 '+w+' 88" overflow="hidden">'+source+'</svg>';
}

function waterfall(i,cx,k,play){
 const x=cx+[-24,20,-22,21][i];
 const strand=rect(0,0,1,3,'#e3ffff')+rect(2,-2,1,1,'#b5fbff');
 const fall=[[0,0,0,0],[18,0,3,.81],[60,0,13,.58],[100,0,24,0]];
 return at(play('cascade',strand,1.86,fall,i*.38)+
  at(play('cascade',strand,1.86,fall,i*.38+.93),-2,1),x*k,65*k,k);
}
function campsite(play,guest){
 const glowKeys=fade([[0,.21],[13,.39],[26,.23],[42,.47],[54,.31],[69,.38],[85,.17],[100,.21]]);
 const light=body=>play('firelight',body,2.9,glowKeys,0,.28);
 const fire=light(glow('fireGold',228.5,77,28,17)+glow('fireGold',220,83,29,3));
 const tongue=draw('M-3 0V-4H-2V-3H-1V-7H0V-9H1V-5H2V-3H3V0Z','#ffb646')+
  draw('M-2 0V-2H-1V-4H0V-5H1V-2H2V0Z','#fff5a7');
 const flame=play('flame',tongue,1.46,[[0,0,0,.84,1,.74],[18,0,0,.9,.91,1.04,-7],
  [36,0,0,.93,1,.89,6],[58,0,0,1,.85,1.2,8],[78,0,0,.82,1,.71,-5],[100,0,0,.84,1,.74]],0,0,'steps(3)');
 const tail=Array.from({length:19},(_,i)=>'<g opacity="'+(1-i/19).toFixed(2)+'">'+
  rect(-i,Math.round(i*.43),1,1,'#d6fcff')+'</g>').join('');
 const meteor=play('meteor',tail+spark(0,0,.65,'#eeffff'),12.4,
  [[0,108,39,0],[8,108,39,0],[11,138,26,.9],[16,183,7,0],[100,183,7,0]]);
 return at(lamp('fireGold','#ff8a30')+meteor+ripples(play,273,74,'#d3ffff',.7)+fire+evening(play)+at(flame,228.5,80)+at(guest(light),212,86),0,0,2);
}
module.exports={nightSky,projectLights,waterfall,campsite};
