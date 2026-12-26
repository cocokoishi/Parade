import {T,C,V,U,PI,TAU,max,min,sqrt,abs,exp,floor,sin,cos,mix,pow,fract,seq,group,pose,rng,skin,reshape,curve,profile,mat,smooth,axis,lens} from '../craft.js';
import {mood,lamp} from '../atmosphere.js';
import {weather,mist,halo,streamer} from '../weather.js';
import {cable,spotlight,aerial} from '../architecture.js';
import {traveller} from '../traveller.js';
import {birds,chain} from '../props.js';
import {saltland} from './rite.js';
import {whale} from '../leviathan.js';
import {lantern} from '../relic.js';
import {sea} from '../tides.js';

export function bridge(f,root){
  const r=rng(85166);
  saltland(f,root,263,true);
  const water=sea(f,root,{y:-21,wave:.447,color:0x0b3541});
  const arch=f.batch(root);
  const path=z=>z*z*.0058;
  const planks=[];
  for(let j=-91;j<=91;j++){
    const z=j*.441,w=r(2.08,2.319),shade=r.pick([0x845535,0x493421,0x845c3e,0x75533d]);
    if(abs(z)<6.88){
      const p=f.block(root,0,path(z)-.06,z,w,.116,.401,shade,'wood');
      if(j===-3)p.name='keystone';
      planks.push({p,z,delay:r(.0,.26),seed:r(-1.2,1.2)});
    }else arch.box(0,path(z)-.06,z,w,.116,.402,shade,'wood',-.01159*z);
    for(const d of [-1,1]) {
      const x=d*.912;
      if(abs(z)>6.88)arch.dot(x,path(z),z,.034,0x231c1b,'metal',.44);
      if(j%4===0&&abs(z)>2){
        arch.rod([x,path(z)-.212,z],[1.041*d,path(z)+1.19,z],.056,mat.hemp,'rope');
        arch.put(f.cylinder(9),0x6c3b23,'wood',1.046*d,path(z)+1.01,z,.082,.41,.082);
        if(j%12===0)arch.dot(1.047*d,1.317+path(z),z,.079,mat.amber,'neon');
      }
    }
  }
  for(const d of [-1,1]){
    for(const j of [-1,1]){
      const x=d*1.058;
      const pts=seq(19,i=>i*2.131+2.68);
      for(const y of [1.146,.56,-.226]){
        f.cord(root,pts.map(z=>[x,path(z)+y,j*z]),.047,mat.hemp,'rope',7,47);
      }
      arch.box(d*1.379,11.14,38*j,.621,9,.613,mat.rust,'paint');
      arch.box(d*6.66,-12.65,47.88*j,15,44,13.32,0x604331,'cliff');
      aerial(arch,d*5.82,9.21,46.11*j,12,r);
    }
  }
  arch.seal();
  const gap=seq(2,i=>chain(f,root,16,.09,mat.hemp));
  const actor=traveller(f,root);
  const clouds=mist(f,root,seq(47,()=>[r(-38,31),r(-18,-4),r(-45,45),r(14,50),r(6,16)]),0x9d8869,.42,.18);
  weather(f,root,'dust',{range:24,count:1431,wind:7.01,speed:-2.4});
  const sails=[];
  for(let i=0;i<8;i++){
    const z=-13+i*4.91;
    const flag=streamer(f,root,1.,1.09+path(z),z,2.89,.278,0xc6210a,i,.397);
    flag.flag.rotation.y=.32;
    sails.push(flag);
  }
  return s=>{
    const {t,shot,beat}=s;
    const x=.126*sin(5.12*t),z=19.13-2.109*t;
    const last=s.eventsAt(s.start+10.1).low;
    const snap=last.age<.79?last.time:s.start+9.6;
    const since=s.seconds-snap,plunge=max(0,since);
    const y=path(z)-4.63*plunge*plunge;
    const release=smooth(-.05,.73,since);
    gap.forEach((q,j)=>{
      const side=j?1.058:-1.058;
      q.mesh.visible=since<.21;
      q.stretch([side,1.177,-2.681],[side,1.177,2.681],.12+.43*smooth(-.9,0,since)+4.29*smooth(0,.21,since));
    });
    actor.root.position.set(x,y,z);
    actor.root.rotation.set(-.171*release,PI+.64*release,.61*release);
    actor.move(t,beat,{stride:1.008,wind:1.67,lean:.199,arms:release,raise:.14+.623*release});
    actor.light.illuminate(s,0,1,.346);
    sails.forEach(p=>p.blow(t,1.47));
    for(const {p,z,delay,seed} of planks){
      const delayFromFoot=p.name==='keystone'?0:abs(z+1.323)*.108+delay*.51;
      const age=max(0,since-delayFromFoot);
      const wave=s.rhythm.low.age-.052*abs(z+1.323);
      const flex=wave>0&&wave<.46?.109*sin(wave*27)*exp(-wave*7)*s.rhythm.low.strength:0;
      p.position.set(seed*age*1.73,path(z)-.067-age*age*4.84-.32*age-flex,z+age*seed*.52);
      p.rotation.set(-z*.0116+age*(1.78-.51*seed),age*seed*2.1,age*seed*1.68);
    }
    mood(s,'dusk',{sun:[-.362,.31,-1],density:.011,ev:.934,shadow:[x,y,z,8.2],rays:.163,veil:.521});
    water(s);
    if(shot==='precipice')lens(s,61,[[18,18.337,26,0,-.551,6,.341],
      [8,9.67,z+6.1,0,-1,z-5.14,.27],[.98,4.11,z+3.6,0,1,z-4.19,.029]],.0009);
    else if(shot==='run')lens(s,62,[[-.38,y+.27,z+2.71,.22,y+.48,z-.53,.082],
      [.16,y+.76,z+3,.27,1.16,z-.322,-.066],[-.183,y+1.661,z+2,0,.87,z-1.77,.246]],.003);
    else lens(s,53,[[1.436,3.541,z-1.374,0,1,z,-.327],[2.546,y+1.516,z+.748,0,y+.94,z,-1.26],
      [1.304,y+1.086,z+3.871,0,y+.854,z,-2.91]],.0042);
  };
}

