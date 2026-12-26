import assert from 'node:assert/strict';
import {Studio,T,V} from '../cinema/craft.js';
import {shared} from '../cinema/atmosphere.js';
import {readStrikes} from '../cinema/rhythm.js';
import {cuts,shotAt} from '../cinema/score.js';
import {salt} from '../cinema/acts/rite.js';
import {bridge} from '../cinema/acts/breath.js';
import {shackle} from '../cinema/acts/unmooring.js';
import {conduct} from '../cinema/conduct.js';

const f=new Studio(shared(false)),camera=new T.PerspectiveCamera(39,16/9,.052,2400);
const notes=a=>a.map((time,i)=>({time,strength:.61+.12*(i%4)}));
// Shift the cues off the edit grid so a free-running animation cannot pass.
const steps=[147.973,148.608,149.147,149.761,150.366,150.992];
const snap=186.391,release=272.783;
const blows=[265.579,266.757,267.969,269.083,270.414,271.558];
const strikes={low:notes([...steps,185.229,185.764,snap,...blows,275.157]),
  mid:notes([148.225,149.467,270.914]),high:notes([187.56,272.39,release]),extra:[],accent:[]};
const eventsAt=t=>readStrikes(t,strikes);
function stage(make,name){
  const root=new T.Group(),play=make(f,root);
  const start=cuts.find(c=>c[1]===name)[0];
  const frame=(seconds,still=false)=>{
    const i=shotAt(seconds),[a,scene,shot]=cuts[i],u=(seconds-a)/(cuts[i+1][0]-a);
    assert.equal(scene,name);
    const rhythm=eventsAt(seconds);
    const s={f,camera,seconds,eventsAt,rhythm,beat:rhythm.beat,still,shot,u,fx:{},start,
      t:seconds-start,hit:rhythm.accent.hit,kick:rhythm.low.hit,audio:{low:.32,voice:.37}};
    play(s);
    conduct(s,name);
    root.updateMatrixWorld(true);
    assert(camera.matrixWorld.elements.every(Number.isFinite));
    return s;
  };
  return {root,frame,get:n=>root.getObjectByName(n)};
}

const march=stage(salt,'salt');
const lead=march.get('lead-platform'),feet=[];
lead.traverse(o=>{if(o.name==='sole')feet.push(o);});
assert.equal(feet.length,6);
const floor=march.root.children.find(o=>o.geometry===f.shapes.get('salt-floor'));
assert(floor);
const ray=new T.Raycaster();
function contact(foot){
  const p=foot.localToWorld(V(0,-.5,0));
  ray.set(V(p.x,p.y+2,p.z),V(0,-1,0));
  return p.distanceTo(ray.intersectObject(floor,false)[0].point);
}
function points(t,still){
  march.frame(t,still);
  return feet.map(foot=>foot.getWorldPosition(V()));
}
for(const still of [false,true]){
  for(const at of steps.slice(0,-1)){
    const before=points(at-.045,still);
    const hit=points(at,still);
    const planted=feet.map((x,j)=>j).filter(i=>hit[i].y<before[i].y-.031);
    assert.equal(planted.length,3,'three feet touch down together');
    for(const i of planted)assert(contact(feet[i])<1e-6,'sole must reach the salt surface');
    const after=points(at+.217,still);
    for(const i of planted)assert(after[i].distanceTo(hit[i])<1e-6,'planted feet must not slide');
    assert.deepEqual(points(at,still),hit,'same foot positions after a jump');
  }
}
const deck=stage(bridge,'bridge');
for(const still of [false,true]){
  deck.frame(snap,still);
  const position=deck.get('keystone').position.clone();
  deck.frame(snap+.16,still);
  assert(deck.get('keystone').position.y<position.y-.12);
  deck.frame(snap-.01,still);
  assert.equal(deck.get('keystone').position.x,0,'deck is intact before the final impact');
  deck.frame(snap,still);
  assert.deepEqual(deck.get('keystone').position,position);
}
const lock=stage(shackle,'shackle');
for(const still of [false,true]){
  for(const [i,t] of blows.entries()){
    const pin=lock.get('retainer-'+i);
    lock.frame(t,still);
    assert.equal(pin.position.length(),0);
    lock.frame(t+.034,still);
    assert(pin.position.length()>.01);
    if(i<5)assert.equal(lock.get('retainer-'+(i+1)).position.length(),0);
  }
  const upper=lock.get('upper-forging'),lower=lock.get('lower-forging');
  lock.frame(release,still);
  assert.equal(upper.position.y-lower.position.y,0);
  lock.frame(release+.094,still);
  assert(upper.position.y-lower.position.y>.04);
  lock.frame(release,still);
  assert.equal(upper.position.y-lower.position.y,0);
}
console.log('PASS alternating footfalls without slipping, deck fracture, six retaining studs and release');
