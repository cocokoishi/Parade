// The projection is a native Three.js scene, rendered through a perspective
// camera into a colour/depth target. There are no captured frames or videos.
import {T, aim, Forge, V, val, color, group, seq, rand, sin, min, max, clamp, fract} from './forge.js';
import {skyVert, skyFrag, screenVert, finish, defocus} from './light.js';
import {readPulse} from './clock.js';
import {cathedral,lastTrain,endTitle} from './exit.js';
import {midway,procession} from './fair.js';
import {butterfly} from './elytra.js';
import {planet,armillary} from './worlds.js';
import {passage} from './conduit.js';
import {clockwork,escapement} from './horology.js';
import {tide} from './sea.js';
import {parade,titan} from './procession.js';
import {express} from './city.js';
import {broadcast} from './broadcast.js';
import {observatory} from './observatory.js';
export {readPulse, analyzeFile, cancelAnalysis, useResponse} from './clock.js';

export const revision = T.REVISION;
const sets = { observatory,broadcast,express,parade,titan,tide,clockwork,escapement,passage,planet,armillary,butterfly,midway,procession,cathedral,lastTrain,endTitle };
export const cuts = [
  [0,'observatory','nocturne',0],
  [6.33,'broadcast','nocturne',0],
  [11.13,'broadcast','marine',1],
  [15.93,'observatory','amber',3],
  [20.73,'express','cinnabar',0],
  [30.33,'express','scarlet',1],
  [39.93,'parade','cinnabar',0],
  [49.53,'parade','eclipseBlue',1],
  [59.13,'tide','lagoon',0],
  [68.73,'tide','cinnabar',1],
  [78.33,'clockwork','amber',0],
  [83.13,'passage','lagoon',0],
  [92.73,'passage','eclipse',1],
  [102.33,'clockwork','eclipse',1],
  [111.93,'planet','cinnabar',0],
  [121.53,'armillary','marine',0],
  [131.13,'passage','nocturne',2],
  [138.33,'escapement','nocturne',0],
  [147.93,'butterfly','eclipseBlue',0],
  [157.53,'midway','marine',0],
  [167.13,'armillary','nocturne',1],
  [176.73,'procession','nocturne',0],
  [187.53,'tide','eclipseBlue',4],
  [198.33,'broadcast','eclipse',2],
  [207.93,'express','marine',2],
  [217.53,'express','eclipse',3],
  [227.13,'titan','scarlet',0],
  [236.73,'titan','lagoon',1],
  [246.33,'tide','marine',2],
  [255.93,'tide','eclipse',3],
  [265.53,'escapement','eclipse',1],
  [275.13,'butterfly','eclipse',1],
  [284.73,'midway','eclipse',1],
  [294.33,'cathedral','eclipseBlue',0],
  [303.93,'cathedral','scarlet',1],
  [313.53,'lastTrain','ash',0],
  [323.13,'lastTrain','nocturne',1],
  [332.73,'endTitle','nocturne',0],
  [344.067]
];
function particles(f){
  const r=rand(9633);
  const points=new T.BufferGeometry();
  points.setAttribute('position',new T.Float32BufferAttribute(seq(830,()=>[r(-1,1),r(-1,1),r(-1,1)]).flat(),3));
  const shader=new T.ShaderMaterial({
    uniforms:{...f.shared,dust:val(.5)},
    transparent:true, depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
    uniform float time;
    uniform vec4 pulse;
    uniform float dust;
    varying float opacity;
    void main(){
      vec3 p=position;
      p.y=mod(p.y+time*(.022+.011*sin(p.z*167.))+1.,2.)-1.;
      p.x+=sin(time*.45+p.z*54.)*.055;
      vec4 mv=modelViewMatrix*vec4(p*vec3(16.,11.,19.),1.);
      opacity=dust*(.35+.37*sin(position.x*38.+time*1.77)+pulse.w*.29)*smoothstep(1.,4.,-mv.z);
      gl_PointSize=clamp((18.+9.*pulse.x)/max(1.,-mv.z),1.,6.);
      gl_Position=projectionMatrix*mv;
    }`,
    fragmentShader:`
    uniform vec3 lit;
    varying float opacity;
    void main(){float v=1.-smoothstep(.1,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(lit,opacity*v);}
    `
  });
  const obj=new T.Points(points,shader); obj.frustumCulled=false;obj.renderOrder=10;
  return obj;
}

class Projector {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new T.WebGLRenderer({canvas,alpha:false,stencil:false,antialias:false,
      preserveDrawingBuffer:false,powerPreference:'high-performance'});
    const gl=this.renderer.getContext();
    const dbg=gl.getExtension('WEBGL_debug_renderer_info');
    const gpu=dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL):'';
    this.software=/swiftshader|llvmpipe|software/i.test(gpu);
    this.renderer.info.autoReset=false;
    this.renderer.outputColorSpace=T.LinearSRGBColorSpace;
    this.renderer.setClearColor(0x000000,1);
    this.f=new Forge(this.software);
    this.cache = new Map();
    this.world = new T.Scene();
    this.camera = new T.PerspectiveCamera(52,1,.045,430);
    const sky=new T.Mesh(new T.SphereGeometry(1,24,16),new T.ShaderMaterial({
      uniforms:this.f.shared,vertexShader:skyVert,fragmentShader:skyFrag,
      side:T.BackSide,depthTest:false,depthWrite:false
    }));
    sky.frustumCulled=false;sky.renderOrder=-200;this.world.add(sky);
    this.dust=particles(this.f);this.world.add(this.dust);
    const fb=(depthBuffer=false,samples=0)=>new T.WebGLRenderTarget(2,2,{depthBuffer,samples});
    this.target=fb(true,this.software?0:2);this.a=fb();this.b=fb();
    this.screen=new T.Scene();
    this.flat=new T.OrthographicCamera(-1,1,1,-1,0,1);
    const screenMat=(fragmentShader,uniforms)=>new T.ShaderMaterial({
      vertexShader:screenVert,fragmentShader,uniforms,depthWrite:false,depthTest:false
    });
    this.blur=screenMat(defocus,{inputImage:val(null),delta:val(new T.Vector2()),threshold:val(0)});
    this.look=screenMat(finish,{film:val(this.target.texture),bloom:val(this.b.texture),
      fx:val(V(0,.5,0)),px:val(new T.Vector2()),fade:val(1)});
    this.quad=new T.Mesh(new T.PlaneGeometry(2,2),this.look);this.quad.frustumCulled=false;
    this.screen.add(this.quad);
    this.details={};
    this.current=null;
    this.lost=false;
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;this.fence=null;});
    canvas.addEventListener('webglcontextrestored',()=>{this.lost=false;});
  }
  resize(w,h) {
    const x=max(1,Math.round(w)),y=max(1,Math.round(h));
    if(this.target.width===x && this.target.height===y) return;
    this.renderer.setSize(x,y,false);
    this.camera.aspect=x/y;
    this.target.setSize(x,y);this.a.setSize(Math.ceil(x/4),Math.ceil(y/4));
    this.b.setSize(this.a.width,this.a.height);
    this.look.uniforms.px.value.set(1/x,1/y);
  }
  set(name,activate=true) {
    let part=this.cache.get(name);
    if(!part) {
      const root=group(null);
      root.name=name;
      part={root,render:sets[name](this.f,root)};
    }
    this.cache.delete(name);
    this.cache.set(name,part);
    if(activate && this.current!==part) {
      if (this.current) this.world.remove(this.current.root);
      this.current=part;this.world.add(part.root);
    }
    if(this.cache.size>4) {
      const [name,old]=Array.from(this.cache).find(([,p])=>p!==this.current);
      const keep=new Set([...this.f.geometry.values(),...this.f.materials.values()]);
      old.root.traverse(o=>{
        if(o.isInstancedMesh)o.dispose();
        if(o.geometry&&!keep.has(o.geometry))o.geometry.dispose();
        if(o.material&&!keep.has(o.material)){
          for(const u of Object.values(o.material.uniforms||{})){
            if(u.value?.isTexture)u.value.dispose();
          }
          o.material.dispose();
        }
      });
      this.cache.delete(name);
    }
    return part;
  }
  // Construct the next set off stage, before the edit. The live camera,
  // animation and uniforms still refer to this frame only.
  prepareNext() {
    const shot=this.details.shot;
    const next=cuts[shot+1]?.[1];
    if (!next || this.cache.has(next) || this.preparing===next || this.lost) return;
    this.preparing=next;
    const prepare=()=>{
      if(this.preparing!==next)return;
      this.preparing=null;
      if(this.lost||this.details.shot!==shot||this.cache.has(next))return;
      const part=this.set(next,false);
      this.renderer.compile(part.root,this.camera,this.world);
    };
    if (window.requestIdleCallback) window.requestIdleCallback(prepare,{timeout:1200});
    else setTimeout(prepare,75);
  }
  // Keep the command stream bounded when running on a software GPU.
  // Skip a stale frame instead of letting an old timestamp queue behind it.
  ready() {
    if (!this.fence || this.lost) return true;
    const gl=this.renderer.getContext();
    if (gl.clientWaitSync(this.fence,0,0)===gl.TIMEOUT_EXPIRED) return false;
    gl.deleteSync(this.fence); this.fence=null;
    return true;
  }
  draw(seconds,still=false,local=true,poster=null) {
    if(this.lost)return;
    let i=0;
    while(i<cuts.length-2 && seconds>=cuts[i+1][0])i++;
    const [start,name,palette,v]=cuts[i],end=cuts[i+1][0];
    const elapsed=max(0,seconds-start), span=end-start, u=clamp(elapsed/span);
    const t=still?1.3+elapsed*.135:elapsed;
    const f=this.f, env=f.shared;
    const audio=readPulse(seconds,local);
    const beat=(seconds-1.5324)/.6;
    const accent=beat>=0?(1-fract(beat))**6:0;
    const down=beat>=0?(1-fract(beat/2))**8:0;
    const weight=still?.12:1;
    const kick=weight*(.48*accent*audio.low+.7*audio.kick);
    const hit=weight*audio.attack;
    const p=this.set(name);
    f.setPalette(palette);
    env.time.value=still?seconds*.125:seconds;
    env.pulse.value.set(kick,audio.voice,audio.air,hit);
    env.wave.value.set(audio.low,audio.bass,audio.presence,audio.energy);
    env.depth.value.set(9,.045);
    env.sun.value.set(.47,.78,.38).normalize();
    env.sunDirection.value.set(.16,.27,-1).normalize();
    env.disk.value.set(.175,1);
    const fx={bloom:.48+.21*hit,fringe:still?0:.14+.57*hit,fade:1,dust:.7,silver:0};
    const s={clock:seconds,sample:lag=>readPulse(max(0,seconds-lag),local),t,beat:still?seconds*.21:beat,phase:still?t/1.2:beat*.5,u,v,span,
      elapsed,i,still,weight,audio,kick,down:down*weight,hit,env,fx,camera:this.camera};
    if(poster) {
      s.u=.45; s.still=true; s.t=poster.t*.39+3.85;
      s.beat=0; s.kick=0; s.hit=0; s.audio.voice=.35; s.audio.presence=.15;
    }
    p.render(s);
    if(poster){
      env.zenith.value.setRGB(.79,.082,.041);env.fog.value.setRGB(.942,.224,.087);
      env.nadir.value.setRGB(.93,.119,.045);env.disk.value.y=0;
      env.depth.value.set(13,.74);
      env.lit.value.setRGB(1,.81,.57);env.cool.value.setRGB(.29,.29,.4);
      fx.bloom=.233;fx.dust=0;fx.fringe=.19;fx.silver=.06;
      aim(this.camera,.84+poster.dx*.58,.15-poster.dy*.68,8.39,0,0,0,.075,50);
    }
    this.dust.material.uniforms.dust.value=fx.dust;
    const r=this.renderer;
    r.info.reset();
    r.setRenderTarget(this.target);
    r.render(this.world,this.camera);
    this.details={revision:T.REVISION,shot:i,name,seconds,measured:audio.measured,beat,
      calls:r.info.render.calls,triangles:r.info.render.triangles,fx,channels:audio};
    this.quad.material=this.blur;
    const b=this.blur.uniforms;
    b.inputImage.value=this.target.texture;b.threshold.value=.54;
    b.delta.value.set(1.26/this.a.width,0);
    r.setRenderTarget(this.a);r.render(this.screen,this.flat);
    b.inputImage.value=this.a.texture;b.threshold.value=-1;b.delta.value.set(0,1.37/this.b.height);
    r.setRenderTarget(this.b);r.render(this.screen,this.flat);
    this.quad.material=this.look;
    this.look.uniforms.fx.value.set(fx.fringe,fx.bloom,fx.silver);
    this.look.uniforms.fade.value=fx.fade;
    r.setRenderTarget(null);r.render(this.screen,this.flat);
    const gl=r.getContext();
    if(this.fence) gl.deleteSync(this.fence);
    this.fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    gl.flush();
    return this.details;
  }
}
export function mount(canvas) {
  if(!canvas.getContext('webgl2',{alpha:false,antialias:false,stencil:false,powerPreference:'high-performance'}))return null;
  return new Projector(canvas);
}
