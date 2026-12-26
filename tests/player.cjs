/* Optional browser checks. Nothing is sent to the music service. */
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const launch = require('../tools/chromium.cjs');
const root = path.resolve(__dirname, '..');
const url = name => pathToFileURL(path.join(root, name)).href;
const originals = fs.readdirSync(root).filter(name=>/\.m4a$/i.test(name));
const recording = path.join(root, originals.length===1 ? originals[0] : 'local/parade.mp3');

async function test() {
  const browser = await launch(false);
  try {
    const page = await browser.newPage({
      viewport: { width: 1056, height: 646 }, reducedMotion: 'reduce'
    });
    page.setDefaultTimeout(360000);
    const errors = [], opened = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route(/^https?:/, async route => {
      const src = new URL(route.request().url());
      opened.push(src);
      await route.fulfill({
        contentType: 'text/html', status: 200,
        body: '<!doctype html><title>Offline control test</title>'
      });
    });
    const $ = id => page.locator('#' + id);
    const click = id => $(id).click();
    const has = (id, attr) => $(id).getAttribute(attr);
    const seek = async seconds => page.evaluate(t => {
      const slider = document.getElementById('seek');
      slider.value = t;
      slider.dispatchEvent(new Event('input'));
    }, seconds);
    const ready = async file => {
      await page.goto(url(file));
      await page.waitForSelector('#projection[data-renderer=raster]', { state: 'attached' });
      assert.equal(await page.locator('html').getAttribute('lang'), 'ja');
      assert(await $('calm').isChecked());
      assert.equal(await has('enter','tabindex'), '0');
    };
    await ready('dist/Parade.html');
    assert.equal(opened.length, 0);
    assert.equal(await has('soundtrack', 'src'), null);
    assert(await $('sync-file').isVisible());
    for (const code of ['en','zh','ja']) {
      await page.locator('[data-lang=' + code + ']').click();
      assert.equal(await page.locator('html').getAttribute('lang'), code === 'zh' ? 'zh-Hans' : code);
      assert.equal(await page.locator('[data-lang=' + code + ']').getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('#enter > [data-string]').innerText(), {ja:'再生',en:'Play',zh:'播放'}[code]);
    }
    await click('scene-open');
    assert(await $('scene-panel').isVisible());
    const chapterButtons=page.locator('[data-chapter]');
    assert.equal(await chapterButtons.count(),8);
    assert.match(await chapterButtons.nth(3).textContent(),/百鬼の列/);
    await chapterButtons.nth(3).click();
    assert.equal(+await $('seek').inputValue(),138.03);
    await page.keyboard.press(']');
    assert.equal(+await $('seek').inputValue(),141.63);
    await page.keyboard.press('[');
    assert.equal(+await $('seek').inputValue(),138.03);
    await page.keyboard.press('c');
    assert.equal(await chapterButtons.nth(3).getAttribute('aria-current'),'true');
    await page.keyboard.press('Escape');
    await click('home');
    await click('settings');
    assert(await page.locator('[data-quality=uhd]').isDisabled());
    assert.equal(await page.locator('[data-quality=draft]').getAttribute('aria-pressed'),'true');
    assert.match(await $('engine-info').textContent(),/Three.js r180/);
    await page.keyboard.press('Escape');
    await click('enter');
    await page.waitForFunction(() => document.getElementById('widget').childElementCount === 1);
    await page.waitForFunction(() => document.getElementById('seek').valueAsNumber > .04);
    await page.waitForFunction(()=>document.querySelector('iframe')?.contentWindow);
    assert.equal(opened.length, 1);
    const endpoint = opened[0];
    assert.equal(endpoint.origin,'https://music.163.com');
    assert.equal(endpoint.pathname,'/outchain/player');
    assert.equal(endpoint.searchParams.get('id'),'28872585');
    assert.equal(endpoint.searchParams.get('type'),'2');
    assert.equal(endpoint.searchParams.get('auto'),'1');
    await click('resync');
    assert(await $('source').isHidden());
    await click('toggle');
    assert(await $('source').isVisible());
    await seek(41.5);
    await page.locator('[data-sync="0.25"]').click();
    assert.equal(+await $('seek').inputValue(),41.75);
    await click('silent');
    assert.equal(await page.locator('iframe').count(),0);
    await click('toggle');
    await page.waitForFunction(() => document.getElementById('seek').valueAsNumber > 41.9);
    await page.keyboard.press('ArrowRight');
    assert(+await $('seek').inputValue() > 46.8);
    await click('toggle');
    await click('home');
    assert(await $('enter').isVisible());
    await click('settings');
    await click('calm');
    assert.equal(await $('calm').isChecked(), false);
    await page.keyboard.press('Escape');
    assert(await $('options').isHidden());
    await page.keyboard.press('r');
    assert(await $('calm').isChecked());
    await click('full');
    await page.waitForFunction(() => !!document.fullscreenElement);
    await click('full');
    await page.waitForFunction(() => !document.fullscreenElement);
    for (const [width, height] of [[390,844],[320,568],[844,390],[1024,768],[1536,864]]) {
      await page.setViewportSize({width,height});
      await page.waitForFunction(() => document.getElementById('film').width > 0);
      for (const id of ['enter','sync-file','home','full','languages','audio-mode','scene-open','seek']) {
        const b = await $(id).boundingBox();
        assert(b && b.x >= -1 && b.y >= -1 && b.x+b.width <= width+1 && b.y+b.height <= height+1,
          id+' outside viewport '+[width,height].join('x'));
      }
    }
    console.log('PASS languages, official iframe routing, sync, mute film, settings and viewport bounds');
    if (fs.existsSync(recording)) {
      const open=page.waitForEvent('filechooser');
      await click('sync-file');
      await (await open).setFiles(recording);
      await page.waitForFunction(() => document.getElementById('soundtrack').currentTime > .1);
      assert(await $('sync-file').isHidden());
      assert.equal(await has('screen','data-sync'), 'recording', 'Audio analysis worker did not finish');
      const strikes=await page.evaluate(()=>{
        const events=Theatre.performanceData();
        return ['low','mid','high','extra'].map(p=>events[p].filter(hit=>hit.time>138.28&&hit.time<145.62).length);
      });
      assert.deepEqual(strikes,[6,6,13,24],'Imported recording did not reach the four instrument voices');
      console.log('PASS recording import and four live attack channels');
      await click('toggle');
      assert(await page.evaluate(() => document.getElementById('soundtrack').paused));
      await seek(147.93);
      const pos = await page.evaluate(() => document.getElementById('soundtrack').currentTime);
      assert(Math.abs(pos-147.93) < .03);
      await click('mute');
      assert.equal(await has('mute','aria-pressed'),'true');
      await page.keyboard.press('m');
      assert.equal(await has('mute','aria-pressed'),'false');
      await click('settings');
      await click('repeat');
      await page.keyboard.press('Escape');
      await seek(343.44);
      await click('toggle');
      await page.waitForFunction(() => {
        const a = document.getElementById('soundtrack');
        return !a.paused && a.currentTime < 4;
      });
      await click('toggle');
      await click('home');
      await ready('local/Parade.local.html');
      console.log('Checking local timing controls and the percussion jump');
      assert.equal(await has('screen','data-sync'), 'recording');
      assert(await page.evaluate(() => document.getElementById('soundtrack').src.startsWith('data:audio/mpeg;')));
      await click('audio-mode');
      assert(await $('local-sync').isVisible());
      await click('earlier');
      assert.equal(await $('offset').textContent(),'+10 ms');
      await click('zero-offset');
      await click('later');
      assert.equal(await $('offset').textContent(),'-10 ms');
      await click('zero-offset');
      assert.equal(await $('offset').textContent(),'0 ms');
      await page.keyboard.press('Escape');
      // Cold jump from the cover. The first drum pose must precede playback.
      await page.evaluate(()=>{
        const a=document.getElementById('soundtrack');
        a.addEventListener('play',()=>{
          const canvas=document.getElementById('projection');
          window.drumCue={pose:+canvas.dataset.pts,shot:Theatre.cuts[+canvas.dataset.shot][2],media:a.currentTime};
        },{once:true});
      });
      await page.keyboard.press('d');
      await page.waitForFunction(()=>window.drumCue);
      const cue=await page.evaluate(()=>window.drumCue);
      assert.equal(cue.shot,'mallet');
      assert(Math.abs(cue.pose-138.03)<.001);
      assert(Math.abs(cue.media-138.03)<.1);
      console.log('PASS presented the new pose before starting audio from the chapter');
      await click('toggle');
      await click('home');
      await click('enter');
      await page.waitForFunction(() => document.getElementById('soundtrack').currentTime > .05);
      await seek(343.55);
      await page.waitForFunction(() => document.getElementById('elapsed').textContent === '05:44' &&
        document.getElementById('soundtrack').paused);
      assert.equal(await has('toggle','aria-label'),'もう一度再生');
      await click('toggle');
      await page.waitForFunction(() => {
        const a = document.getElementById('soundtrack');
        return !a.paused && a.currentTime > 0 && a.currentTime < 4;
      });
      console.log('PASS local file, pause, seek, volume, repeat and private bundle replay');
    }
    assert.equal(opened.length,1);
    assert.deepEqual(errors,[]);
  } finally {
    await browser.close();
  }
}
test().catch(error => { console.error(error); process.exitCode = 1; });
