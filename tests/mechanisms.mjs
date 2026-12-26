import assert from 'node:assert/strict';
import {T,V,Studio} from '../cinema/craft.js';
import {shared} from '../cinema/atmosphere.js';
import {cursor} from '../cinema/rhythm.js';
import {belfry} from '../cinema/acts/depths.js';
import {furnace,loom,circuit} from '../cinema/acts/tower.js';

// Deliberately irregular synthetic cues expose any dependence on a fixed BPM.
const tracks={
  low:[1.031,2.18,3.521,4.608,5.747,7.13],
  mid:[.699,1.625,2.852,4.116,5.083,6.42],
  high:[.49,1.346,1.891,2.47,2.708,3.112],
  accent:[.719,1.032,1.376,1.619,2.151,2.483]
};
const cues=Object.entries(tracks).map(([channel,times])=>[channel,
  times.map((time,i)=>({time,strength:.4+.2*(i%4)}))]);
const f=new Studio(shared(false));
const camera=new T.PerspectiveCamera(40,16/9,.052,2400);
const near=(value,target)=>assert(Math.abs(value-target)<1e-5,`${value} should equal ${target}`);
const bounds=o=>new T.Box3().setFromObject(o,true);
function scene(build,shot){
  const root=new T.Group(),frame=build(f,root);
  const at=(t,still=false,u=.43)=>{
    const rhythm=Object.fromEntries(cues.map(([channel,events])=>[channel,cursor(events,t)]));
    frame({f,camera,fx:{},rhythm,t,seconds:t,start:0,u,shot,still});
    root.updateMatrixWorld(true);
  };
  const get=name=>{const o=root.getObjectByName(name);assert(o,name);return o;};
  at(0);
  root.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite),o.name));
  return {root,at,get};
}
{
  const {at,get}=scene(belfry,'clapper');
  const face=get('bell-striker'),boss=get('bell-boss'),wake=get('bell-wake');
  const gap=()=>face.localToWorld(V(0,-.5,0)).z-boss.localToWorld(V(0,0,1)).z;
  for(const still of [false,true]){
    for(const t of [tracks.low[4],tracks.low[0]]){
      at(t-1/60,still);assert(gap()>.01);assert(!wake.visible);
      at(t,still);assert(wake.visible);
      near(face.localToWorld(V(0,-.5,0)).distanceTo(boss.localToWorld(V(0,0,1))),0);
      at(t+1/24,still);near(gap(),0);
      at(t+.096,still);assert(gap()>.1);assert(boss.parent.parent.rotation.x>0);
    }
  }
}
{
  const {at,get}=scene(furnace,'hammers');
  const distance=i=>bounds(get('forge-die-'+i)).min.y-bounds(get('forge-billet-'+i)).max.y;
  for(const still of [false,true]){
    for(const [bank,t] of [[0,tracks.low[3]],[1,tracks.mid[4]],[0,tracks.low[0]]]){
      at(t-1/60,still);assert(distance(bank)>.02);
      at(t,still);
      for(let i=0;i<7;i++){
        if(i%2===bank)near(distance(i),0);
        else assert(distance(i)>.3);
      }
      at(t+.018,still);near(distance(bank),0);
      at(t+1/24,still);near(distance(bank),0);
      at(t+.084,still);assert(distance(bank)>.1);
    }
  }
}
{
  const {at,get}=scene(loom,'shuttle');
  const cloth=get('loom-cloth'),reed=get('loom-reed'),shuttle=get('loom-shuttle');
  const gap=()=>bounds(cloth).min.z-bounds(reed).max.z;
  for(const still of [false,true]){
    for(let i=0;i<tracks.accent.length;i++){
      const t=tracks.accent[i],side=i%2?-1:1;
      at(t-.018,still);assert(gap()>.03);assert(Math.abs(shuttle.position.x)<9.1);
      at(t,still,i/(tracks.accent.length-1));
      near(gap(),0);
      const stop=get('shuttle-stop-'+side);
      near(side>0?bounds(stop).min.x:bounds(stop).max.x,side>0?bounds(shuttle).max.x:bounds(shuttle).min.x);
      const screen=stop.getWorldPosition(V()).project(camera);
      assert(Math.max(Math.abs(screen.x),Math.abs(screen.y))<1);
      at(t+1/24,still);near(gap(),0);
      at(t+.079,still);assert(gap()>.08);
    }
  }
  for(const aspect of [16/9,4/3,9/16]){
    camera.aspect=aspect;
    for(let i=0;i<=10;i++){
      at(tracks.accent[2],false,i/10);
      for(const side of [-1,1]){
        const screen=get('shuttle-stop-'+side).getWorldPosition(V()).project(camera);
        assert(Math.max(Math.abs(screen.x),Math.abs(screen.y))<1);
      }
    }
  }
  camera.aspect=16/9;
}
{
  const {root,at,get}=scene(circuit,'contact');
  const visible=channel=>root.children.some(o=>o.name.startsWith('arc-'+channel+'-')&&o.visible);
  for(const [track,t] of [['high',1.346],['mid',1.625],['low',2.18]]){
    at(t);
    for(const channel of ['high','mid','low'])assert.equal(visible(channel),channel===track);
  }
  for(const still of [false,true]){
    for(const d of [-1,1]){
      const blade=get('switch-blade-'+d),post=get('switch-post-'+d);
      const gap=()=>-.5-blade.worldToLocal(post.localToWorld(V(.5,.5,0))).y;
      const t=tracks.low[4];
      at(t-.03,still);assert(gap()>.01);
      at(t,still);near(gap(),0);
      at(t+1.6,still);near(gap(),0);
      at(0,still);assert(gap()>.1);
    }
  }
}
console.log('Bell, press banks, reed, shuttle, discharge and switch follow irregular cues in both motion modes.');
