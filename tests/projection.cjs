/* Deterministically model an expensive frame arriving after two newer seeks. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const globalState = {
  document:{body:{classList:{toggle(){}}}},
  Theatre:{revision:180,shotAt:t=>Math.floor(t/5)},
  devicePixelRatio:1
};
const code=fs.readFileSync(path.resolve(__dirname,'../src/projection.js'),'utf8');
const Projection=vm.runInNewContext(code+'\nProjection',globalState);
const received=[],dropped=[];
function canvas(){
  return {dataset:{},getContext:()=>({transferFromImageBitmap:bitmap=>received.push(bitmap.label)})};
}
const target=canvas(), overview=canvas();
let changed=0,pts=0;
const p=new Projection(target,overview,retry=>{if(retry)changed++;});
const gl=[],software=[];
p.gl.worker={postMessage:m=>gl.push(m)};
p.cpu.worker={postMessage:m=>software.push(m)};
p.receive(p.gl,{kind:'mounted',software:true});
p.receive(p.cpu,{kind:'mounted'});
function render(){p.render(1920,1080,()=>pts,false,true,null,false);}
function send(out,m,label){
  p.receive(out,{...m,kind:'paint',cover:!!m.cover,measured:true,shot:Math.floor(m.seconds/5),triangles:24000,
    bitmap:{label,close:()=>dropped.push(label)}});
}
render();
assert.equal(gl.length,1);
pts=2.57;p.reset();render();
pts=123.456;p.reset();render();
assert.equal(gl.length,1,'Only one outstanding projection');
send(p.gl,gl[0],'stale GL');
send(p.cpu,software[0],'stale CPU');
assert.deepEqual(received,[]);
assert.deepEqual(dropped,['stale GL','stale CPU']);
assert(changed>=4);
render();
assert.equal(gl.length,2);
assert.equal(gl[1].seconds,pts);
send(p.gl,gl[1],'new GL');
send(p.cpu,software[1],'late CPU');
assert.deepEqual(received,['new GL']);
assert.deepEqual(dropped,['stale GL','stale CPU','late CPU']);
assert.equal(+target.dataset.pts,pts);
assert.equal(target.dataset.renderer,'webgl2');
assert.equal(target.dataset.resolution,'1920x1080');
render();
assert.equal(gl.length,2,'Static frames are rendered only once');
p.select('uhd');
assert.deepEqual([...p.dimensions(768,432,true,false)],[3840,2160]);
assert.deepEqual([...p.dimensions(432,768,false,false)],[2160,3840]);
p.select('screen');
assert.deepEqual([...p.dimensions(1920,1080,true,false)],[960,540]);
p.select('draft');
render();
send(p.cpu,software[2],'explicit draft');
assert.equal(target.dataset.renderer,'raster');
console.log('PASS discard obsolete frames, static playback, explicit 4K and draft selection');
