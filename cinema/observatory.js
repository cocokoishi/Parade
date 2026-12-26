import {T,P,group,V,seq,TAU,PI,tick,aim,dolly,clamp,smooth,sin,cos,max,min,mix,rand,val} from './forge.js';
import {common} from './light.js';

// The iris is a procedural enamel on a sphere. Fibres have a different
// angular pitch inside the collarette. The key light moves over the cornea.
const retina=common+`
uniform vec3 beam;
uniform float pupil;
void main(){
  vec3 N=normalize(vN);
  vec3 V=normalize(cameraPosition-vW);
  float nv=clamp(dot(N,V),0.,1.);
  float phi=(vUV.x-.25)*6.283185;
  float theta=(vUV.y-.5)*3.1415926;
  vec3 local=vec3(-cos(phi+1.570796)*cos(theta),sin(theta),-sin(phi+1.570796)*cos(theta));
  vec2 p=local.xy;
  float r=length(p);
  float a=atan(p.y,p.x);
  float rad=r+.013*sin(31.*a+8.*r)+.007*cos(57.*a-r*16.);
  float fibers=.46+.14*sin(191.*a+23.*r+sin(a*31.))+.13*cos(117.*a-17.*r)+.17*sin(357.*a+11.*r)*sin(42.*a+r*32.);
  float spokes=pow(clamp(.5+.5*sin(97.*a+rad*4.+sin(51.*a)),0.,1.),3.);
  float belt=smoothstep(.62,.48,r);
  float corona=exp(-abs(rad-pupil-.065)*25.);
  vec3 iris=mix(vec3(.08,.025,.009),beam,.19+fibers*.84+spokes*.22);
  iris*=.45+.64*smoothstep(.565,.285,r)+.13*sin(166.*rad);
  iris+=vec3(1.,.75,.19)*corona*(.7+spokes);
  iris+=beam*exp(-abs(r-.548)*400.)*.83;
  vec3 sclera=vec3(.91,.797,.54)*(.38+.48*nv);
  sclera*=.925+.077*cos(177.*a+3.*sin(42.*r+a));
  sclera+=vec3(.12,.1,.066)*cos(r*153.+sin(15.*a));
  vec3 c=mix(sclera,iris,smoothstep(.603,.589,r));
  c=mix(vec3(.009,.005,.012),c,smoothstep(pupil-.004,pupil+.005,r));
  if(local.z>0.) c=sclera*.45;
  vec3 ref=reflect(-V,N);
  float gleam=pow(max(dot(ref,normalize(vec3(-.55,.72,.76))),0.),76.);
  float bar=pow(max(0.,1.-abs(ref.y-.41)*4.),18.)*smoothstep(.22,.67,-ref.x);
  float rim=pow(1.-nv,2.2);
  c=c*(.82+.24*dot(N,sun))+.97*lit*gleam+bar*vec3(.97,.91,.74)+cool*rim*.79;
  c+=cool*pow(max(dot(ref,normalize(vec3(.8,.3,-.35))),0.),18.)*.74;
  gl_FragColor=vec4(haze(c),1.);
}`;
export function eye(f,parent,r,detail=true) {
  const head=group(parent);head.scale.setScalar(r);
  const lens=f.shader(retina,{pupil:val(.235),beam:val(V(1,.37,.075))});
  const globe=f.orb(head,0,0,0,1,lens,'polish',true);
  f.tire(head,1.01,.092,0,P.black,'polish');
  f.tire(head,.954,.036,.304,P.gold);
  f.tire(head,1.06,.028,.152,P.bronze);
  f.tire(head,.964,.012,.33,P.fire,'neon');
  const scale=group(head);
  tick(f,scale,1.136,detail?120:40,.13,.107,P.gold,'metal');
  if(detail) {
    const b=f.batch(head);
    for(let i=0;i<24;i++){
      const a=TAU*i/24;
      b.box(cos(a)*1.067,sin(a)*1.067,.078,.253,.145,.19,i%4===0?P.brass:P.coal,'polish',a);
      b.bead(cos(a)*1.09,sin(a)*1.09,.174,.027,P.white,'lit');
    }
    b.seal();
  }
  return {head,globe,lens,update(s,dx=0,dy=0) {
    globe.rotation.y=dx;globe.rotation.x=dy;
    scale.rotation.z=s.t*.143;
    lens.uniforms.pupil.value=.169+.088*s.audio.voice+.058*s.kick;
  }};
}

