import {Raster} from "./raster.js";
import {T,V,Studio,group,max,min,sat} from './craft.js';
import {shared,cloudBake,skyVertex,skyFragment,mood} from './atmosphere.js';
import {Darkroom,screenMaterial} from './lens.js';
import {cuts,shotAt} from './score.js';
import {readPulse,readRhythm,copyResponse} from './clock.js';
import {sets} from './acts/index.js';
import {conduct} from './conduct.js';
export {readPulse,readRhythm,analyzeFile,cancelAnalysis,useResponse,response,performanceData} from './clock.js';
export {cuts,chapters,shotAt} from './score.js';
export const revision=T.REVISION;

class Projector {
  constructor(canvas,softwareRenderer=false){
    const world=this.world=new T.Scene(),cam=this.camera=new T.PerspectiveCamera(39,1,.055,2400);
    cam.layers.enable(1);cam.layers.enable(2);cam.layers.enable(3);
    const u=shared(!softwareRenderer);
    this.f=new Studio(u);
    this.cache=new Map();this.details={};this.current=null;
    if(softwareRenderer){
      this.software=true;
      this.cpu=new Raster(canvas);
      return;
    }
    const r=this.renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,stencil:false,powerPreference:'high-performance'});
    const gl=r.getContext(),debug=gl.getExtension('WEBGL_debug_renderer_info');
    this.software=!!debug&&/llvmpipe|swiftshader|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
    r.outputColorSpace=T.LinearSRGBColorSpace;
    r.info.autoReset=false;
    this.reflection=new T.PerspectiveCamera();
    this.reflection.layers.enable(1);this.reflection.layers.enable(3);
    const lab=this.lab=new Darkroom(r,u);
    this.target=lab.main;
    const sky=new T.Mesh(new T.SphereGeometry(1,32,24),new T.ShaderMaterial({
      vertexShader:skyVertex,fragmentShader:skyFragment,uniforms:u,depthTest:true,depthWrite:false,side:T.BackSide
    }));
    sky.layers.set(3);sky.frustumCulled=false;sky.renderOrder=999;world.add(sky);
    this.atlas=screenMaterial(cloudBake,{field:u.field,grit:u.grit});
    lab.sky.setSize(2048,768);
    this.bake();
    const n=2048;
    const map=this.map=new T.WebGLRenderTarget(n,n,{depthBuffer:true});
    map.depthTexture=new T.DepthTexture(n,n,T.UnsignedIntType);
    this.shadowCamera=new T.OrthographicCamera(-1,1,1,-1,1,100);
    this.depthOnly=new T.MeshDepthMaterial({side:T.DoubleSide});
    this.depthOnly.colorWrite=false;
    // A floating point target may support fewer MSAA levels than an
    // RGBA8 window. Query the colour and depth formats separately.
    const colour=lab.hdr?gl.RGBA16F:gl.RGBA8;
    const amounts=format=>Array.from(gl.getInternalformatParameter(gl.RENDERBUFFER,format,gl.SAMPLES)||[]);
    const depthSamples=amounts(gl.DEPTH_COMPONENT24);
    this.levels=amounts(colour).filter(value=>value<=4&&depthSamples.includes(value)).sort((a,b)=>b-a);
    this.maxShadow=min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE));
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;this.fence=null;});
    canvas.addEventListener('webglcontextrestored',()=>{this.lost=false;this.bake();});
  }
  bake(){
    this.lab.pass(this.lab.sky,this.atlas);
    this.f.u.environment.value=this.lab.sky.texture;
    this.renderer.setRenderTarget(null);
  }
  resize(width,height,aa=false){
    const w=max(1,Math.round(width)),h=max(1,Math.round(height));
    this.width=w;this.height=h;this.camera.aspect=w/h;
    if(this.cpu){this.cpu.resize(w,h);return;}
    if(this.renderer.domElement.width!==w||this.renderer.domElement.height!==h)this.renderer.setSize(w,h,false);
    const ceiling=w*h>4100000?2:4;
    const samples=aa ? this.levels.find(n=>n<=ceiling)||0 : 0;
    this.lab.resize(w,h,samples);
    const size=aa?this.maxShadow:2048;
    if(this.map.width!==size)this.map.setSize(size,size);
    this.camera.aspect=w/h;
  }
  load(name,activate=true) {
    let set=this.cache.get(name);
    if(!set){
      const root=group(null);
      root.name=name;
      set={root,frame:sets[name](this.f,root)};
    }
    this.cache.delete(name);this.cache.set(name,set);
    if(activate&&set!==this.current){
      if(this.current)this.world.remove(this.current.root);
      this.world.add(set.root);this.current=set;
    }
    if(this.cache.size>3){
      const [key,old]=Array.from(this.cache).find(([,p])=>p!==this.current);
      const keep=new Set([...this.f.shapes.values(),...this.f.tools.values()]);
      old.root.traverse(o=>{
        if(o.isInstancedMesh)o.dispose();
        if(o.geometry&&!keep.has(o.geometry)){o.geometry.dispose();keep.add(o.geometry);}
        if(o.material&&!keep.has(o.material)){
          for(const texture of o.material.userData.privateTextures||[])texture.dispose();
          o.material.dispose();keep.add(o.material);
        }
      });
      this.cache.delete(key);
    }
    return set;
  }
  prepareNext(index=this.details.shot+1){
    const i=this.details.shot,location=cuts[i]?.[1];
    while(cuts[index]?.[1]===location)index++;
    const next=cuts[index]?.[1];
    if(!next||this.cache.has(next)||this.preparing===next||this.lost)return;
    this.preparing=next;
    const fn=()=>{
      if(this.preparing!==next)return;
      this.preparing=null;
      if(this.lost||this.details.shot!==i||this.cache.has(next))return;
      const p=this.load(next,false);
      this.renderer?.compile(p.root,this.camera,this.world);
    };
    if(globalThis.requestIdleCallback)globalThis.requestIdleCallback(fn,{timeout:1300});else setTimeout(fn,96);
  }
  shadows(s) {
    const u=this.f.u;
    const region=s.fx.shadow;
    const n=this.map.width;
    if(region===false){
      u.shadowSize.value.set(1/n,0,0);return;
    }
    const [x,y,z,r]=region||[...s.aim.toArray(),max(3,s.fx.focus*1.08)];
    const light=this.shadowCamera;
    const look=V(x,y,z);
    light.position.copy(look).addScaledVector(u.sunVec.value,r*4);
    light.lookAt(look);
    Object.assign(light,{left:-r,right:r,top:r,bottom:-r,near:.1,far:8*r});
    light.updateProjectionMatrix();light.updateMatrixWorld();
    u.sunMatrix.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse);
    u.shadowSize.value.set(1/n,2*r/n,.975);
    this.world.overrideMaterial=this.depthOnly;
    this.renderer.setRenderTarget(this.map);this.renderer.render(this.world,light);
    this.world.overrideMaterial=null;
    u.shadowDepth.value=this.map.depthTexture;
  }
  reflect(s) {
    const water=s.water;
    if(!water)return;
    const mat=water.material.uniforms,y=water.position.y;
    const cam=this.camera,r=this.reflection;
    r.position.copy(cam.position);r.position.y=2*y-r.position.y;
    const dir=cam.getWorldDirection(V());
    dir.y=-dir.y;
    r.up.set(0,1,0).applyQuaternion(cam.quaternion);
    r.up.y=-r.up.y;
    r.lookAt(dir.add(r.position));r.projectionMatrix.copy(cam.projectionMatrix);r.updateMatrixWorld();
    mat.reflected.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse);
    mat.image.value=this.lab.mirror.texture;
    // Oblique near plane at the waterline. This lets the rasterizer reject
    // submerged triangles before running the relatively expensive material.
    const plane=new T.Plane(V(0,1,0),.025-y).applyMatrix4(r.matrixWorldInverse);
    const clip=new T.Vector4(...plane.normal.toArray(),plane.constant);
    const m=r.projectionMatrix.elements;
    const farCorner=new T.Vector4(Math.sign(clip.x)/m[0],Math.sign(clip.y)/m[5],-1,(1+m[10])/m[14]);
    clip.multiplyScalar(2/clip.dot(farCorner));
    m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1;m[14]=clip.w;
    r.projectionMatrixInverse.copy(r.projectionMatrix).invert();
    this.renderer.setRenderTarget(this.lab.mirror);
    this.renderer.render(this.world,r);
  }
  ready(){
    if(!this.fence||this.lost)return true;
    const gl=this.renderer.getContext();
    if(gl.clientWaitSync(this.fence,0,0)===gl.TIMEOUT_EXPIRED)return false;
    gl.deleteSync(this.fence);this.fence=null;return true;
  }
  draw(seconds,still=false,local=true,poster=null) {
    if(this.lost)return;
    const i=poster?3:shotAt(seconds);
    const [start,name,shot]=cuts[i],end=cuts[i+1][0];
    let j=i;
    while(j>0&&cuts[j-1][1]===name)j--;
    const setStart=cuts[j][0];
    const env=this.f.u,cam=this.camera;
    const p=this.load(name);
    const span=end-start,position=sat((seconds-start)/span);
    const elapsed=max(0,seconds-setStart);
    // Keep authored events such as ignition, collapse and release on the
    // same clock. Reduced motion eases the lens, weather and light pulses.
    const t=poster?4+poster.t*.18:elapsed;
    const rhythm=readRhythm(seconds,local);
    const audio=readPulse(seconds,local);
    const kick=rhythm.low.hit*(still?.16:1);
    const hit=max(rhythm.mid.hit,rhythm.high.hit*.79,rhythm.accent.hit*.72,audio.attack*.48)*(still?.14:1);
    const fx={fade:1,bloom:.2,exposure:1,contrast:1,saturation:1.03,tint:[1,1,1],
      aperture:0,focus:10,vignette:.39,shaft:.12,light:null,warm:0};
    env.clockTime.value=poster?t:(still?seconds*.12:seconds);
    env.pulse.value.set(kick,audio.voice,hit,audio.air);
    env.spectrum.value.set(audio.low,audio.bass,audio.presence,audio.energy);
    for(const light of env.lamps.value)light.w=-1;
    cam.near=.052;cam.far=2400;
    const s={f:this.f,camera:cam,fx,i,shot,poster,still,t,span,elapsed,seconds,beat:rhythm.beat,rhythm,
      start:setStart,local,u:position,kick,hit,audio,sample:dt=>readPulse(max(0,seconds+dt),local),
      eventsAt:time=>readRhythm(time,local),
      stage:sat((seconds-start)/span),width:this.width,height:this.height};
    p.frame(s);
    conduct(s,name);
    if(this.cpu){
      this.details={shot:i,name,code:shot,measured:audio.measured,seconds,channels:audio,fx,rhythm,impact:s.impact,
        revision:T.REVISION,...this.cpu.render(this.world,s)};
      return this.details;
    }
    const r=this.renderer;
    r.info.reset();
    this.shadows(s);
    this.reflect(s);
    r.info.reset();
    r.setRenderTarget(this.lab.main);r.render(this.world,this.camera);
    this.details={shot:i,name,code:shot,measured:audio.measured,seconds,channels:audio,fx,rhythm,impact:s.impact,
      triangles:r.info.render.triangles,calls:r.info.render.calls,revision:T.REVISION};
    this.lab.print(s);
    const gl=r.getContext();
    if(this.fence)gl.deleteSync(this.fence);
    this.fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();
    return this.details;
  }
}
export function mount(canvas){
  if(!canvas.getContext('webgl2',{alpha:false,antialias:false,stencil:false,powerPreference:'high-performance'}))return null;
  return new Projector(canvas);
}
export function fallback(canvas){
  return new Projector(canvas,true);
}

