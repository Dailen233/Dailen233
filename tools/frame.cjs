// One coordinate system for the rails of every image in the README.
const ink='#070e20', gold='#ebc88b', bronze='#9a784e', blue='#526c91', pale='#a1bdd9';
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const draw=(d,c)=>'<path fill="'+c+'" d="'+d+'"/>';
const at=(s,x,y,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>';
const mirror=(s,x,y,a,b)=>'<g transform="translate('+x+' '+y+') scale('+a+' '+b+')">'+s+'</g>';
function gem(x,y,k=1){
 return at(draw('M-2 -9h4v3h3v3h3v6H5v3H2v3h-4V6h-3V3h-3v-6h3v-3h3Z',bronze)+
 draw('M-2 -6h4v3h3v6H2v3h-4V3h-3v-6h3Z',gold)+rect(-2,-3,4,6,'#fff5d9'),x,y,k);
}
function rails(h,w=960){
 const edge=rect(8,0,3,h,blue)+rect(15,0,1,h,'#283c5e');
 const k=w/960;
 return mirror(edge,0,0,k,1)+mirror(edge,w,0,-k,1);
}
function cap(h,bottom=false,w=960){
 const filigree=draw('M6 55V20h6v-8h8V6h35v4H24v6h-8v8h-6v31Z',gold)+
 draw('M19 44V27h8v-8h17v3H30v8h-8v14Z',bronze)+
 rect(12,12,6,6,'#fff3cd')+rect(9,63,2,8,gold)+rect(63,9,8,2,gold)+
 rect(32,32,5,5,gold);
 const bar=rect(22,8,w-44,3,blue)+rect(22,15,w-44,1,'#334969')+filigree+mirror(filigree,w,0,-1,1);
 if(w!==960)return mirror(cap(0,false),0,h,w/960,-w/960);
 return bottom?mirror(bar,0,h,1,-1):bar;
}
function inset(w,h,bg,border,light){
 const plate=(x,y,w,h,c)=>at(draw('M0 9H5V5H9V0H'+(w-9)+'V5H'+(w-5)+'V9H'+w+'V'+(h-9)+'H'+(w-5)+'V'+(h-5)+'H'+(w-9)+'V'+h+'H9V'+(h-5)+'H5V'+(h-9)+'H0Z',c),x,y);
 return plate(0,0,w,h,border)+plate(2,2,w-4,h-4,bg)+rect(10,0,w-20,2,light);
}
module.exports={ink,gold,bronze,blue,pale,rect,draw,at,mirror,gem,rails,cap,inset};
