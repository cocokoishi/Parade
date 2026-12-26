import {T,P,V,group,rand,seq,PI,TAU,sin,cos,max,min,abs,pow,clamp,floor,fract,smooth,aim,dolly,mix,up,tick} from './forge.js';
import {eye,gear,horn,halo} from './observatory.js';
import {ensemble} from './rig.js';

export function dial(f,p,details=true) {
  const face=group(p),ring=group(face);
  f.drum(face,2.47,.496,-.24,P.coal,'metal',72);
  f.drum(face,2.211,.133,.024,P.bone,'china',80);
  f.tire(face,2.36,.146,-.003,P.brass,'polish',112);
  f.tire(face,2.233,.036,.089,P.gold);
  f.tire(face,2.12,.021,.109,P.bronze);
  f.tire(face,1.605,.017,.109,P.bronze);
  f.band(face,0,1.58,.102,P.black,'metal');
  f.tire(face,1.495,.072,.107,P.gold,'polish');
  tick(f,ring,2.175,96,.132,.097,P.bronze);
  const marks=f.batch(face);
  const nums=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  for(let i=0;i<12;i++){
    const a=-TAU*i/12;
    marks.basis(-1.857*sin(a),1.857*cos(a),.13,0,0,a);
    const numeral=nums[i];
    for(let j=0;j<numeral.length;j++){
      const x=(j-(numeral.length-1)*.5)*.148;
      const ch=numeral[j];
      if(ch==='I')marks.box(x,0,0,.038,.304,.042,P.black);
      else for(const k of [-1,1])marks.box(x+(ch==='V'?k*.038:0),0,0,.036,.313,.043,P.black,'metal',k*(ch==='V'?-.245:.389));
      for(const k of [-1,1])marks.box(x,k*.149,.002,.117,.017,.044,P.black);
    }
    marks.bead(0,.466,.086,.058,i%3?P.coal:P.fire,i%3?'metal':'neon');
  }
  marks.seal();
  const slow=group(face,0,0,.325),fast=group(face,0,0,.378);
  for(const [arm,l,c] of [[slow,1.1,P.gold],[fast,1.91,P.red]]) {
    f.box(arm,0,l*.34,0,.061,l*1.23,.054,c,'enamel');
    f.box(arm,0,l-.08,0,.152,.152,.039,c).rotation.z=PI*.25;
    f.orb(arm,0,-l*.24,0,.098,c);
  }
  f.drum(face,.262,.244,.349,P.brass,'polish',28);
  f.orb(face,0,0,.482,.127,P.fire,'lit');
  const train=seq(6,i=>{
    const a=i*PI/3;
    const o=gear(f,null,.444,21,i%2?P.gold:P.bronze);
    o.position.set(.91*cos(a),.91*sin(a),.189);o.scale.z=.395;return o;
  });
  const core=gear(f,face,.516,25,P.brass);
  core.position.z=.196;
  const animate=ensemble(face,train);
  return (s)=>{
    const phase=s.beat, a=floor(phase)+smooth(0,.31,fract(phase));
    fast.rotation.z=-a*PI/6;slow.rotation.z=-1.41-phase*PI/72;
    core.rotation.z=-s.t;
    train.forEach((p,i)=>{p.rotation.z=(i%2?-1:1)*(s.t*1.23+.18*a);});animate();
    ring.rotation.z=s.t*.072;
  };
}
export function clockwork(f,root) {
  const axle=group(root);
  const watch=dial(f,axle);
  const ring=halo(f,axle,2.721,96,P.brass);
  const wheels=[], r=rand(8780);
  for(let i=0;i<9;i++){
    const a=i*TAU/9, d=(i%3===0?1.483:1.107);
    const g=gear(f,null,d,i%3?28:36,i%2?P.bronze:P.brass,i%3===0);
    g.position.set((d+2.37)*cos(a),(d+2.37)*sin(a),r(-.71,-.36));
    g.rotation.x=.057*cos(a);
    g.rotation.y=.101*sin(a);wheels.push(g);
  }
  const turn=ensemble(axle,wheels);
  const chimney=f.batch(root);
  for(let j=0;j<46;j++){
    const a=j*TAU/46,r=5.61+.5*sin(a*5),x=r*cos(a),y=r*sin(a);
    chimney.put(f.cylinder(14),'metal',P.bronze,x,y,-6,.212,16.2,.212,[PI/2,0,0]);
    for(const z of [1,-1.77,-3.2]) {
      chimney.put(f.cylinder(12),'polish',P.gold,x,y,z,.299,.297,.299,[PI/2,0,0]);
      chimney.put(f.cylinder(12),'lit',j%2?P.red:P.gold,x,y,z+.166,.279,.062,.279,[PI/2,0,0]);
    }
  }
  chimney.seal();
  const cases=seq(5,i=>{const g=halo(f,root,5.88+.176*i,84,P.gold);g.position.z=-i*2.87;return g;});
  return s=>{
    const {t,u,v,env,fx,kick,hit,still,camera}=s;
    watch(s);
    ring.rotation.z=.72*t;
    axle.rotation.z=v? .16*sin(t*.86)+t*.13:-.09*cos(t*.9);
    wheels.forEach((o,i)=>{o.rotation.z=(i%2?-1:1)*(.44*t+.081*kick);});
    turn();cases.forEach((o,i)=>{o.rotation.z=(i%2?1:-1)*t*.137;o.rotation.y=sin(i+t*.34)*.29;});
    env.sunDirection.value.set(.47,.26,-1).normalize();env.depth.value.set(5,.047);
    fx.bloom=.31+.21*hit;
    if(v===0)dolly(camera,s,[[2.71,1.22,2.21,0,.3,0],[3.37,-.31,5.01,0,0,0],
      [.11,.55,7.76,0,0,0],[-1.71,-.91,9.45,0,0,-.41]],-.27+.55*u,51-kick*3.11);
    else dolly(camera,s,[[.4,-.217,9.47,0,0,0],[3.17,-2.45,5.89,1.1,-.71,.11],
      [3.53,.065,3.18,-1.42,.99,.378],[-.3,2.51,5.51,-.3,1.02,0],
      [-.75,.0,3.21,.1,.1,0]],.51*sin(.8*t)+u*PI,48-hit*2.17);
  };
}

