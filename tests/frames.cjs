/* Run both motion modes, with portrait and landscape film gates. */
'use strict';
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

async function exercise() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
    args: ['--disable-dev-shm-usage', '--disable-gpu']
  });
  try {
    const page = await browser.newPage();
    const scriptTags = fs.readFileSync(path.join(root,'index.html'),'utf8')
      .matchAll(/<script src="(src\/[a-z]+\.js)"><\/script>/g);
    for (const [,name] of scriptTags) {
      if (!name.endsWith('player.js')) await page.addScriptTag({ path: path.join(root,name) });
    }
    const labels = await page.evaluate(() => Object.values(LABELS).map(dict => Object.keys(dict).sort()));
    for (const keys of labels) assert.deepEqual(keys, labels[0], 'Missing translation');
    const timelines = await page.evaluate(() => [Theatre.cuts,Reel.cues].map(cues=>cues.map(c=>c[0])));
    assert.deepEqual(...timelines, '3D and print editions need identical cuts');
    const sampled=await page.evaluate(()=>{
      const step=new Uint8Array(16);
      step.fill(255,8);
      Theatre.useResponse(btoa(String.fromCharCode(...step)));
      const result = [0,.00125,.0025,.005,.1].map(t=>Theatre.readPulse(t).kick);
      if (Theatre.readPulse(.005,false).measured) throw Error('Local data in cloud mode');
      Theatre.useResponse(null);
      return result;
    });
    assert.deepEqual(sampled,[0,.25,.5,1,1],'Interpolate each pair of 5 ms measurements');
    const result = await page.evaluate(() => {
      const frame = document.createElement('canvas');
      const g = frame.getContext('2d', { willReadFrequently: true });
      let depth = 0, checked = 0;
      const save = g.save.bind(g), restore = g.restore.bind(g);
      // The logical sizes of cached prints are independent of their bitmap
      // sizes. In particular a compact skyline must still centre on the iris.
      const drawImage = g.drawImage.bind(g);
      g.drawImage = (img,...args) => {
        if (args.length === 2) throw Error('Drawing a plate without a destination size');
        if (args[0] === -728 && (args[2] !== 1456 || args[3] !== 1456)) throw Error('Off-centre skyline');
        drawImage(img,...args);
      };
      g.save = () => { depth++; save(); };
      g.restore = () => { if (depth <= 0) throw Error('Restore without save'); depth--; restore(); };
      for (const [w,h,still] of [[480,270,false],[240,462,true]]) {
        frame.width=w; frame.height=h;
        const seen=[];
        for (let i=0; i < Reel.cues.length-1; i++) {
          const [t, draw] = Reel.cues[i], next = Reel.cues[i+1][0];
          const stamp = t + .46 * (next-t);
          if (typeof draw !== 'function' || !(next > t)) throw Error('Bad cut at '+t);
          g.clearRect(0,0,w,h);
          Reel.draw(g,w,h,stamp,still);
          if (depth !== 0 || !g.getTransform().isIdentity || g.globalAlpha !== 1) throw Error('Leaking state at '+t);
          const data = g.getImageData(0,0,w,h).data;
          let low = 255, high = 0;
          for (let px=0;px<data.length;px+=52) {
            if (data[px+3] !== 255) throw Error('Unpainted background at '+t);
            low=Math.min(low,data[px]); high=Math.max(high,data[px]);
          }
          if (high-low < 32) throw Error('Empty frame at '+stamp);
          seen.push(draw.name); checked++;
        }
      }
      return [checked, Reel.cues.at(-1)[0]];
    });
    assert.equal(result[1],344.067);
    console.log('PASS', result[0], 'frames across both motion modes. End', result[1]);
  } finally {
    await browser.close();
  }
}
exercise().catch(e=>{console.error(e); process.exitCode=1;});
