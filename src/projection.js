'use strict';
// One live 3D projector, one frame in flight. The audio element stays on the
// main thread. No playback clock, camera or object uses accumulated frame time.
class Projection {
  constructor(canvas, paper, progress) {
    this.canvas = canvas;
    this.paper = paper;
    this.changed = progress;
    this.generation = 0;
    this.mode = 'cinema';
    this.firstImage = new Promise(resolve => { this.resolveFirst = resolve; });
    this.lastWidth = this.lastHeight = 0;
    this.costs = [];
  }
  start() {
    const threaded = typeof Worker === 'function' && typeof OffscreenCanvas === 'function' &&
      typeof OffscreenCanvas.prototype.transferToImageBitmap === 'function';
    this.open(false,threaded);
  }
  open(fallback,threaded) {
    const out = this.output = {element:fallback ? this.paper : this.canvas, fallback};
    this.available = false;
    this.fallback = fallback;
    if (threaded) {
      let url;
      try {
        const program = '(' + createParade.toString() + ')().serve()';
        url = URL.createObjectURL(new Blob([program],{type:'text/javascript'}));
        const worker = out.worker = new Worker(url);
        worker.onerror = e => { e.preventDefault(); this.fail(out,e.message); };
        worker.onmessage = e => this.receive(out,e.data);
        worker.postMessage({kind:'init',draft:fallback});
        worker.postMessage({kind:'score',bytes:Theatre.response(),hits:Theatre.performanceData()});
        return;
      } catch {
        out.worker?.terminate();
        out.worker = null;
      } finally {
        if (url) URL.revokeObjectURL(url);
      }
    }
    try {
      const d = out.direct = fallback ? Theatre.fallback(out.element) : Theatre.mount(out.element);
      if (!d) return this.fail(out,'WebGL 2');
      if (!fallback) out.element.addEventListener('webglcontextlost',()=>this.fail(out,'context lost'));
      this.receive(out,{kind:'mounted',software:d.software,hdr:d.lab?.hdr});
    } catch(e) { this.fail(out,e.message); }
  }
  fail(out,reason) {
    if (out!==this.output) return;
    out.worker?.terminate();
    this.reset();
    if (out.worker && !out.context) return this.open(out.fallback,false);
    if (!out.fallback) {
      console.warn('WebGL 2 unavailable',reason);
      return this.open(true,typeof OffscreenCanvas==='function' && typeof Worker==='function');
    }
    console.error('Could not create a 3D context',reason);
    this.resolveFirst();
  }
  score() {
    this.output?.worker?.postMessage({kind:'score',bytes:Theatre.response(),hits:Theatre.performanceData()});
    this.reset();
  }
  // On a chapter jump, present the new pose before starting the audio.
  // A reset releases waiters so a newer seek can replace the old one.
  whenPresented() {
    if(!this.available || this.output.last===this.generation)return null;
    return this.pendingFrame ||= new Promise(resolve=>{this.finishFrame=resolve;});
  }
  settled() {
    this.finishFrame?.();
    this.finishFrame=this.pendingFrame=null;
  }
  reset() {
    this.settled();
    this.generation++;
    this.costs.length=0;
    this.previous=undefined;
  }
  select(mode) {
    if (this.mode===mode) return;
    this.mode=mode;
    this.reset();
  }
  receive(out,data) {
    if (out!==this.output) { data.bitmap?.close(); return; }
    if (data.kind==='unavailable') return this.fail(out,data.reason);
    if (data.kind==='mounted') {
      this.available = true;
      this.software = data.software;
      this.hdr = data.hdr;
      this.changed(true);
      return;
    }
    if (data.kind!=='paint') return;
    out.busy = false;
    if (data.id!==this.generation) {
      data.bitmap?.close();
      this.changed(true);
      return;
    }
    if (data.bitmap) {
      const el = out.element;
      out.context ||= el.getContext('bitmaprenderer') || el.getContext('2d',{alpha:false});
      if (el.width!==data.w) el.width=data.w;
      if (el.height!==data.h) el.height=data.h;
      if (out.context.transferFromImageBitmap) out.context.transferFromImageBitmap(data.bitmap);
      else {
        out.context.drawImage(data.bitmap,0,0);
        data.bitmap.close();
      }
    }
    if (out.submittedAt!==undefined) {
      const delay=performance.now()-out.submittedAt;
      // Loading a set or compiling a shader must not skew later beats.
      if (delay>0 && delay<105) {
        this.costs.push(delay);
        if(this.costs.length>9)this.costs.shift();
      }
      out.submittedAt=undefined;
    }
    out.last = data.id;
    this.lastWidth = data.w;
    this.lastHeight = data.h;
    this.samples = data.samples || 0;
    document.body.classList.toggle('webgl',!out.fallback);
    const stats = this.canvas.dataset;
    stats.engine = 'three.js r'+Theatre.revision;
    stats.renderer = out.fallback ? 'raster' : 'webgl2';
    stats.resolution = data.w+'x'+data.h;
    stats.samples = this.samples;
    stats.hdr = String(!!this.hdr);
    stats.shot = String(data.shot);
    stats.triangles = data.triangles;
    stats.pts = data.seconds;
    stats.contacts = data.contacts ?? Object.keys(data.impact||{}).filter(k=>data.impact[k].contact).join(' ');
    stats.measured = String(data.measured);
    this.resolveFirst();
    this.settled();
    this.changed(false);
  }
  dimensions(w,h) {
    const fit = (x,y)=>Math.min(x/Math.max(w,h),y/Math.min(w,h));
    const uhd = fit(3840,2160);
    const display = Math.max(1,devicePixelRatio || 1);
    const cinema = Math.max(display,fit(2560,1440));
    const k = this.fallback ? Math.min(1,fit(1440,900)) :
      this.mode==='uhd' ? uhd : Math.min(uhd,this.mode==='screen' ? display : cinema);
    return [Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))];
  }
  render(width,height,clock,still,local,cover,running,rate=1,trim=0) {
    const out=this.output;
    if (!this.available || out.busy) return;
    if (out.last===this.generation && !running && (!cover || still || this.software)) return;
    const [w,h] = this.dimensions(width,height);
    const aa = !this.fallback && this.mode!=='screen';
    const sample=clock();
    const now=performance.now();
    // Estimate only the trip from sampling the media clock to presenting
    // a completed GPU image. Always restart from the current audio sample.
    // No offset is carried through a stall, a static pose or a seek.
    const live=running && local && !cover && !this.software && !out.fallback && rate>0;
    const before=this.previous;
    let lead=0;
    if (live && before && sample>before.sample && now-before.now<200 &&
        Math.abs((sample-before.sample)*1000-(now-before.now)*rate)<50) {
      if(this.costs.length>=3){
        const values=this.costs.slice().sort((a,b)=>a-b);
        lead=Math.min(65,values[values.length>>1])*rate/1000;
      }
    } else this.costs.length=0;
    this.previous=live?{sample,now}:undefined;
    out.submittedAt=live?now:undefined;
    const offset=running&&local&&rate>0&&!cover?trim/1000:0;
    const seconds=Math.max(0,Math.min(Theatre.cuts.at(-1)[0],sample+lead+offset));
    const m={kind:'frame',id:this.generation,w,h,aa,seconds,still,local,cover,running};
    this.canvas.dataset.submittedRenderer=out.fallback?'raster':'webgl2';
    this.canvas.dataset.submittedShot=cover?3:Theatre.shotAt(seconds);
    this.canvas.dataset.target=seconds;
    this.canvas.dataset.sample=sample;
    out.busy=true;
    if (out.worker) out.worker.postMessage(m);
    else this.drawDirect(out,m);
  }
  drawDirect(out,m) {
    try {
      const d=out.direct;
      d.resize(m.w,m.h,m.aa);
      const frame=d.draw(m.seconds,m.still,m.local,m.cover);
      const finish=()=>{
        if (!out.fallback && !d.ready()) { requestAnimationFrame(finish); return; }
        this.receive(out,{...frame,kind:'paint',id:m.id,w:m.w,h:m.h,samples:d.lab?.main.samples});
        if (!out.fallback) d.prepareNext(m.cover ? 0 : undefined);
      };
      if (out.fallback) finish();
      else requestAnimationFrame(finish);
    } catch(e) { this.fail(out,e.message); }
  }
}
