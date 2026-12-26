import {T,P,V,group,val,color,seq,rand,TAU,PI,sin,cos,abs,pow,max,min,floor,sqrt,mix,clamp,smooth,aim,dolly} from './forge.js';
import {eye,gear,halo} from './observatory.js';
import {actor,ensemble,pennant,stride} from './rig.js';
import {crane} from './sea.js';
import {skyline} from './city.js';

export function lantern(f,tint,large=false) {
  const p=group(null),b=f.batch(p);
  b.put(f.bead,'lit',tint,0,0,0,.29,.431,.29);
  b.put(f.cylinder(14),'polish',P.black,0,.353,0,.204,.106,.204);
  b.put(f.cylinder(14),'metal',P.brass,0,-.341,0,.21,.082,.21);
  b.box(0,-.497,0,.023,.243,.023,P.gold);
  b.put(f.cylinder(10,.19),'enamel',P.red,0,-.68,0,.076,.306,.076);
  b.bead(0,-.546,0,.067,P.gold,'lit');
  for(const d of large?[-1,1]:[1]){
    b.bead(0,0,.236*d,.11,P.black,'polish');
    b.bead(0,0,.317*d,.049,P.cyan,'lit');
  }
  if(large){
    for(let i=0;i<7;i++){
      const y=(i-3)*.091,r=.291*sqrt(1-y*y/(.438*.438));
      b.put(f.cylinder(14),'metal',P.bronze,0,y,0,r,.021,r);
    }
  }
  b.seal();return p;
}

