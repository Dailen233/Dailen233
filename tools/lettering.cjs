// Letter skeletons on a 17-unit baseline. Preserve the six separate animation
// anchors so a change of pen does not change the timing of a reveal.
const cut=[
 'M2 15V2H8L11 5V12L8 15Z','M2 7H8L10 9V15H3L2 14V12L4 11H10',
 'M3 1.5v.3M3 7.6V15','M2 2H3V14L4 15H5','M2 10.5H9V7L8 6H4L2 8V13L4 15.5H9','M2 15V7M2 10L5 7H9L11 9V15'];
const vine=[
 'M3 15Q1 8 3 2M1 3C13 -3 15 16 2 15','M10 8C1 2 -2 19 7 14L10 10M10 7Q8 15 11 15',
 'M4 1L3 2M2 7Q4 6 3 11T5 15','M2 3Q5 -1 3 8T6 14','M2 12Q12 10 9 7C4 3 -1 12 4 15Q7 16 10 14','M1 7Q3 8 2 15M3 11C7 3 11 6 10 11Q9 16 12 14'];
const arch=[
 'M2 15V2H5C14 2 14 15 5 15Z','M10 10A4 4 0 1 0 10 12M10 7V15',
 'M3 2v.2M3 7V15','M2 2V12Q2 15 5 15','M2 10.5H9Q9 5 6 5.5C0 5.5 0 16 6 15.5L9 14','M2 15V7M2 11C2 5 11 5 11 11V15'];
const spire=[
 'M2 16V2L8 1L11 4V12L7 15H2M6 2V6','M2 8L6 5L10 8V15L8 13L4 16L2 14V11L10 9',
 'M3 1L4 2L3 3L2 2Z M1 8L3 7V14L5 16','M1 3L4 1V14L6 16','M2 11L9 8L6 5L2 8V14L6 16L10 13','M1 8L3 6V16M3 9L8 5L11 7V14L12 16'];
const block=[
 'M2 15V2H9V4H11V13H9V15Z','M2 6H10V15.5H2V10.5H10','M3 2v.1M1 7H3V15H5','M1 2H3V15H6','M2 10.5H9V6H2V15.5H9','M2 15V7H10V9H11V15'];
const book=[
 'M1 2H6C13 2 13 15 6 15H1M3 2V15','M2 8Q9 3 9 9V15H11M9 10C-3 10 2 19 9 13',
 'M3 2v.2M1 7H3V15M1 15H5','M1 2H3V15M1 15H6','M2 11H9C9 4 1 6 2 12Q3 18 10 14','M1 7H3V15H1M3 10Q10 3 10 10V15H12'];
