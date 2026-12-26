const fs=require('node:fs'),path=require('node:path');
// Edit these two lines for the introduction, then run node tools/panels.cjs.
const bio=['你好，我是 Dailen，软件工程专业学生。','最近在做 Go 后端、智能体工具和三维可视化。'];
const projects=[
 ['fast-https','Fast-Https','轻量级 Web 服务器与反向代理，支持自动 HTTPS。','#53e3ff','#12608a'],
 ['dsh','DSH × Fast-Https','在 DSH 对话中查询服务状态、校验配置。','#ba94ff','#6043ae'],
 ['fire-x','Fire-X Platform','从地图走进电厂，探索三维场景与地形。','#ff995e','#a93450']
];
const ink='#070e20',rule='#283651',white='#edf5ff';
const chars={P:'1e11111e101010',R:'1e11111e141211',O:'0e11111111110e',F:'1f10101e101010',I:'0e04040404040e',L:'1010101010101f',E:'1f10101e10101f',J:'0702020212120c',C:'0f10101010100f',T:'1f040404040404',S:'0f10100e01011e'};
function label(s,x,y,color){
 let path='';
 for(const c of s){
  for(let j=0;j<7;j++){
    const bits=parseInt(chars[c].slice(j*2,j*2+2),16);
    for(let k=0;k<5;k++)if(bits&(16>>k))path+='M'+(x+k*3)+' '+(y+j*3)+'h3v3h-3z';
  }x+=21;
 }
 return '<path d="'+path+'" fill="'+color+'"/>';
}
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const draw=(d,c)=>'<path fill="'+c+'" d="'+d+'"/>';
const at=(s,x,y,k=1)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>';
const text=(x,y,s,size,c=white,b=500)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-family="system-ui,Segoe UI,PingFang SC,Microsoft YaHei,Noto Sans CJK SC,sans-serif" font-size="'+size+'" font-weight="'+b+'">'+s+'</text>';
function write(name,h,content){
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="960" height="'+h+'" viewBox="0 0 960 '+h+'">'+rect(0,0,960,h,ink)+content+'</svg>\n';
 fs.writeFileSync(path.join(__dirname,'../assets/'+name+'.svg'),svg);
}
const avatar=[
'...........aaaaaaa..........',
'.........aabbbbbbaa.........',
'........abbccccccbbba.......',
'.......abccccddddcccb.......',
'......abcccddddddddccb......',
'......accddbeeeeedddcb......',
'.....abddbeefffffeeddcb.....',
'.....acdbefeeeeeeefeddb.....',
'....abdbefeeeeeeeeefedc.....',
'....acdefeeeeeeeeeeeedcb....',
'....acdefeeeggeeeggeeedb....',
'....bcdeeeeeggeeeggeeedb....',
'....bcdeeeeegheeegheeeeb....',
'....bcddeeeeeeeeeeeeeddc....',
'.....cdddeeeeeeeeeeedddc....',
'......cdiijjjjjjjjjjjid.....',
'.....jjjkkkiiiiiiiiijjk.....',
'...jjkkkkiiijjjjjjjjkkj.....',
'.jjkkkiikcckiiiiiiiikcdb....',
'ikkiieeecbdjkkkikkkddcdd....',
'kiieeedcbddjkkiikdddccddb...',
'ieeeedcbddijikikdddddccdd...',
'....acdddiijkkikdddddccdd...',
'...accdddijkkeikddddddccdd..',
'...cccddijkkeeikdddddddccdd.',
'..accdddeeeeeeeeeeeeeeeeeee.'
];
const colors={a:'#c1f8ff',b:'#76b3ff',c:'#4362b2',d:'#263667',e:'#0a1025',f:'#141c3b',g:'#8ffcff',h:'#36cce3',i:'#ff523d',j:'#ff9862',k:'#ae2844'};
let portrait=rect(0,0,30,30,'#111e3c');
for(let i=0;i<16;i++)portrait+=rect(1+(i*7)%28,(i*i+3)%25,1,1,'#395586');
for(let j=0;j<avatar.length;j++)for(let i=0;i<avatar[j].length;i++){
 let c=colors[avatar[j][i]];if(c)portrait+=rect(i+1,j+4,1,1,c);
}
const corner=draw('M0 0h5v.5H.5V5H0ZM30 0h-5v.5h4.5V5h.5ZM0 30h5v-.5H.5V25H0ZM30 30h-5v-.5h4.5V25h.5Z','#728ab8');
const tab=(s,x,y)=>label(s,x,y,'#76e5fc')+rect(x+s.length*21+17,y+10,878-x-s.length*21,2,rule)+[0,1,2].map((i)=>rect(904+i*7,y+6,4,10,['#234365','#397c9e','#71e5fc'][i])).join('');
let about=at(portrait+corner,44,17,4.5)+tab('PROFILE',210,21)+text(210,87,bio[0],27,white,650)+text(210,131,bio[1],25,'#b8c9e9')+tab('PROJECTS',44,195);
write('profile',237,about);
function icon(i,a,b){
 if(!i)return draw('M3 5h5V3h5V1h6v2h5v2h5v13h-2v4h-3v3h-3v2h-3v2h-4v-2h-3v-2H8v-3H5v-4H3Z',b)+
  draw('M3 5h5V3h5V1h6v2h5v2h5v13h-2v4h-3v3h-3v2h-3v2h-4v-2h-3v-2H8v-3H5v-4H3ZM6 8v9h2v4h3v2h3v2h4v-2h3v-2h3v-4h2V8h-4V6h-4V4h-4v2h-4v2Z',a)+
  draw('M15 7h6v2h-2v2h-2v2h6v2h-2v2h-2v2h-2v2h-2v2h-3v-3h2v-4H9v-2h2v-3h2V9h2Z','#e1ffff');
 if(i===1)return draw('M1 6h2V4h26v2h2v19h-2v2H3v-2H1Z',b)+rect(3,9,26,15,ink)+rect(3,4,26,3,a)+
  draw('M6 12h3v2h2v2h2v2h-2v2H9v2H6v-2h2v-2h2v-2H8v-2H6Z','#e5daff')+rect(15,20,9,2,a)+rect(5,5,2,1,ink)+rect(9,5,2,1,ink);
 return draw('M13 1h3v2h3v3h2v3h2v5h2v-4h2v4h2v9h-2v3h-3v2h-4v2H10v-2H7v-2H5v-3H3v-8h2v-4h2V8h2v5h2v-3h2Z',b)+
  draw('M14 1h2v3h2v5h2v4h2v5h3v-3h2v8h-2v2h-3v2h-3v2h-8v-2H8v-3H6v-8h2v3h3v-5h2v-3h2V5h-1Z',a)+draw('M16 15h2v4h2v3h1v4h-2v3h-7v-3h-2v-4h3v-2h3Z','#ffeeb0');
}
projects.forEach(([file,name,desc,a,b],i)=>{
 let card=at(icon(i,a,b),60,12,3.2);
 card+=text(210,50,name,31,white,720)+text(210,94,desc,25,'#b8c9e9');
 card+=at(draw('M2 0h12v12h-2V4h-2v2H8v2H6v2H4v2H2v2H0v-3h2V9h2V7h2V5h2V3h1V2H2Z',a),876,47,2);
 card+=rect(44,125,874,1,rule);
 if(i===2)card+=rect(438,151,28,4,'#53e3ff')+rect(470,151,20,4,'#ba94ff')+rect(494,151,28,4,'#ff995e');
 write(file,i===2?180:127,card);
});
