const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {route,render,seconds}=require('./hero.cjs');
const svg=fs.readFileSync(path.join(__dirname,'../assets/dailen.svg'),'utf8');
assert.equal(svg,render());
assert.equal(new Set(route.map((v,i)=>v+':'+route[(i+1)%route.length])).size,36);
for(let i=0;i<route.length;i++){
 assert(new Set(route.concat(route).slice(i,i+9)).size===9);
}
assert(!svg.includes('<text '));
const keys=[...svg.matchAll(/@keyframes show(\d+)\{(.*?)\}\}/g)].map(m=>[...m[2].matchAll(/([0-9.]+)%\{opacity:(\d)/g)].map(a=>[+a[1],+a[2]]));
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
