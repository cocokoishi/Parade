import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, renameSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { measure } from '../cinema/analysis.mjs';
const root = fileURLToPath(new URL('../local/', import.meta.url));
mkdirSync(root,{recursive:true});
const input = root+'parade.mp3';
const result = spawnSync('ffmpeg', ['-nostdin','-v','error','-i',input,
  '-ar','22050','-ac','1','-f','f32le','-'],{maxBuffer:128*1024*1024});
if (result.status !== 0) throw result.error || new Error(result.stderr.toString());
const samples = new Float32Array(result.stdout.buffer, result.stdout.byteOffset, result.stdout.byteLength/4);
const score = measure(samples,22050);
const dest = root+'response.js';
writeFileSync(dest+'.tmp', 'window.PARADE_RESPONSE="'+Buffer.from(score).toString('base64')+'";\n', {mode:0o600});
renameSync(dest+'.tmp',dest);
console.log('Local analysis ready:',score.length/8,'frames at 200 Hz');
