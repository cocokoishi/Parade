import {T,P,V,group,val,color,seq,rand,TAU,PI,sin,cos,abs,pow,max,min,floor,sqrt,mix,clamp,smooth,aim,dolly} from './forge.js';
import {eye,gear,horn,halo} from './observatory.js';
import {actor,ensemble,shadow,stride} from './rig.js';
import {display,television} from './broadcast.js';
import {skyline,pylon,truss} from './city.js';
import {common} from './light.js';

function petal(f,tint) {
  const p=group(null);
  const b=f.batch(p);
  for(const d of [-1,1]){
    const v=k=>V(.976*sin(PI*k)*d,4.45*k,.641*sin(k*PI*1.63));
    for(let i=0;i<17;i++){
      const a=v(i/17),c=v((i+1)/17);
      b.rod(a,c,.051,tint);
      b.rod(a,V(0,2.25,-.211),.023,i%3===0?P.fire:P.gold,'lit');
      b.bead(c.x,c.y,c.z,.083,P.gold,'polish');
    }
  }
  b.rod(V(0,0,0),V(0,4.55,0),.153,P.bronze);
  b.put(f.bead,'polish',P.coal,0,2.23,.11,.67,.794,.28);
  b.put(f.bead,'enamel',P.red,0,2.23,.256,.464,.614,.279);
  b.put(f.bead,'lit',tint,0,2.23,.36,.107,.442,.195);
  b.put(f.cylinder(14,.17),'metal',P.gold,0,4.824,0,.237,1.36,.237);
  b.seal();return p;
}
export function cathedral(f,root){
  const centre=group(root),outer=group(root),rings=group(root);
  const e=eye(f,centre,1.412);
  const hub=gear(f,centre,2.238,54,P.brass);
  hub.position.z=-.32;
  const gears=seq(3,i=>{
    const g=halo(f,centre,2.16+.512*i,72,P.gold);
    g.position.z=-.873-i*.78;return g;
  });
  const parts=seq(24,i=>petal(f,i%2?P.gold:P.cyan));
  const rotate=ensemble(outer,parts);
  const cones=seq(16,i=>horn(f,null,true));
  const rotateBrass=ensemble(rings,cones);
  const facade=f.batch(root);
  const r=rand(51884);
  for(let i=0;i<81;i++) {
    const a=i/81*TAU;
    facade.basis(8*cos(a),8*sin(a),-7,.0,.0,a-PI/2);
    const height=r(3,13);
    facade.box(0,height*.5,0,.541,height,.863,i%2?P.rust:P.brass);
    for(let j=0;j<7;j++)facade.box(0,(j+.5)*height/7,.445,.422,.083,.06,j%2?P.gold:P.teal,'lit');
  }
  facade.seal();
  return s=>{
    const {t,u,v,hit,kick,camera,env,audio,fx,still}=s;
    hub.rotation.z=.273*t;
    e.update(s,.34*sin(.81*t)*(1-u),.147*cos(t)*(1-u));
    const q=still?.66:u;
    env.depth.value.set(10,.046);
    env.disk.value.set(.54,.87);
    env.sunDirection.value.set(.02,.04,-1).normalize();
    gears.forEach((o,j)=>{o.rotation.z=t*(j%2?-.43:.34);o.rotation.x=(.38-j*.1)*sin(t*1.11+j);});
    parts.forEach((o,i)=>{
      const side=i%2, theta=i/24*TAU + (side?-1:1)*t*.32;
      const sample=s.sample((i%12)*.041);
      const radius=1.739+(side?.57:.28)+.39*sample.attack;
      o.position.set(radius*cos(theta),radius*sin(theta),side?-1.68:-.48);
      o.rotation.set(-.44+(side?.55:.27)*sin(t*2)+.392*sample.low,.27*cos(t*2.17),theta-PI/2,'ZXY');
      o.scale.set(.69,.92+.21*sample.voice,1);
    });
    rotate();
    cones.forEach((o,i)=>{
      const a=i*TAU/16+t*.51;
      o.position.set(3.79*cos(a),3.79*sin(a),-.2);
      o.rotation.set(.09,.51+.243*sin(t*2.1),a,'ZXY');
      o.scale.setScalar((v?1.53:.914)+.56*s.sample(.051*i).energy);
    });
    rotateBrass();
    fx.fringe+=hit*.28;fx.bloom=.35+.2*audio.air;
    if(!v)dolly(camera,s,[[0,.031,14.8,0,0,0],[2.3,1.318,11.62,.2,.17,-.9],
      [-2.183,1.3,8.7,0,0,0],[.92,-1.76,8.81,0,0,0],[.1,.04,13.3,0,0,0]],
      .27+TAU*smooth(0,1,q),58-3.52*kick);
    else dolly(camera,s,[[.097,.03,13.33,0,0,0],[-5.32,1.84,9.21,.01,0,-1],
      [2.55,-1.77,7.68,.11,-.1,.114],[.451,.328,5.214,0,0,0],[.0,.0,1.58,0,0,.441]],
      .48*sin(t*.826),49-2.36*kick);
  };
}

