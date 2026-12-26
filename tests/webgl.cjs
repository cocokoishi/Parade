/* Render real geometry, including the depth buffer and the post-process chain.
   Tests run without a display, a physical GPU, network access or a recording. */
'use strict';
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'..');

async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
    args:['--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{ if (m.type()==='error') errors.push(m.text().slice(0,2000)); });
    await page.route(/^https?:/,route=>route.abort());
    await page.setContent('<canvas id="film"></canvas>');
    await page.addScriptTag({path:path.join(root,'src/theatre.js')});
    const score=path.join(root,'local/response.js');
    const measured=fs.existsSync(score);
    if(measured) await page.addScriptTag({path:score});
    const list=await page.evaluate(()=>{
      Theatre.useResponse(window.PARADE_RESPONSE);
      const p=window.projector=Theatre.mount(document.getElementById('film'));
      if(!(p?.renderer.isWebGLRenderer && p.camera.isPerspectiveCamera && p.world.isScene &&
           p.renderer.getContext() instanceof WebGL2RenderingContext && p.target.depthBuffer))
        throw new Error('Expected a Three.js perspective scene and a WebGL 2 depth buffer');
      if(Theatre.revision!=='180') throw new Error('Unexpected runtime revision');
      return Theatre.cuts;
    });
    const count=list.length-1;
    assert.equal(count,38);
    assert.equal(list[count][0],344.067);
    const seen=new Set(), cameras=new Set();
    let minTriangles=Infinity,maxTriangles=0;
    async function render(index,portrait) {
      const [start,name]=list[index],end=list[index+1][0];
      const time=start+.455*(end-start);
      assert(end>start);
      const result=await page.evaluate(({time,portrait})=>{
        const p=window.projector;
        const [w,h]=portrait?[144,272]:[320,180];
        p.resize(w,h);
        const frame=p.draw(time,portrait);
        const gl=p.renderer.getContext();
        const pixels=new Uint8Array(w*h*4);
        gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
        let darkest=255,brightest=0;
        for(let k=0;k<pixels.length;k+=28) {
          const luma=(pixels[k]+2*pixels[k+1]+pixels[k+2])/4;
          darkest=Math.min(luma,darkest);
          brightest=Math.max(luma,brightest);
        }
        const projection=[...p.camera.matrixWorld.elements,...p.camera.projectionMatrix.elements];
        return {shot:frame.shot, name:frame.name, pts:frame.seconds,
          triangles:frame.triangles,calls:frame.calls,measured:frame.measured,
          contrast:brightest-darkest,projection,programs:p.renderer.info.programs.length,
          cache:p.cache.size,error:gl.getError()};
      },{time,portrait});
      const label='shot '+index+' '+name+' at '+time;
      assert.equal(result.shot,index,label);
      assert.equal(result.name,name,label);
      assert.equal(result.pts,time,label);
      assert.equal(result.measured,measured,label);
      assert.equal(result.error,0,label);
      assert(result.projection.every(Number.isFinite),label);
      assert(result.cache<=4,label);
      assert(result.programs>3 && result.calls>3 && result.triangles>1000,label);
      assert(result.contrast>24,label+' lost contrast '+result.contrast);
      assert.deepEqual(errors,[]);
      cameras.add(JSON.stringify(result.projection));
      seen.add(name);
      minTriangles=Math.min(minTriangles,result.triangles);
      maxTriangles=Math.max(maxTriangles,result.triangles);
      return result;
    }
    let reference;
    for(let i=0;i<count;i++) {
      const frame=await render(i,false);
      if(i===8) reference=frame;
      if(!((i+1)%8)) console.log('Read back',i+1,'WebGL frames');
    }
    for(const i of [0,6,8,11,18,21,26,34,37]) await render(i,true);
    const repeat=await render(8,false);
    assert.deepEqual(repeat.projection,reference.projection,'Seek changed the camera');
    assert.equal(repeat.triangles,reference.triangles,'Seek changed visible geometry');
    assert.equal(seen.size,17);
    assert(cameras.size>30);
    console.log('PASS',count,'cuts,',seen.size,'3D sets,',minTriangles,'to',maxTriangles,
      'triangles. Portrait, reduced motion and seek replay verified.');
  } finally { await browser.close(); }
}
run().catch(e=>{ console.error(e);process.exitCode=1; });
