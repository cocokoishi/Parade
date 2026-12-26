import {T,C,V,U,PI,TAU,max,min,sqrt,abs,exp,floor,sin,cos,mix,pow,fract,seq,group,pose,rng,skin,reshape,curve,profile,ribbon,mat,smooth,axis,lens,noise} from '../craft.js';
import {surface,finishMaterial,vertex} from '../surface.js';
import {mood,lamp} from '../atmosphere.js';
import {weather,mist,halo,streamer} from '../weather.js';
import {cable,spotlight,aerial,sign,house,pagoda} from '../architecture.js';
import {traveller} from '../traveller.js';
import {birds} from '../props.js';
import {lantern} from '../relic.js';

function wildflower(f,parent,x,y,z,scale=1,tint=0xc51407){
  const g=group(parent,x,y,z,0,scale),head=group(g,.081,1.166,.0);
  const stem=f.cord(g,[[0,.0,0],[-.033,.42,.014],[.124,.807,-.032],[.081,1.151,0]],.0081,0x405c13,'leaf',7,17);
  const leaves=seq(3,i=>{
    const shape=f.geo('seedling-leaf',()=>skin(12,24,(u,v)=>{
      const w=pow(max(0,sin(PI*v)),.687);
      return [v*.486,.167*v-.063*sin(v*PI*.78)-.024*abs(u-.5)*w,(u-.5)*w*.154*(.87+.136*sin(v*51.))];
    }));
    const leaf=f.mesh(g,shape,0x6b911b,'leaf',i*.041,.25+i*.214,0);
    leaf.rotation.y=i*2.419;return leaf;
  });
  const petal=f.geo('poppy',()=>skin(26,14,(u,v)=>{
    const a=(u-.5)*2.021,k=sin(v*PI*.84);
    const crease=.011*sin(a*8.2+2.34*v)+.007*cos(a*19.-2.36*v)+.003*sin(a*31.);
    return [sin(a)*(.23*k+.057*v),.036*v+.067*v*v+crease*v,cos(a)*(.226*v)+.073*sin(v*PI*.86)];
  }));
  const coating=finishMaterial(f.u,'leaf',C(tint),{fragmentShader:surface.replace('// HOOK_SURFACE',`
    float vein=.62+.37*smoothstep(.0,.43,abs(sin(vUV.x*66.+w.x*.31)));
    base=mix(vec3(.036,.025,.016),base,smoothstep(.07,.26,vUV.y+.06*w.r));
    base*=vein*(.78+.58*w.r+.29*vUV.y);
    wrap=.29;
    glow=.238;
    rough=.491;
  `)});
  const petals=seq(7,i=>{
    const o=f.mesh(head,petal,0xffffff,coating);
    o.rotation.order='YXZ';o.rotation.y=i*2.39;
    o.scale.setScalar(1.-i*.058);return o;
  });
  const b=f.batch(head);
  b.dot(0,.046,0,.047,0x635319,'leaf',1.31);
  for(let i=0;i<43;i++){
    const a=i*2.399,w=.046+.024*abs(sin(a*2.16)),h=.064+.032*abs(cos(i*.679));
    b.rod([0,0,0],[w*sin(a),h,w*cos(a)],.0014,0x23190f,'wood',4);
    b.dot(w*sin(a),h,w*cos(a),.005,0x181018,'leather',1.47);
  }
  b.seal();
  return {g,head,move(t,amount=1,bend=0){
    const rise=smooth(0,.719,amount);
    stem.scale.y=max(.001,rise);
    head.position.y=1.149*rise;
    head.scale.setScalar(.024+.976*smooth(.33,.816,amount));
    g.rotation.z=.086*sin(t*2.144+x)+.06*cos(t*1.467);
    g.rotation.x=-.019+.041*cos(t*2.131+x);
    head.rotation.x=.867+.186*cos(2.717*t)+.268*bend;
    petals.forEach((p,i)=>{p.rotation.x=-.877+i*.019+smooth(.592,1,amount)*(.821-i*.039)+.036*sin(2*t+i);});
    leaves.forEach((leaf,i)=>{leaf.scale.setScalar(max(.001,smooth(.076+i*.11,.611+i*.06,amount)));
      leaf.position.y=(.25+i*.214)*rise;leaf.rotation.z=.884*(1-rise)+.184*sin(t*2.19+i*5);
    });
  }};
}
function grassland(f,parent,{near=false,sunset=false}={}){
  const r=rng(784679);
  const level=(x,z)=>smooth(1.3,9,abs(x)+abs(z)*.3)*(.67*sin(x*.216)+.89*cos(z*.163)+1.16*noise(x*.21,z*.093,3))
    +smooth(6,52,-z)*(2.3+1.328*sin(x*.39));
  const turf=skin(123,142,(u,v)=>{
    const x=181*(u-.5),z=110*(.21-v);
    return [x,level(x,z)-.056,z];
  });
  f.mesh(parent,turf,sunset?0x996538:0x768331,'stone');
  const blade=f.geo('field-grass',()=>skin(1,3,(u,v)=>[(u-.5)*(.044-.043*v),v,.147*v*v]));
  const bloom=f.geo('field-flower',()=>skin(16,3,(u,v)=>{
    const a=u*TAU;
    return [.081*v*cos(a),.781+v*.067+v*.017*sin(5*a),v*.081*sin(a)];
  },true));
  const staticLeaf=vertex.replace('  vW=(modelMatrix',`
    float wind=sin(p.x*.93+p.z*1.46-2.41*clockTime)+.71*cos(p.x*2.78-clockTime*3.6);
    p.x+=(.116+.496*wavePower)*vUV.y*vUV.y*wind;
    p.z+=.071*sin(p.x*1.882+clockTime*2.134)*vUV.y;
    vW=(modelMatrix`.replace('wavePower','spectrum.w*.34'));
  const leafMat=finishMaterial(f.u,'leaf',C(0xffffff),{vertexShader:staticLeaf});
  const field=f.batch(parent);
  const greens=sunset?[0xab752f,0x805224,0x795921,0xb58e3c]:[0x587021,0x45691e,0x98a72e,0x647c1e,0x354511];
  for(let i=0;i<(near?12437:31581);i++){
    const d=r(),x=r(-1,1)*(1.861+d*d*33.72),z=r(-1,1)*(1.936+d*d*19.4)-d*d*14.3;
    if(near&&(x*x+z*z<.95||z>-.13&&abs(x)<1.08))continue;
    if(!near&&(abs(x-.91*sin(z*.37))<r(.21,.626)||z>-.28&&z<4.2&&abs(x-.776)<1.381))continue;
    const y=level(x,z)-.06,size=r(.24,.61)*(1+d*.616);
    field.put(blade,r.pick(greens),leafMat,x,y,z,size*1.41,size,size,r(-.16,.34),r(0,TAU),r(-.23,.13));
    if(i%16===0) {
      const h=size*1.15;
      field.put(bloom,r.pick([0xe31705,0xe73709,0xad0b04,0xffd493]),leafMat,x,y,z,h,h,h,r(-.021,.041),r(-.132,.136));
      field.rod([x,y,z],[x,y+h*.79,z],.004,0x294406,'leaf',4);
    }
  }
  if(!near){
    for(let j=0;j<896;j++){
      const z=r(-14,2.61),x=.91*sin(z*.37)+r(-.61,.61);
      const d=r(.014,.135);
      field.put(f.geo('pumice',()=>new T.IcosahedronGeometry(1)),r.pick([0x7c5838,0x806546,0xb38a51]),'stone',
        x,level(x,z)-.039,z,d,.5*d,d*1.48,r(-.26,.24),r(0,PI));
    }
  }
  field.seal();
  const horizon=f.batch(parent);
  for(let k=0;k<3;k++){
    const ridge=skin(194,9,(u,v)=>{
      const x=246*(u-.5);
      const height=2+(5+7*k)*(.51+noise(u*18,1,6+k)*.633)+noise(u*28,7,k)*7+noise(u*119,3,k)*2.1;
      return [x,-2+v*height,-39-k*23+noise(u*16,3.7*v,k)*9.16-7*v];
    });
    f.mesh(parent,ridge,k?0x334754:0x466156,'cliff');
  }
  mist(f,parent,seq(23,()=>[r(-69,67),r(3.7,8.73),r(-61,-27),r(19,48),r(3,7.1)]),0xcad4ca,.47);
  for(let i=0;i<8;i++){
    const x=-6-1.133*i,z=3-i*7.01,y=level(x,z);
    horizon.rod([x,y-.31,z],[x,y+5.11,z],.11,0x47392a,'wood');
    horizon.box(x,y+4.75,z,2.13,.129,.145,mat.iron,'metal');
    for(const d of [-1,1]){
      horizon.dot(x+d*.764,y+4.87,z,.078,mat.iron,'glaze',1.486);
      if(i>0)cable(f,parent,[x+d*.764,y+4.931,z],[x+1.133+d*.764,level(x+1.133,z+7.01)+4.931,z+7.01],.98,.014);
    }
  }
  horizon.seal();
  weather(f,parent,'dust',{tint:0xffe8a8,opacity:.69,speed:.69,wind:1.449,size:.023,count:724});
  return {level};
}

