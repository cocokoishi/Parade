import {T,C,V,U,PI,TAU,min,max,sqrt,abs,exp,pow,sin,cos,floor,mix,seq,group,rng,skin,reshape,profile,ribbon,curve,smooth,fract,axis,lens,mat} from '../craft.js';
import {surface,finishMaterial} from '../surface.js';
import {lamp,mood} from '../atmosphere.js';
import {halo,mist,weather} from '../weather.js';
import {sign,spotlight,cable} from '../architecture.js';
import {traveller} from '../traveller.js';
import {lantern,moth} from '../relic.js';

function idol(f,parent,d){
  const hand=group(parent);
  const verdigris=finishMaterial(f.u,'metal',C(0xbc8141),{fragmentShader:surface.replace('// HOOK_SURFACE',`
    float oxidation=smoothstep(.49,.79,w.x+grit3.x*.21);
    base=mix(vec3(.421,.192,.047)*(.71+.36*grit3.x),vec3(.027,.105,.099),oxidation);
    rough=.29+.33*oxidation;
    metal=.86-.51*oxidation;
    float crack=1.-smoothstep(.0,.006,abs(w.y-.531+.18*pits));
    base+=vec3(.61,.391,.12)*crack;
    glow=.66*crack;
    relief=.031;
  `)});
  // Sections are ordered wrist to palm, then knuckles to fingertip.
  const wrist=skin(36,41,(u,v)=>{
    const [x,y,z,w,h]=curve([[.16,-2.217,-6.44,1.526,1.217],[.14,-1.078,-3.249,1.139,.927],
      [.0,-.346,-1.711,1.116,.852],[-.108,.031,-.809,1.511,.886],
      [-.13,.089,.58,1.974,.669],[-.08,.079,1.519,1.769,.549],[.0,.127,1.839,1.21,.27]],v);
    const a=TAU*u;
    return [x+w*cos(a),y+h*sin(a)+.33*v*pow(abs(cos(a)),2.),z];
  },true);
  f.mesh(hand,wrist,0xffffff,verdigris);
  for(let i=0;i<4;i++){
    const x=[-1.357,-.474,.42,1.219][i],l=[2.417,2.867,2.642,2.039][i];
    const size=[.412,.476,.432,.374][i],k=(i-1.21)*.083;
    const rows=seq(25,j=>curve([
      [x*.89,.176,1.26,.997],
      [x,.272,1.636,1.029],
      [x+k,.311,1.24+.351*l,.89],
      [x+k*1.43,.472,1.24+.526*l,.939],
      [x+k*1.53,.726+.131*i,1.24+.739*l,.789],
      [x+k*1.26,1.17+.109*i,1.24+.876*l,.779],
      [x+k*.75,1.719+.061*i,1.27+.962*l,.657],
      [x+k*.738,1.986+.079*i,1.262+.986*l,.021]
    ],j/24));
    const finger=skin(17,24,(u,v,j,r)=>{
      const [X,Y,Z,w]=rows[r],a=u*TAU;
      const [x0,y0,z0]=rows[max(0,r-1)],[x1,y1,z1]=rows[min(24,r+1)];
      const t=Math.atan2(y1-y0,z1-z0);
      const radius=w*size;
      return [X+cos(a)*radius,Y+sin(a)*radius*cos(t),Z-sin(a)*radius*sin(t)];
    },true);
    f.mesh(hand,finger,0xffffff,verdigris);
    if(i===1||i===3){
      const [X,Y,Z,w]=rows[9];
      f.rim(hand,X,Y,Z,w*size*1.018,.128,mat.brass,'polish',36,-.267);
    }
  }
  const thumb=skin(16,24,(u,v)=>{
    const [x,y,z,r]=curve([[-1.036,.274,-.564,.756],[-1.538,.522,-.209,.669],
      [-1.991,1.142,.121,.499],[-2.161,1.779,.819,.447],[-2.031,2.211,1.184,.349],[-1.934,2.431,1.38,.03]],v);
    const a=u*TAU;
    return [x+r*sin(a),y+r*cos(a)*.734,z-r*cos(a)*.721];
  });
  f.mesh(hand,thumb,0xffffff,verdigris);
  for(let k=0;k<5;k++){
    const bracelet=f.rim(hand,.064,-.593-.138*k,-2.03-.371*k,1.317,.052,0xce8c37,'metal',51,-.346);
    bracelet.scale.y*=.846;
  }
  const bolts=f.batch(hand);
  for(let k=0;k<27;k++){
    const a=k*TAU/27;
    bolts.dot(.062+1.331*cos(a),-.806+.99*sin(a),-2.77-.33*sin(a),.112,k%3?mat.gold:0x58a7a3,k%3?'metal':'glaze');
  }
  bolts.seal();
  hand.scale.x=d;
  return hand;
}

