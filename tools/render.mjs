// Offline screening print. Everything including the CLUT, scenery and cameras
// is the same Three.js code that runs in the interactive HTML. This utility
// never opens the widget and never writes media outside local/.
import {parseArgs} from 'node:util';
import {fileURLToPath} from 'node:url';
import {resolve,join} from 'node:path';
import {mkdir,readFile,rename,writeFile,stat,realpath} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import launch from './chromium.cjs';
import {cuts} from '../cinema/score.js';

const {values} = parseArgs({options:{
  size:{type:'string',default:'1920x1080'},
  divisions:{type:'string',default:'4'},
  aa:{type:'boolean',default:false},
  poster:{type:'boolean',default:false},
  from:{type:'string',default:'0'},
  to:{type:'string',default:String(cuts.at(-1)[0])}
}});
const [w,h]=values.size.split('x').map(Number);
if (!/^\d+x\d+$/.test(values.size)||Math.max(w,h)>4096||Math.min(w,h)<64||w%2||h%2)
  throw Error('Use even dimensions between 64 and 4096 pixels.');
const max=Number(values.divisions);
if (![1,2,4,8,16,32].includes(max)) throw Error('Use 1, 2, 4, 8, 16 or 32 subdivisions of a beat.');
const root=fileURLToPath(new URL('../',import.meta.url));
const src=resolve(root,'src/theatre.js'),score=resolve(root,'local/response.js');
if (!existsSync(score)) throw Error('Prepare a local recording with tools/prepare-audio.sh first.');
const directory=resolve(root,'local','frames-'+values.size+(values.aa?'-aa':''));
await mkdir(directory,{recursive:true,mode:0o700});
if (await realpath(directory)!==directory) throw Error('Refusing to render into a symlink.');
const end=Math.round(cuts.at(-1)[0]*1e6);
const first=Math.round(+values.from*1e6);
const last=Math.min(end,Math.round(+values.to*1e6));
if (!(first>=0&&last>first)) throw Error('Invalid time range.');
const filename=t=>join(directory,t<0?'poster.jpg':String(t).padStart(9,'0')+'.jpg');

// A complete beat pass comes first. Subdivide existing intervals on later
// passes. Even a partially refined print keeps all cuts on their exact PTS.
const passes=[];
const queued=new Set();
for (let n=1;n<=max;n*=2) {
  const times=[];
  const add=t=>{
    if (t>=first && t<last && !queued.has(t)) {queued.add(t);times.push(t);}
  };
  if (n===1) {
    for (const [at] of cuts) add(Math.round(at*1e6));
    add(end-1000);
  }
  const step=600000/n;
  for (let t=330000%step;t<end;t+=step) add(t);
  times.sort((a,b)=>a-b);
  if (n===1) times.unshift(-1);
  passes.push([n,values.poster?[-1]:times]);
  if (values.poster) break;
}
let stopping=false;
for (const name of ['SIGINT','SIGTERM']) process.once(name,()=>{stopping=true;});
const log=(...s)=>console.log(new Date().toISOString(),...s);
const check=async dest=>{
  try {return (await stat(dest)).size>128;} catch {return false;}
};
const save=async(name,data)=>{
  const tmp=name+'.part';
  await writeFile(tmp,data,{mode:0o600});
  await rename(tmp,name);
};
const browser=await launch();
try {
  const page=await browser.newPage({viewport:{width:320,height:180}});
  page.setDefaultTimeout(300000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if (m.type()==='error') errors.push(m.text().slice(0,1500));});
  await page.route(/^https?:/,route=>route.abort());
  await page.setContent('<canvas id="output"></canvas>');
  await page.addScriptTag({path:src});
  await page.addScriptTag({path:score});
  const engine=await page.evaluate(({w,h,aa})=>{
    Theatre.useResponse(window.PARADE_RESPONSE);
    const p=window.projector=Theatre.mount(document.querySelector('#output'));
    if (!p || !Theatre.readPulse(0).measured) throw Error('WebGL 2 and a measured recording are required');
    p.resize(w,h,aa);
    return {revision:Theatre.revision,hdr:p.lab.hdr,software:p.software};
  },{w,h,aa:values.aa});
  log('Projector',engine,values.size,directory);
  const settings=JSON.stringify({width:w,height:h,aa:values.aa,engine,
    end,edits:cuts.slice(0,-1).map(([t])=>Math.round(t*1e6))});
  const config=join(directory,'print.json');
  if (existsSync(config) && (await readFile(config,'utf8'))!==settings) {
    throw Error('Renderer or edit list changed. Use a fresh local frames directory.');
  }
  await save(config,settings);
  for (const [n,times] of passes) {
    let made=0;
    const begin=Date.now();
    for (const [i,t] of times.entries()) {
      if (stopping || existsSync(join(directory,'stop'))) break;
      const target=filename(t);
      if (await check(target)) continue;
      const then=Date.now();
      const {jpeg,shot,triangles,error}=await page.evaluate(time=>{
        const p=window.projector;
        const detail=p.draw(Math.max(0,time)/1e6,false,true,time<0?{t:0,dx:0,dy:0}:null);
        const jpeg=p.renderer.domElement.toDataURL('image/jpeg',.984);
        return {jpeg:jpeg.split(',')[1],shot:detail.code,triangles:detail.triangles,
          error:p.renderer.getContext().getError()};
      },t);
      if (errors.length || error || !triangles || !jpeg) throw Error(shot+' '+error+' '+errors.join('\n'));
      const bytes=Buffer.from(jpeg,'base64');
      if (bytes.readUInt16BE()!==0xffd8||bytes.readUInt16BE(bytes.length-2)!==0xffd9) throw Error('Incomplete readback');
      await save(target,bytes);
      made++;
      log('pass',n,(i+1)+'/'+times.length,t<0?'poster':(t/1e6).toFixed(4),shot,triangles,
        ((Date.now()-then)/1000).toFixed(2)+'s','mean',((Date.now()-begin)/(1000*made)).toFixed(2));
    }
    if (stopping||existsSync(join(directory,'stop'))) break;
    log('Pass complete',n,made,'new frames');
  }
} finally { await browser.close(); }
