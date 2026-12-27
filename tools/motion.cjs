// Each README image has its own CSS scope. Move an inner group so CSS never
// replaces the parent transform that positions a sprite on the pixel grid.
const num=value=>+value.toFixed(4);
function motion(){
 const rules=new Map();
 // Keys are [percent, x, y, opacity, scaleX, scaleY, degrees]. Only changing
 // channels are emitted. Still viewers see the resting art, without light trails.
 function play(name,body,seconds,keys,advance=0,rest=0,easing='linear'){
  const poses=keys.map(([p,x=0,y=0,a=1,s=1,v=s,r=0])=>[p,x,y,a,s,v,r]);
  if(poses[0][0]!==0||poses.at(-1)[0]!==100||
     poses.some(([p],i)=>i>0&&p<=poses[i-1][0]))throw Error('Invalid keys: '+name);
  const shift=poses.some(k=>k[1]||k[2]),scale=poses.some(k=>k[4]!==1||k[5]!==1);
  const turn=poses.some(k=>k[6]),fade=poses.some(k=>k[3]!==rest);
  const frames=poses.map(([p,x,y,a,s,v,r])=>{
   const t=(shift?'translate('+num(x)+'px,'+num(y)+'px)':'')+
    (turn?' rotate('+num(r)+'deg)':'')+(scale?' scale('+num(s)+','+num(v)+')':'');
   return num(p)+'%{'+(t?'transform:'+t+';':'')+(fade?'opacity:'+num(a):'')+'}';
  }).join('');
  const rule='.'+name+'{animation:'+name+' '+seconds+'s '+easing+' infinite}@keyframes '+name+'{'+frames+'}';
  if(rules.has(name)&&rules.get(name)!==rule)throw Error('Mismatched animation: '+name);
  rules.set(name,rule);
  const delay=advance?' style="animation-delay:-'+num(advance%seconds)+'s"':'';
  return '<g class="'+name+'" opacity="'+rest+'"'+delay+'>'+body+'</g>';
 }
 play.css=()=>rules.size?'<style>@media(prefers-reduced-motion:no-preference){'+[...rules.values()].join('')+'}</style>':'';
 return play;
}
const fade=keys=>keys.map(([p,a])=>[p,0,0,a]);
const lamp=(id,color)=>'<defs><radialGradient id="'+id+'"><stop stop-color="'+color+'"/>'+
 '<stop offset=".36" stop-color="'+color+'" stop-opacity=".45"/>'+
 '<stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs>';
const glow=(id,x,y,r,h=r)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="url(#'+id+')"/>';
const spark=(x,y,k=1,c='#fffeda')=>'<path transform="translate('+x+' '+y+') scale('+k+')" fill="'+c+
 '" d="M-.5 -3H.5V-1H1V-.5H3V.5H1V1H.5V3H-.5V1H-1V.5H-3V-.5H-1V-1H-.5Z"/>';
module.exports={motion,fade,lamp,glow,spark};
