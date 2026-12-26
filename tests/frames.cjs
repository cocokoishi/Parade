/* Render every cut with the same geometry on a machine without WebGL. */
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const launch = require('../tools/chromium.cjs');

async function exercise() {
  const browser = await launch(false);
  try {
    const page = await browser.newPage();
    const failures=[];
    page.on('pageerror',e=>failures.push(e.message));
    await page.route(/^https?:/,route=>route.abort());
    await page.setContent('<canvas id="draft"></canvas>');
    for (const name of ['labels','theatre']) {
      await page.addScriptTag({path:path.resolve(__dirname,'../src/'+name+'.js')});
    }
    const labels = await page.evaluate(() => Object.values(LABELS).map(dict => Object.keys(dict).sort()));
    assert.equal(labels.length,3);
    for (const keys of labels) assert.deepEqual(keys, labels[0], 'Missing translation');
    const {cuts,chapters,measured}=await page.evaluate(()=>{
      const step=new Uint8Array(16);
      step.fill(255,8);
      Theatre.useResponse(btoa(String.fromCharCode(...step)));
      const measured=[0,.00125,.0025,.005,.1].map(t=>Theatre.readPulse(t).kick);
      if (Theatre.readPulse(.005,false).measured) throw Error('Local data in cloud mode');
      Theatre.useResponse(null);
      const el=document.getElementById('draft');
      const p=window.cinema=Theatre.fallback(el);
      if (!p.camera.isPerspectiveCamera || !p.world.isScene || !p.cpu) throw Error('No software 3D scene');
      return {cuts:Theatre.cuts,chapters:Theatre.chapters,measured};
    });
    assert.deepEqual(measured,[0,.25,.5,1,1],'Interpolate each pair of 5 ms measurements');
    assert.equal(cuts.length,75);
    assert.equal(cuts.at(-1)[0],344.067);
    assert.equal(new Set(cuts.slice(0,-1).map(c=>c[2])).size,74);
    assert.equal(chapters.length,8);
    for (const [t,...names] of chapters) {
      assert(cuts.some(c=>c[0]===t) && names.length===3 && names.every(Boolean));
    }
    let checked=0;
    for (const portrait of [false,true]) {
      for (let i=0;i<cuts.length-1;i++) {
        const [start,name,code]=cuts[i], next=cuts[i+1][0];
        const pts=start+.464*(next-start);
        assert(next>start);
        const frame=await page.evaluate(({i,portrait,pts})=>{
          const p=window.cinema;
          const t=Theatre.cuts[i][0];
          if (Theatre.shotAt(t)!==i || (i && Theatre.shotAt(t-.00001)!==i-1)) {
            throw Error('Incorrect boundary at '+t);
          }
          const [w,h]=portrait?[128,240]:[272,153];
          p.resize(w,h);
          const data=p.draw(pts,portrait);
          const px=p.cpu.g.getImageData(0,0,w,h).data;
          let low=255,high=0;
          for (let k=0;k<px.length;k+=16) {
            if (px[k+3]!==255) throw Error('Unpainted pixel at '+pts);
            const l=(px[k]+2*px[k+1]+px[k+2])/4;
            low=Math.min(low,l);high=Math.max(high,l);
          }
          return {i:data.shot,set:data.name,code:data.code,contrast:high-low,
            triangles:data.triangles,finite:p.camera.matrixWorld.elements.every(Number.isFinite)};
        },{i,portrait,pts});
        assert.equal(frame.i,i);assert.equal(frame.set,name);assert.equal(frame.code,code);
        assert(frame.triangles>0 && frame.finite,code+' lost geometry');
        assert(frame.contrast>15,code+' lost contrast, '+JSON.stringify(frame));
        checked++;
        if (!(checked%16)) console.log('Read back',checked,'software frames');
      }
    }
    assert.deepEqual(failures,[]);
    console.log('PASS',checked,'software 3D frames, motion modes, languages, cuts and response interpolation');
  } finally { await browser.close(); }
}
exercise().catch(e=>{console.error(e);process.exitCode=1;});
