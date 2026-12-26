import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, renameSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { measure } from '../cinema/analysis.mjs';
import { detect, phrasing, positions } from '../cinema/performance.mjs';
const root = fileURLToPath(new URL('../local/', import.meta.url));
mkdirSync(root,{recursive:true});
const input = root+'parade.mp3';
const result = spawnSync('ffmpeg', ['-nostdin','-v','error','-i',input,
  '-ar','22050','-ac','2','-f','f32le','-'],{maxBuffer:128*1024*1024});
if (result.status !== 0) throw result.error || new Error(result.stderr.toString());
const stereo = new Float32Array(result.stdout.buffer, result.stdout.byteOffset, result.stdout.byteLength/4);
const samples = new Float32Array(stereo.length/2), side=new Float32Array(samples.length);
for(let i=0;i<samples.length;i++){
  samples[i]=.5*(stereo[i*2]+stereo[i*2+1]);
  side[i]=.5*(stereo[i*2]-stereo[i*2+1]);
}
const score = measure(samples,22050);
const form = phrasing();
const hits = detect(samples,22050,form,positions(form),side);
const dest = root+'response.js';
writeFileSync(dest+'.tmp', 'window.PARADE_RESPONSE="'+Buffer.from(score).toString('base64')+'";\n'+
  'window.PARADE_HITS='+JSON.stringify(hits)+';\n', {mode:0o600});
renameSync(dest+'.tmp',dest);
console.log('Local analysis ready:',score.length/8,'frames at 200 Hz');