const terminal=['M1 16V1H6L8 3V14L6 16Z','M1 6H8V16H1V11H8','M4 1V2M1 6H4V16M1 16H8','M1 1H4V16M1 16H8','M1 11H8V6H1V16H8','M1 16V6H6L8 8V16'];
const variant=(base,patch)=>Object.assign([...base],patch);
// pen, width, join, undercut, rim, body, material, optional centre inlay
const pens=[
 [variant(block,{0:'M2 15V1H4V3H7V1H10V3H11V13H9V15Z',3:'M2 1H3V15H6'}),3.1,'miter','66324a','ffca76','fff2bf','masonry'],
 [vine,3.15,'round','104544','6ede83','d7f980','grain'],
 [variant(cut,{0:'M2 14V3L4 1H8L11 4V13L9 15H3Z',1:'M10 15V7H5L2 10V13L4 15H8L10 12'}),3.5,'bevel','36529e','74dfff','e1ffff','frost'],
 [variant(cut,{0:'M2 15L1.6 9L3 7L2 2H8L11 5L10 9L11 12L8 15Z',3:'M3 2L4 7L2 10L4 15H5',5:'M2 15L3 10L2 7M3 9L7 6L11 8L10 12L11 15'}),3.65,'bevel','8e1624','ff7024','401c2b','magma'],
 [spire,2.35,'miter','69072d','e72148','fff0d0','blood'],
 [variant(arch,{0:'M2 15Q4 8 2 2C14 0 14 16 2 15Z',3:'M3 2Q1 7 3 13Q4 17 6 13'}),3.1,'round','164581','25bfcb','7dffee','water'],
 [variant(book,{3:'M2 2V12Q2 17 6 14',2:'M3 1L4 2L3 3L2 2Z M2 7L3 15H5'}),2.55,'round','8a392a','ffae4a','fffacc','sails'],
 [cut,2.9,'round','481873','ed51d7','213275','tube','8ffbff'],
 [variant(cut,{0:'M2 15L4 2H8L11 13L8 15Z',3:'M4 1L2 15H6',2:'M3 1L4 2L3 3L2 2Z M4 7L2 15'}),3,'bevel','903340','ffa540','ffdf78','dunes'],
 [variant(vine,{0:'M2 16Q4 9 2 3C12 -3 16 14 1 14',3:'M1 8Q6 -3 5 4L2 13Q2 17 6 14'}),2.55,'round','8b2652','fe87ad','ffe2db','petals'],
 [variant(arch,{0:'M2 2H5C13 2 13 15 5 15H2V5',2:'M2 2H4M3 7V15',3:'M3 2V15'}),2.5,'round','402566','a48bff','f4ffff','orbit','7551cf'],
 [book,2.8,'miter','713421','ffc368','ad562a','rivet','fff1aa'],
 [variant(block,{0:'M2 15V3L3 2H10L11 3V14L10 15Z',2:'M1 2H5M3 6V15',3:'M3 2V15'}),3.25,'round','922530','ff6b33','ffda66','paper'],
 [variant(vine,{0:'M1 4L5 1Q15 2 9 11Q6 15 1 16L4 3',2:'M3 1L5 2M1 8L4 6L2 15L5 13',3:'M4 1L2 16L6 13'}),2.45,'bevel','993831','fff3ca','102633','brush'],
 [variant(spire,{0:'M2 14V3L6 1L11 5V12L6 16Z',3:'M3 1L4 12L3 16'}),3.1,'bevel','4d258b','9fefff','8581f8','prism'],
 [variant(arch,{0:'M2 15V3Q5 0 8 3C13 3 12 14 8 14Q6 16 2 15',2:'M2 2Q3 1 4 2M3 7V15'}),3.65,'round','a65172','ffb773','fffbe5','cloud'],
 [variant(block,{0:'M1 2H8L11 5V12L8 15H1M3 2V15',3:'M1 2H4V15M1 15H6'}),3.25,'miter','752d27','ff863c','ffee9f','rail'],
 [variant(book,{0:'M1 2H5C14 2 14 15 5 15H1M3 2V15M6 5L8 8L6 11',2:'M2 2L3 1L4 2L3 3ZM1 7H3V15M1 15H5'}),2.1,'miter','7c341e','ffb33b','fff2a9','script'],
 [variant(cut,{0:'M2 2H8L11 5L9 8L11 10L9 15H1L2 9H1Z',3:'M4 1L2 9H5L2 16',2:'M4 1L3 3M4 7L2 15'}),2.8,'bevel','17436e','5ee3fa','e8ffff','storm'],
 [terminal,1.95,'miter','075149','37dfa0','ccffe5','crt']
];
// Patterns are painted inside the strokes, in letter coordinates.
const line=(c,w,d)=>'<path d="'+d+'" stroke="#'+c+'" stroke-width="'+w+'" fill="none"/>';
const face=(c,d)=>'<path fill="#'+c+'" d="'+d+'"/>';
const cracks='M-1 1L3 3L2 6L6 9L5 13M3 3L6 2L8 -1M6 2L9 5L12 4M9 5L8 8L10 10L9 13M8 8L6 9M2 6L-1 8M10 10L13 9';
const materials={
 masonry:line('bf773f',.45,'M0 1H12M0 5H12M0 9H12M2 1V5M8 1V5M5 5V9M11 5V9M2 9V13M8 9V13M2 0V1M8 0V1'),
 grain:line('439b50',.56,'M2 0Q4 3 2 6T2 12M6 0Q9 5 6 12M10 0Q8 7 10 12')+face('ffffad','M3 7L5 5L4 8ZM7 3L9 1L9 3Z'),
 frost:face('7cc3fa','M0 0L4 6L0 12ZM4 0H9L5 9ZM8 12L12 5V12Z')+line('ffffff',.65,'M0 9L9 0M5 12L12 5'),
 magma:face('70222b','M0 1L3 3L2 6L0 7ZM6 2L9 5L8 8L6 9L3 6ZM9 6L12 5V9L10 10Z')+
  line('c62b19',1.85,cracks)+line('ff7c14',1.04,cracks)+line('ffe96a',.48,cracks)+face('fff7ac','M2 3L3 2L4 3L3 4ZM7 8L8 7L9 8L8 9Z'),
 blood:face('e52642','M0 12V8L2 5L3 9L6 7L8 10L11 4L12 8V12Z'),
 water:line('f0fff3',.61,'M-1 3Q2 0 6 3T13 3M-1 9Q3 11 6 8T13 9')+line('1eaaba',.56,'M-1 5Q3 2 6 5T13 5'),
 sails:face('ffcc68','M0 0L6 6L0 5ZM12 12L6 6L12 7Z'),
 tube:line('955cff',.48,'M0 3H12M0 9H12'),
 dunes:face('e9913d','M0 4Q6 0 12 4V6Q6 2 0 6ZM0 10Q6 6 12 10V12Q6 8 0 12Z'),
 petals:face('ff81a5','M1 2Q7 2 3 5ZM9 9Q4 8 8 6ZM3 9L5 11L2 11Z'),
 orbit:line('a3cbff',.7,'M3 0V12M8 0V12'),
 rivet:face('ffdb77','M1 1h1v1H1ZM7 7h1v1H7ZM7 1h1v1H7ZM1 7h1v1H1Z'),
 paper:line('f58133',.4,'M0 1H12M0 4H12M0 7H12M0 10H12')+line('fff4ab',.7,'M2 0V12M8 0V12'),
 brush:face('6a8f73','M2 0L2.5 7L3 2ZM7 12L9 3L8 11ZM11 0V5L10 2Z'),
 prism:face('4edeea','M0 0H7L3 9ZM6 12L12 2V8Z')+face('cfafff','M0 3L3 9L0 12ZM7 0L12 2L4 8Z')+line('eeffff',.45,'M3 9L7 0M4 8L12 2M6 12L12 2'),
 cloud:face('ffdbac','M0 10Q2 7 5 9Q8 5 12 10V12H0Z'),
 rail:line('ca522a',.7,'M0 2H12M0 4H12M0 9H12M0 11H12'),
 script:face('db9238','M1 3L3 1L5 3L3 5ZM7 9L9 7L11 9L9 11Z'),
 storm:face('5599ec','M0 5L7 0L4 5H9L1 12L5 6Z'),
 crt:line('33c18d',.58,'M0 1H12M0 3H12M0 5H12M0 7H12M0 9H12M0 11H12')
};
function texture(id){
 const [,,,,,base,name]=pens[id];
 return '<pattern id="pen'+id+'" patternUnits="userSpaceOnUse" width="12" height="12"><rect width="12" height="12" fill="#'+base+'"/>'+materials[name]+'</pattern>';
}
function letter(id,i,w){
 const [letters,weight,join,shade,rim,,name,inlay]=pens[id];
 const size=+(Math.min(weight,i===4?2.16:i===1?2.35:3.65)).toFixed(2);
 // Flat terminals need the same half-stroke below the baseline as the bowls.
 // Keep the shoulder fixed and compensate the upper end of each square cap.
 const feet=i===5 && join==="bevel";
 const stems={
  3:"M2 15V13L3 10L2 8.8M3 9L7 6L11 8L10.6 12V15",
  13:"M1 8.2L3 9V15.15M3 11Q7 3 11 9V15.15",
  14:"M1.8 7.2L3 6V15.5M3 9L8 5L11 7V13L12 14V15.5"};
 const d=feet?(stems[id]||("M2 15V"+(7+size/2)+"M2 10L5 7H9L11 9V15")):letters[i];
 const cap=join==="round"?"round":join==="miter"||i===2||feet?"square":"butt";
 const stroke=(c,width,y=0)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+width+'"'+(y?' transform="translate(0 '+y+')"':'')+'/>';
 let s=stroke('#080d21',+(size+1.92).toFixed(2),.72)+stroke('#'+shade,+(size+1.15).toFixed(2),1)+stroke('#'+rim,+(size+.67).toFixed(2))+stroke('url(#pen'+id+')',size);
 if(inlay)s+=stroke('#'+inlay,.82);
 const x=w/2;
 if(id===2){
  // Follow the bevels of D, a, the detached dot, l, e and n respectively.
  const caps=[
   'M1 1L3 -1H4V-1.55H7V-1H9L11 1H9V1.6H8V.5H4V1H3V2H2V1Z',
   'M2 6L4 4H6V3.5H8V4H11V6H10V7H9V5.7H6V6H4V7H3V6Z',
   'M1 1V-.5H2V-1H4V-.5H5V.7H4V1.3H3V.7H2V1Z',
   'M2 1V.1H3V-.4H4V.1H5V2H4V1.5H3V1Z',
   'M2 5.9L3.5 4.4H5V4H7V4.4H8.6L10 5.8V6.6H9V6.1H6V6.8H5V6H3V6.6H2Z',
   'M.3 7V6H2V5.3H4L5 4.8H7V4.25H9V4.8H10L11.6 6.4H10V7.1H9V6H6V6.6H4V7Z'
  ];
  const ice=['M2 16l.8 3.3 1-3.3ZM8 16l.6 2 1-2Z','M3 16l1 3 1-3ZM9 15l.7 2 1-2Z','M2 16l.9 2.7 1-2.7Z','M3 16l1 2.6 1-2.6Z','M4 16l.7 2.5 1-2.5Z','M1 16l1 3.4 1-3.4ZM10 16l.8 2.5 1-2.5Z'];
  s+=face('bfffff',ice[i])+face('ffffff',caps[i]);
 }
 if(id===4)s+=face('e81438','M2 14L2.6 19L3.4 15Z');
 if(id===1||id===9||id===15){
  const y=[1,4,5].includes(i)?6:1;
  const bud=id===1?face('a9fb66','M0 1Q-5 0 -4 -3Q0 -3 0 1Q0 -3 4 -2Q3 1 0 1'):id===9?
   face('ffacce','M0 0Q-4 -3 -1 0Q-4 3 0 1Q1 4 1 1Q5 1 2 0Q2 -4 0 0'):face('fffcec','M-3 1Q-4 -1 -2 -1Q0 -4 2 -1Q4 -1 3 1Z');
  s+='<g transform="translate('+x+' '+y+')">'+bud+'</g>';
 }
 if(id===12)s+=face('d24a22','M'+((i===5?2:x)-1.5)+' 15h3v2h-1v2h-1v-2h-1Z');
 if(id===13)s+=face('102633','M2 13L0 18L4 14ZM3 13L1 18L5 13Z');
 const skew=[6,16,18].includes(id)?' transform="translate(1 0) skewX(-8)"':'';
 return '<g fill="none" stroke-linejoin="'+join+'" stroke-linecap="'+cap+'" stroke-miterlimit="2"'+skew+'>'+s+'</g>';
}
module.exports={texture,letter,pens};
