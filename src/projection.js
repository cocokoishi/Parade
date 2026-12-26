'use strict';
// The recording stays on the main page. Each renderer has at most one
// outstanding request. A completed frame is accepted only for the latest seek.
class Projection {
  constructor(canvas, paper, progress) {
    this.canvas = canvas;
    this.changed = progress;
    this.active = false;
    this.available = false;
    this.generation = 0;
    this.mode = 'screen';
    this.software = false;
    this.previewing = true;
    this.lastWidth = this.lastHeight = 0;
    this.gl = {element:canvas,draft:false};
    this.cpu = {element:paper,draft:true};
  }
  start() {
    if (this.started) return;
    this.started = true;
    const offscreen = typeof Worker === 'function' && typeof OffscreenCanvas === 'function' &&
      typeof OffscreenCanvas.prototype.transferToImageBitmap === 'function';
    if (!offscreen) {
      this.direct(this.gl);
      this.direct(this.cpu);
      return;
    }
    let url;
    try {
      const program = '(' + createParade.toString() + ')().serve()';
      url = URL.createObjectURL(new Blob([program], {type:'text/javascript'}));
      for (const output of [this.cpu,this.gl]) {
        const w = output.worker = new Worker(url);
        w.onerror = event => { event.preventDefault(); this.fail(output,event.message); };
        w.onmessage = event => this.receive(output,event.data);
        w.postMessage({kind:'init',draft:output.draft});
        w.postMessage({kind:'score',bytes:Theatre.response()});
      }
    } catch {
      for (const output of [this.cpu,this.gl]) if (!output.worker) this.direct(output);
    } finally {
      if (url) URL.revokeObjectURL(url);
    }
  }
  direct(output) {
    try {
      output.direct = output.draft ? Theatre.fallback(output.element) : Theatre.mount(output.element);
      if (!output.direct) return this.fail(output,'WebGL 2');
      if (!output.draft) output.element.addEventListener('webglcontextlost', () => this.fail(output,'context lost'));
      this.receive(output,{kind:'mounted',software:output.direct.software});
    } catch (e) {
      this.fail(output,e.message);
    }
  }
  score() {
    for (const output of [this.gl,this.cpu]) output.worker?.postMessage({kind:'score',bytes:Theatre.response()});
    this.reset();
  }
  reset() { this.generation++; }
  select(mode) {
    this.mode = mode;
    this.reset();
  }
  fail(output,reason) {
    const retry = !!output.worker && !output.context;
    output.worker?.terminate();
    output.direct = output.worker = null;
    output.busy = output.ready = false;
    if (retry) return this.direct(output);
    if (!output.draft) {
      console.warn('Using the Three.js software rasterizer',reason);
      this.available = this.active = false;
      this.fallback = true;
      this.reset();
    } else {
      console.warn('Software preview unavailable',reason);
    }
    this.changed(true);
  }
  receive(output,data) {
    if (data.kind === 'unavailable') return this.fail(output,data.reason);
    if (data.kind === 'mounted') {
      output.ready = true;
      if (!output.draft) {
        this.software = data.software;
        this.available = true;
      }
      this.changed(true);
      return;
    }
    if (data.kind !== 'paint') return;
    output.busy = false;
    if (data.id !== this.generation || (!output.draft && this.mode === 'draft')) {
      data.bitmap?.close();
      this.changed(true);
      return;
    }
    // The lightweight first view may finish after the full image.
    if (output.draft && this.gl.last === data.id) {
      data.bitmap?.close();
      return;
    }
    if (data.bitmap) {
      const el = output.element;
      output.context ||= el.getContext('bitmaprenderer') || el.getContext('2d',{alpha:false});
      if (el.width !== data.w) el.width = data.w;
      if (el.height !== data.h) el.height = data.h;
      if (output.context.transferFromImageBitmap) {
        output.context.transferFromImageBitmap(data.bitmap);
      } else {
        output.context.drawImage(data.bitmap,0,0);
        data.bitmap.close();
      }
    }
    output.last = data.id;
    if (!output.draft) this.active = true;
    this.previewing = output.draft;
    this.showingCover = data.cover;
    this.lastWidth = data.w;
    this.lastHeight = data.h;
    document.body.classList.toggle('webgl', !output.draft);
    const stats = this.canvas.dataset;
    stats.engine = 'three.js r' + Theatre.revision;
    stats.renderer = output.draft ? 'raster' : 'webgl2';
    stats.resolution = data.w + 'x' + data.h;
    stats.shot = String(data.shot);
    stats.triangles = data.triangles;
    stats.pts = data.seconds;
    stats.measured = String(data.measured);
    this.changed(false);
  }
  dimensions(width,height,playing,preview) {
    const area = width*height;
    let k;
    if (preview) {
      k = Math.min(1,Math.sqrt((playing?307200:1179648)/area));
    } else if (this.mode === 'uhd') {
      k = Math.min(3840/Math.max(width,height),2160/Math.min(width,height));
    } else {
      const maximum = playing && this.software ? 518400 : 3840*2160;
      k = Math.min(Math.max(1,devicePixelRatio || 1),Math.sqrt(maximum/area),4096/Math.max(width,height));
    }
    return [Math.max(1,Math.round(width*k)),Math.max(1,Math.round(height*k))];
  }
  render(width,height,clock,still,local,cover,running) {
    const draft = this.mode === 'draft' || this.fallback;
    const showPreview = draft || !this.active || this.showingCover !== !!cover ||
      (this.software && !running && !cover && this.gl.last !== this.generation);
    for (const out of [this.cpu,this.gl]) {
      if (!out.ready || out.busy) continue;
      if (out.draft && (!showPreview || (out.last === this.generation && !running))) continue;
      if (!out.draft && (draft || (out.last === this.generation && !running && (!cover || this.software || still)))) continue;
      const [w,h] = this.dimensions(width,height,running,out.draft);
      const aa = !out.draft && !this.software && this.mode !== 'uhd' && w*h<=2600000;
      const seconds = clock();
      const m = {kind:'frame',id:this.generation,w,h,aa,seconds,still,local,cover,running};
      if (!out.draft || draft) {
        this.canvas.dataset.submittedShot = cover ? 3 : Theatre.shotAt(seconds);
        this.canvas.dataset.sample = seconds;
      }
      out.busy = true;
      if (out.worker) out.worker.postMessage(m);
      else this.drawDirect(out,m);
    }
  }
  drawDirect(out,m) {
    try {
      const d = out.direct;
      d.resize(m.w,m.h,m.aa);
      const frame = d.draw(m.seconds,m.still,m.local,m.cover);
      const finish = () => {
        if (!out.draft && !d.ready()) { requestAnimationFrame(finish); return; }
        this.receive(out,{...frame,kind:'paint',id:m.id,w:m.w,h:m.h,cover:!!m.cover});
        if (m.running && !out.draft) d.prepareNext();
      };
      if (out.draft) finish();
      else requestAnimationFrame(finish);
    } catch(e) { this.fail(out,e.message); }
  }
}
