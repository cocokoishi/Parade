/* Private integration test. No media or remote player is required in CI. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const launch = require('../tools/chromium.cjs');
const root = path.resolve(__dirname,'..');
const file = path.join(root,'local/Parade.local.html');

async function run() {
  if (!fs.existsSync(file)) {
    console.log('SKIP private playback. Build the local file to include this check.');
    return;
  }
  const browser = await launch();
  try {
    const page=await browser.newPage({viewport:{width:640,height:360},reducedMotion:'no-preference'});
    page.setDefaultTimeout(900000);
    const issues=[];
    page.on('pageerror',e=>issues.push(e.message));
    page.on('console',m=>{
      if(m.type()==='error')issues.push(m.text().slice(0,1800));
      if(m.text().startsWith('Screening')) console.log(m.text());
    });
    await page.route(/^https?:/,async route=>{issues.push('Unexpected network request');await route.abort();});
    // Exercise the Native setting for the long synthetic-device run.
    await page.addInitScript(()=>addEventListener('DOMContentLoaded',()=>{
      document.querySelector('[data-quality=screen]').click();
    }));
    await page.goto(pathToFileURL(file).href);
    await page.waitForSelector('body.webgl #screen[data-sync=recording] #projection[data-renderer="webgl2"]');
    const pixels=await page.evaluate(()=>{
      const c=document.createElement('canvas');
      c.width=128;c.height=72;
      const g=c.getContext('2d');
      g.drawImage(document.getElementById('projection'),0,0,128,72);
      const data=g.getImageData(0,0,128,72).data;
      let low=255,high=0;
      for (let i=0;i<data.length;i+=4) {
        const y=(data[i]+2*data[i+1]+data[i+2])/4;
        low=Math.min(low,y);high=Math.max(high,y);
      }
      return high-low;
    });
    assert(pixels>48,'The projected title must reach the presentation canvas');
    console.log('Worker presented a WebGL title with luma range',pixels);
    const count=await page.evaluate(()=>{
      const audio=document.getElementById('soundtrack');
      const canvas=document.getElementById('projection');
      // Observe the real browser clock without advancing or replacing it.
      const desc=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'currentTime');
      let sampled=-1, previousShot=-1;
      const stats=window.stats={samples:0,webgl:0,maxError:0,missedEdits:0,shots:[]};
      Object.defineProperty(audio,'currentTime',{...desc,get(){
        sampled=desc.get.call(this);
        return sampled;
      }});
      new MutationObserver(()=>{
        if(!document.body.classList.contains('playing') || audio.seeking || audio.paused) return;
        const sample=Number(canvas.dataset.sample),pts=Number(canvas.dataset.target),shot=Number(canvas.dataset.submittedShot);
        const cuts=Theatre.cuts;
        const end=cuts.at(-1)[0];
        stats.samples++;
        if (canvas.dataset.submittedRenderer==='webgl2') stats.webgl++;
        stats.maxError=Math.max(stats.maxError,Math.abs(sample-Math.min(end,sampled)));
        if(pts<sample || pts-sample>.06501)stats.missedEdits++;
        if(pts<cuts[shot][0] || (pts>=cuts[shot+1][0] && pts<end)) stats.missedEdits++;
        if(shot!==previousShot) {
          previousShot=shot;
          stats.shots.push(shot);
          if(shot%6===0) console.log('Screening shot '+shot+' at '+pts.toFixed(3)+' s');
        }
      }).observe(canvas,{attributes:true,attributeFilter:['data-sample']});
      if(!Theatre.readPulse(0).measured || Theatre.readPulse(0,false).measured ||
          !Theatre.readRhythm(0).measured || Theatre.readRhythm(0,false).measured)
        throw Error('Wrong motion source');
      return Theatre.cuts.length-1;
    });
    assert.equal(count,76);
    await page.locator('#enter').click();
    await page.waitForFunction(()=>window.stats.samples>=3);
    if (process.env.FULL) {
      await page.waitForFunction(()=>document.getElementById('toggle').getAttribute('aria-label')==='もう一度再生',
        null,{timeout:450000});
    } else {
      await page.evaluate(()=>document.getElementById('toggle').click());
    }
    const stats=await page.evaluate(()=>window.stats);
    console.log('Observed',stats.samples,'frames across',new Set(stats.shots).size,
      'shots,',stats.webgl,'WebGL requests. Max clock sampling error',stats.maxError.toFixed(6),'s');
    assert.equal(stats.missedEdits,0);
    assert(stats.maxError<.00001);
    for (const t of [20.74,21.92,21.95,138.34,142.54,145.554,147.95,231.18,313.54,1.55]) {
      await page.evaluate(t=>{
        const input=document.getElementById('seek');
        for(const pos of [t+3.6, t+1.8, t]) {
          input.value=pos;input.dispatchEvent(new Event('input'));
        }
      },t);
      await page.waitForFunction(t=>{
        const audio=document.getElementById('soundtrack');
        const pts=Number(document.getElementById('projection').dataset.pts);
        return !audio.seeking && Math.abs(pts-t)<.001 &&
          document.getElementById('projection').dataset.renderer==='webgl2';
      },t);
      const sample=await page.evaluate(()=>{
        const frame=document.getElementById('projection').dataset;
        const audio=document.getElementById('soundtrack');
        const pts=Number(frame.pts);
        return {paused:audio.paused,pts,audio:audio.currentTime,shot:Number(frame.shot),contacts:frame.contacts,
          expected:Theatre.cuts.findLastIndex(c=>c[0]<=pts),triangles:Number(frame.triangles)};
      });
      assert(sample.paused && Math.abs(sample.audio-sample.pts)<.001);
      assert.equal(sample.shot,sample.expected);
      const hit={20.74:'low',138.34:'low',142.54:'mid',145.554:'high'}[t];
      if(hit)assert(sample.contacts.split(' ').includes(hit),'Missing '+hit+' contact at '+t);
      assert(sample.triangles>1000);
      console.log('Seeked to shot',sample.shot,'at',sample.pts,'s');
    }
    assert.deepEqual(issues,[]);
    console.log('PASS private audio clock, exact edits, backtracking and ten paused seeks');
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
