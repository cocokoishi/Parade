// Exercise the actual concert geometry without a renderer, sound file or DOM.
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {Studio,T,V} from '../cinema/craft.js';
import {shared} from '../cinema/atmosphere.js';
import {drum} from '../cinema/acts/percussion.js';
import {readStrikes} from '../cinema/rhythm.js';
import {cuts,shotAt} from '../cinema/score.js';

const f=new Studio(shared(false));
const scene=new T.Scene();
const camera=new T.PerspectiveCamera(39,16/9,.052,2400);
const play=drum(f,scene);
const mesh=name=>scene.getObjectByName(name);
const bands=['low','mid','high','extra'];
const near=(a,b,label)=>assert.ok(Math.abs(a-b)<1e-6,`${label}: ${a} != ${b}`);

// Deliberately irregular hits, a double and a long rest. Sending the same
// window at any frame must produce the same pose, including on a seek.
const notes={
  low:[[.417,.95],[1.782,.47],[1.963,.65]],
  mid:[[.821,.65],[1.138,.93],[1.235,.46]],
  high:[[.649,.81],[.765,.62],[.981,.29],[1.512,.89],[2.237,1]],
  extra:[[.547,.89],[.698,.67],[.914,.52],[1.054,.43]]
};
function windowAt(notes,t){
  const index=notes.findLastIndex(note=>note[0]<=t);
  const [time,strength]=notes[index]??[-Infinity,0];
  const [nextTime,nextStrength]=notes[index+1]??[Infinity,0];
  return {time,strength,age:t-time,due:nextTime-t,nextTime,nextStrength,index};
}
function frame(t,{still=false,shot='mallet',u=.4,score=notes}={}){
  const rhythm=Object.fromEntries(bands.map(k=>[k,windowAt(score[k],t)]));
  const s={f,camera,fx:{},seconds:t,shot,u,still,rhythm,height:1080,width:1920};
  play(s);
  scene.updateMatrixWorld(true);
  assert.equal(s.impact,scene.userData.impact);
  return s.impact;
}

// Transform the vertices, not a bounding sphere or theoretical endpoint.
function extremum(object,space,direction){
  const transform=space.matrixWorld.clone().invert().multiply(object.matrixWorld);
  const p=object.geometry.attributes.position;
  const v=V(),best=V(0,-direction*Infinity,0);
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).applyMatrix4(transform);
    if(direction*v.y>direction*best.y)best.copy(v);
  }
  return best;
}
function actualGap(kind){
  if(kind==='high'){
    const top=mesh('high-top'),bottom=mesh('high-bottom'),frame=top.parent;
    return (extremum(top,frame,-1).y-extremum(bottom,frame,1).y)*frame.getWorldScale(V()).y;
  }
  if(kind==='extra'){
    const bar=mesh('extra-bar'),cap=mesh('extra-mallet'),frame=bar.parent.parent;
    return (extremum(bar,frame,-1).y-extremum(cap,frame,1).y)*frame.getWorldScale(V()).y;
  }
  const cap=mesh(kind+'-mallet'),head=mesh(kind+'-head');
  const point=extremum(cap,head,-1);
  const field=head.geometry.attributes.position;
  if(field.getY(0)<0)assert.ok(Math.hypot(point.x,point.z)<.04,'striker inside the flat contact patch');
  return (point.y-field.getY(0))*head.getWorldScale(V()).y;
}
for(const kind of bands){
  const track=notes[kind];
  for(const [i,[at,strength]] of track.entries()){
    for(const dt of [-.021,-.001,0,.008,.054]){
      const state=frame(at+dt)[kind];
      const touching=dt===0||dt===.008;
      const gap=actualGap(kind);
      near(gap,state.gap,kind+' physical gap');
      assert.equal(state.contact,touching);
      if(!touching){
        assert.ok(gap>.001,`${kind} must clear the instrument at ${dt}`);
        continue;
      }
      near(gap,0,kind+' point of contact');
      assert.equal(state.index,i);
      assert.equal(state.time,at);
      assert.equal(state.strength,strength);
      if(dt>0)assert.ok(state.compression>0);
      if(kind==='low'||kind==='mid'){
        const head=mesh(kind+'-head'),skin=head.geometry.attributes.position;
        near(-skin.getY(0)*head.getWorldScale(V()).y,state.compression,'membrane deflection');
        near(skin.getY(skin.count-1),0,'fixed rim');
      }
    }
    const quiet=frame(at,{still:true});
    near(actualGap(kind),0,'reduced motion contact');
    for(const other of bands)assert.equal(quiet[other].contact,kind===other);
  }
}
for(const kind of bands){
  const first=notes[kind][0][0];
  const rest=frame(-1)[kind].gap;
  const lead=kind==='extra'?.039:.085;
  // The synthetic cymbal double is only 116 ms apart. Its rebound meets
  // the next approach earlier than the two heavy drum arms.
  const rebound={low:.104,mid:.104,high:.078,extra:.084}[kind];
  assert.ok(frame(first-lead)[kind].gap>rest,kind+' prepares');
  assert.ok(frame(first+rebound)[kind].gap>rest,kind+' rebounds');
  near(frame(30.387)[kind].gap,rest,kind+' falls still in silence');
  near(frame(31.012)[kind].gap,rest,kind+' stays still in silence');
}
const pose=()=>{
  const geo=name=>mesh(name).geometry.attributes.position;
  return [mesh('low-arm').rotation.z,mesh('mid-arm').rotation.z,mesh('high-top').position.y,
    geo('low-head').getY(1359),geo('low-grains').getY(31)];
};
frame(.485);
const expected=pose();
assert.notEqual(expected[3],0,'the wave travels through the skin');
frame(20);
assert.notDeepEqual(pose(),expected);
frame(.485);
assert.deepEqual(pose(),expected,'deterministic seek');

