import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { vertex, surface } from './light.js';

export {T};
export const {sin,cos,PI,abs,min,max,pow,floor,sqrt,atan2,hypot,exp}=Math;
export const TAU=PI*2, mix=(a,b,t)=>a+(b-a)*t, fract=t=>t-floor(t);
export const clamp=(t,a=0,b=1)=>min(b,max(a,t));
export function ease(t){t=clamp(t);return t*t*(3-2*t);}
export const smooth=(a,b,t)=>ease((t-a)/(b-a));
export const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const color=hex=>new T.Color().setHex(hex,T.LinearSRGBColorSpace);
export const val=value=>({value});
export function rand(seed=97){
  let n=(seed|0)||1;
  return (a=0,b=1)=>{n^=n<<13;n^=n>>>17;n^=n<<5;return mix(a,b,(n>>>0)/4294967296);};
}
export const P={
  black:0x0c1017, coal:0x19191f, slate:0x333344, steel:0x667182, white:0xfff6ce,
  bone:0xeadcbc, brass:0xd99748, bronze:0x88502b, gold:0xffcf70, silver:0xb0b9be,
  rust:0x7f1617, red:0xde2819, fire:0xff5031, teal:0x157574, cyan:0x65ffed, jade:0x44c1af
};
export const tones={
  cinnabar:[0x100912,0xf06b42,0x1f1218,0xffc988,0xffcc97,0x6997b9],
  scarlet:[0x200812,0xbc2317,0x110b0d,0xffd377,0xffb386,0x4a99a2],
  pearl:[0xc1bda9,0xffebc6,0x594e4d,0xeb2413,0xffdfb1,0x89c6ce],
  amber:[0x1b1426,0xba7332,0x201421,0xffe69b,0xffd891,0x69a6d9],
  marine:[0x060b25,0x165675,0x03091c,0xff5323,0xffd294,0x39def1],
  lagoon:[0x05353e,0x68b9a5,0x031624,0xffb253,0xffde9a,0x3fdbef],
  nocturne:[0x030412,0x170b29,0x05050e,0xff4728,0xffb473,0x68c4f9],
  eclipse:[0x160414,0x661e44,0x09081a,0xff6232,0xff996f,0x6fc8ff],
  eclipseBlue:[0x030410,0x15254b,0x0a0615,0xffd070,0xffdea0,0x42b4e1],
  ash:[0x0c0d0f,0x4a4f4e,0x050508,0xe5371d,0xffe4be,0xbecede]
};
const traits={
  metal:[.75,.84,0],polish:[.96,.95,0],matte:[.21,.08,0],china:[.72,.23,.023],
  cloth:[.13,.03,0],enamel:[.88,.44,.06],lit:[.14,.035,.98],dim:[.41,.28,.38],
  neon:[.83,.31,1.3],wood:[.4,.3,.02]
};
export function group(parent,x=0,y=0,z=0) {
  const g=new T.Group(); g.position.set(x,y,z);parent?.add(g);return g;
}
export function aim(camera,x,y,z,tx,ty,tz,roll=0,fov=51){
  camera.position.set(x,y,z);camera.up.set(0,1,0);camera.lookAt(tx,ty,tz);camera.rotateZ(roll);
  // Widen the gate on portrait screens instead of cropping the whole subject.
  const aspect=camera.aspect;
  camera.fov=2*Math.atan(Math.tan(fov*PI/360)*max(1,Math.pow(1.22/aspect,.79)))*180/PI;
  camera.updateProjectionMatrix();
}
export const zTo=V(0,0,1), up=V(0,1,0);
export class Forge {
  constructor(software=false) {
    this.software=software;
    this.geometry=new Map();
    this.materials=new Map();
    this.shared={
      time:val(0),pulse:val(new T.Vector4()),wave:val(new T.Vector4()),
      sun:val(V(.5,.8,.42).normalize()),depth:val(new T.Vector2(10,.035)),
      zenith:val(color(0)),fog:val(color(0)),nadir:val(color(0)),sunColor:val(color(0)),
      sunDirection:val(V(.33,.08,-1).normalize()),disk:val(new T.Vector2(.27,1)),
      lit:val(color(0)),cool:val(color(0))
    };
  }
  setPalette(name){
    const colors=tones[name],u=this.shared;
    [u.zenith,u.fog,u.nadir,u.sunColor,u.lit,u.cool].forEach((p,i)=>p.value.setHex(colors[i],T.LinearSRGBColorSpace));
  }
  geo(key,create){
    if(!this.geometry.has(key))this.geometry.set(key,create());
    return this.geometry.get(key);
  }
  get cube(){return this.geo('block',()=>new T.BoxGeometry());}
  get round(){return this.geo('round',()=>new RoundedBoxGeometry(1,1,1,1,.085));}
  get bead(){return this.geo('bead',()=>this.software?new T.SphereGeometry(1,8,5):new T.SphereGeometry(1,14,10));}
  get sphere(){return this.geo('orb',()=>new T.SphereGeometry(1,48,32));}
  get plate(){return this.geo('plate',()=>new T.PlaneGeometry());}
  cylinder(sides=24,top=1){
    return this.geo('c'+sides+'/'+top,()=>new T.CylinderGeometry(top,1,1,sides));
  }
  toroid(tube=.032,segments=96,round=8,arc=TAU){
    if(this.software){round=tube<.022?4:6;segments=max(24,Math.round(segments*.78));}
    return this.geo('o'+[tube,segments,round,arc],()=>new T.TorusGeometry(1,tube,round,segments,arc));
  }
  ring(a=.8,n=96){return this.geo('r'+a+'/'+n,()=>new T.RingGeometry(a,1,n));}
  mat(tint=P.white,kind='metal',both=false){
    if (tint?.isMaterial) return tint;
    const key=tint+'/'+kind+'/'+both;
    if(!this.materials.has(key)){
      const m=this.shader(surface,{pigment:val(color(tint)),traits:val(V(...traits[kind]))},both);
      this.materials.set(key,m);
    }
    return this.materials.get(key);
  }
  shader(fragment,uniforms={},both=false,vert=vertex){
    return new T.ShaderMaterial({
      uniforms:{...this.shared,pigment:val(V(1,1,1)),traits:val(V(.5,.5,0)),...uniforms},
      vertexShader:vert,fragmentShader:fragment,side:both?T.DoubleSide:T.FrontSide
    });
  }
  mesh(parent,geometry,tint,kind,x=0,y=0,z=0,sx=1,sy=sx,sz=sx){
    const o=new T.Mesh(geometry,this.mat(tint,kind));
    o.position.set(x,y,z);o.scale.set(sx,sy,sz);parent.add(o);return o;
  }
  box(p,x,y,z,w,h,d,col,kind='metal',round=false){
    return this.mesh(p,round?this.round:this.cube,col,kind,x,y,z,w,h,d);
  }
  orb(p,x,y,z,r,col,kind='metal',hi=false){
    return this.mesh(p,hi?this.sphere:this.bead,col,kind,x,y,z,r);
  }
  tire(p,r,t,z,col,kind='metal',n=88){
    return this.mesh(p,this.toroid(t/r,n),col,kind,0,0,z,r);
  }
  drum(p,r,h,z,col,kind='metal',n=64,top=1){
    const o=this.mesh(p,this.cylinder(n,top),col,kind,0,0,z,r,h,r);
    o.rotation.x=PI/2;return o;
  }
  band(p,inner,outer,z,col,kind='metal'){
    return this.mesh(p,this.ring(inner/outer),this.mat(col,kind,true),null,0,0,z,outer);
  }
  rod(p,a,b,r,col,kind='metal',n=8){
    const v=b.clone().sub(a),m=b.clone().add(a).multiplyScalar(.5);
    const o=this.mesh(p,this.cylinder(n),col,kind,m.x,m.y,m.z,r,v.length(),r);
    o.quaternion.setFromUnitVectors(up,v.normalize());return o;
  }
  pipe(p,points,r,col,kind='metal',steps=24,closed=false,sides=6){
    const curve=new T.CatmullRomCurve3(points,closed);
    return this.mesh(p,new T.TubeGeometry(curve,steps,r,sides,closed),col,kind);
  }
  batch(p){return new Batch(this,p);}
  dispose(){
    this.materials.forEach(m=>m.dispose());this.geometry.forEach(g=>g.dispose());
  }
}
// Batch fixed pieces by geometry and surface. A tower with hundreds of
// windows or a watch with 120 engraved ticks costs one call per material.
class Batch {
  constructor(forge,parent){this.f=forge;this.p=parent;this.bins=new Map();this.obj=new T.Object3D();}
  basis(x=0,y=0,z=0,rx=0,ry=0,rz=0,scale=1){
    this.origin=new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(scale,scale,scale));
    return this;
  }
  reset(){this.origin=null;return this;}
  put(geo,kind,tint,x,y,z,w,h=w,d=w,rot=0){
    const k=geo.uuid+(kind?.uuid||kind);
    if(!this.bins.has(k))this.bins.set(k,{geo,kind,items:[]});
    const o=this.obj;
    o.position.set(x,y,z);o.scale.set(w,h,d);
    if(rot?.isQuaternion)o.quaternion.copy(rot);
    else if(Array.isArray(rot))o.rotation.set(...rot);
    else o.rotation.set(0,0,rot);
    o.updateMatrix();
    if(this.origin)o.matrix.premultiply(this.origin);
    this.bins.get(k).items.push([o.matrix.clone(),color(tint)]);
    return this;
  }
  box(x,y,z,w,h,d,tint,kind='metal',rot=0){
    return this.put(this.f.cube,kind,tint,x,y,z,w,h,d,rot);
  }
  bead(x,y,z,r,tint,kind='metal'){
    return this.put(this.f.bead,kind,tint,x,y,z,r);
  }
  rod(a,b,r,tint,kind='metal',sides=6){
    const v=b.clone().sub(a),m=a.clone().lerp(b,.5),q=new T.Quaternion().setFromUnitVectors(up,v.clone().normalize());
    return this.put(this.f.cylinder(sides),kind,tint,m.x,m.y,m.z,r,v.length(),r,q);
  }
  circular(n,r,z,w,h,d,tint,kind='metal',phase=0) {
    for(let i=0;i<n;i++){
      const a=TAU*i/n+phase;this.box(cos(a)*r,sin(a)*r,z,w,h,d,tint,kind,a);
    }
    return this;
  }
  seal(){
    for(const {geo,kind,items} of this.bins.values()){
      const mesh=new T.InstancedMesh(geo,kind?.isMaterial?kind:this.f.mat(0xffffff,kind),items.length);
      items.forEach(([matrix,c],j)=>{mesh.setMatrixAt(j,matrix);mesh.setColorAt(j,c);});
      mesh.computeBoundingSphere();this.p.add(mesh);
    }
    this.bins.clear();return this.p;
  }
}

