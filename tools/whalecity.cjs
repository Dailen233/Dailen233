// The skyline shares the whale's local coordinates, with its own window light.
module.exports=function({at,fill,rect:r,rep,cycle,anim,star}){
 const k='#111b46',gold='#ffcc67',teal='#46d6d4';
 const tower=(x,y,h,w)=>at(r(-w,-h,2*w, h,k)+r(-w,-h,1,h,'#628fcc')+
  fill('M-5 0H5L1 -6H-1Z',teal,'transform="translate(0 '+(-h)+') scale('+(w/4)+' 1)"')+
  r(-.4,-h-8,.8,4,gold)+r(-w-1,-h,2*w+2,1,gold)+
  cycle(rep(Math.floor(h/4),i=>r(-w+1,2-h+i*4,1.4,2,gold)+r(w-2,2-h+i*4,1,2,'#fff3ab')),'wink',2+w*.2,-h*.11,'opacity=".94"'),x,y);
 return tower(-12,-9,6,3)+tower(-4,-11,11,3)+tower(5,-12,14,4)+tower(14,-14,8,3)+tower(21,-13,5,3)+
  r(-17,-13,44,3,k)+r(-12,-15,38,1,gold)+at(star(0,-7,'#fff6c2'),5,-33,.41)+
  anim(fill('M0 0L-7 1L-11 -1L-8 3L-2 2L0 3Z','#ff8056'),[[0,5,-33],[4,5,-33,1,.8,1.2],[8,5,-33]]);
};
