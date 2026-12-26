import {T,PI,TAU,sin,cos,V,C,U,group,pose,skin,rng,seq,mix,smooth,lens,mat,axis} from '../craft.js';
import {mood,lamp} from '../atmosphere.js';
import {weather,halo,mist} from '../weather.js';
import {glove} from '../traveller.js';
import {district,cable} from '../architecture.js';
import {lantern} from '../relic.js';

export function wick(f,root){
  const prop=lantern(f,root,{detail:true,inhabitant:true,drops:true});
  const quay=f.batch(root);
  const r=rng(3607);
  for(let i=-16;i<=16;i++){
    const x=i*.192;
    quay.box(x,-.03+r(-.002,.002),0,.189,.06,2.6,r.pick([0x42352e,0x52423c,0x443933]),'wet');
    for(const j of [-1,1])quay.dot(x+r(-.06,.06),.001,j*.84,.006,0x635c56,'iron',.29);
  }
  const guard=glove(f,root);
  const arm=f.mesh(root,f.cylinder(32,1.56),0x9d140d,'cloth');
  const sleeve=f.mesh(root,f.cylinder(32,1.12),0x731714,'cloth');
  const coat=f.mesh(root,f.cylinder(42,.55),0x9e140e,'cloth',-.677,1.12,-.127,.292,1.21,.311);
  for(const z of [-.052,-.343]){
    f.drum(root,-.599,.409,z,.084,.811,0x35272a,'leather');
    f.block(root,-.527,.07,z,.29,.133,.135,0x241a1c,'leather',true);
  }
  district(f,root,seq(26,i=>[r(-10,10),r(1.42,8.32),r(-17,-7),r(1.21,3.31),r(1.32,2.39)]),
    {windowSize:.14,light:.38,detail:2});
  for(let i=0;i<7;i++)cable(f,root,[-3,1.61+i*.11,-2.49],[3,.73+i*.1,-2.56],.51+.13*sin(i),.006);
  for(let i=0;i<21;i++){
    const x=r(-2.1,2.1),k=r(.019,.08);
    quay.rod([x,-1,-1.39],[x,r(.13,2.9),-1.4],k,0x40322f,'rust');
  }
  for(let i=0;i<231;i++){
    const x=r(-.85,.85),z=r(-.84,.84);
    quay.dot(x,.00042,z,r(.00039,.0038),0x606c6f,'glaze',.43);
  }
  quay.seal();
  f.cord(root,seq(19,i=>[.43*cos(.43*i)-.38,.026+.023*i/18,-.53+.34*sin(.43*i)]),.018,0x635034,'rope');
  weather(f,root,'rain',{range:3.2,count:970,opacity:.274,speed:-3.8,wind:.41});
  return s=>{
    mood(s,'rain',{sun:[-.77,.47,-.61],density:.079,veil:.16,shadow:[0,.22,0,.67],ambient:.25,ev:1.19,rays:0,bloom:.236});
    s.camera.near=.006;
    const onset=s.eventsAt(0).accent.nextTime;
    const spark=onset<3?onset:1.5324;
    const t=s.t,ignite=smooth(spark-.013,spark+.078,t);
    const pluck=s.rhythm.accent.hit*(s.still?.18:1);
    const lit=.04+ignite*(.46+.29*s.audio.voice+.31*pluck);
    const lift=smooth(5.69,8.23,t);
    prop.root.position.set(.06*lift,.003+lift*.706,-.04*lift);
    prop.root.rotation.z=lift*.093*sin(t*3.32);
    prop.handle.rotation.x=.39*(1-smooth(4.91,5.77,t));
    const wrist=V(0,.489,0).applyEuler(prop.root.rotation).add(prop.root.position);
    const pickup=1-smooth(5.02,5.81,t);
    wrist.x-=.326*pickup;
    wrist.y+=.647*pickup;
    guard.position.copy(wrist);
    guard.rotation.z=.54;
    const end=V(-.5,1.094+.458*lift,-.062);
    axis(arm,wrist,end,.081);
    axis(sleeve,wrist.clone().lerp(end,.096),wrist.clone().lerp(end,.187),.089);
    coat.rotation.z=-.19*(1-lift);
    guard.visible=arm.visible=sleeve.visible=t>=5.13;
    prop.burn(t,lit);prop.illuminate(s,0,1,(.026+.016*pluck)*lit);
    lamp(s,1,[.48,.49,-.34],0x9addff,.14,.012);
    lamp(s,2,[-.85,.21,.23],0xff7e26,.053,.052);
    s.fx.fade=.006+.994*smooth(.14,1.68,t);
    s.fx.contrast=1.076;
    if(s.shot==='kindle'){
      lens(s,31,[
        [-.112,.142,.157,-.017,.111,.006,.092],
        [-.065,.121,.183,.004,.146,.002,.04],
        [.039,.159,.268,-.012,.156,-.012,0]
      ],.013,mix(.192,.273,smooth(.36,.99,s.u)));
    }else{
      lens(s,34,[
        [.33,.157,.711,-.082,.232,0,.021],
        [.48,.276,.96,-.081,.51,0,0],
        [-.18,.39,.895,.021,.96,0,-.061]
      ],.012);
    }
  };
}

