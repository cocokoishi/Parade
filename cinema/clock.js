import { measure } from './analysis.mjs';
import { phrasing, positions, detect } from './performance.mjs';
import { readStrikes } from './rhythm.js';
const form=phrasing(),slots=positions(form);

// The media element owns playback, including seek, buffering and pitch changes.
// Decode a separate copy only to read the envelope. A slow frame never queues
// simulated beats or updates the sound. The next frame samples its actual PTS.
const names = ['low','bass','voice','presence','air','kick','attack','energy'];
let lanes, events, serial = 0, stopWorker;
export function useResponse(base64,hits=null) {
  copyResponse(base64 ? Uint8Array.from(atob(base64), c => c.charCodeAt(0)) : null,hits);
}
// A worker receives only the dynamics, never the recording itself.
export function response(){return lanes;}
export function performanceData(){return events;}
export function copyResponse(bytes,hits=null){lanes=bytes;events=bytes?hits:null;}
export function readRhythm(seconds,local=true){
  return readStrikes(seconds,local?events:null);
}
export function readPulse(seconds, local = true) {
  const gate = local && !!lanes;
  const out = { measured:gate };
  const index = Math.max(0, seconds * 200);
  const n = Math.floor(index), a = index-n;
  if (gate) {
    const lo = Math.min(n*8,lanes.length-8), hi = Math.min(lo+8,lanes.length-8);
    for (let j=0;j<8;j++) out[names[j]] = ((1-a)*lanes[lo+j]+a*lanes[hi+j])/255;
  } else {
    // The separate widget has no public transport clock. Choreography only.
    const score=readRhythm(seconds,false);
    const accent=score.accent.hit;
    Object.assign(out,{low:score.low.hit*.52,bass:accent*.69,voice:.42+.16*Math.sin(score.beat*1.7),
      presence:.5,air:.23+score.high.hit*.25,kick:score.low.hit,attack:accent,energy:.44+.16*accent});
  }
  return out;
}
export function cancelAnalysis() {
  serial++;
  stopWorker?.();
  stopWorker = null;
  useResponse(null);
}
export async function analyzeFile(file) {
  cancelAnalysis();
  const id = serial;
  const context = new OfflineAudioContext(2,1,22050);
  const buffer = await context.decodeAudioData(await file.arrayBuffer());
  if (serial !== id) return false;
  const mono = buffer.getChannelData(0).slice();
  const side=buffer.numberOfChannels>1?new Float32Array(mono.length):null;
  if (side) {
    const right = buffer.getChannelData(1);
    for(let i=0;i<mono.length;i++) {
      side[i]=(mono[i]-right[i])*.5;
      mono[i]=(mono[i]+right[i])*.5;
    }
  }
  const rate = buffer.sampleRate;
  if (typeof Worker !== 'function') {
    copyResponse(measure(mono,rate),detect(mono,rate,form,slots,side));
    return true;
  }
  const program = '\nonmessage=({data:d})=>{const a=(' + measure.toString() +
    ')(d.mono,d.rate);const hits=(' + detect.toString() +
    ')(d.mono,d.rate,d.form,d.slots,d.side);postMessage({bytes:a,hits},[a.buffer])}';
  const url = URL.createObjectURL(new Blob([program], {type:'text/javascript'}));
  let job;
  try {
    const result = await new Promise((resolve,reject) => {
      job = new Worker(url);
      stopWorker = () => { job.terminate(); resolve(null); };
      job.onmessage = e => resolve(e.data);
      job.onerror = reject;
      job.postMessage({mono,side,rate,form,slots},side?[mono.buffer,side.buffer]:[mono.buffer]);
    });
    if (serial !== id) return false;
    copyResponse(result.bytes,result.hits);
    return true;
  } finally {
    job?.terminate();
    URL.revokeObjectURL(url);
    if (serial === id) stopWorker = null;
  }
}
