import assert from 'node:assert/strict';
import { detect, phrasing, positions } from '../cinema/performance.mjs';
import { cursor, readStrikes } from '../cinema/rhythm.js';
import { copyResponse, readRhythm, performanceData, cancelAnalysis } from '../cinema/clock.js';

const form=phrasing(),slots=positions(form);
const recording=detect(null,0,form,slots);
const close=(a,b,tol=1e-7)=>assert(Math.abs(a-b)<tol,`${a} ≠ ${b}`);
const silent={low:[],mid:[],high:[],extra:[],accent:[]};
const irregular=[{time:.953,strength:.8},{time:1.247,strength:.41},{time:4.73,strength:1}];
const part={...silent,low:irregular};
const pre=cursor(irregular,.85);
assert.equal(pre.hit,0);
assert.equal(pre.index,-1);
close(pre.due,.103);
for(const [i,note] of irregular.entries()){
  const a=cursor(irregular,note.time);
  assert.equal(a.index,i);
  assert.equal(a.age,0);
  assert.equal(a.hit,note.strength);
  assert.equal(a.nextTime,irregular[i+1]?.time??Infinity);
  assert(cursor(irregular,note.time+.03).hit<a.hit);
}
const replay=readStrikes(1.022,part);
assert(replay.measured);
assert.equal(replay.low.index,0);
assert.equal(readStrikes(3.77,part).mid.hit,0);
assert.deepEqual(readStrikes(1.022,part),replay);
copyResponse(new Uint8Array(8),part);
assert.deepEqual(readRhythm(1.022),replay);
assert(!readRhythm(1.022,false).measured);
cancelAnalysis();
assert.equal(performanceData(),null);

// The visual guide leaves space before the march and at the break. Its
// short pickup and interlocking time scales also drive the silent edition.
assert.equal(readStrikes(12).low.index,-1);
assert.equal(readStrikes(204).low.hit<1e-7,true);
assert.equal(readStrikes(204).high.hit<1e-7,true);
for(const [start,end,period] of form.drums){
  const from=form.first+form.beat*start,to=form.first+form.beat*end;
  const range=recording.low.filter(e=>e.time>=from&&e.time<to);
  assert.equal(range.length,(end-start)/period);
  for(let i=0;i<range.length;i++){
    const t=range[i].time;
    close(readStrikes(t).beat,start+i*period);
    if(i)close(t-range[i-1].time,form.beat*period);
  }
}
for(const key in recording)for(const [i,v] of recording[key].entries()){
  if(i)assert(v.time>recording[key][i-1].time);
  assert(v.strength>0&&v.strength<=1);
}

// Off-grid broadband impulses at three sample rates. No musical material is
// used in these checks or included in the repository.
for(const rate of [22050,44100,48000]){
  const pcm=new Float32Array(rate*2);
  assert.deepEqual(detect(pcm,rate,form,slots),silent);
  const pts=[.417,.887,1.413];
  for(const x of pts)pcm[Math.round(rate*x)]=.9;
  const hits=detect(pcm,rate,form,slots);
  assert.equal(hits.accent.length,3);
  for(let i=0;i<pts.length;i++)close(hits.accent[i].time,pts[i],.005);
  const shifted=new Float32Array(pcm.length);
  shifted.set(pcm.subarray(0,pcm.length-rate/5),rate/5);
  const moved=detect(shifted,rate,form,slots);
  for(const key of ['low','mid','high','accent']){
    assert.equal(moved[key].length,hits[key].length);
    for(let i=0;i<hits[key].length;i++)close(moved[key][i].time-hits[key][i].time,.2);
  }
}

// Lock onto repeated transients with encoder padding, ignore a missing one,
// and verify that genuine silence cannot trigger the rehearsal choreography.
const rate=22050,custom={end:6.25,beat:.6,first:.52};
const guide=Array.from({length:9},(_,i)=>({at:.52+.6*i,role:'deep',part:'low',power:.8}));
const blank=new Float32Array(Math.round(custom.end*rate));
assert.deepEqual(detect(blank,rate,custom,guide),silent);
for(const shift of [-.082,0,.063]){
  const pcm=blank.slice();
  for(const [i,beat] of guide.entries()){
    if(i===4)continue;
    const sample=Math.round(rate*(beat.at+shift));
    for(let j=0;j<rate*.081;j++)pcm[sample+j]=.48*Math.exp(-j/810);
  }
  const out=detect(pcm,rate,custom,guide);
  const valid=guide.filter((n,i)=>i!==4);
  assert.equal(out.low.length,valid.length);
  for(const [i,n] of valid.entries())close(out.low[i].time,n.at+shift,.016);
}
console.log('PASS instrument timing, silence, seek, guide accents, omitted strokes and encoder padding');
