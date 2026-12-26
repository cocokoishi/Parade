import {T,P,V,group,val,seq,rand,TAU,PI,sin,cos,abs,pow,max,min,floor,sqrt,mix,clamp,smooth,aim,dolly} from './forge.js';
import {eye,halo,gear,horn} from './observatory.js';
import {tower,pylon} from './city.js';
import {carp} from './sea.js';
import {actor,ensemble,stride} from './rig.js';
import {surface,common} from './light.js';

function blockPlanet(f,parent,detail) {
  const body=group(parent),b=f.batch(body),r=rand(46768);
  f.orb(body,0,0,0,2.01,P.bronze,'polish',true);
  const count=detail?273:148;
  for(let i=0;i<count;i++){
    const a=i*2.39996322, colatitude=Math.acos(1-2*(i+.5)/count);
    const v=V(sin(a)*sin(colatitude),cos(colatitude),cos(a)*sin(colatitude));
    if(v.z>.724)continue;
    const scale=r(.043,.064);
    b.basis(...v.clone().multiplyScalar(1.926).toArray(),colatitude,a,0,scale);
    const h=r(4.6,19.1);
    tower(f,b,0,h,0,r(4.2,8.2),h+3.03,r(4.1,7.57),r,i%3===0);
    if(i%11===0) {
      b.basis(...v.clone().multiplyScalar(1.964+h*scale).toArray(),colatitude,a,.1,scale*.84);
      pylon(b,14,1.69);
    }
  }
  b.seal();
  const equator=group(body);
  f.tire(equator,3.119,.048,0,P.gold);
  f.tire(equator,3.171,.013,0,P.fire,'lit');
  f.tire(equator,3.092,.033,.174,P.black);
  const links=f.batch(equator);
  links.circular(114,3.124,.064,.046,.057,.246,P.brass);
  links.seal();
  const lens=eye(f,body,1.002);
  lens.head.position.z=1.604;
  const plate=gear(f,body,1.5,52,P.brass);
  plate.position.z=1.573;
  return s=>{
    body.rotation.set(.161*sin(s.t),.5*sin(s.t*.56),.23*s.t);
    lens.update(s,.141*sin(s.t*1.78),.098*sin(s.t));
    plate.rotation.z=-s.t*.273;
    equator.rotation.z=-s.t*.317;
  };
}
export function planet(f,root) {
  const core=group(root);
  const city=blockPlanet(f,core,true);
  const skywalk=group(root);
  skywalk.rotation.set(.29,.087,.11);
  f.tire(skywalk,3.846,.057,0,P.black,'metal',156);
  f.tire(skywalk,3.837,.029,.106,P.gold,'lit',156);
  const rim=halo(f,skywalk,3.802,114,P.brass,false);
  const cast=seq(19,j=>actor(f,[0,2,4,1,3][j%5]));
  const march=ensemble(skywalk,cast.map(o=>o.root));
  const moons=seq(4,i=>{
    const axis=group(root);axis.rotation.y=i*PI/3-.18;
    f.tire(axis,4.97+i*.469,.016,.02,i%2?P.brass:P.fire,'dim',96);
    f.orb(axis,4.97+i*.469,0,.021,i%2?.18:.26,i%2?P.red:P.gold,'polish');
    return axis;
  });
  return s=>{
    const {t,kick,u,env,camera,phase,still,hit}=s;
    city(s);
    skywalk.rotation.x=.41*cos(t*.51);
    rim.rotation.z=t*.124;
    cast.forEach(({root,walk},i)=>{
      const angle=TAU*i/cast.length+phase*stride*.263/3.915;
      root.position.set(3.915*sin(angle),3.915*cos(angle),.052);
      root.rotation.set(0,PI*.5,-angle,'ZXY');root.scale.setScalar(.263);
      walk(phase+i*.03,1,kick);
    });
    march();
    moons.forEach((o,i)=>{o.rotation.z=t*(.6-i*.24)+i*PI/3;o.rotation.x=.21*i+sin(t*.41+i)*.31;});
    env.depth.value.set(13,.068);
    env.sunDirection.value.set(-.21,.2,-1).normalize();
    env.disk.value.set(.316,.94);
    dolly(camera,s,[[2.45,3.75,5.74,.45,1.026,.2],[-2.5,1.3,8.56,-.41,.39,.38],
      [-.32,-.15,11.54,0,0,0],[4.12,-2.95,9.4,.04,-.17,0],[.31,-.12,5.73,.02,.11,1]],
      -.1+1.24*u,55-3*kick);
  };
}
function atlas(f) {
  return f.shader(common+`
  void main(){
    vec3 n=normalize(vN);
    vec3 v=normalize(cameraPosition-vW);
    vec2 ll=vUV*vec2(6.283,3.1415);
    vec2 cell=vUV*vec2(48.,24.);
    vec2 p=floor(cell)*.237;
    float sea=sin(p.x*2.4+p.y*1.471)+sin(p.y*4.-p.x*.716)+.31*cos(p.y*8.437+p.x*5.);
    float h=hash(floor(cell));
    float hot=step(.421,sea+.45*h);
    vec2 w=abs(fract(cell)-.5);
    float line=smoothstep(.422,.471,max(w.x,w.y));
    vec3 color=mix(.11*cool,.54*cool+.2*lit,hot);
    color+=line*mix(cool,lit,.47)*.81;
    float activity=step(.78,h)*step(.2,sea)*smoothstep(.25,.0,length(w));
    color+=activity*(1.3+wave.z)*vec3(1.,.17,.045);
    color*=.37+.63*max(dot(n,sun),0.);
    color+=lit*pow(1.-abs(dot(n,v)),3.)*.93;
    gl_FragColor=vec4(haze(color),1.);
  }`);
}
export function armillary(f,root){
  const sphere=group(root);
  const earth=f.orb(sphere,0,0,0,1.87,atlas(f),'metal',true);
  const diam=halo(f,sphere,2.017,96,P.gold,false);
  diam.rotation.y=PI*.5;
  const rings=seq(6,i=>{
    const plane=group(root), node=group(plane);
    const r=2.47+i*.78;
    f.tire(plane,r,.023,0,i%2?P.steel:P.gold,'polish',128);
    f.tire(plane,r+.057,.007,-.061,i%2?P.fire:P.cyan,'neon',100);
    const b=f.batch(plane);
    b.circular(71,r,.033,.051,.023,.059,P.brass);
    for(let j=0;j<4;j++){
      const a=j*PI/2;
      b.box(r*cos(a),r*sin(a),0,.19,.234,.16,P.gold,'metal',a);
    }
    b.seal();
    const planet=group(node,r,0,0);
    f.orb(planet,0,0,0,.16+i*.022,i%2?P.rust:P.brass,'polish',true);
    f.tire(planet,.34,.016,0,P.white,'dim',36).rotation.x=PI*.42;
    const m=f.batch(planet);
    m.rod(V(0,-.581,0),V(0,.612,0),.023,P.gold);
    m.bead(0,.612,0,.069,P.fire,'neon');
    m.bead(0,-.581,0,.071,P.teal,'enamel');
    m.seal();return {plane,node,planet};
  });
  const fish=carp(f,P.red);
  root.add(fish.root);
  return s=>{
    const {t,v,u,env,fx,camera,audio,kick}=s;
    sphere.rotation.set(.28*cos(.79*t),.55*t,.55*sin(.63*t));
    rings.forEach(({plane,node,planet},i)=>{
      plane.rotation.set(.28+i*.53+.24*cos(.62*t+i),.24*t+i*.38,.14*i);
      node.rotation.z=t*(i%2?1:-1)*(.38+i*.186)+i*2.623;
      planet.rotation.x=t*.97;
      planet.scale.setScalar(.78+s.sample(i*.067).voice*.64);
    });
    fish.root.visible=v===1;
    if(v){
      const a=t*.653;
      fish.root.scale.setScalar(.58);
      fish.root.position.set(2.78*sin(a),1.496*sin(a*1.49),2.78*cos(a));
      fish.root.rotation.set(0,a,.16*cos(t));
      fish.update(s);
    }
    env.depth.value.set(12.5,.047);env.disk.value.set(.278,1);
    env.sunDirection.value.set(.37,.043,-1).normalize();
    fx.bloom=.36+.31*audio.energy;
    dolly(camera,s,v?[[1.86,.84,9.234,.12,0,.59],[6.59,-1.34,5.14,.38,.22,.6],
      [8.74,4.17,-4.74,0,0,0],[-1.33,5.54,-7.72,.1,.36,.13]]:
      [[.63,.45,4.95,0,.13,.16],[-.79,-1.89,9.83,0,0,.1],[-6.01,-.74,10.42,-.1,.16,.1],
      [-5.74,3.11,4.84,.04,0,0],[.27,.34,4.81,0,0,0]],
      .18*sin(t*.91)+.72*u,54-2.6*kick);
  };
}
