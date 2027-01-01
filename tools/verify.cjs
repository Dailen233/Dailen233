const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {route,render,seconds}=require('./hero.cjs');
const svg=fs.readFileSync(path.join(__dirname,'../assets/dailen-worlds.svg'),'utf8');
assert.ok(svg===render(),'Run node tools/hero.cjs');
const {gallery,maps}=require('./gallery.cjs');
const generated=gallery();
assert.equal(maps.length,20);
// Flat-cut n stems must both reach the baseline after accounting for the cap.
const {letter,pens}=require('./lettering.cjs');
for(const [id,[,weight,join]] of pens.entries()){
 if(join!=='bevel')continue;
 const n=letter(id,5,13);
 assert(n.includes('stroke-linecap="square"'),'Missing n feet in scene '+id);
 const path=n.match(/<path d="([^"]+)"/)[1];
 const ends=[...path.matchAll(/(?:V|M2 )([\d.]+)/g)].map(m=>Number(m[1])).filter(y=>y>=15);
 assert.equal(ends.length,2,'Check both n stems in scene '+id);
 assert.equal(ends[0],ends[1]);
 assert(Math.abs(ends[0]+weight/2-(id===14?17:16.55))<.35,'Check n baseline in scene '+id);
}
assert.equal(new Set(maps.map(m=>m.id)).size,maps.length);
assert.equal(route.length,maps.length*3);
for(let i=0;i<route.length;i+=maps.length)assert.deepEqual(new Set(route.slice(i,i+maps.length)),new Set(maps.map(m=>m.id)));
assert.equal((svg.match(/class="chapter"/g)||[]).length,maps.length);
assert.equal((svg.match(/data:image\/png;base64,/g)||[]).length,maps.length);
assert(svg.includes('prefers-reduced-motion'));
assert.equal(new Set(route.map((v,i)=>v+':'+route[(i+1)%route.length])).size,route.length);
for(let i=0;i<route.length;i++){
 assert(new Set(route.concat(route).slice(i,i+15)).size===15);
}
assert.equal((svg.match(/<text /g)||[]).length,1); // Scenes link only.
function checkTraveler(art,animated,camp=false){
 assert(art.includes(camp?'class="campBack"':'class="trailBack"'));
 assert(!art.includes('opticPulse'));
 if(camp)assert.equal((art.match(/class="firelight"/g)||[]).length,2);
 assert.equal((art.match(/class="scout"/g)||[]).length,1);
 assert.equal((art.match(/class="foxFold"/g)||[]).length,animated?6:0);
 if(animated)assert(art.includes('prefers-reduced-motion:no-preference'));
}
checkTraveler(svg,true);
assert.equal((svg.match(/class="capture"/g)||[]).length,4);
function checkReferences(art,file){
 const ids=[...art.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
 const unique=new Set(ids);
 assert.equal(unique.size,ids.length,'Duplicate SVG id in '+file);
 for(const [,url] of art.matchAll(/(?:xlink:)?href="([^"]*)"/g)){
  if(url.startsWith('data:image/png;base64,'))continue;
  assert(url.startsWith('#')&&unique.has(url.slice(1)),file+' -> '+url.slice(0,60));
 }
 for(const [,ref] of art.matchAll(/url\(#([^)]*)\)/g))assert(unique.has(ref),file+' -> '+ref);
}
checkReferences(svg,'dailen-worlds.svg');
const keys=[...svg.matchAll(/@keyframes show(\d+)\{(.*?)\}\}/g)].map(m=>[...m[2].matchAll(/([0-9.]+)%\{opacity:([0-9.]+)/g)].map(a=>[+a[1],+a[2]]));
assert.equal(new Set(pens.map(p=>p[6])).size,maps.length);
assert.equal(new Set(pens.map(p=>p[0].join('|'))).size,maps.length);
for(const {id} of maps){
 assert.equal(pens[id][0].length,6);
 assert(svg.includes('id="pen'+id+'"'));
}
assert.equal(keys.flat().filter(([,a])=>a>0&&a<1).length,route.length*5);
const samples=[];
const duration=route.length*seconds;
for(let t=0;t<duration*100;t++){
 const p=t/duration;
 const a=keys.map(k=>{let i=k.findLastIndex(e=>e[0]<=p);let [x,y]=k[i],[u,v]=k[i+1]; return y+(v-y)*(p-x)/(u-x)});
 assert(Math.max(...a)>.999 && a.filter(e=>e>.01).length<=2);
 if(t%(seconds*100)===seconds*50)samples.push(a.indexOf(1));
}
assert.deepEqual(samples,route);
console.log('Verified playback coverage, spacing, chapter order and banner reproducibility.');

for(const id of [13,14]){
 assert(render(id,1).includes('clip-path="url(#north)"'));
 assert(!render(id,4).includes('clip-path="url(#north)"'));
}

const {renderPanels}=require('./panels.cjs');
const config=require('../profile.json');
const panels=renderPanels();
const map=['website','writing','resume','contact'];
const hrefs=md=>[...md.matchAll(/<a href="([^"]+)"[^>]*>/g)].map(m=>m[1].replaceAll('&amp;','&'));
function checkOutput(files,cfg){
 const md=files['README.md'];
 const linked=[...cfg.highlights,...cfg.articles].filter(v=>v.url);
 const active=map.filter(k=>cfg.links[k]);
 const refs=hrefs(md);
 assert.equal(refs.shift(),"./scenes/README.md");
 if(cfg.dialogue)assert.equal(refs.shift(),"./dialogue/1.md");
 assert.equal(refs.length,3+cfg.contributions.length+linked.length+active.length+Number(cfg.links.contact.startsWith('mailto:')));
 assert(md.includes("JobInsight")&&!refs.some(url=>/jobinsight/i.test(url)));
 for(const {repo,pr} of cfg.contributions)assert(refs.includes('https://github.com/'+repo+'/pull/'+pr));
 for(const row of linked)assert(refs.includes(row.url));
 for(const key of active)assert(refs.includes(cfg.links[key]));
 for(const key of ['highlights','articles','contributions']){
  assert.equal(md.includes('assets/'+key+'.svg'),cfg[key].length>0);
 }
 const used=new Set([...md.matchAll(/src(?:set)?="\.\/(.*?)"/g)].map(m=>m[1]));
 if(cfg.dialogue)for(const [i,line] of cfg.dialogue.entries()){
  const page=files["dialogue/"+(i+1)+".md"];
  assert(page.includes("href=\"./"+((i+1)%cfg.dialogue.length+1)+".md\""));
  for(const suffix of [".svg","-small.svg"]){
   const file="assets/observatory-line-"+(i+1)+suffix;
   assert(page.includes("../"+file));used.add(file);
   assert(files[file].includes("class=\"letter\""));
  }
 }
 assert(used.delete('assets/dailen-worlds.svg'));
 for(const suffix of ['-small','']){
  const name='assets/after-hours-footfall'+suffix+'.webp';
  assert(used.delete(name),name+' missing from README');
  const file=fs.readFileSync(path.join(__dirname,'..',name));
  assert.equal(file.toString('ascii',8,16),'WEBPVP8X',name);
  assert(file[20]&2,name+' must be animated');
 }
 assert(md.includes('media="(prefers-reduced-motion: reduce) and (max-width: 959px)" srcset="./assets/after-hours-small.svg"'));
 assert(md.includes('media="(prefers-reduced-motion: reduce)" srcset="./assets/after-hours.svg"'));
 assert.deepEqual([...used].sort(),Object.keys(files).filter(name=>name.endsWith('.svg')).sort());
 assert.equal((md.match(/media="\(max-width: 959px\)"/g)||[]).length,(used.size/2-(cfg.dialogue?.length||0)));
 assert.equal((md.match(/width="25%"/g)||[]).length,4);
 assert.equal((md.match(/<picture>/g)||[]).length*2,used.size-2*(cfg.dialogue?.length||0));
 for(const name of used){
  const art=files[name],small=name.endsWith('-small.svg');
  const tile=map.some(key=>name==='assets/'+key+(small?'-small':'')+'.svg');
  const width=(small?640:960)/(tile?4:cfg.wechat&&/^assets\/(email|wechat)/.test(name)?2:1);
  assert(art.split('\n')[0].includes('width="'+width+'"'),name);
  assert(!/(主手|副手|饰品|EQUIPMENT|ACHIEVEMENTS|undefined|NaN|<script\b|<foreignObject\b)/.test(art.replace(/data:image\/png;base64,[^"]+/g,'')),name);
  checkReferences(art,name);
 }
 for(const suffix of ['.svg','-small.svg']){
  const sizes=map.map(key=>files['assets/'+key+suffix].match(/height="(\d+)"/)[1]);
  assert.equal(new Set(sizes).size,1);
 }
}
checkOutput(panels,config);
const home=panels["README.md"];
assert(home.indexOf("assets/contributions.svg") < home.indexOf("assets/after-hours.svg"));
assert(home.indexOf("assets/after-hours.svg") < home.indexOf("assets/elsewhere.svg"));
const {phase,period}=require('./insignia.cjs');
const effects={
 'after-hours':['rain','bead','crossing','river','steam','purr','earFlick','tailTip','vinyl','listen'],
 observatory:['finder'],
 jobinsight:['drizzle','commute','rooftop'],
 "tech-stack":['mote','steelSweep','iceEdge','drawSword','liftCrystal','goldDust','upperCord','lowerCord','drawArrow','lensFocus'],
 'fast-https':['moored','beamTurn','lampTurn','waterline'],dsh:['receiver','packet','uplink','answer'],
 'fire-x':['steam','grid276','grid404'],camp:['coffee','firefly','flame','firelight','meteor']
};
for(const name of map)effects[name]=['cascade'];
for(const suffix of ['.svg','-small.svg']){
 for(const [panel,names] of Object.entries(effects)){
  const art=panels['assets/'+panel+suffix];
  for(const [,css] of art.matchAll(/<style>(.*?)<\/style>/g)){
   assert(/^@media\s*\(prefers-reduced-motion:no-preference\)/.test(css),panel);
  }
  for(const name of names){
   assert(art.includes('@keyframes '+name+'{')&&art.includes('class="'+name+'"'),panel+' '+name);
  }
 }
 const profile=panels["assets/tech-stack"+suffix]+panels["assets/observatory"+suffix];
 for(const [i,key] of ['iceEdge','crystalLight','arrowLight','lensGlint'].entries()){
  const offset=+profile.split('class="'+key+'" opacity="0" style="animation-delay:-')[1]?.split('s"')[0];
  assert(Math.abs(offset-phase(i))<.001);
  assert(profile.includes('animation:'+key+' '+period+'s '));
 }
 assert(profile.includes('class="visor"')&&profile.includes('class="lens"'));
 for(let i=0;i<4;i++)assert(profile.includes('id="mark'+i+'"'));
 assert(profile.includes('3D Reconstruction'));
 checkTraveler(panels['assets/camp'+suffix],true,true);
}
assert(panels['README.md'].includes('Go — Backend Services · Python — AI &amp; Automation · C++ — Algorithms · CV (Computer Vision) — 3D Reconstruction'));
for(const [name,expected] of Object.entries(panels)){
 const actual=fs.readFileSync(path.join(__dirname,'..',name),'utf8');
 assert(actual===expected, name+' is stale. Run node tools/panels.cjs');
}
// Exercise all optional states in memory. Test values never enter README or assets.
const empty={about:[],focus:'',links:{website:'',writing:'',resume:'',contact:''},articles:[],highlights:[],contributions:[]};
const blank=renderPanels(empty);
checkOutput(blank,empty);
assert.equal(hrefs(blank['README.md']).length,4);
assert(!/placeholder|coming soon|TODO|href="#"/i.test(blank['README.md']));
const full={...empty,about:['<About> & "test"','中英混排'],focus:'Tooling',
 links:{website:'https://example.org/?a=1&b=2',writing:'https://example.org/notes',resume:'https://example.org/cv',contact:'mailto:mail@example.org'},
 highlights:[{title:'Example',date:'2025'}],
 articles:[{title:'A longer title '.repeat(6),short:'Short',url:'https://example.org/article'}],
 contributions:config.contributions};
const filled=renderPanels(full);
checkOutput(filled,full);
assert(!filled['assets/profile.svg'].includes('class="birdFlight"'));
assert(blank['assets/profile.svg'].includes('class="birdFlight"'));
assert(filled['README.md'].includes('&lt;About&gt; &amp; &quot;test&quot;'));
assert(filled['README.md'].includes('?a=1&amp;b=2'));
for(const suffix of ['.svg','-small.svg']){
 assert(filled['assets/profile'+suffix].includes('中英混排'));
 assert(filled['assets/profile'+suffix].includes('Focus · Tooling'));
 for(const key of map)assert.notEqual(filled['assets/'+key+suffix],blank['assets/'+key+suffix]);
}
assert(filled['assets/articles-1-small.svg'].includes('>Short<'));
assert.throws(()=>renderPanels({...empty,links:{website:'javascript:alert(1)'}}),/HTTPS/);
assert.throws(()=>renderPanels({...empty,links:{writing:'mailto:test@example.org'}}),/HTTPS/);
assert.throws(()=>renderPanels({...empty,contributions:[{title:'Test',repo:'bad',pr:1}]}),/PR number/);
console.log('Verified both layouts, map alignment, public links, empty and filled profiles, and generated files.');

for(const [file,content] of Object.entries(generated)){
 assert(fs.readFileSync(path.join(__dirname,'..',file),'utf8')===content,'Stale gallery file: '+file);
 if(file.endsWith('.svg'))checkReferences(content,file);
 if(file.endsWith('.md')){
  for(const [,url] of content.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)){
   assert(Object.hasOwn(generated,path.posix.join('scenes',url)),file+' -> '+url);
  }
 }
}
const directory=generated['scenes/README.md'];
checkTraveler(generated['scenes/art/directory.svg'],false);
const nav=hrefs(directory).slice(1,-1);
assert.deepEqual(nav,maps.map(scene=>'./'+scene.file+'.md'));
for(const [i,{file}] of maps.entries()){
 const image=generated['scenes/art/'+file+'.svg'];
 const preview=generated['scenes/art/'+file+'-card.svg'];
 checkTraveler(image,true);
 checkTraveler(preview,false);
 assert.equal(image.includes('class="capture"'),[5,6,9,15].includes(maps[i].id));
 assert(image.includes('id="light'+maps[i].id+'"'));
 assert(image.includes('prefers-reduced-motion')&&image.includes('@keyframes'));
 assert.equal((image.match(/data:image\/png;base64,/g)||[]).length,1);
 assert(!preview.includes('@keyframes'));
 assert.deepEqual(hrefs(generated['scenes/'+file+'.md']),
  ['./README.md',nav[(i+nav.length-1)%nav.length],'./README.md',nav[(i+1)%nav.length]]);
}
console.log('Verified all 20 stills, individual loops, gallery navigation and return links.');
