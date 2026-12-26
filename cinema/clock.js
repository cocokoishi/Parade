import { measure } from './analysis.mjs';

// The media element owns playback, including seek, buffering and pitch changes.
// Decode a separate copy only to read the envelope. A slow frame never queues
// simulated beats or updates the sound. The next frame samples its actual PTS.
const names = ['low','bass','voice','presence','air','kick','attack','energy'];
let lanes, serial = 0, stopWorker;
export function useResponse(base64) {
  lanes = base64 ? Uint8Array.from(atob(base64), c => c.charCodeAt(0)) : null;
}
// A worker receives only the dynamics, never the recording itself.
export function response(){return lanes;}
export function copyResponse(bytes){lanes=bytes;}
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
    const b = Math.max(0, (seconds-1.5324)/.6);
    const accent = b ? (1-b%1)**5 : 0;
    Object.assign(out,{low:accent*.52,bass:accent*.69,voice:.42+.16*Math.sin(b*1.7),
      presence:.5,air:.23+accent*.25,kick:accent,attack:accent,energy:.44+.16*accent});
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
  const context = new OfflineAudioContext(1,1,22050);
  const buffer = await context.decodeAudioData(await file.arrayBuffer());
  if (serial !== id) return false;
  const mono = buffer.getChannelData(0).slice();
  if (buffer.numberOfChannels > 1) {
    const right = buffer.getChannelData(1);
    for(let i=0;i<mono.length;i++) mono[i] = (mono[i]+right[i])*.5;
  }
  const rate = buffer.sampleRate;
  if (typeof Worker !== 'function') {
    lanes=measure(mono,rate);
    return true;
  }
  const program = '\nonmessage=e=>{const a=(' + measure.toString() +
    ')(e.data.mono,e.data.rate);postMessage(a,[a.buffer])}';
  const url = URL.createObjectURL(new Blob([program], {type:'text/javascript'}));
  let job;
  try {
    const bytes = await new Promise((resolve,reject) => {
      job = new Worker(url);
      stopWorker = () => { job.terminate(); resolve(null); };
      job.onmessage = e => resolve(e.data);
      job.onerror = reject;
      job.postMessage({mono,rate},[mono.buffer]);
    });
    if (serial !== id) return false;
    lanes = bytes;
    return true;
  } finally {
    job?.terminate();
    URL.revokeObjectURL(url);
    if (serial === id) stopWorker = null;
  }
}