// The focal attack must be in shot and unobscured by the moving machinery.
const ray=new T.Raycaster();
for(const [shot,u,kind,lead=0] of [['tutti',.2,'low'],['mallet',.05,'low',.125],
    ['mallet',.086,'low'],['mallet',.25,'mid'],['mallet',.12,'extra'],
    ['answer',.252,'mid'],['answer',.759,'low'],['brass',.43,'high']]){
  frame(notes[kind][0][0]-lead,{shot,u});
  const obj=mesh(kind==='high'?'high-top':kind+'-mallet');
  const centre=obj.getWorldPosition(V());
  const ndc=V(),vertices=obj.geometry.attributes.position;
  for(let i=0;i<vertices.count;i++){
    ndc.fromBufferAttribute(vertices,i).applyMatrix4(obj.matrixWorld).project(camera);
    assert.ok(Math.abs(ndc.x)<.98&&Math.abs(ndc.y)<.98&&ndc.z>0&&ndc.z<1,shot+' framing');
  }
  ray.set(camera.position,centre.clone().sub(camera.position).normalize());
  ray.far=centre.distanceTo(camera.position);
  const front=ray.intersectObject(scene,true).find(h=>h.object.isMesh&&!h.object.material.transparent);
  assert.ok(front&&(front.object===obj||obj.getObjectById(front.object.id)),shot+' clear sightline');
}
console.log('Percussion geometry, contact, windup, rebound, seek and camera checks passed.');

// The standalone build carries no recording. When the private measurements
// are available, test every actual strike against the visible mesh as well.
const local=new URL('../local/response.js',import.meta.url);
if(existsSync(local)){
  const line=readFileSync(local,'utf8').split('\n').find(l=>l.startsWith('window.PARADE_HITS='));
  assert(line,'Regenerate the private measurements with node tools/prepare-sync.mjs');
  const events=JSON.parse(line.slice(line.indexOf('=')+1,-1));
  const totals={};
  let maximum=0;
  for(const kind of bands){
    totals[kind]=0;
    for(const {time} of events[kind]){
      const i=shotAt(time),[start,name,shot]=cuts[i];
      if(name!=='drum')continue;
      // Worst phase at 24 fps. If an onset follows a displayed frame by
      // a fraction of a millisecond, the next frame still sees contact.
      for(const dt of [0,.007,1/24]){
        const t=time+dt,u=(t-start)/(cuts[i+1][0]-start);
        const s={f,camera,fx:{},seconds:t,shot,u,still:false,rhythm:readStrikes(t,events),height:1080,width:1920};
        play(s);scene.updateMatrixWorld(true);
        assert(s.impact[kind].contact);
        const gap=Math.abs(actualGap(kind));
        maximum=Math.max(maximum,gap);
        assert(gap<1e-6,'Unseated '+kind+' at '+t);
        if(dt)continue;
        const object=mesh(kind==='high'?'high-top':kind+'-mallet');
        const point=object.getWorldPosition(V());
        const ndc=point.clone().project(camera);
        assert(Math.abs(ndc.x)<1&&Math.abs(ndc.y)<1&&Math.abs(ndc.z)<1,'Offscreen '+kind+' at '+time);
        ray.set(camera.position,point.clone().sub(camera.position).normalize());
        ray.far=point.distanceTo(camera.position);
        const front=ray.intersectObject(scene,true).find(h=>h.object.isMesh&&!h.object.material.transparent);
        assert(front&&(front.object===object||object.getObjectById(front.object.id)),'Occluded '+kind+' at '+t);
      }
      totals[kind]++;
    }
  }
  assert(Object.values(totals).every(n=>n>0));
  console.log('PASS measured onsets and line of sight',totals,'largest contact gap',maximum,'metres');
}
