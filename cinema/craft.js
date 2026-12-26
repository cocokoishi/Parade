// Common workshop. Model units are metres unless the set is explicitly a miniature.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {finishMaterial} from './surface.js';
export {T};
export const {PI,sin,cos,tan,abs,pow,floor,min,max,hypot,sqrt,atan2,exp}=Math;
export const TAU=2*PI, mix=(a,b,t)=>a+(b-a)*t, fract=x=>x-floor(x), sat=x=>min(1,max(0,x));
export const smooth=(a,b,t)=>{t=sat((t-a)/(b-a));return t*t*(3-2*t);};
export const ease=t=>smooth(0,1,t);
export const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
export const V=(...v)=>new T.Vector3(...v), C=hex=>new T.Color(hex), U=value=>({value});
export const px=(hex,m)=>C(hex).multiplyScalar(m), dye=(a,b,t)=>C(a).lerp(C(b),t);
export function rng(seed=1763){
  let n=seed|0;
  const random=(a=0,b=1)=>{
    n^=n<<13;n^=n>>>17;n^=n<<5;
    return mix(a,b,(n>>>0)/4294967296);
  };
  random.pick=list=>list[floor(random(0,list.length))];
  random.sign=()=>random()>.5?1:-1;
  return random;
}
export function noise(x,y,z=0) {
  const i=floor(x),j=floor(y),a=ease(fract(x)),b=ease(fract(y));
  const h=(x,y)=>fract(42249.78*sin(x*15.483+y*191.247+z*45.72));
  return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b);
}
export function group(parent,x=0,y=0,z=0,ry=0,scale=1){
  const o=new T.Group();
  parent?.add(o);o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(scale);
  return o;
}
export function pose(o,x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0){
  o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz,'YXZ');return o;
}
export const up=V(0,1,0);
export function axis(o,a,b,r=1) {
  const v=V().subVectors(b,a);
  o.scale.set(r,v.length(),r);
  o.quaternion.setFromUnitVectors(up,v.normalize());
  o.position.addVectors(a,b).multiplyScalar(.5);
  return o;
}
// Rectangular parameter domain with UVs for the fully articulated surfaces.
export function skin(nx,ny,fn,flip=false){
  const points=[],uv=[],indices=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    const u=i/nx,v=j/ny,k=j*(nx+1)+i;
    const p=fn(u,v,i,j);
    if(p.isVector3)points.push(p.x,p.y,p.z);else points.push(...p);
    uv.push(u,v);
    if(i&&j){
      const a=k-nx-2,b=k-nx-1,c=k,d=k-1;
      if(flip)indices.push(a,d,b,b,d,c);
      else indices.push(a,b,d,b,c,d);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  return geo;
}
export function reshape(geo,nx,ny,fn,normals=true) {
  const pos=geo.attributes.position;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    const p=fn(i/nx,j/ny,i,j);
    pos.setXYZ(j*(nx+1)+i,...p);
  }
  pos.needsUpdate=true;
  if(normals)geo.computeVertexNormals();
  geo.computeBoundingSphere();
}
export function ribbon(points,radius=.02,sides=8,segments=0,closed=false){
  const pts=points.map(p=>p.isVector3?p:V(...p));
  return new T.TubeGeometry(new T.CatmullRomCurve3(pts,closed),segments||max(10,(pts.length-1)*4),radius,sides,closed);
}
export function profile(points,n=40){
  return new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),n);
}
export function panel(points,thickness=.025,bevel=.008){
  const shape=new T.Shape(points.map(p=>new T.Vector2(...p)));
  return new T.ExtrudeGeometry(shape,{depth:thickness,bevelEnabled:bevel>0,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel,steps:1});
}
export function curve(points,t){
  const loc=sat(t)*(points.length-1),i=min(points.length-2,floor(loc)),f=loc-i;
  const a=points[max(0,i-1)],b=points[i],c=points[i+1],d=points[min(points.length-1,i+2)];
  return b.map((v,j)=>v+.5*f*((c[j]-a[j])+f*((2*a[j]-5*v+4*c[j]-d[j])+f*(3*(v-c[j])+d[j]-a[j]))));
}
export function lens(s,fov,keys,aperture=0,focus=0,travel=s.u){
  const q=keys.length===1?keys[0]:curve(keys,s.still?.425+.15*travel:travel);
  const cam=s.camera;
  cam.position.set(q[0],q[1],q[2]);
  const target=V(q[3],q[4],q[5]);
  cam.up.set(0,1,0);cam.lookAt(target);
  cam.rotateZ((q[6]||0)*(s.still?.15:1));
  const angle=(q[7]||fov)*PI/360;
  cam.fov=2*atan2(tan(angle)*max(1,pow(1.47/cam.aspect,.73)),1)*180/PI;
  cam.updateProjectionMatrix();cam.updateMatrixWorld();
  s.fx.aperture=aperture;
  s.fx.focus=focus||q[8]||cam.position.distanceTo(target);
  s.aim=target;
  return cam;
}
export const mat={
  iron:0x3c4547,paint:0x796959,dark:0x172028,rust:0x8f4b2e,brass:0xbd8846,gold:0xeab46a,
  red:0xc31b13,coal:0x161a1e,hemp:0xaa8354,silver:0x969b9b,cream:0xffe2a3,
  paper:0xe2d8ab,amber:0xff8932,light:0xffc868,tide:0x518b89
};
export class Studio {
  constructor(uniforms){
    this.u=uniforms;
    this.shapes=new Map();this.tools=new Map();
  }
  geo(id,fn){
    if(!this.shapes.has(id))this.shapes.set(id,fn());
    return this.shapes.get(id);
  }
  get box(){return this.geo('block',()=>new T.BoxGeometry());}
  get soft(){return this.geo('soft',()=>new RoundedBoxGeometry(1,1,1,2,.062));}
  get ball(){return this.geo('ball',()=>new T.SphereGeometry(1,32,22));}
  get dot(){return this.geo('dot',()=>new T.SphereGeometry(1,10,7));}
  get bead(){return this.geo('bead',()=>new T.SphereGeometry(1,18,12));}
  get quad(){return this.geo('quad',()=>new T.PlaneGeometry());}
  cylinder(n=16,taper=1){return this.geo('shaft'+n+'/'+taper,()=>new T.CylinderGeometry(taper,1,1,n,1));}
  torus(tube=.05,n=40,m=9,arc=TAU){
    return this.geo('ring'+[tube,n,m,arc],()=>new T.TorusGeometry(1,tube,m,n,arc));
  }
  material(kind='stone',tint=0xffffff){
    if(kind?.isMaterial)return kind;
    if(tint?.isMaterial)return tint;
    const id=kind+'/'+C(tint).getHex();
    if(!this.tools.has(id))this.tools.set(id,finishMaterial(this.u,kind,C(tint)));
    return this.tools.get(id);
  }
  mesh(parent,geometry,tint,kind,...args){
    const material=this.material(kind,tint);
    const o=new T.Mesh(geometry,material);parent.add(o);
    if(material.transparent||material.userData.noShadow)o.layers.set(1);
    if(args.length)pose(o,...args);
    return o;
  }
  block(p,x,y,z,w,h,d,col,kind='stone',soft=false){
    return this.mesh(p,soft?this.soft:this.box,col,kind,x,y,z,w,h,d);
  }
  orb(p,x,y,z,r,col,kind='metal',a=1,b=1){
    return this.mesh(p,this.ball,col,kind,x,y,z,r,r*a,r*b);
  }
  drum(p,x,y,z,r,h,col,kind='metal',n=36,taper=1) {
    return this.mesh(p,this.cylinder(n,taper),col,kind,x,y,z,r,h,r);
  }
  rim(p,x,y,z,r,k,col,kind='metal',n=56,rx=0) {
    return this.mesh(p,this.torus(k,n,10),col,kind,x,y,z,r,r,r,rx);
  }
  rod(p,a,b,r,col,kind='metal',n=12){
    return axis(this.mesh(p,this.cylinder(n),col,kind),a.isVector3?a:V(...a),b.isVector3?b:V(...b),r);
  }
  cord(p,pts,r,col,kind='rope',n=8,segs=0,closed=false){
    return this.mesh(p,ribbon(pts,r,n,segs,closed),col,kind);
  }
  batch(parent){return new Batch(this,parent);}
}
// Group equal meshes by finish. Colour and the full transform travel per instance.
export class Batch {
  constructor(f,parent){
    this.f=f;this.parent=parent;this.bins=new Map();this.temp=new T.Object3D();
  }
  put(geo,col,kind,...args){
    const o=pose(this.temp,...args);o.updateMatrix();
    return this.add(geo,col,kind,o.matrix);
  }
  basis(x=0,y=0,z=0,ry=0,scale=1,rx=0,rz=0){
    const o=pose(this.temp,x,y,z,scale,scale,scale,rx,ry,rz);o.updateMatrix();this.base=o.matrix.clone();return this;
  }
  reset(){this.base=null;return this;}
  add(geo,col,kind='stone',matrix){
    const id=geo.uuid+'/'+(kind.isMaterial?kind.uuid:kind);
    if(!this.bins.has(id))this.bins.set(id,{geo,kind,list:[]});
    const m=matrix.clone();
    if(this.base)m.premultiply(this.base);
    this.bins.get(id).list.push([m,C(col)]);
    return this;
  }
  box(x,y,z,w,h,d,col,kind='stone',...angles){
    return this.put(this.f.box,col,kind,x,y,z,w,h,d,...angles);
  }
  dot(x,y,z,r,col,kind='metal',a=1,b=1){
    return this.put(this.f.dot,col,kind,x,y,z,r,r*a,r*b);
  }
  rod(a,b,r,col,kind='metal',n=8){
    const o=axis(this.temp,a.isVector3?a:V(...a),b.isVector3?b:V(...b),r);
    o.updateMatrix();return this.add(this.f.cylinder(n),col,kind,o.matrix);
  }
  ring(x,y,z,r,k,col,kind='metal',n=32,rx=0,ry=0,rz=0){
    return this.put(this.f.torus(k,n,7),col,kind,x,y,z,r,r,r,rx,ry,rz);
  }
  seal(){
    const out=[];
    for(const {geo,kind,list} of this.bins.values()){
      const material=this.f.material(kind);
      const o=new T.InstancedMesh(geo,material,list.length);
      list.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,c);});
      if(material.transparent||material.userData.noShadow)o.layers.set(1);
      this.parent.add(o);out.push(o);
    }
    this.bins.clear();return out;
  }
}