function air(f,root){
  const b=f.batch(root),r=rng(22134);
  for(let i=0;i<377;i++){
    const x=r(-6,6),y=r(-7,7),z=r(-7,5);
    b.put(f.dot,0x92b1ce,'glass',x,y,z,r(.009,.082),r(.011,.061),r(.008,.069));
  }
  const bubbles=b.seal();
  weather(f,root,'dust',{tint:0x8ad8ff,count:861,wind:-.044,range:12,size:.017,opacity:.45});
  return t=>bubbles.forEach(o=>{o.position.y=t*.243;});
}
export function fall(f,root){
  const actor=traveller(f,root,{carry:false}),lost=lantern(f,root,{inhabitant:true});
  const bubbles=air(f,root);
  const r=rng(9476),strip=group(root);
  for(let i=0;i<32;i++){
    const z=r(-11,12),x=r(-8,8);
    const p=f.block(strip,x,r(1.8,5.92),z,2.37,.093,.34,0x5c3c20,'wood');
    p.rotation.set(r(-1,1),r(0,3),r(-3,3));
  }
  const ribbons=seq(6,i=>streamer(f,root,r(-4,3),r(-.87,3.73),r(-8,-4),r(1.71,4.12),.21,mat.red,i,0));
  const glow=halo(f,root,.712,10.01,-4.53,19.8,0x96eaff,.41);
  mist(f,root,seq(26,()=>[r(-12,9),r(5,12),r(-15,-6),r(5,13),r(5,8)]),0x39aec4,.363);
  return s=>{
    const {t,u,shot}=s;
    const h=-.14*t;
    mood(s,'deep',{density:.061,shadow:[0,0,0,3.12],sun:[.21,.94,-.14],ev:.93,rays:.39,bloom:.335});
    strip.rotation.y=.137*t;
    strip.position.y=.29*t;
    actor.root.position.set(-.42,h,.0);
    actor.root.rotation.set(.15+.411*sin(t*.61),.71*cos(t*.46),mix(-1.89,.671,smooth(.0,9.14,t)));
    actor.move(t,t*.27,{stride:.318,wind:1.67,reach:[.812,1.33,.117],arms:.92,nod:-.156});
    const hand=actor.limbs[1].hand.getWorldPosition(V());
    const fall=1-smooth(3.08,9.96,t);
    lost.root.position.copy(hand).add(V(.28+.62*fall,-.269-.91*fall,.008));
    const reach=lost.root.position.clone().sub(hand).normalize().applyQuaternion(actor.root.quaternion.clone().invert());
    actor.limbs[1].hand.quaternion.setFromUnitVectors(V(0,-1,0),reach);
    lost.root.rotation.set(.279*cos(t),-1.06*t,.71+.74*sin(t*.732));
    const chime=s.rhythm.high.hit*(s.still?.15:1);
    const flicker=s.rhythm.extra.hit*(s.still?.15:1);
    lost.burn(t,.529+.38*chime);lost.illuminate(s,0,1,.296+.217*chime);
    lamp(s,1,[.38,2.86,-1.27],0x4ebcff,8+4.34*flicker,.394);
    lamp(s,2,[.74,.92,1.36],0xff8346,.461,.294);
    ribbons.forEach(({flag,blow},i)=>{flag.rotation.z=t*.54+i;blow(t*.224,.9);});
    bubbles(t);
    if(shot==='inversion')lens(s,45,[[.01,-3.561,3.71,.144,.152,0,2.11],[1.159,-2.87,4.667,.031,.07,0,1.134],
      [-.447,-1.117,3.673,-.113,-.18,.12,.036]],.0051);
    else lens(s,42,[[hand.x+1.339,hand.y+.112,hand.z+1.61,hand.x+.11,hand.y-.31,hand.z,.07],
      [hand.x+.251,hand.y+.23,hand.z+1.18,hand.x+.19,hand.y-.091,hand.z,.299],
      [hand.x-.278,hand.y-.172,hand.z+.934,hand.x+.167,hand.y-.013,hand.z,.13]],.021);
  };
}
export function breath(f,root){
  const giant=whale(f,root,{city:false,detail:true});
  const visitor=traveller(f,root);
  const bubbles=air(f,root);
  const k=5.321;
  giant.root.scale.setScalar(k);
  giant.root.position.set(-5.77*k,0,-2.63*k);
  const ray=halo(f,root,-1.34,5.69,-6,11,0x6ae2ec,.15);
  return s=>{
    const {t,u,shot}=s;
    const near=shot==='recognition',rise=smooth(5.81,9.23,t);
    mood(s,'abyss',{sun:[.42,.73,.49],density:.037,veil:.55,ev:.911,rays:.26,shadow:[0,0,0,near?4.23:21]});
    giant.swim(t*.62,.19,.19*sin(t));
    const angle=.28*rise;
    giant.root.rotation.x=angle;
    giant.root.position.y=-.29+.146*sin(.96*t)+7.67*rise;
    const y=giant.root.position.y-2.63*k*sin(angle);
    visitor.root.position.set(.76+.25*sin(t),y-1.312,1.39+.22*cos(t));
    visitor.root.rotation.set(-.093,-1.911,.07+.29*cos(t*.579));
    visitor.move(t,t*.11,{stride:.21,wind:1.113,raise:.44,arms:.69,look:-.39});
    visitor.light.illuminate(s,0,1,1.179);
    lamp(s,1,[.312,y+.67,.64],0xff9723,1.21,.221);
    lamp(s,2,[-2.19,3.82,1.39],0x51cbff,31,1.4);
    bubbles(t);
    if(near)lens(s,32,[[-.766,y+.31,1.36,-.091,y+.21,.013,-.069],
      [-1.172,y+.259,2.96,.29,y+.02,.11,-.016],
      [-1.419,y+.262,4.866,.62,y+.08,.418,.112]],.008);
    else lens(s,51,[[-1.78,y+.107,6,.52,y,.77,.117],[-5,y-1.71,9.074,0,y+.041,.38,.548],
      [-11,y-4.17,17.86,.17,y+1.126,.026,1.161]],.0023);
  };
}