export function lastTrain(f,root) {
  const avenue=group(root),stage=group(root);
  skyline(f,avenue,475,94,-16,-8,.76);
  const row=f.batch(avenue);
  for(let i=-4;i<=4;i++) {
    const x=i*7.87;
    row.basis(x,-3,-5,0,0,0,.783);pylon(row,11.39);row.reset();
    const p=k=>V(x+7.87*k,4.51-1.72*sin(PI*k),-4.67);
    for(let j=0;j<7;j++)row.rod(p(j/7),p((j+1)/7),.027,P.black);
  }
  row.seal();
  const receivers=group(root),frames=f.batch(receivers);
  for(let i=-3;i<=3;i++){
    frames.basis(i*4.721,2.139,-3.516,0,-i*.04,.081*cos(i*2),2.24);
    television(f,frames,i%2?P.fire:P.white);frames.reset();
    frames.rod(V(i*4.721,.0,-3.516),V(i*4.721,1,-3.516),.24,P.brass);
  }
  frames.seal();
  const b=f.batch(stage);
  b.box(0,-.617,0,66,1.218,3.44,P.coal);
  for(let i=-50;i<=50;i++){
    b.box(i*.586,0,0,.535,.025,3.46,P.slate);
    b.box(i*.586,-.17,1.738,.45,.161,.06,i%2?P.fire:P.bronze,'lit');
  }
  truss(b,V(-22,-.636,1.774),V(22,-.636,1.774),.716,56);b.seal();
  const lead=actor(f,0,0), rear=seq(4,i=>actor(f,i+1,0));
  const allActors=ensemble(root,[lead.root,...rear.map(o=>o.root)]);
  const spot=shadow(f,root,0,0,1.41,.89);
  const disc=f.orb(root,0,2,-10,3.313,P.fire,'lit',true);
  const halo1=halo(f,root,3.644,72,P.gold);
  halo1.position.set(0,2,-10);
  return s=>{
    const {t,u,phase,beat,hit,v,camera,still,env,fx,kick}=s;
    const q=still?.5:u;
    const step=t*stride/1.2;
    const x=(q-.5)*2.82;
    stage.position.x=x-step;
    avenue.position.x=(x-step)*.57;
    receivers.position.x=(x-step)*.69;
    receivers.visible=!!v;avenue.visible=!v;
    disc.visible=halo1.visible=!v;
    halo1.rotation.z=t*.144;
    lead.root.position.set(x,.01,0);lead.root.rotation.y=PI/2;lead.walk(phase,1,kick);
    spot.position.x=x;
    rear.forEach(({root,walk},i)=>{
      root.position.set(x-(i+1)*2.53-9*smooth(.06,.83,q),0,-.61);
      root.rotation.y=PI/2;walk(phase+i*.041);
      root.scale.setScalar(v?.001:1.-.991*smooth(.16,.96,q));
    });
    allActors();
    env.sunDirection.value.set(-.08,.084,-1).normalize();
    env.depth.value.set(4.91,.066);
    fx.silver=v?.54:.721;
    fx.bloom=.299+.276*hit;
    if(!v)dolly(camera,s,[[.38,.48,3.142,-1.31,1.73,0],[.24,1.3,4.01,-.68,1.337,0],
      [-.04,1.33,6.44,0,1.374,0],[1.41,.7,7.8,.26,1.263,0]],.013*cos(t),47);
    else dolly(camera,s,[[-1.14,.64,8.4,-.65,1.11,0],[.66,1.07,6.14,.1,1.173,.281],
      [2.11,1.617,3.28,.19,1.614,0],[2.998,2.161,1.128,1.4,1.94,0],[2.055,1.94,.013,1.46,1.928,0]],.042*sin(t),49);
  };
}
// The same strokes as the cover lettering, extruded and bevelled for the last shot.
function wordmark(f,p) {
  const g=group(p);
  const shapes=[];
  const one=new T.Shape();
  one.moveTo(30,27);one.lineTo(61,31);one.bezierCurveTo(56,65,47,93,26,119);
  one.lineTo(0,103);one.bezierCurveTo(17,81,26,56,30,27);shapes.push(one);
  const two=new T.Shape();
  two.moveTo(70,35);two.lineTo(96,24);two.bezierCurveTo(110,44,124,78,132,105);
  two.lineTo(101,117);two.bezierCurveTo(96,92,83,55,70,35);shapes.push(two);
  const next=new T.Shape();
  next.moveTo(151,12);next.lineTo(183,12);next.lineTo(183,84);next.bezierCurveTo(205,75,228,56,244,34);
  next.lineTo(259,64);next.bezierCurveTo(234,94,206,110,168,121);next.lineTo(151,108);
  next.closePath();shapes.push(next);
  function shape(points) {
    const poly=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));poly.closePath();shapes.push(poly);
  }
  shape([[273,50],[390,50],[390,78],[273,78]]);
  shape([[418,6],[450,6],[450,41],[516,67],[502,97],[450,73],[450,121],[418,121]]);
  shape([[464,17],[477,12],[489,34],[475,40]]);
  shape([[484,9],[498,4],[510,25],[496,31]]);
  for(const [i,s] of shapes.entries()){
    const geo=new T.ExtrudeGeometry(s,{depth:9,bevelSize:1.1,bevelThickness:1.24,bevelSegments:2});
    geo.translate(-258,-62,-4.5);
    f.mesh(g,geo,P.bone,'china');
  }
  const diacritic=f.tire(g,12.65,4.35,0,P.red,'lit',46);
  diacritic.position.set(-145,-45,0);
  g.scale.set(.012,-.012,.012);
  return g;
}
export function endTitle(f,root){
  const group1=group(root),b=f.batch(group1);
  television(f,b,P.fire);b.seal();
  group1.rotation.y=.02;
  const set=group(root),title=wordmark(f,set);
  const stars=f.batch(set),r=rand(542);
  for(let j=0;j<190;j++){
    const a=r(0,TAU),rad=r(3.6,13);
    stars.box(cos(a)*rad,sin(a)*rad,r(-9,-1),.013,.013,r(.08,.41),j%2?P.gold:P.fire,'lit');
  }
  stars.seal();
  const underline=f.box(set,0,-1.23,0,.872,.029,.028,P.red,'lit');
  return s=>{
    const {t,u,camera,still,env,fx}=s;
    const shine=smooth(.5,.78,u);
    for(const name of ['fog','zenith','nadir'])env[name].value.setRGB(.006,.006,.008);
    env.depth.value.set(8.8,.221);
    env.disk.value.y=0;
    group1.visible=u<.56;
    group1.scale.set(1,1-.986*smooth(.32,.551,u),1);
    group1.rotation.y=still?0:.31*sin(t*1.6)*(1-u);
    set.visible=u>.56;
    set.rotation.y=still?0:(1-shine)*.74;
    fx.dust=0;fx.fade=1-smooth(.39,.55,u)+smooth(.56,.73,u);
    fx.bloom=.33;
    aim(camera,0,0,still?9.7:mix(1.38,9.724,smooth(0,.57,u)),0,0,0,0,51);
  };
}
