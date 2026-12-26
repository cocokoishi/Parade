import { strict as assert } from 'node:assert';
import { measure } from '../cinema/analysis.mjs';

// Move an isolated transient away from any regular rhythmic grid. Every lane
// should follow the input when the transient is shifted by exactly 200 ms.
for (const rate of [22050,44100,48000]) {
  const input=new Float32Array(rate*2);
  const silence=measure(input,rate);
  assert.equal(silence.length,400*8);
  assert(silence.every(byte=>byte===0));
  const peak=Math.round(rate*.623);
  input[peak]=1;
  const a=measure(input,rate);
  input[peak]=0;
  input[peak+rate/5]=1;
  const b=measure(input,rate);
  for (let j=0;j<8;j++) {
    const lane=a.filter((_,i)=>i%8===j);
    const next=b.filter((_,i)=>i%8===j);
    const onset=lane.findIndex(x=>x>0);
    assert(onset>115 && onset<=126,'Unexpected response window');
    assert.equal(next.findIndex(x=>x>0)-onset,40);
    assert.deepEqual(lane.slice(0,320),next.slice(40,360));
  }
}
console.log('PASS silence, transient timing and all eight channels at three sample rates');
