import {T,P,V,val,group,rand,seq,PI,TAU,sin,cos,max,min,abs,pow,clamp,floor,fract,smooth,aim,dolly,mix,up} from './forge.js';
import {common} from './light.js';
import {skyline,pylon,truss} from './city.js';
import {display,television} from './broadcast.js';
import {actor,ensemble,stride,pennant,knee,shadow} from './rig.js';
import {eye,gear,horn,halo} from './observatory.js';

function street(f,root,night=false) {
  const deck=group(root), b=f.batch(deck);
  b.box(0,-.16,0,54,.31,7.2,P.coal,'polish');
  for(let j=-66;j<=66;j++) {
    b.box(j*.4,-.004,0,.384,.008,6.96,j%5?0x22202a:P.steel,'metal');
  }
  for(const d of [-1,1]){
    b.box(0,.014,3.21*d,54,.029,.056,P.gold,'lit');
    b.box(0,.021,3.34*d,54,.031,.092,P.rust,'enamel');
    b.box(0,-.201,3.61*d,54,.16,.1,P.brass);
  }
  truss(b,V(-27,-.94,3.42),V(27,-.94,3.42),1.22,42);
  truss(b,V(-27,.523,-3.42),V(27,.523,-3.42),1.02,49,0,P.bronze);
  for(let j=-7;j<8;j++) {
    b.basis(j*6.7,-4,-7.8,0,.26,0,.785);
    pylon(b,14,1.098);b.reset();
    for(let y=0;y<3;y++) {
      const v=u=>V(j*6.7+u*6.7,4.35+y*.891-.97*sin(u*PI),-7.19+y*.32);
      for(let k=0;k<7;k++) b.rod(v(k/7),v((k+1)/7),.02,P.coal,'matte',4);
    }
  }
  b.seal();
  const blocks=group(root);
  skyline(f,blocks,919,112,-22,-11,1.23);
  skyline(f,blocks,43,91,-16,-8,.72);
  const ads=f.batch(blocks), h=display(f,true);
  for(let j=-4;j<=4;j++){
    const x=j*10.6+5;
    ads.box(x,3,-12.6,2.86,7.6,.314,P.black);
    ads.put(f.plate,h,j%2===0?P.red:P.teal,x,3,-12.42,2.68,7.41,1);
    for(const d of [-1,1])ads.box(x+d*1.22,-2.38,-12.66,.113,6,.193,P.brass);
  }
  ads.seal();
  return {blocks,deck};
}
export function parade(f,root) {
  const {blocks,deck}=street(f,root);
  const rows=group(root),set=group(root);
  const cast=seq(15,i=>actor(f,[0,2,1,3,4,1,0][i%7],i%7===2?1:i%9===5?2:0));
  const poses=ensemble(rows,cast.map(c=>c.root));
  const feet=cast.map(()=>shadow(f,rows,0,0,1.41,.868));
  const leading=group(root),sky=eye(f,leading,2.12,false);
  const halo1=halo(f,leading,3.1,72,P.red);
  leading.position.set(0,5,-10);
  for(let j=0;j<7;j++){
    const pole=group(set,j*7.9-24,0,3.482);
    const b=f.batch(pole);
    b.box(0,2.38,0,.119,4.82,.119,P.coal);
    b.box(0,4.17,0,.461,.851,.33,P.bronze);
    for(let k=0;k<5;k++) b.box(0,4.43-.139*k,.18,.314,.087,.062,P.fire,'neon');
    b.seal();
  }
  return s=>{
    const {t,phase,u,kick,audio,env,camera,still,v}=s;
    const travel=t/1.2*stride;
    blocks.position.x=-travel*.53;
    deck.position.x=-travel;
    set.position.x=-travel;
    leading.position.x=1.6-sin(t*.42)*2.7;
    leading.visible=v===1;sky.update(s);
    halo1.rotation.z=t*.32;
    const which=v?0:1;
    rows.position.set(0,0,0);
    for(let i=0;i<cast.length;i++){
      const lane=floor(i/5), j=i%5,model=cast[i];
      const x=(j-2)*1.817+(lane-1)*.62, z=(lane-1)*1.716;
      model.root.position.set(x,.012,z);
      model.root.rotation.y=PI*.5;
      model.walk(phase+.028*sin(i),1,kick);
      feet[i].position.set(x,.018,z);
    }
    poses();
    env.depth.value.set(3.3,v===0?.081:.064);
    env.sunDirection.value.set(.31,.39,-1).normalize();
    env.disk.value.set(.277,.95);
    if(!v)dolly(camera,s,[[4.79,.65,4.73,0,1,0],[2.14,1.48,4.09,0,1.44,.59],
      [-1.61,1.27,5.42,.24,1.46,.2],[-1.87,3.48,6.16,.09,1.4,0],[2.31,.47,4.98,.69,1.06,0]],
      .068*sin(.76*t),51-hit(s));
    else dolly(camera,s,[[3.45,1.6,2.86,1.68,1.61,1.36],[1.71,1.91,2.94,.18,1.71,1.62],
      [1.39,.51,2.88,-.53,1.56,1.4],[3.2,1.38,3.55,.95,1.347,1.29],[4.5,4.96,2.91,0,1,0]],-.09+.18*u,55-hit(s));
  };
}
const hit=s=>s.hit*2.19;
export function titan(f,root) {
  const ship=group(root), base=group(ship);
  f.box(base,0,.24,0,5.33,.99,2.52,P.coal,'metal',true);
  const mount=eye(f,base,1.1); mount.head.position.set(.31,.45,1.24);
  const wheel=gear(f,base,1.54,48,P.gold,true);wheel.position.set(.31,.45,1.18);
  const b=f.batch(base),r=rand(81);
  for(let i=0;i<9;i++) {
    const x=i*.54-2.32,z=r(-.95,.62),h=r(.72,2.39);
    b.box(x,.66+h/2,z,.47,h,.676,P.slate);
    for(let j=0;j<7;j++)
      b.box(x,.77+j*.124,z+.342,.28,.042,.024,j%3?P.gold:P.fire,'lit');
    b.put(f.cylinder(12,.76),'metal',P.bronze,x,.74+h,z,.192,r(1.05,3.52),.192);
    b.put(f.cylinder(12),'metal',P.black,x,1.354+h,z,.201,.15,.201);
    if (i%2===0) b.rod(V(x,.6,z),V(x,2.98+h,z),.023,P.gold);
  }
  truss(b,V(-3,.44,1.44),V(3,.44,1.44),.41,18);
  for(let j=-2;j<=2;j++){
    b.box(j*.989,-.194,1.32,.69,.317,.311,P.rust);
    b.box(j*.989,-.194,1.49,.514,.105,.057,P.fire,'lit');
  }
  b.basis(-1.13,1.55,-.21,0,0,0,.32);pylon(b,12.1,1.61);b.reset();
  b.seal();
  const horns=seq(5,i=>{
    const h=horn(f,base,true);
    h.position.set(-.56+sin(i)*1.14,2.41+.24*i,.274);h.rotation.set(-.51+i*.16,-1.12+i*.58,0);
    return h;
  });
  const flag=pennant(f,base,1.46);flag.rotation.y=.02;flag.position.set(-1.1,4.76,-.29);
  const legs=seq(6,i=>{
    const root=group(ship);
    const upper=group(root),lower=group(root);
    for(const p of [upper,lower]){
      const a=f.batch(p);
      a.put(f.cylinder(12),'polish',P.steel,0,.5,0,.127,.98,.127);
      a.put(f.cylinder(12,.891),'metal',P.rust,0,.34,0,.211,.58,.211);
      for(let j=0;j<4;j++) a.put(f.cylinder(12),'metal',P.gold,0,.17+j*.129,0,.212-j*.005,.021,.212-j*.005);
      a.seal();
    }
    const joint=f.orb(root,0,0,0,.282,P.brass);
    const shoe=f.box(root,0,0,0,.869,.256,.48,P.coal,'metal',true);
    return {upper,lower,joint,shoe};
  });
  const floor=group(root), locals=group(root);
  const stage=street(f,floor);
  floor.scale.setScalar(1.88);
  const parade=seq(11,i=>actor(f,i%5));
  const place=ensemble(locals,parade.map(o=>o.root));
  shadow(f,root,0,0,9,6);
  return s=>{
    const {u,t,camera,phase,audio,kick,down,v,env,fx,still}=s;
    const y=2.92+.119*cos(phase*TAU*2)+.137*kick;
    base.position.y=y;
    base.rotation.z=.033*sin(phase*TAU);
    base.rotation.x=.076*cos(phase*TAU);
    wheel.rotation.z=-phase*.69;mount.update(s,.2*sin(1.8*t),-.11);
    for(const [i,o] of horns.entries())o.scale.setScalar(1.669+.39*audio.voice+.244*cos(PI*phase+i));
    for(let i=0;i<6;i++) {
      const {upper,lower,joint,shoe}=legs[i];
      const j=i%3-1, dir=i<3?1:-1;
      const q=fract(phase+i*.5+(j+1)/3), step=2*q-1,air=max(0,sin(PI*step));
      const hip=V(j*1.79,y,dir*1.062);
      const end=V(j*2.13+(step<0?.25-q:step*.5-.25-.098*sin(step*TAU))*3.04,.129+air*.853,dir*1.68);
      const m=knee(V(0,hip.y,hip.x),V(0,end.y,end.x),1.89,j===-1?-1:1);
      const mid=V(m.z,m.y,dir*1.75);
      for(const [obj,a,b] of [[upper,hip,mid],[lower,mid,end]]) {
        const vec=b.clone().sub(a);
        obj.position.copy(a);obj.scale.y=vec.length();
        obj.quaternion.setFromUnitVectors(up,vec.normalize());
      }
      joint.position.copy(mid);
      shoe.position.copy(end);
      shoe.rotation.z=air*(step-.57);
    }
    stage.deck.position.x=-t*3.04/1.2/1.88;
    stage.blocks.position.x=-t*.61;
    for(let i=0;i<parade.length;i++){
      const model=parade[i];
      model.root.position.set(i*2.17-10.3-.87*t,0,3.1);
      model.root.rotation.y=PI/2;model.root.scale.setScalar(.627);
      model.walk(phase*.99+.039*i,1,kick);
    }
    place();
    env.depth.value.set(10,.037);
    env.disk.value.set(.36,1);env.sunDirection.value.set(.12,.15,-1).normalize();
    if(!v) dolly(camera,s,[[8.1,1.32,9.7,.19,3,0],[4.3,2.89,10.24,0,3.16,0],
      [-2.56,4,10.9,.3,3.32,0],[-5.01,3,9.05,0,3.3,0]],.1*sin(t*.7),54-hit(s));
    else dolly(camera,s,[[-4.1,1.5,7.77,.41,3.67,.33],[.45,3.63,5.71,.18,3.61,1.114],
      [2.98,5.89,7.6,0,4.17,.964],[6.9,11.3,8.24,.1,3.27,0],[5.5,13.6,-2.84,0,4.99,0]],
      -.18+.44*u,57-hit(s));
  };
}
