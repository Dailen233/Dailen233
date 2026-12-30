// The profile loads only the main banner. Cards are stills, and a detail
// page embeds a single looping scene. Navigation uses plain relative links.
const fs=require('node:fs'),path=require('node:path');
const {stillScene,singleScene}=require('./hero.cjs');
const {traveler}=require("./traveler.cjs");
const {cap,rails,ink,draw,rect,at,gem,gold,inset}=require('./frame.cjs');
const maps=[
 [19,'Midnight Shell',3.9],[13,'Bamboo Rain',3.6],
 [12,'Lantern Reach',3.2],[14,'Prism Hollow',3.5],
 [15,'Cloudwhale',4.3],[16,'Ember Express',3.25],
 [17,'The Stacks',1.7],[18,'Tempest Point',1.06],
 [0,'Twin Kingdoms',.93],[4,'Blood Moon',1.05],
 [1,'Firefly Grove',3.1],[2,'Winterfall',.65],
 [3,'Ashen Crown',.89],[5,'Sunken Halls',2.4],
 [6,'Windmill Isles',2.5],[7,'Neon Rain',1.06],
 [8,'Solar Eclipse',2.9],[9,'Cherry Lake',1.45],
 [10,'Orbital Watch',1.05],[11,'Clockwork Spires',3.1]
].map(([id,name,time])=>({id,name,time,file:name.toLowerCase().replaceAll(' ','-')}));
const svg=(w,h,body)=>'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+rect(0,0,w,h,ink)+body+'</svg>\n';
const label=(x,y,s,size,color=gold,attr='')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="system-ui,sans-serif" font-size="'+size+'" font-weight="600" fill="'+color+'" '+attr+'>'+s+'</text>';
const jump=(file,alt,href,width)=>'<a href="'+href+'"><img align="top" width="'+width+'%" src="./art/'+file+'.svg" alt="'+alt+'" /></a>';
const chev=draw('M0 0H5V4H9V8H13V12H9V16H5V20H0V15H4V11H7V9H4V5H0Z',gold);
const back='<g transform="translate(13) scale(-1 1)">'+chev+'</g>';
function card({id,name,time},i){
 const x=i%2?12:36;
 const picture='<svg x="'+(x+6)+'" y="6" width="420" height="171" viewBox="0 0 384 156" overflow="hidden">'+stillScene(id,time)+'</svg>';
 return svg(480,257,at(rails(257,960),-(i%2)*480,0)+
  at(inset(432,235,'#101b32','#425473','#536887'),x,0)+picture+
  label(x+216,214,name,26,'#f0f5ff')+at(chev,x+395,197,.85));
}
function gallery(){
 const files={};
 const art=(file,content)=>{files['scenes/art/'+file+'.svg']=content};
 const home='https://github.com/Dailen233';
 art('directory',svg(960,108,rails(108)+cap(108)+at(back,49,50)+label(118,69,'Profile',23)
   +gem(296,60)+gem(664,60)+label(480,70,'SCENES',30,gold,'letter-spacing="5"')
   +at(traveler({frame:2}),850,83,1.95)));
 art('home',svg(960,91,rails(91)+cap(91,true)+label(480,47,'Back to profile',25)+at(back,350,28)));
 art('prev',svg(240,80,rails(80)+cap(80,true)+at(back,54,20)+label(137,39,'Previous',24)));
 art('next',svg(240,80,at(rails(80)+cap(80,true),-720,0)+at(chev,177,20)+label(102,39,'Next',24)));
 art('index',svg(480,80,rect(0,69,480,3,'#526c91')+rect(0,64,480,1,'#334969')+gem(101,31)+gem(379,31)+label(240,40,'All scenes',26)));
 const index=[jump('directory','Scenes · Back to profile',home,100)];
 const count=maps.length;
 maps.forEach((scene,i)=>{
  const {id,name,file}=scene;
  art(file+'-card',card(scene,i));
  art(file,singleScene(id));
  const prev=maps[(i+count-1)%count],next=maps[(i+1)%count];
  const nav=jump('prev','Previous · '+prev.name,'./'+prev.file+'.md',25)+
    jump('index','All scenes','./README.md',50)+jump('next','Next · '+next.name,'./'+next.file+'.md',25);
  files['scenes/'+file+'.md']='<div>\n  '+jump(file,name+' · Dailen · Back to scene gallery','./README.md',100)+'\n  '+nav+'\n</div>\n';
  const tag=jump(file+'-card',name,'./'+file+'.md',50);
  if(i%2===0)index.push(tag);else index[index.length-1]+=tag;
 });
 index.push(jump('home','Back to profile',home,100));
 files['scenes/README.md']='<div>\n  '+index.join('\n  ')+'\n</div>\n';
 return files;
}
module.exports={gallery,maps};
if(require.main===module){
 fs.mkdirSync(path.join(__dirname,'../scenes/art'),{recursive:true});
 for(const [file,content] of Object.entries(gallery()))fs.writeFileSync(path.join(__dirname,'..',file),content);
}