export function gear(f,p,r,teeth=48,paint=P.brass,heavy=false) {
  const node=group(p);node.scale.setScalar(r);
  f.tire(node,.835,.063,0,paint,'polish',teeth*2);
  f.tire(node,.896,.019,.04,P.gold,'metal',teeth*2);
  f.tire(node,.735,.039,0,P.bronze);
  f.band(node,.734,.886,.028,paint);
  f.band(node,.734,.886,-.028,P.bronze);
  f.drum(node,.195,.174,0,P.coal,'metal',36);
  f.tire(node,.183,.019,.084,P.gold);
  f.drum(node,.12,.22,0,paint,'metal',24);
  f.drum(node,.061,.23,0,P.black,'polish',12);
  const b=f.batch(node);
  b.circular(teeth,.916,0,.124,3.04/teeth,.107,paint,'metal');
  for(let j=0;j<(heavy?12:7);j++) {
    const a=TAU*j/(heavy?12:7);
    b.box(.471*cos(a),.471*sin(a),0,.613,.063,.091,paint,'metal',a);
    b.box(.47*cos(a),.47*sin(a),.05,.44,.015,.013,P.gold,'dim',a);
    b.bead(.795*cos(a),.795*sin(a),.052,.03,P.coal);
  }
  b.seal();
  return node;
}
export function horn(f,p,small=false) {
  const root=group(p);
  const profile=[[.065,0],[.066,.19],[.085,.39],[.108,.53],[.168,.69],[.241,.81],[.342,.918],[.496,1]];
  const geo=f.geo('bell',()=>new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),small?20:36));
  const bell=f.mesh(root,geo,f.mat(P.brass,'polish',true));
  bell.rotation.x=PI/2;
  f.tire(root,.496,.024,1,P.gold,'metal',40);
  f.drum(root,.118,.281,.035,P.coal);
  f.drum(root,.125,.045,.148,P.bronze);
  f.drum(root,.18,.043,.724,P.rust,'matte',32,1.14);
  f.drum(root,.087,.19,.777,P.black,'metal',20,1.31);
  f.drum(root,.087,.024,.88,P.fire,'lit',16);
  return root;
}
export function halo(f,p,r,n,tint,duo=true) {
  const rim=group(p);rim.scale.setScalar(r);
  const b=f.batch(rim);
  f.tire(rim,1,.018,0,tint,'polish',128);
  f.tire(rim,1.041,.005,.012,P.gold,'dim',128);
  if(duo)f.tire(rim,.973,.009,-.023,P.steel,'polish',128);
  for(let i=0;i<n;i++){
    const a=i*TAU/n, major=i%6===0;
    b.box(cos(a),sin(a),.013,major?.143:.036,major?.028:.01,major?.047:.015,major?tint:P.gold,'metal',a);
    if(major) {
      b.bead(cos(a)*1.066,sin(a)*1.066,.016,.022,i%12?P.fire:P.white,'neon');
      b.box(cos(a)*1.004,sin(a)*1.004,-.04,.28,.028,.022,P.coal,'metal',a+.51);
    }
  }
  b.seal();return rim;
}
export function observatory(f,root) {
  const axle=group(root);
  const pupil=eye(f,axle,1.39);
  const inner=halo(f,axle,1.826,120,P.brass);
  const yaw=halo(f,axle,2.31,84,P.gold);
  const ring=halo(f,axle,2.87,128,P.steel);
  const path=halo(f,axle,3.49,120,P.brass);
  const remote=halo(f,axle,5.24,150,P.gold);
  const radial=group(axle);
  const spokes=f.batch(radial);
  for(let i=0;i<54;i++){
    const a=i*TAU/54;
    const v=(r,z)=>V(r*cos(a),r*sin(a),z);
    spokes.rod(v(1.62,-.58),v(2.73,-1.35),.021,P.bronze);
    spokes.rod(v(2.73,-1.35),v(2.98,-3.45),.011,i%3?P.red:P.gold,'lit');
    spokes.bead(...v(2.73,-1.35).toArray(),i%3?.042:.082,i%3?P.gold:P.fire,'lit');
  }
  spokes.seal();
  const horns=group(root);
  const trumpets=seq(16,i=>{
    const a=TAU*i/16;
    const h=horn(f,horns,true);
    h.position.set(cos(a)*2.34,sin(a)*2.34,-.53);
    h.quaternion.setFromUnitVectors(V(0,0,1),V(cos(a),sin(a),.91).normalize());
    return h;
  });
  const blinds=group(root,0,0,1.7);
  const shutterShape=new T.Shape();
  shutterShape.moveTo(-.2,0);shutterShape.lineTo(.2,-1.5);shutterShape.lineTo(7,-1.92);
  shutterShape.lineTo(7,1.74);shutterShape.lineTo(3,.96);shutterShape.closePath();
  const blade=f.geo('shutter',()=>new T.ExtrudeGeometry(shutterShape,{
    depth:.012,steps:1,bevelThickness:.016,bevelSize:.009,bevelSegments:1
  }));
  const leaves=seq(18,i=>{
    const a=i*TAU/18;
    const g=group(blinds);g.rotation.z=a;
    const h=group(g);
    f.mesh(h,blade,i%2?P.coal:P.black,'polish');
    f.box(h,2.47,-1.64,.041,4.54,.025,.026,P.brass,'dim').rotation.z=-.063;
    f.box(h,1.36,-1.55,.069,1.5,.013,.012,i%2?P.gold:P.fire,'neon').rotation.z=-.064;
    h.rotation.x=.129;return h;
  });
  const stars=f.batch(root),random=rand(3333);
  for(let i=0;i<320;i++) {
    const a=random(0,TAU),r=random(4,27);
    stars.box(cos(a)*r,sin(a)*r,random(-24,-5),.02,.022,random(.35,1.41),i%3?P.brass:P.cyan,'lit');
  }
  stars.seal();
  return s=>{
    const {t,u,beat,audio,kick,hit,down,v,still,env,fx,camera}=s;
    env.depth.value.set(12,.035);
    env.disk.value.set(.31,1);
    env.sunDirection.value.set(-.47,.18,-1).normalize();
    const power=audio.energy;
    fx.fringe+=.34*power;
    const aimX=still?0:.26*sin(beat*1.13)*audio.voice;
    pupil.update(s,aimX+.12*sin(t*1.7),.17*cos(t*.98));
    inner.rotation.z=.31*t+.15*audio.presence;
    yaw.rotation.set(.21*sin(t),.36+.52*sin(.73*t),-.24*t);
    ring.rotation.set(.51*sin(.67*t),.09,.381*t);
    path.rotation.set(.87*sin(.8*t),-.71,.15*t);
    remote.rotation.set(.53,.78*sin(t*.51),-.1*t);
    horns.visible=v===3;
    horns.rotation.z=.23*t+.09*kick;
    if(horns.visible)trumpets.forEach((h,i)=>h.scale.setScalar(1.47+.23*cos(t*2+i)+.66*audio.voice+.23*hit));
    radial.rotation.z=.16*t;
    axle.rotation.z=-.16+.17*sin(t*.61);
    const opening=v===0?smooth(.02,1.82,t):1;
    blinds.visible=opening<1&&!still;
    if(blinds.visible) {
      leaves.forEach((o,i)=>{o.position.set(6.4*opening,.16*sin(t+i),0);o.rotation.z=opening*.63;});
      blinds.rotation.z=opening*.43;
      fx.fade=.16+.84*smooth(0,1.32,t);
    }
    if(v===0) dolly(camera,s,[[0,0,4.36,0,0,0],[.1,0,5.24,0,0,.52],
      [1.1,.56,7.7,0,0,0],[-1.31,.47,6.26,0,0,0],[.06,0,3.7,0,0,1.09]],.115*sin(t*.73),48-kick*2.8);
    else if(v===3) dolly(camera,s,[[0,0,3.44,0,0,1.14],[2.86,2.31,9.13,0,0,0],
      [-.04,.14,10.81,0,0,0],[-3.34,-2,6.32,0,0,0],[.0,.0,2.22,0,0,1]],-.45+1.74*u,53-3*kick);
    else aim(camera,3.1*sin(t*.7),.41,6.6,0,0,0,.15*sin(t),47);
  };
}