function tent(f,rotor) {
  const roof=group(rotor,0,1.522,0);
  const n=32,levels=seq(6,i=>i/5);
  const pt=(k,u)=>V(cos(TAU*k/n)*(.307+3.359*u),1.78*pow(1-u,1.64),sin(TAU*k/n)*(.307+3.359*u));
  const b=f.batch(roof);
  const colors=[P.fire,P.bone,P.teal,P.gold];
  for(let j=0;j<4;j++){
    const positions=[];
    for(let i=j;i<n;i+=4) {
      for(let k=0;k<levels.length-1;k++){
        const p=pt(i,levels[k]),q=pt(i+1,levels[k]),r=pt(i+1,levels[k+1]),z=pt(i,levels[k+1]);
        for(const v of [p,q,r,p,r,z])positions.push(...v.toArray());
        b.rod(p,z,.019,P.gold);
      }
      const c=pt(i,1);
      b.bead(c.x,-.121,c.z,.077,i%3?P.gold:P.red,'neon');
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.computeVertexNormals();f.mesh(roof,geo,f.mat(colors[j],'cloth',true));
  }
  b.seal();
  f.mesh(roof,f.cylinder(32,.36),P.brass,'metal',0,1.97,0,.37,.479,.37);
  f.orb(roof,0,2.24,0,.213,P.gold,'polish');
  const banner=pennant(f,roof,.601);banner.position.y=2.23;
  return roof;
}
function horizontal(f,root,r,h,y,col) {
  const o=f.drum(root,r,h,0,col,'polish',64);
  o.position.y=y;o.rotation.x=0;return o;
}
export function midway(f,root) {
  const rotor=group(root),cap=tent(f,rotor);
  horizontal(f,rotor,3.537,.274,-1.76,P.coal);
  horizontal(f,rotor,3.691,.148,-1.899,P.brass);
  horizontal(f,rotor,3.454,.254,-2.038,P.bronze);
  horizontal(f,rotor,1.242,.633,-2.381,P.rust);
  horizontal(f,rotor,.213,6.329,.068,P.gold);
  horizontal(f,rotor,.682,2.91,0,P.bronze);
  horizontal(f,rotor,3.693,.226,1.467,P.rust);
  const core=gear(f,rotor,1.94,60,P.gold);core.rotation.x=PI/2;core.position.y=-2.241;
  const lights=[],cast=[];
  const b=f.batch(rotor);
  for(let i=0;i<84;i++){
    const a=TAU*i/84;
    for(const y of [1.31,-1.781])b.bead(3.63*cos(a),y,3.63*sin(a),.061,i%4?P.white:P.red,'neon');
    b.box(3.526*cos(a),-1.75,3.526*sin(a),.108,.195,.204,i%2?P.gold:P.rust,'metal',[0,-a,0]);
  }
  for(let i=0;i<12;i++){
    const a=TAU*i/12,x=cos(a),z=sin(a);
    b.rod(V(x*3.41,-1.61,z*3.41),V(x*3.41,1.4,z*3.41),.042,P.gold);
    b.rod(V(x*2.949,1.16,z*2.949),V(x*2.949,1.56,z*2.949),.026,P.gold);
    const m=actor(f,[1,0,2,4][i%4],i%3);m.root.scale.setScalar(.802);cast.push(m);
    const l=lantern(f,i%2?P.fire:P.gold,true);
    l.position.set(x*3.043,.885,z*3.043);lights.push(l);
  }
  b.seal();
  const seats=ensemble(rotor,cast.map(a=>a.root)), lamps=ensemble(rotor,lights);
  const ring1=halo(f,root,5.384,72,P.brass),ring2=halo(f,root,7.2,72,P.rust);
  const ground=group(root,0,-10.212,0);
  skyline(f,ground,4776,96,-17,.1,.66);
  skyline(f,ground,1753,81,-24,-.8,1.1);
  return s=>{
    const {t,v,u,kick,hit,beat,phase,env,fx,camera,still}=s;
    for(let i=0;i<12;i++){
      const a=TAU*(i+.5)/12;
      const shift=s.sample(.043*i);
      const occupant=cast[i];
      occupant.walk(phase+i*.051,.884,shift.kick);
      occupant.root.position.set(2.92*cos(a),-1.631,2.92*sin(a));
      occupant.root.rotation.y=PI/2-a;
      lights[i].rotation.z=.361*cos(t*2.4+a);
      lights[i].scale.setScalar(.736+.239*shift.voice+.336*shift.attack);
    }
    seats();lamps();
    rotor.rotation.y=-t*.509-.062*kick;
    rotor.rotation.x=.091*sin(t*.94);rotor.rotation.z=.093*cos(t*.86);
    core.rotation.z=t*.94;
    ring1.rotation.set(.36,sin(t*.64),t*.28);
    ring2.rotation.set(-1.13,sin(t*.91)*.34,-t*.38);
    env.depth.value.set(12,.052);env.disk.value.set(.28,.94);
    env.sunDirection.value.set(.49,.31,-1).normalize();fx.bloom=.486+.24*hit;
    if(!v)dolly(camera,s,[[.23,1.23,10.47,0,.64,0],[4.63,-.78,7.32,0,.1,0],
      [8.35,2.1,1.68,0,.6,0],[3.34,6.19,-6.38,0,.96,0],[-3.21,2.14,-10.52,0,.46,0]],
      .116*sin(t*.77),54-2.44*kick);
    else dolly(camera,s,[[.13,.52,5.432,0,.1,1.74],[-2.55,-.416,5.26,0,.62,0],
      [-6.93,1.92,4.132,0,0,0],[-3.25,8.624,8.5,0,.51,0],[.12,15.21,.48,0,.3,0]],
      -.28+.64*u+2.3*smooth(.6,1,u),61-3.4*kick);
  };
}
export function procession(f,root) {
  const stage=group(root), sky=group(root);
  const path=a=>V(8.84*sin(a),1.62*sin(a*3)+.88*cos(2*a),5.326*sin(2*a));
  const track=seq(126,i=>path(i/126*TAU));
  const curve=new T.CatmullRomCurve3(track,true);
  f.mesh(stage,new T.TubeGeometry(curve,228,.063,6,true),P.brass,'metal');
  const parallel=track.map(v=>v.clone().add(V(0,-.173,0)));
  f.pipe(stage,parallel,.023,P.gold,'lit',221,true);
  const bulbs=seq(53,i=>lantern(f,i%3===0?P.gold:P.red,true));
  const lamps=ensemble(stage,bulbs);
  const march=seq(14,i=>actor(f,[2,4,1,0,3][i%5],i%3===0?1:0));
  const troop=ensemble(stage,march.map(a=>a.root));
  const birds=seq(20,()=>crane(f));
  const angels=ensemble(sky,birds.map(a=>a.root));
  const stars=f.batch(root),r=rand(61646);
  for(let i=0;i<121;i++){
    const a=r(0,TAU),d=r(9,24);
    stars.bead(d*cos(a),r(-4,.9),d*sin(a),r(.027,.119),i%2?P.fire:P.gold,'neon');
    stars.box(d*cos(a),-8,d*sin(a),.017,15,.016,P.bronze);
  }stars.seal();
  skyline(f,root,625,100,-27,-14,.877);
  return s=>{
    const {t,u,beat,kick,hit,phase,fx,env,camera}=s;
    const travel=t*.037;
    for(let j=0;j<bulbs.length;j++){
      const lamp=bulbs[j], a=(j/bulbs.length+travel)%1;
      lamp.position.copy(curve.getPointAt(a));lamp.position.y-=.471;
      lamp.rotation.set(.151*cos(beat+j),t*.76,.147*sin(j*2.16+t*2.3));
      lamp.scale.setScalar(.81+.26*s.sample(j*.031).presence);
    }
    const ds=stride*.74/curve.getLength();
    march.forEach(({root,walk},i)=>{
      const a=(phase*ds+i/march.length)%1;
      const p=curve.getPointAt(a),dir=curve.getTangentAt(a);
      root.position.copy(p);root.position.y+=.059;root.scale.setScalar(.74);
      root.quaternion.setFromUnitVectors(V(0,0,1),dir);
      walk(phase,1,kick);
    });troop();lamps();
    birds.forEach(({root,flap},i)=>{
      const a=i*.647+t*.377;
      root.position.set(sin(a)*8.38,2.447+sin(2*a)*1.71,cos(a)*7.82);
      root.rotation.set(0,a,-.28*cos(a));
      root.scale.setScalar(.38+.22*cos(i*7));flap(t*3+i);
    });angels();
    stage.rotation.z=.12*sin(t*.571);
    env.depth.value.set(8.36,.039);env.disk.value.set(.211,1);
    env.sunDirection.value.set(-.29,.18,-1).normalize();
    fx.dust=.984;fx.bloom=.575+.21*hit;
    dolly(camera,s,[[11.37,5.341,7.1,.06,.454,0],[6.17,.41,9.931,.12,.64,.11],
      [-2.42,1.843,11.6,0,1.02,0],[-8.28,2.13,7.722,0,1.31,0],
      [-11.5,5.77,9.343,0,.36,0]],.11*sin(t*1.06),57);
  };
}