import {traveller} from '../traveller.js';
import {sea} from '../tides.js';
import {whale} from '../leviathan.js';
import {aerial,handrail,skyline,spotlight} from '../architecture.js';
import {chain,birds,linkShape} from '../props.js';
export function rooftop(f,root) {
  const deck=group(root),b=f.batch(deck),r=rng(16762);
  b.box(1.08,-3.44,3.19,4.64,6.73,8.52,0x55524d,'stone');
  for(let j=0;j<24;j++){
    const z=6.88-j*.363,w=r(4.42,4.89);
    b.box(1.08,-.068,z,w,.122,.361,r.pick([0x524a41,0x625649,0x3a322b]),'wet',0,r(-.009,.009));
    for(let d of [-1,1])b.dot(1.08+d*2.06,.0,z,.022,mat.iron,'iron',.34);
  }
  for(let i=0;i<167;i++){
    const x=r(-1.23,3.51),z=r(-1.47,3.89);
    if(Math.abs(x-1.19)<1.28&&z>-.48)continue;
    b.put(f.cylinder(6,.53),r.pick([0x676257,0x5b4c41,0x35302c]),'wet',x,.008,z,.083,r(.008,.084),r(.032,.13),r(-.16,.17),r(-2,2),r(-.18,.18));
  }
  b.box(1.08,-.311,-1.53,5.04,.36,.23,0x635844,'rust');
  for(const d of [-1,1]){
    const x=1.08+d*2.37;
    b.box(x,-.119,3.19,.127,.214,9.32,mat.iron,'paint');
    for(let i=0;i<7;i++){
      const z=i*1.32-.85;
      b.put(f.cylinder(14),mat.rust,'paint',x,.133,z,.075,.27,.075);
      b.put(f.cylinder(18),mat.iron,'metal',x,.275,z,.107,.044,.107);
      if(i<3)cable(f,deck,[x,.252,z],[x,.252,z+1.32],.143,.023);
    }
    handrail(f,deck,[x,0,3.14],[x,0,6.82],{steps:5});
  }
  b.seal();
  const antenna=f.batch(deck);
  aerial(antenna,-2.66,0,1.41,8.33,r,0x443631,false);
  antenna.seal();
  for(let i=0;i<3;i++){
    cable(f,deck,[-2.66,5.72+i*.54,1.41],[-12,1.33,-3],1.74+i*.17,.018);
    cable(f,deck,[-2.66,5.72+i*.54,1.41],[-4,3.+i*.21,-24],3.33+i*.156,.024);
  }
  f.rod(deck,[-4,-2,-24],[-4,3.66,-24],.089,mat.iron);
  const tide=sea(f,root,{y:-1.36,wave:.21,ripple:.89,rain:1,color:0x154456});
  const keeper=traveller(f,root);
  const animal=whale(f,root,{bridle:true});
  pose(animal.root,19.36,18.55,-74,2.89,2.89,2.89,-.023,PI+.341,.041);
  const docks=[[-24,6,-33,9,10,2],[-37,23,-49,13,17,3],[49,5,-49,9,8,2],
    [55,8,-47,8,9,2],[28,0,-43,8,9,2],[19,4,-58,10,11,1],[-17,4,-53,6,6,1],
    [-10,2,-23,4,6,2],[-18,7,-23,8,7,2],[10,-.4,-39,7,7,2],[0,2,-40,5,6,2]];
  district(f,root,docks,{windowSize:.33,light:.121});
  skyline(f,root,{w:363,h:27,count:39,z:-117,rows:2,light:.12,size:.71});
  const industry=f.batch(root);
  for(let i=0;i<19;i++){
    const x=r(-89,97),z=r(-95,-27);
    if(x>0&&x<37)continue;
    const h=r(4,14);
    aerial(industry,x,-1.7,z,h,r);
  }
  for(const [x,y,z] of [[-12,5,-32],[35,6,-47],[7,2.63,-47]]){
    industry.box(x,y/2-2,z,3.88,y+4,3.59,0x5d5249,'paint');
    for(const d of [-1,1])industry.box(x+.81*d,y+.31,z,.49,1.846,1.41,mat.rust,'rust');
  }
  industry.seal();
  const chain1=chain(f,root,33,1.1),chain2=chain(f,root,30,1.15),chain3=chain(f,root,24,1.27);
  const flock=birds(f,root,43,0x242329);
  mist(f,root,seq(23,()=>[r(-77,80),r(-.71,6.12),r(-86,-26),r(19,54),r(4,9)]),0x667d87,.32);
  mist(f,root,seq(14,()=>[r(-74,104),r(22,33),r(-143,-83),r(43,116),r(7,18)]),0x8ba8c2,.27);
  weather(f,root,'rain',{range:19,count:1670,wind:2.47,opacity:.154});
  return s=>{
    const {poster,t}=s;
    const night=s.shot==='island'&&!poster;
    const dx=poster?.dx||0,dy=poster?.dy||0;
    mood(s,night?'gale':(poster?'storm':'gale'),{sun:[.48,.33,-1],sunlight:night?3.3:4.7,shadow:[1,.91,.55,4.1],
      density:night?.015:.00263,veil:night?.59:.45,lapse:.016,disc:.031,rotation:-.062,ev:.92,bloom:.186,rays:.034});
    const d=night?smooth(.0,1.,s.u):1;
    keeper.root.position.set(1.236+.29*(1-d),.009,.14+3.26*(1-d));
    keeper.root.rotation.y=PI-.24-.27*smooth(3,6,t);
    keeper.move(t,s.beat*.5,{stride:night?.925*sin(PI*s.u):0,wind:1.28,raise:.27+d*.113,look:-.164,nod:-.203});
    const glint=poster?0:s.rhythm.accent.hit*(s.still?.12:1);
    keeper.light.illuminate(s,0,1,.233+.19*glint);
    lamp(s,1,[.29,1.62,1.208],0xff9153,.263,.69);
    // Leave the left of the landscape proscenium for the lettering. In
    // portrait, stack the two silhouettes above one another and lift the sky.
    const tall=poster&&s.camera.aspect<1.03;
    animal.root.position.x=poster?(tall?15.46:26.09):19.36;
    animal.root.position.y=(tall?25.85:18.66)+.72*sin(t*.507);
    animal.root.rotation.z=.038+.018*sin(.8*t);
    animal.swim(t*.67,.64);
    const at=(x,y,z)=>animal.root.localToWorld(V(x,y,z)).toArray();
    chain1.stretch(at(3.83,-.22,-2.55),[-12,5,-32],4.07,t,.42);
    chain2.stretch(at(-2.03,-.22,-2.49),[35,6,-47],3.19,t,.36);
    chain3.stretch(at(3.83,-.22,2.62),[7,2.63,-47],1.36,t,.21);
    flock(t,8.5,19.1,-36,22,3.24,5.47,.89,.138);
    tide(s);
    s.fx.contrast=1.128;
    if(!night){
      const u=f.u;
      u.cloudBase.value.setHex(0x11182a);u.cloudLight.value.setHex(0x92a6b3);
      u.lowerSky.value.setHex(0xffcd9f);u.upperSky.value.setHex(0x102335);
      u.sunLux.value.setHex(0xffd393).multiplyScalar(4.55);
      u.skyLux.value.setHex(0xb4dbff).multiplyScalar(.48);
      u.groundLux.value.setHex(0x1b2531);
      u.fogLight.value.setHex(0x48606a).multiplyScalar(.37);
      s.fx.warm=-.076;
    }
    if(poster){
      if(tall) lens(s,39.5,[[1.39+dx*.25,.927+dy*.13,5.19,1.31,.995,.1]],.0008);
      else lens(s,39.5,[[-.22+dx*.38,1.01+dy*.16,7.71,-.025,2.073,0]],.0008);
    }else if(night)lens(s,48,[
      [1.45,5.18,3.66,1.45,.034,3.3,-.32],
      [-1.73,9.42,4.36,1.51,0,1.06,-.017],
      [-6.7,15.1,3.27,1.83,-.343,-1.97,.55]
    ],.001);
    else lens(s,40,[
      [-.241,.484,3.79,.878,1.38,-.16,-.164],
      [.14,.92,6.13,.794,2.106,0,.023],
      [1.86,1.89,8.93,3.02,2.84,-.2,.03]
    ],.0017);
  };
}
export function hawser(f,root){
  const iron=chain(f,root,15,1,0x695140,true);
  spotlight(f,root,-2.1,1.5,-3.13,.21,0xff4b11);
  const pulleys=f.batch(root);
  for(let i=0;i<14;i++){
    const a=TAU*i/14;
    pulleys.box(-4+cos(a)*2.51,1.3+sin(a)*2.51,-.4,.67,.98,1,mat.iron,'rust',0,0,a);
  }
  pulleys.seal();
  f.drum(root,-4,1.3,-.4,2.48,1.42,mat.rust,'rust',61).rotation.x=PI/2;
  for(let j=0;j<6;j++)f.block(root,1,-.61-j*.181,-4,21,.16,.24,mat.iron,'metal');
  weather(f,root,'rain',{range:11,count:1580,wind:6.1,opacity:.37});
  return s=>{
    mood(s,'rain',{sun:[.72,.05,-.375],ev:.98,shadow:[0,0,0,5]});
    const pull=smooth(.29,.91,s.u);
    const snap=s.rhythm.accent.hit*(s.still?.13:1);
    iron.stretch([-5,1.74,-.4],[7,3.45,-1.34],2.61-1.894*pull-.18*snap,s.t*3,.18);
    lamp(s,0,[-1,.3,1.04],0xff661d,4.78,.18);
    lamp(s,1,[1.7,3.9,-2.1],0x8adaff,17+11*snap,.35);
    lens(s,34,[[.19,.093,2.88,-.635,.291,-.62,.21],
      [1.41,.56,1.76,-.591,1.82,-.78,-.25]],.008);
  };
}
