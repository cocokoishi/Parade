import {T,P,V,group,rand,seq,PI,TAU,sin,cos,max,min,abs,pow,clamp,floor,fract,smooth,aim,dolly,mix,up,val} from './forge.js';
import {common,vertex} from './light.js';
import {ensemble} from './rig.js';
import {display} from './broadcast.js';

function tunnelArch(f,n,r,shade,lights) {
  const root=group(null), b=f.batch(root);
  const points=seq(n,i=>V(r*cos(TAU*i/n),r*sin(TAU*i/n),0));
  const z=V(0,0,-.516),up=V(0,0,.42);
  for(let i=0;i<n;i++){
    const a=points[i],c=points[(i+1)%n],theta=(i+.5)*TAU/n;
    const x=cos(theta),y=sin(theta);
    b.rod(a,c,.148,shade,'metal',8);
    b.rod(a.clone().add(z),c.clone().add(z),.051,P.gold,'lit');
    b.rod(a,c.clone().add(z),.058,P.steel);
    b.rod(a,a.clone().add(z),.086,P.brass);
    b.box(a.x,a.y,0,.46,.64,.591,i%2?P.coal:P.brass,'polish',TAU*i/n);
    b.box(a.x,a.y,.365,.196,.31,.071,i%2?P.gold:lights,'lit',TAU*i/n);
    const mid=a.clone().lerp(c,.5);
    b.box(mid.x-x*.011,mid.y-y*.011,.101,.102,a.distanceTo(c)*.71,.181,i%4?lights:P.gold,'neon',theta);
  }
  b.seal();
  return root;
}
export function passage(f,root) {
  // Build stable Frenet frames along a real centreline, then move the dolly,
  // tunnel ribs and pendant lanterns along that same path.
  const arches=seq(18,i=>tunnelArch(f,i%4===0?6:12,i%4===0?4.81:5.33,
    i%2?P.slate:P.bronze,i%3===1?P.fire:P.cyan));
  const set=group(root);
  const update=ensemble(set,arches);
  const cords=seq(24,i=>{
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(new Float32Array(18*3),3));
    const l=new T.Line(g,new T.LineBasicMaterial({color:[0xffab38,0xff4422,0x40e5fa][i%3]}));
    l.frustumCulled=false;
    set.add(l);return l;
  });
  const lights=seq(28,i=>{
    const lamp=group(null);
    const b=f.batch(lamp);
    const tone=i%3===2?P.red:P.gold;
    b.put(f.bead,'lit',tone,0,0,0,.279,.397,.267);
    for(const k of [-1,1]){
      b.put(f.cylinder(10),'metal',P.coal,0,.353*k,0,.189,.101,.181);
      b.box(0,.57*k,0,.031,.41,.03,P.gold);
    }
    b.put(f.bead,'polish',P.black,0,0,.25,.137,.137,.07);
    b.bead(.036,.042,.302,.038,P.white,'lit');
    b.seal();return lamp;
  });
  const suspend=ensemble(set,lights);
  const axis=V(0,0,1);
  const position=(d,bend)=>V(
    (4.79*sin(.09*d)+2.028*cos(.183*d))*bend,
    (3.13*cos(.097*d)+1.741*sin(.135*d))*bend,-d);
  const at=(path,d,bend,roll)=>{
    const p=position(d,bend),q=position(d+1,bend);
    path.position.copy(p);
    path.quaternion.setFromUnitVectors(axis,p.sub(q).normalize());
    path.rotateZ(roll);
  };
  return s=>{
    const {camera,t,clock,v,env,fx,audio,beat,kick,hit,u,still}=s;
    const bend=still?.27:v===1?1.27:.751;
    const depth=still?6+t*1.2:(v===1?16.8:12)*t;
    const step=3.6;
    const shift=floor(depth/step)-1;
    const dir=v===1?1:-1;
    const twist=v===0?.053:.117;
    for(let i=0;i<18;i++){
      const j=shift+i, id=j+72, o=arches[id%arches.length];
      const d=j*step;
      const phase=dir*(.22*t+twist*j);
      at(o,d,bend,phase);
      const e=s.sample(i*.041);
      const r=still?1:1-.045*e.low-.071*e.kick;
      o.scale.setScalar(r);
      for(let n=0;n<cords.length;n++) {
        const cord=cords[n];
        const a=n*TAU/cords.length;
        const k=4.89+(n%2===0?.36:.69);
        const p=V(k*cos(a),k*sin(a),0).applyQuaternion(o.quaternion).add(o.position);
        cord.geometry.attributes.position.setXYZ(i,p.x,p.y,p.z);
      }
    }
    cords.forEach(l=>{l.geometry.attributes.position.needsUpdate=true;});
    for(let i=0;i<lights.length;i++){
      const j=floor(depth/3.63)-1+i, lamp=lights[(j+84)%lights.length];
      const d=j*3.63, a=t*.49+j*1.39;
      at(lamp,d,bend,0);
      lamp.position.add(V(3.31*cos(a),3.31*sin(a),0).applyQuaternion(lamp.quaternion));
      lamp.scale.setScalar(1.03+.52*s.sample(.025*i).air);
    }
    update();suspend();
    const here=position(depth,bend), there=position(depth+8.1,bend);
    const driftAngle=t*.87;
    here.x+=sin(driftAngle)*.749;here.y+=cos(driftAngle)*.512;
    const roll=still?0:v===0?.33*sin(t*.641):dir*(u*TAU*.981+.15*sin(t*1.42));
    aim(camera,here.x,here.y,here.z,there.x,there.y,there.z,roll,69+kick*4.+6*sin(t*.49));
    env.depth.value.set(5,.067);env.disk.value.set(.1,.366);
    fx.fringe+=hit*.606;fx.dust=0;fx.bloom=.7+.211*audio.presence;
  };
}