// Smooth paths interpolate positions and focus in world space. This lets the
// dolly travel round a subject without snapping its lateral velocity at keys.
export function dolly(camera,s,keys,roll=0,fov=51) {
  const u=(s.still?.41:s.u)*(keys.length-1);
  const i=min(floor(u),keys.length-2), t=u-i;
  const a=keys[max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[min(keys.length-1,i+2)];
  const value=b.map((v,j)=>v+.5*t*((c[j]-a[j])+t*((2*a[j]-5*v+4*c[j]-d[j])+t*(3*v-3*c[j]+d[j]-a[j]))));
  aim(camera,...value,s.still?0:roll,fov);
}
export function tick(f,parent,r,count,z,length,paint,kind='metal'){
  const b=f.batch(parent);
  for(let i=0;i<count;i++){
    const a=i/count*TAU,h=length*(i%5?.46:1),v=r-h*.5;
    b.box(cos(a)*v,sin(a)*v,z,h,r*(i%5?.008:.016),r*.011,paint,kind,a);
  }
  return b.seal();
}
export function coil(f,p,r,twists,height,width,col,kind='metal'){
  const pts=seq(76,i=>{
    const k=i/75, a=twists*k*TAU;
    return V(cos(a)*r,(k-.5)*height,sin(a)*r);
  });
  return f.pipe(p,pts,width,col,kind,96);
}