// Keep the canvas private until its fence has signalled. The browser only
// receives a completed frame, so a seek can discard it before presentation.
export function serve(){
  let p, canvas, draft;
  function fail(e){postMessage({kind:'unavailable',reason:String(e?.message||e)});}
  globalThis.onmessage=({data:m})=>{
    try{
      if(m.kind==='init'){
        draft=m.draft;
        canvas=new OffscreenCanvas(1,1);
        p=draft?fallback(canvas):mount(canvas);
        if(!p){fail('WebGL 2');return;}
        if(!draft)canvas.addEventListener('webglcontextlost',()=>fail('context lost'));
        postMessage({kind:'mounted',software:p.software,hdr:p.lab?.hdr});
        return;
      }
      if(m.kind==='score'){copyResponse(m.bytes,m.hits);return;}
      if(m.kind!=='frame'||!p)return;
      p.resize(m.w,m.h,m.aa);
      const detail=p.draw(m.seconds,m.still,m.local,m.cover);
      if(!detail){fail('no context');return;}
      const bitmap=canvas.transferToImageBitmap();
      const finish=()=>{
        try{
          if(p.lost){bitmap.close();return;}
          if(!draft&&!p.ready()){setTimeout(finish,1);return;}
          postMessage({kind:'paint',id:m.id,shot:detail.shot,triangles:detail.triangles,
            contacts:Object.keys(detail.impact||{}).filter(k=>detail.impact[k].contact).join(' '),
            seconds:detail.seconds,measured:detail.measured,w:m.w,h:m.h,cover:!!m.cover,samples:p.lab?.main.samples,bitmap},[bitmap]);
          if(!draft&&(m.running||m.cover))p.prepareNext(m.cover?0:undefined);
        }catch(e){fail(e);}
      };
      if(draft)finish();else setTimeout(finish,0);
    }catch(e){fail(e);}
  };
}