// Bank of 24 individually voiced pistons. The displacement history fans
// around the rim, following the performance even between the grid beats.
export function escapement(f,root) {
  const rotor=group(root), rail=group(root);
  const pistonRoots=seq(24,i=>{
    const p=group(null);
    const b=f.batch(p);
    b.put(f.cylinder(12),'polish',P.steel,0,1.86,0,.107,3.53,.107);
    b.put(f.cylinder(12,.84),'metal',i%2?P.brass:P.coal,0,.82,0,.231,1.22,.231);
    for(let j=0;j<5;j++)b.put(f.cylinder(12),'metal',P.gold,0,.431+.163*j,0,.251,.043,.251);
    b.put(f.cylinder(12),'enamel',P.rust,0,.146,0,.228,.239,.227);
    b.put(f.cylinder(12),'neon',i%3?P.fire:P.cyan,0,.04,0,.197,.1,.197);
    b.bead(0,.215,.186,.083,P.gold,'polish');
    b.seal();
    return p;
  });
  const sync=ensemble(rotor,pistonRoots);
  const inner=gear(f,root,2.8,76,P.bronze,true);inner.position.z=-.71;
  const remote=gear(f,root,5.64,83,P.steel,true);remote.position.z=-3.36;
  const e=eye(f,root,1.27);
  const wires=seq(5,i=>{
    const o=halo(f,rail,2.4+i*.791,64,i%2===0?P.brass:P.steel);
    o.position.z=i%2===0?-.82:.136;return o;
  });
  // Overlapping iris blades close in the pause before the chorus.
  const leaves=seq(15,i=>{
    const g=group(null);
    const b=f.batch(g);
    b.box(2.34,-.531,-.016,5.42,2.31,.066,i%2?P.black:P.coal);
    b.box(2.21,.629,.032,4.86,.043,.028,P.brass);
    b.box(2.41,.581,.029,4.56,.017,.021,P.red,'lit');
    b.box(.631,.419,.031,.81,.133,.026,P.bronze);
    b.seal();return g;
  });
  const closeIris=ensemble(rail,leaves);
  return s=>{
    const {camera,t,u,kick,down,hit,audio,beat,v,fx,env,still}=s;
    const q=still?.56:u;
    const z=smooth(.761,.922,q), a=.33*t+smooth(.39,.92,q)*1.94;
    env.depth.value.set(11,.036);env.disk.value.y=.016;
    env.sun.value.set(cos(t),.58,.76+audio.low*.65).normalize();
    e.update(s,.2*cos(beat),.16*sin(beat*.7));
    inner.rotation.z=a;remote.rotation.z=-a*.71;
    rotor.rotation.z=-a*.52;
    wires.forEach((obj,i)=>obj.rotation.z=(i%2===0?1:-1)*a*(.56+.078*i));
    for(let i=0;i<24;i++){
      const o=pistonRoots[i],sample=s.sample(i*.024);
      const angle=i/24*TAU;
      const length=2.75+.37*sin(i*1.57+t*2)-(.942*sample.kick+.396*sample.low)*s.weight;
      o.position.set(cos(angle)*length,sin(angle)*length,.33+.1*cos(i*.477+t));
      o.rotation.z=angle-PI*.5;
    }
    sync();
    for(let i=0;i<leaves.length;i++){
      const o=leaves[i],a=TAU*i/leaves.length+t*.17+z;
      const r=6.26*(1-z);
      o.position.set(cos(a)*r,sin(a)*r,1.56);
      o.rotation.set(.105,0,a+.25,'ZXY');
    }
    closeIris();
    fx.bloom=.34+.31*kick;
    fx.fade=1-smooth(.86,.958,q)*.993;
    fx.fringe+=.23*hit;
    if(v===0)dolly(camera,s,[[1.17,-.411,9.32,0,0,0],[-2.22,1.7,7.68,0,0,0],[1.94,.07,5.9,0,.0,0],[.0,.0,4.3,0,0,0]],.49*a,57-5.1*kick);
    else dolly(camera,s,[[2.66,.618,5.71,0,0,0],[-2.14,.24,7.21,0,0,.11],[-4.08,2.81,6.83,.12,.31,.22],[0,0,5.1,0,0,.2]],-.59*a,61-4.34*kick);
  };
}
