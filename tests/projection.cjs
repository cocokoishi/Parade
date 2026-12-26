/* Test resolution selection and out-of-order returns without requiring graphics hardware. */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const state={
  document:{body:{classList:{toggle(){}}}},
  Theatre:{revision:180,shotAt:t=>Math.floor(t/5)},
  devicePixelRatio:1
};
const code=fs.readFileSync(path.resolve(__dirname,'../src/projection.js'),'utf8');
const Projection=vm.runInNewContext(code+'\nProjection',state);
const received=[],dropped=[];
const canvas={dataset:{},getContext:()=>({transferFromImageBitmap:bitmap=>received.push(bitmap.label)})};
let pts=0,retry=0;
const p=new Projection(canvas,{},again=>{if(again)retry++;});
const requests=[];
const out=p.output={element:canvas,worker:{postMessage:m=>requests.push(m)}};
p.receive(out,{kind:'mounted',software:false,hdr:true});
function render(play=false) {p.render(1920,1080,()=>pts,false,true,null,play);}
function send(i,label){
  const m=requests[i];
  p.receive(out,{...m,kind:'paint',measured:true,shot:Math.floor(m.seconds/5),triangles:24000,
    samples:4,bitmap:{label,close:()=>dropped.push(label)}});
}
assert.equal(p.mode,'cinema');
render();
assert.equal(requests[0].w,2560);
assert.equal(requests[0].h,1440);
assert(requests[0].aa);
pts=2.57;p.reset();render();
pts=123.456;p.reset();render();
assert.equal(requests.length,1,'Only one outstanding projection');
send(0,'stale');
assert.deepEqual(received,[]);assert.deepEqual(dropped,['stale']);
assert(retry>=2);
render();
assert.equal(requests[1].seconds,pts);
send(1,'present');
assert.deepEqual(received,['present']);
assert.equal(+canvas.dataset.pts,pts);
assert.equal(canvas.dataset.renderer,'webgl2');
assert.equal(canvas.dataset.resolution,'2560x1440');
render();
assert.equal(requests.length,2,'Static frames are rendered only once');
p.select('uhd');
assert.deepEqual([...p.dimensions(768,432)],[3840,2160]);
assert.deepEqual([...p.dimensions(432,768)],[2160,3840]);
pts=130;render(true);
assert.equal(requests[2].w,3840,'Playback must retain the selected quality');
p.select('screen');
assert.deepEqual([...p.dimensions(1920,1080)],[1920,1080]);
state.devicePixelRatio=2;
assert.deepEqual([...p.dimensions(1920,1080)],[3840,2160]);
send(2,'old size');
assert.deepEqual(dropped,['stale','old size']);
console.log('PASS one GPU renderer, supersampling, native and UHD sizes, and discard obsolete frames');
