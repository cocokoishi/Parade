import assert from 'node:assert/strict';
import {T,V,Studio} from '../cinema/craft.js';
import {shared} from '../cinema/atmosphere.js';
import {traveller} from '../cinema/traveller.js';

// Measure the actual cloth geometry against the two links in each leg.
// Include the close pass by the whale, standing, swimming and the bridge run.
const f=new Studio(shared(false));
const actor=traveller(f,new T.Scene());
const coat=actor.body.children.find(o=>o.material?.fragmentShader.includes('float hem='));
const pos=coat.geometry.getAttribute('position');
const point=V(),nearest=V(),triangle=new T.Triangle();
let bad;
let minimum=Infinity,kneeGap=Infinity,poses=0;
function check(time,phase,options) {
  actor.move(time,phase,options);
  const legs=actor.limbs.map(leg=>{
    const hip=V(leg.d*.116,actor.body.position.y,0);
    const knee=leg.knee.position;
    return [new T.Line3(hip,knee),new T.Line3(knee,leg.boot.position)];
  });
  function measure(p){
    if(p.y>actor.body.position.y+.01)return;
    for (const [thigh,shin] of legs) {
      const upper=thigh.closestPointToPoint(p,true,nearest).distanceTo(p)-.084;
      const lower=shin.closestPointToPoint(p,true,nearest).distanceTo(p)-.074;
      if (Math.min(upper,lower)<minimum) bad={time,phase,options,upper,lower,p:p.toArray(),knee:thigh.end.toArray(),ankle:shin.end.toArray()};
      minimum=Math.min(minimum,upper,lower);
      kneeGap=Math.min(kneeGap,p.distanceTo(thigh.end)-.076);
    }
  }
  for(let j=0;j<pos.count;j++){
    point.fromBufferAttribute(pos,j).applyMatrix4(actor.body.matrix);
    measure(point);
  }
  const idx=coat.geometry.index;
  for(let j=0;j<idx.count;j+=3) {
    triangle.a.fromBufferAttribute(pos,idx.getX(j));
    triangle.b.fromBufferAttribute(pos,idx.getX(j+1));
    triangle.c.fromBufferAttribute(pos,idx.getX(j+2));
    measure(triangle.getMidpoint(point).applyMatrix4(actor.body.matrix));
  }
  poses++;
}
check(3.38,3.38*.11,{stride:.21,wind:1.113,raise:.44,arms:.69,look:-.39});
for(const stride of [0,.21,.318,.75,1]){
  for(let j=0;j<20;j++){
    check(j*.318,j/20,{stride,wind:.5+1.15*(j%4)/3,lean:.18*stride});
  }
}
console.log(poses,'poses, minimum knee clearance',Math.round(kneeGap*1000),'mm, leg clearance',Math.round(minimum*1000),'mm');
if(minimum<0)console.log(bad);
assert(kneeGap>0 && minimum>0,'Legs crossed the outside of the coat');
