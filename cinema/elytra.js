import {T,P,V,group,val,color,seq,rand,TAU,PI,sin,cos,abs,pow,max,min,floor,sqrt,mix,clamp,smooth,dolly} from './forge.js';
import {surface,vertex} from './light.js';
import {eye,halo,gear} from './observatory.js';

function enamel(f) {
  if(f.materials.has('vitreous'))return f.materials.get('vitreous');
  const vert='attribute vec3 tint;\n'+vertex.replace('vBase=pigment;', 'vBase=tint;');
  const frag=surface.replace('gl_FragColor=vec4(haze(c),1.);',`
    float fringe=pow(max(0.,1.-abs(dot(n,V))),1.6);
    vec3 sheen=.5+.5*cos(vec3(.5,2.2,4.9)+vUV.x*12.+fringe*5.+wave.y*1.6);
    float stripe=pow(.5+.5*sin(17.*vUV.x+time*2.06+vUV.y*1.4),6.);
    c+=base*(.1+wave.w*.36+stripe*.257);
    c+=.46*sheen*fringe+.23*cool*pulse.w*vUV.x;
    gl_FragColor=vec4(haze(c),1.);
  `);
  const m=f.shader(frag,{traits:val(V(.74,.16,.066))},true,vert);
  f.materials.set('vitreous',m);return m;
}
function cutWing(f,p,side,fore){
  const joint=group(p,.274*side,fore?.36:-.145,-.1);
  const ribs=f.batch(joint);
  const sectors=fore?21:17;
  function map(u,r) {
    const peak=fore?(u-.241)*10:(u-.68)*18;
    const arc=fore?1.13-u*1.394:-.073-u*1.357;
    const reach=fore?
      1.543+4.01*pow(max(0,sin(PI*pow(u,.559))),.734)+1.08*Math.exp(-peak*peak):
      .889+2.969*pow(max(0,sin(PI*u)),.68)+1.414*Math.exp(-peak*peak);
    const h=fore?1.0:.895;
    return V(side*cos(arc)*reach*r,sin(arc)*reach*r*h,
      .384*sin(PI*r)*sin(PI*u)+.22*sin(3*PI*u)*r-.269*r*r);
  }
  const radii=[.04,.166,.41,.611,.66,.755,.811,.908,.964,1];
  const points=[],uv=[],colors=[];
  function paintCell(i,k) {
    const pigments=[P.rust,i%4===0?P.cyan:0x075b80,i%3===0?P.red:0xd54a11,
      0x041126,0x247997,0x25142b,i%3===0?P.red:P.gold,0x152140,0xdb6321];
    if(!fore) {
      pigments[2]=i%2===0?0xff6921:0xffb832;
      pigments[4]=0x741b26; pigments[6]=i%2===0?P.teal:P.cyan;
    }
    return color(pigments[k]);
  }
  for(let j=0;j<sectors;j++) {
    const u=j/sectors, v=(j+1)/sectors;
    for(let k=0;k<radii.length-1;k++){
      const a=radii[k],b=radii[k+1],tint=paintCell(j,k);
      const corners=[[u,a],[v,a],[v,b],[u,a],[v,b],[u,b]];
      for(const [q,r] of corners){
        points.push(...map(q,r).toArray());
        colors.push(...tint.toArray());uv.push(r,q);
      }
      if(k===2||k===6||k===8||k===3)ribs.rod(map(u,b),map(v,b),k===8?.037:.018,P.brass);
      if(k===1||k===2||k===6){
        const lower=map(u,a),upper=map(v,b);
        ribs.rod(lower,upper,.009,P.gold);
      }
    }
    // Tapered stile and little points of gold at the scalloped edge.
    for(let k=0;k<4;k++){
      const a=k/4,b=(k+1)/4;
      ribs.rod(map(u,a),map(u,b),j%4===0?.036:.017,j%4===0?P.brass:P.bronze);
    }
    const t=map((u+v)*.5,.941);
    ribs.bead(t.x,t.y,t.z+.015,.061,j%3?P.gold:P.white,'lit');
  }
  ribs.rod(map(1,0),map(1,1),.036,P.gold);ribs.seal();
  const pane=new T.BufferGeometry();
  pane.setAttribute('position',new T.Float32BufferAttribute(points,3));
  pane.setAttribute('tint',new T.Float32BufferAttribute(colors,3));
  pane.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  pane.computeVertexNormals();
  f.mesh(joint,pane,enamel(f));
  const point=map(fore?.38:.471,.601);
  const gem=group(joint,point.x,point.y,point.z+.039);
  gem.rotation.y=.08*side;gem.scale.setScalar(fore?1:.761);
  f.drum(gem,.683,.162,0,P.black,'enamel');
  f.tire(gem,.676,.052,.081,P.gold,'polish',56);
  f.tire(gem,.536,.026,.127,P.fire,'lit',48);
  const rim=group(gem), q=f.batch(rim);
  q.circular(36,.599,.105,.059,.026,.026,P.brass);
  q.seal();
  f.mesh(gem,f.sphere,P.teal,'enamel',0,0,.078,.467,.467,.212);
  f.tire(gem,.322,.059,.259,P.gold,'polish',44);
  const pupil=f.mesh(gem,f.bead,P.coal,'polish',0,0,.263,.246,.246,.12);
  f.orb(gem,.092,.091,.368,.061,P.cyan,'lit');
  return s=>{
    const open=s.still?1:smooth(0,.938,s.t);
    const a=PI*(s.beat*.5+(fore?0:-.22));
    const phase=.184+.506*cos(a)+.081*sin(s.t*4.2);
    const wingForce=s.sample(fore?.03:.158);
    const fold=mix(1.457,phase+wingForce.bass*.188,open);
    joint.rotation.set(side*.049*sin(a),-side*fold,
      side*((fore?.044:-.061)*sin(a*.96)+.046*wingForce.voice));
    rim.rotation.z=side*.77*s.t;
    pupil.scale.setScalar(.183+.099*wingForce.attack+.051*wingForce.energy);
  };
}
export function butterfly(f,root) {
  const p=group(root);
  const wings=[];
  for(const d of [-1,1])for(const fore of [false,true])wings.push(cutWing(f,p,d,fore));
  const tail=group(p,0,-.78,0);
  const scales=f.batch(tail);
  for(let j=0;j<10;j++) {
    const r=.336*(1-j*.084),y=-j*.219,z=-.021*j*j*.31;
    scales.put(f.bead,'polish',j%2===0?P.bronze:P.teal,0,y,z,r,.228,r);
    scales.put(f.cylinder(18),'metal',P.gold,0,y-.036,z,r*1.021,.056,r*1.021);
    scales.bead(0,y,z+r,.066,j%2?P.fire:P.gold,'lit');
  }
  scales.seal();
  const face=eye(f,p,.584,false);face.head.position.z=.278;
  const rotor=gear(f,p,.912,48,P.brass,true);
  const helmet=group(p,0,.872,0);
  f.mesh(helmet,f.sphere,P.bronze,'polish',0,0,0,.42,.523,.371);
  const b=f.batch(helmet);
  for(const d of [-1,1]){
    b.put(f.bead,'enamel',P.rust,.286*d,.148,.217,.192,.267,.168,d*.4);
    b.bead(.297*d,.18,.36,.103,P.fire,'neon');
    const points=seq(9,i=>{
      const a=i/8;
      return V(d*(.141+a*1.261),.26+1.52*sin(a*PI*.566),-.061+.5*a*a);
    });
    for(let j=0;j<8;j++){
      b.rod(points[j],points[j+1],.032,P.gold);
      b.rod(points[j],points[j].clone().add(V(.189*d,.216,.02)),.014,P.brass);
    }
    const tip=points.at(-1);b.bead(tip.x,tip.y,tip.z,.132,P.gold,'lit');
    for(let j=0;j<3;j++){
      const k=V(.36*d,-.986,.079), a=V(d*(.62+.31*j),-1.576+.237*j,.391);
      const t=V(d*(.946+.39*j),-2.39+.23*j,.643);
      b.rod(k,a,.051,P.brass);b.rod(a,t,.037,P.gold);
      b.bead(a.x,a.y,a.z,.098,P.bronze);
      b.bead(t.x,t.y,t.z,.048,P.fire,'lit');
    }
  }
  b.seal();
  const haloG=group(root,0,0,-2.4);
  const orbs=seq(5,i=>{
    const o=halo(f,haloG,3.02+i*.737,72,i%2?P.fire:P.gold);
    o.position.z=-i*.638;return o;
  });
  const rays=f.batch(haloG);
  for(let i=0;i<108;i++){
    const a=i*TAU/108;
    const k=12+sin(a*3.67)*3.4;
    rays.rod(V(6.88*cos(a),6.88*sin(a),-7),V(k*cos(a),k*sin(a),-10),.026,i%4===0?P.fire:P.gold,'lit',4);
  }
  rays.seal();
  return s=>{
    const {t,u,beat,kick,down,hit,fx,env,camera,still,v}=s;
    for(const wing of wings)wing(s);
    p.scale.setScalar(.829+.116*smooth(.11,.64,u)+.029*kick);
    face.update(s,.11*cos(t),.144*sin(t*1.13));
    rotor.rotation.z=.22*t+.241*kick;
    tail.rotation.x=.244*sin(t*2.63);
    tail.rotation.z=.117*sin(t*1.4);
    p.rotation.set(.145*sin(t*1.713),.287*sin(t*.922),.129*cos(t*1.064));
    p.position.y=.173*cos(beat*PI*.5);
    haloG.rotation.z=.11*t;
    orbs.forEach((o,i)=>{
      o.rotation.z=(i%2?-1:1)*(.16*t+i*.38);
      o.rotation.y=.31*sin(t*.84+.61*i);
      o.rotation.x=.641*cos(t*.58+.941*i);
      o.scale.setScalar(3.061+i*.738+s.sample(i*.074).low*.141);
    });
    env.depth.value.set(13,.059);
    env.sunDirection.value.set(.073,.073,-1).normalize();env.disk.value.set(.32,.679);
    fx.bloom=.333+.131*s.audio.air;
    fx.fade=still?1:smooth(0,.21,t);
    fx.dust=1.12;
    if(!v)dolly(camera,s,[[0,0,6.37,0,.34,0],[.42,.046,11.16,.0,.061,0],[2.66,1.18,10.83,0,.07,0],
      [-1.24,.247,9.242,.11,.047,0],[-3.21,-1.18,9.53,0,0,0],[.11,.061,11.44,0,0,0]],
      .15*sin(t*.96),49-1.91*kick);
    else dolly(camera,s,[[1.39,-.077,11.17,0,.14,0],[5.48,1.87,7.83,.13,.33,.01],
      [1.144,.04,7.19,0,.4,0],[-3.03,-1.2,7.36,0,.279,0],[.21,.1,11.78,0,0,0]],
      PI*(1.-smooth(0,.7,u))+.071*cos(t*1.8),54-3.06*kick);
  };
}