export function altar(f,root) {
  const pedestal=f.mesh(root,f.geo('altar',()=>profile([[.7,.0],[.71,.093],[.58,.12],[.51,.164],[.41,.43],[.54,.7],[.621,.721],[.65,.76],[.641,.84],[.021,.841]],52)),0x2e3033,'stone');
  for(const [y,r] of [[.11,.612],[.151,.568],[.691,.549],[.76,.661],[.839,.634]])
    f.rim(root,0,y,0,r,.023,mat.brass,'metal',76,PI/2);
  const top=f.batch(root);
  for(let j=0;j<127;j++){
    const a=TAU*j/127;
    top.box(.581*cos(a),.848,.581*sin(a),.01,.006,j%5?.047:.104,mat.gold,'metal',0,PI/2-a);
  }
  top.seal();
  return pedestal;
}
export function sanctum(f,root){
  const hero=traveller(f,root);
  const b=f.batch(root),r=rng(754);
  const hands=[-1,1].map(d=>({d,o:idol(f,root,d)}));
  altar(f,root);
  for(let k=0;k<8;k++)b.box(0,-.193-k*.417,-1.29,5.871+k*.814,.367,9.741+k*.614,0x282329,'wet');
  for(let j=-3;j<=3;j++){
    b.box(.631*j,-.113,7.338,.624,.236,13.38,0x352621,'wet');
    b.box(.632*j-.32,.001,7.338,.024,.019,13.38,mat.gold,'metal');
  }
  for(const d of [-1,1]){
    for(let j=-6;j<=6;j++){
      const z=4.26*j;
      b.put(f.cylinder(10,.729),0x202129,'stone',10*d,10,z,1.481,40,1.481);
      for(let h=0;h<6;h++)b.put(f.cylinder(21),mat.brass,'metal',10*d,h*.351-1.231,z,1.386,.046,1.386);
      b.box(8.674*d,11.34,z,.082,19.72,.081,0xff9a37,'lit');
      b.rod([8.61*d,22.341,z],[.247*d,27.03,z],.287,mat.brass);
    }
    for(let i=0;i<41;i++){
      b.put(f.cylinder(8),mat.gold,'metal',d*1.846,.061,.27*i,.049,.121,.049);
      b.dot(d*1.846,.164,.27*i,.024,0xffb044,'neon',1.721);
    }
  }
  for(let i=-33;i<=33;i++){
    const a=i*.041;
    b.rod([3*sin(a),2.275+3*cos(a),-8.93],[22*sin(a),1+22*cos(a),-12.5],.039,mat.brass);
    if(i%3===1)b.dot(14*sin(a),1+14*cos(a),-10.71,.139,mat.light,'neon');
  }
  b.seal();
  mist(f,root,seq(19,()=>[r(-11,14),r(-4,1),r(-12,5),r(8,18),r(2,5)]),0x84758d,.281);
  weather(f,root,'dust',{range:13,tint:0xf6d599,speed:.24,size:.021,count:1293});
  return s=>{
    const {shot,t,u}=s;
    const k=smooth(.24,6.37,t),place=smooth(6.403,7.264,t);
    mood(s,'hall',{sun:[.23,.47,-1],sunlight:6.51,ev:.86,shadow:[0,1.9,-1.08,9.44],density:.019,ambient:.344,rays:.276,bloom:.261,sky:.814});
    for(const {d,o} of hands){
      o.position.set(d*(4.97-k*.51),2.31+1.467*k,-4.69);
      o.rotation.set(-.365-k*.106,-d*(.29+k*.134),d*(.307+.314*k));
      o.scale.set(-d*1.462,1.462,1.462);
    }
    hero.root.position.set(.437,.024,mix(7.483,.95,k)+smooth(7.56,9.41,t)*.729);
    hero.root.rotation.y=PI;
    hero.move(t,s.beat*.5,{stride:1.-smooth(4.71,6.36,t),wind:.51,raise:.54,lean:.137*place,nod:.187});
    hero.light.root.position.lerp(hero.root.worldToLocal(V(0,.849,0)),place);
    hero.light.root.rotation.x*=1-place;
    hero.light.illuminate(s,0,1,.439+place*.54);
    lamp(s,1,[1.24,5.47,1.33],0xffbe73,89,1.221);
    lamp(s,2,[-3,1,-4.216],0xeb7c28,68,.776);
    lamp(s,3,[.343,7.37,-7.027],0x3edef7,89,1.286);
    if(shot==='altar')lens(s,55,[[1.21,.391,11.34,.21,3.45,-1.311,.067],
      [-1.096,1.06,9.28,.36,4.76,-4.91,0],[-2.41,3.341,6.36,1.1,3.39,-2.916,-.086]],.0027);
    else lens(s,40,[[-1.513,1.09,1.689,.071,1.269,.117,.029],[-1.139,.989,.08,.087,1.226,.133,-.054],
      [-.21,1.161,-.927,.02,1.116,0,.03]],.011);
  };
}
export function cocoon(f,root){
  const prop=lantern(f,root,{detail:true,inhabitant:true});
  altar(f,root);
  prop.root.position.y=.847;
  const upper=group(prop.root,.058,.226,0);
  f.block(upper,.013,.0,.012,.06,.026,.021,mat.gold,'polish',true);
  f.rim(upper,.043,.0,.011,.02,.18,mat.brass,'metal',26);
  const cluster=f.batch(root),r=rng(5321);
  for(let j=0;j<189;j++){
    const a=r(0,TAU),d=r(1.31,6.03);
    cluster.dot(cos(a)*d,r(.151,3.61),sin(a)*d,r(.016,.047),r.pick([0xff8f43,0x80e3fc,0xffc344]),'lit');
  }
  for(let k=0;k<24;k++){
    const a=k*TAU/24;
    cluster.box(10*sin(a),16,10*cos(a),1.126,38,1.61,0x0f111b,'paint',0,a);
    cluster.box(8.941*sin(a),16,8.941*cos(a),.06,38,.11,0x124a66,'lit',0,a);
  }
  cluster.seal();
  weather(f,root,'embers',{range:5.1,size:.006,speed:.36,opacity:.617,count:941});
  return s=>{
    const {t,shot}=s;
    s.camera.near=.003;
    const lock=s.eventsAt(s.start+2.19).low;
    const unlock=lock.due<.45?lock.nextTime-s.start:2.4;
    const click=smooth(unlock-1.18,unlock,t),rise=smooth(unlock,unlock+1.86,t);
    mood(s,'night',{shadow:[0,1.,0,.59],ev:.882,veil:.231,density:.236,sky:.47,sunlight:.72,rays:0,bloom:.27});
    prop.burn(t,.64*(1-rise));
    upper.rotation.z=1.623*click;
    prop.roof.position.y=.146*click;
    prop.roof.rotation.z=-1.31*click;
    prop.glassMesh.scale.y=1-.936*click;
    prop.glassMesh.position.y=.066*click;
    prop.handle.rotation.x=-1.432*click;
    const m=prop.critter,exit=smooth(5.621,9.514,t);
    const a=rise*PI*2+.726*t;
    m.root.position.set((.018+.184*exit)*sin(a),.144+.044*sin(t*3.4)*rise+rise*.267+exit*3.311,
      .023+.021*cos(t*2)+.119*rise);
    m.root.scale.setScalar(.043+.038*rise);
    m.root.rotation.set(-1.38+.14*cos(t),.221*sin(a),.42*sin(t*2.1));
    // One complete wing stroke between the answer and the next bass.
    const phase=(s.beat-424)*TAU-PI/2;
    m.fly(phase/14,.194+.79*rise);
    prop.light.position.copy(m.root.position);
    prop.light.material.uniforms.intensity.value=.053+.037*s.hit;
    lamp(s,0,prop.light,0xff912c,.011+.02*rise,.043);
    lamp(s,1,[.224,1.29,.23],0x71adff,.082,.13);
    const [x,y,z]=m.root.getWorldPosition(V()).toArray();
    if(shot==='latch')lens(s,31,[[.281,1.081,.173,.109,1.076,.019,-.083],
      [.341,1.029,.011,.052,1.13,.064,.16],[.302,1.133,.18,.024,1.121,.043,.25]],.019);
    if(shot==='wings')lens(s,31,[[.186,y+.048,z+.314,x,y,z,.129],[.03,y-.029,z+.261,x,y,z,.05],
      [-.077,y-.044,z+.262,x,y,z,-.29]],.022);
    if(shot==='departure')lens(s,52,[[-.113,y-.061,z+.29,x,y,z,-.33],[.128,y-.293,z+.253,x,y,z,-.73],
      [.064,y-.773,z+.187,x,y,z,-1.026]],.0067);
  };
}
