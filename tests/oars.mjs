import assert from 'node:assert/strict';
import {T,V,Studio} from '../cinema/craft.js';
import {shared} from '../cinema/atmosphere.js';
import {cursor} from '../cinema/rhythm.js';
import {flotilla,beacons} from '../cinema/acts/market.js';

// Synthetic, off-grid attacks. All energy and timing inputs in this test are
// independent of the recording.
const notes=times=>times.map((time,i)=>({time,strength:.58+.12*(i%4)}));
const bass=notes([.108,1.275,2.543,3.658,4.962]);
const replies=notes([.693,1.936,3.102,4.273,5.51]);
const eventsAt=t=>({low:cursor(bass,t),mid:cursor(replies,t)});
const f=new Studio(shared(false)),camera=new T.PerspectiveCamera(40,16/9,.052,2400);
function scene(build){
  const root=new T.Group(),frame=build(f,root);
  const at=(t,still=false)=>{
    const shot=build===beacons?'relay':t<3.6?'oars':'confluence';
    const u=shot==='relay'?t/4.8:shot==='oars'?t/3.6:(t-3.6)/6;
    const s={f,camera,fx:{},start:0,seconds:t,t,u,shot,still,eventsAt,rhythm:eventsAt(t)};
    frame(s);root.updateMatrixWorld(true);
    return s;
  };
  return {at,get:name=>root.getObjectByName(name)};
}

// Deform the actual sea vertices using the ocean shader's displacement.
// Cast down through the indexed triangles rather than a horizontal plane.
function clearance(blade,s){
  const sea=s.water,geo=sea.geometry,pos=geo.attributes.position,index=geo.index;
  const n=Math.sqrt(pos.count),wave=sea.material.uniforms.sea.value;
  const a=s.seconds*wave.w*(s.still?.12:1);
  const vertex=i=>{
    const p=V().fromBufferAttribute(pos,index.getX(i)).applyMatrix4(sea.matrixWorld);
    const {x,z}=p;
    p.y+=wave.x*(Math.sin(x*.77+z*.43+a*1.21)*.56+Math.cos(z*.33-x*.48+a*.93)*.53+
      Math.sin(x*1.319+z*1.563-a*1.36)*.2+Math.sin(z*3.75-x*.48+a*2.1)*.11);
    return p;
  };
  const coords=blade.geometry.attributes.position;
  let gap=Infinity,point;
  for(let k=0;k<coords.count;k++){
    const p=V().fromBufferAttribute(coords,k).applyMatrix4(blade.matrixWorld);
    let i=0,j=0;
    while(pos.getX(i+1)<p.x)i++;
    while(pos.getZ((j+1)*n)>p.z)j++;
    const ray=new T.Ray(V(p.x,2,p.z),V(0,-1,0));
    const face=6*(i+j*(n-1));
    const cast=q=>ray.intersectTriangle(vertex(q),vertex(q+1),vertex(q+2),false,V());
    const hit=cast(face)||cast(face+3);
    if(p.y-hit.y<gap){gap=p.y-hit.y;point=p;}
  }
  return {gap,point};
}
{
  const {get,at}=scene(flotilla);
  const lead=get('lead-boat');
  const tip=(d,s)=>clearance(lead.getObjectByName('oar-blade-'+d),s);
  for(const still of [false,true]){
    for(const note of [bass[3],replies[3],bass[1],replies[0],bass[0],replies[2]]){
      const t=note.time,direction=bass.includes(note)?1:-1;
      const before=at(t-1/60,still);
      assert(direction*tip(1,before).gap>0,'Unexpected early crossing');
      const now=at(t,still);
      for(const d of [-1,1]){
        const {point,gap}=tip(d,now);
        assert(Math.abs(gap)<1e-5,'Blade missed the wavy surface');
        const spray=get('oar-splash-'+d);
        assert(spray.visible&&spray.getWorldPosition(V()).distanceTo(point)<1e-5);
        if(d===1){
          const p=point.project(camera);
          assert(Math.abs(p.x)<1&&Math.abs(p.y)<1,'Starboard stroke out of shot');
        }
      }
      const origin=get('oar-splash-1').getWorldPosition(V());
      const after=at(t+.112,still);
      assert(direction*tip(1,after).gap<-.04,'Missing drive or recovery');
      assert(get('oar-splash-1').getWorldPosition(V()).distanceTo(origin)<1e-5,'Splash followed the hull');
    }
  }
}
{
  const {at,get}=scene(beacons);
  const arm=get('semaphore-1'),stop=get('signal-stop-1'),lamp=get('signal-1');
  const gap=()=>new T.Box3().setFromObject(stop,true).min.y-arm.localToWorld(V(0,.5,0)).y;
  at(replies[0].time-.03);assert(!lamp.visible&&gap()>.01);
  at(replies[0].time);assert(lamp.visible&&Math.abs(gap())<1e-5);
  at(replies[3].time,true);assert(get('signal-20').visible);
  at(bass[0].time,true);assert(get('signal-0').visible&&!lamp.visible);
}
console.log('Both oars strike the displaced water mesh. Spray stays in world space and semaphores latch on cue.');