export function prairie(f,root){
  const meadow=grassland(f,root);
  const hero=traveller(f,root,{carry:false});
  const flock=birds(f,root,71,0x2a251e);
  const r=rng(1497);
  const petals=seq(11,i=>wildflower(f,root,i?.427+r(1.04,4.12)*r.sign():.897,0,i?r(-3.81,-.047):.491,
    i?r(.39,.86):.82,r.pick([0xe72409,0xaf0903,0xe94209])));
  const wind=streamer(f,root,-5.898,4.47,2.9,2.16,.133,0xe7340a,.5,.23);
  return s=>{
    const {t,shot}=s;
    const z=2.132-.924*t,x=.91*sin(z*.37);
    hero.root.position.set(x,meadow.level(x,z),z);
    hero.root.rotation.y=PI+.219*cos(z*.37);
    hero.move(t,s.beat*.5,{stride:.79,wind:.74,nod:.053});
    petals.forEach((o,i)=>{
      const e=s.eventsAt(s.seconds-.021*i).low;
      const wave=e.age<1.15?e.strength*sin(e.age*10.6)*exp(-e.age*4.5):0;
      o.move(t+i,1,wave*(s.still?.21:1));
    });
    wind.blow(t);
    flock(t,1,10,-36,15,3.16,12,.77,.317);
    mood(s,'sun',{sun:[.765,.441,-.941],shadow:[x,.51,z,5],density:.021,ev:.86,ambient:.51,lapse:.009,rays:.084,veil:.553,sunlight:4.87,bloom:.11});
    if(shot==='poppies')lens(s,39,[[1.213,.941,1.481,.893,.973,.478,.057],[.914,.826,1.842,.887,.929,.452,-.061],[1.56,1.064,2.741,.61,1.051,-1.617,-.011]],.018,.995+s.u*.694+smooth(.29,.81,s.u)*3.2);
    else lens(s,44,[[.37,1.007,2.74,-.316,1.36,-6.59,-.027],[2.663,1.566,3.438,-2.61,2.164,-9.14,0],
      [7.611,3.466,4.136,-2.468,2.335,-10.34,.014]],.0016);
  };
}
export function seed(f,root){
  grassland(f,root,{near:true});
  const lamp=lantern(f,root,{detail:true});
  lamp.root.position.set(-.177,.013,-.13);
  lamp.root.rotation.z=.241;
  lamp.handle.rotation.x=.413;
  lamp.glassMesh.visible=false;lamp.light.visible=false;lamp.burn(0,0);
  const sprout=wildflower(f,root,.033,.003,.089,.277,0xd6270b);
  f.mesh(root,skin(39,37,(u,v)=>[1.621*(u-.5),-.036+.044*noise(u*7,v*8),1.471*(.5-v)]),0x443522,'stone');
  const gravel=f.batch(root),r=rng(71361);
  const shard=f.geo('ruby',()=>new T.OctahedronGeometry(1));
  for(let i=0;i<470;i++){
    const x=r(-.68,.62),z=r(-.47,.63),size=r(.001,.029);
    gravel.put(shard,r.pick([0x83673d,0x524233,0x71503a,0xab9b6e]),'stone',x,-.008,z,size,size*.881,size*1.572,r(0,PI),r(0,TAU));
  }
  for(let i=0;i<31;i++)gravel.put(shard,0x695f42,'glass',r(-.175,.091),.003,r(-.043,.146),r(.003,.031),.007,r(.004,.042),.136,r(0,PI));
  for(let i=0;i<323;i++){
    const x=r(-.821,.689),z=r(-.671,.417);
    if(z>-.21&&abs(x)<.271)continue;
    gravel.put(f.geo('seed-grass',()=>skin(1,4,(u,v)=>[(u-.5)*.076*(1.-v),v,.272*v*v])) ,
      0x558227,'leaf',x,-.01,z,.071,r(.074,.226),.142,r(-.37,.4),r(0,TAU));
  }
  gravel.seal();
  return s=>{
    const {t,u,shot}=s;
    mood(s,'grass',{sun:[.43,.318,-1],density:.054,shadow:[0,.163,0,.52],ev:.777,veil:.517,bloom:.191,ambient:.56,sunlight:5.83});
    s.camera.near=.007;
    const q=s.rhythm.mid;
    const bend=q.age<1.15?q.strength*sin(q.age*11)*exp(-q.age*3.16):0;
    sprout.move(t,smooth(1.214,10.316,t),bend*(s.still?.21:1));
    if(shot==='relic')lens(s,32,[[.326,.253,.719,-.116,.267,-.08,-.094],
      [.189,.189,.614,-.146,.166,-.033,.062],[.054,.071,.528,-.032,.139,.0,.033]],.013);
    else lens(s,28,[[.211,.184,.533,.051,.156,.068,-.021],[.146,.282,.511,.047,.313,.089,.02],
      [-.052,.247,.693,.063,.314,.076,0]],.021);
  };
}
export function titles(f,root) {
  grassland(f,root,{near:true,sunset:true});
  const gate=group(root,0,1.362,0,-.021);
  f.block(gate,0,0,0,3.44,1.13,.082,0x22292a,'paint',true);
  for(let d of [-1,1]){
    f.block(gate,d*1.394,-.739,-.07,.093,2.71,.129,0x2e2420,'rust');
    f.block(gate,0,.555*d,.06,3.467,.031,.061,mat.brass,'metal');
    for(const h of [-.49,.49])f.drum(gate,d*1.624,h,.074,.022,.027,mat.brass,'metal',8).rotation.x=PI/2;
  }
  sign(f,gate,'パレード',0,.133,.049,2.658,.618,{ground:'#122126',ink:'#f5e1b4',trim:false,light:.467});
  sign(f,gate,'ＰＡＲＡＤＥ',0,-.311,.05,1.33,.143,{ground:'#122126',ink:'#d9933a',trim:false,light:.598});
  const ribbon=streamer(f,gate,1.512,.336,.107,1.632,.117,0xb61b0d,.37,.18);
  const goose=birds(f,root,21,0x362517);
  return s=>{
    mood(s,'dusk',{sun:[.739,.223,-.91],shadow:[0,1.38,0,4.16],density:.018,ev:.813,veil:.51,bloom:.116});
    ribbon.blow(s.t*.71);
    goose(s.t,3,7,-32,10,2.3,8,1.43,.236);
    lamp(s,0,[.26,3.28,.81],0xffc373,.61,.42);
    s.fx.fade=1.-.83*smooth(.691,1,s.u);
    lens(s,34,[[.439,1.092,3.76,0,1.334,.061,.046],[0,1.39,4.383,0,1.38,.031,0]],.0072);
  };
}
