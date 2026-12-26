/* Check a locally packed pre-render, without using the external widget. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const assert = require('node:assert/strict');
const launch = require('../tools/chromium.cjs');

async function run() {
  const prefix=process.env.PREVIEW ? 'Parade.preview' : 'Parade.screening';
  const file=path.resolve(__dirname,'../local',prefix+'.html');
  if (!fs.existsSync(file)) {
    console.log('SKIP local screening copy. Render and assemble a print to include this check.');
    return;
  }
  const browser=await launch(false);
  try {
    const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'no-preference'});
    page.setDefaultTimeout(420000);
    const issues=[];
    page.on('pageerror',e=>issues.push(e.message));
    page.on('console',m=>{if (m.type()==='error') issues.push(m.text().slice(0,400));});
    await page.route(/^https?:/,async route=>{issues.push('Unexpected external request');await route.abort();});
    await page.goto(pathToFileURL(file).href);
    await page.waitForFunction(()=>document.querySelector('video[data-print]')?.readyState>=1);
    const metadata=await page.evaluate(()=>{
      const media=document.getElementById('soundtrack');
      const art=document.getElementById('print-art');
      return {
        duration:media.duration, w:media.videoWidth,h:media.videoHeight,
        art:art.naturalWidth,clock:document.getElementById('screen').dataset.sync,
        local:media.src.startsWith('blob:'),chunks:document.querySelectorAll('[data-part]').length,
        lang:document.documentElement.lang,cover:document.body.classList.contains('screening')
      };
    });
    console.log('Screening metadata',metadata);
    assert(metadata.clock==='recording' && metadata.cover && metadata.local);
    assert.equal(metadata.chunks,0);
    assert.equal(metadata.art,metadata.w);
    assert.equal(metadata.lang,'ja');
    if (!process.env.PREVIEW) assert(Math.abs(metadata.duration-344.067)<.03);
    if (process.env.COVER) await page.screenshot({path:process.env.COVER,quality:96,type:'jpeg'});
    const click=id=>page.locator('#'+id).click();
    await click('enter');
    await page.waitForFunction(()=>{
      const v=document.querySelector('video');
      return v.currentTime>.05 && !v.paused && v.readyState>1;
    });
    await page.evaluate(()=>document.getElementById('toggle').click());
    // A very short test extract can reach its end before the headless
    // browser dispatches a second click.
    await page.evaluate(()=>document.querySelector('video').pause());
    const times=process.env.PREVIEW ? [metadata.duration*.38,metadata.duration*.8] :
      [3.31,20.73,78.33,138.33,187.53,207.93,265.53,313.53,341.25];
    for (const t of times) {
      await page.evaluate(t=>{
        const slider=document.getElementById('seek');
        slider.value=t;slider.dispatchEvent(new Event('input'));
      },t);
      await page.waitForFunction(t=>{
        const v=document.getElementById('soundtrack');
        return !v.seeking && v.readyState>=2 && Math.abs(t-v.currentTime)<.002;
      },t);
      const stats=await page.evaluate(()=>{
        const v=document.querySelector('video');
        const c=document.createElement('canvas');
        c.width=150;c.height=84;
        const g=c.getContext('2d');
        g.drawImage(v,0,0,c.width,c.height);
        const pixels=g.getImageData(0,0,c.width,c.height).data;
        let low=255,high=0;
        for (let i=0;i<pixels.length;i+=4) {
          const y=(pixels[i]+2*pixels[i+1]+pixels[i+2])/4;
          low=Math.min(low,y);high=Math.max(high,y);
        }
        return {range:high-low,t:v.currentTime,paused:v.paused,
          showing:getComputedStyle(v).display!=='none',clock:+document.getElementById('seek').value};
      });
      assert(stats.showing && stats.paused && Math.abs(stats.clock-t)<.002,'Bad transport at '+t);
      if (t>1.8) assert(stats.range>23,'No video image at '+t);
      console.log('Video seek',stats.t,'luma range',stats.range);
    }
    await click('settings');
    await page.locator('[data-quality=draft]').click();
    await page.waitForSelector('#projection[data-renderer=raster]',{state:'attached'});
    assert.equal(await page.locator('body.screening').count(),0);
    await page.locator('[data-quality=print]').click();
    assert.equal(await page.locator('body.screening').count(),1);
    await page.keyboard.press('Escape');
    await click('home');
    assert(await page.locator('#print-art').isVisible());
    assert.deepEqual(issues,[]);
    console.log('PASS pre-rendered playback, native time, no GPU and return from live 3D');
  } finally {await browser.close();}
}
run().catch(error=>{console.error(error);process.exitCode=1;});
