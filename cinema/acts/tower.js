import {T,C,U,V,PI,TAU,min,max,sqrt,abs,exp,pow,sin,cos,floor,mix,seq,group,rng,skin,reshape,profile,ribbon,smooth,fract,axis,lens,mat} from '../craft.js';
import {surface,finishMaterial,vertex} from '../surface.js';
import {lamp,mood} from '../atmosphere.js';
import {halo,mist,weather} from '../weather.js';
import {spotlight,sign,cable,handrail} from '../architecture.js';
import {traveller} from '../traveller.js';
import {chain} from '../props.js';
const steel=0x35444c,iron=0x261b1b,oxidised=0x754632;

function girder(b,a,z,w,h,steps,col){
  const dx=(z[0]-a[0])/steps,dy=(z[1]-a[1])/steps,dz=(z[2]-a[2])/steps;
  const point=(i,d)=>[a[0]+dx*i+(dy?w*d:0),a[1]+dy*i+(dy?0:w*d),a[2]+dz*i];
  for(let d of [-1,1])b.rod(point(0,d),point(steps,d),h,col,'paint',6);
  for(let i=0;i<steps;i++){
    b.rod(point(i,-1),point(i+1,1),h*.76,col,'paint',5);
    b.rod(point(i,1),point(i+1,-1),h*.76,col,'paint',5);
  }
}
export function cage(f,root) {
  const carriage=group(root),b=f.batch(carriage),court=f.batch(root),r=rng(137);
  b.box(0,-.16,0,3.651,.304,3.413,0x412b22,'metal');
  b.box(0,3.1,0,3.726,.311,3.523,steel,'iron');
  for(let j=0;j<18;j++){
    b.box(0,.009,-1.64+j*.189,3.31,.023,.167,0x514a42,'wet');
    b.box(-1.63+j*.198,1.58,-1.63,.041,3.01,.061,mat.brass,'metal');
  }
  for(const d of [-1,1]){
    for(const j of [-1,1]){
      const x=d*1.76,z=j*1.572;
      b.box(x,1.46,z,.128,3.48,.174,oxidised,'rust');
      b.rod([x,3.1,z],[.16*d,5.122,.186*j],.056,mat.iron,'iron');
      b.rod([d*.146,4.76,j*.159],[.143*d,59,.16*j],.044,mat.silver,'metal');
      court.box(d*2.116,17.2,j*1.563,.149,98,.196,0x46515a,'metal');
    }
    for(let j=-7;j<=7;j++)b.box(d*1.74,1.49,j*.211,.05,2.93,.049,0x3b3729,'paint');
    b.box(d*1.741,.91,0,.095,.109,3.15,mat.brass,'metal');
    b.box(d*1.644,2.826,0,.082,.071,2.89,0xffbf6a,'neon');
    b.box(d*.761,1.091,1.621,1.664,.075,.045,mat.iron,'paint');
  }
  for(let i=0;i<12;i++){
    const y=-14+6.4*i;
    for(const d of [-1,1]){
      court.box(d*5.43,y,.54,3.39,4.171,11.7,0x283031,'paint');
      girder(court,[-8.2,y,d*5.78],[8.2,y,d*5.78],.641,.081,17,0x532f23);
      for(let k=0;k<6;k++){
        const rad=r(.092,.441);
        court.put(f.cylinder(12),r.pick([oxidised,mat.iron,steel]),'rust',-7.3+2.56*k,y,d*6.47,rad,7.4,rad);
        court.box(-6.17+k*2.29,y-1.44,d*6.022,.071,1.46,.1,0x83e9ff,'lit');
      }
      court.box(d*3.91,y+2.1,-1.72,.14,.11,3.68,0xff6421,'neon');
    }
    sign(f,root,String(i+1).padStart(2,'0'),-2.31,y,-5.61,1.892,1.197,{ink:'#ffe796',ground:'#481703',light:2.196});
  }
  court.seal();b.seal();
  const weights=[-1,1].map(d=>{
    const g=group(root,2.969*d,4,0);
    for(let i=0;i<15;i++)f.block(g,0,-.13*i,0,.678,.104,1.376,steel,'iron');
    for(const k of [-1,1])f.rod(g,[0,-31,.563*k],[0,61,.563*k],.036,mat.silver);
    return g;
  });
  const hero=traveller(f,carriage);hero.root.rotation.y=-.83;
  const wheel=group(root,0,50,.1);
  for(let j=-3;j<=3;j++){
    f.rim(wheel,.266*j,0,0,2.64,.04,mat.brass,'metal',48).rotation.y=PI/2;
  }
  for(let j=0;j<22;j++)f.block(wheel,0,0,0,.641,.079,5.19,steel,'paint').rotation.x=j*PI/22;
  weather(f,root,'dust',{range:15,opacity:.44,speed:-1.19});
  return s=>{
    const h=3.627*s.t;
    carriage.position.y=h;
    weights.forEach((g,i)=>g.position.y=30.167+i*6.244-h);
    wheel.rotation.x=1.714*s.t;
    hero.move(s.t,0,{wind:1.67,nod:-.31,look:.41*sin(s.t),raise:.21});
    hero.light.illuminate(s,0,1,.236);
    lamp(s,1,[0,h+2.57,0],0xffa956,1.331+.35*s.kick,.316);
    lamp(s,2,[1.3,h-1.607,1.764],0x40d6fb,5,.53);
    mood(s,'hall',{shadow:[0,h,0,6],density:.048,ev:.981,bloom:.283,sun:[-.31,.96,-.1],veil:.417});
    if(s.shot==='counterweight')lens(s,46,[[.564,h+1.014,4.21,-.63,h+1.621,0,.044],[-.78,h+.39,3.107,.317,h+1.41,0,.164],
      [-1.439,h+.517,1.37,.591,h+1.491,-.081,-.069]],.004);
    else lens(s,64,[[1.812,h+6.63,2.32,-.71,h,.25,-.472],[-.61,h+12.047,-.581,.42,h,.13,.43],
      [1.613,h+4.741,-.643,-.16,h,.119,1.85]],.003);
  };
}

function ironfall(f,parent,x,y,z,scale,seed) {
  const material=finishMaterial(f.u,'lit',C(0xff4d04),{
    fragmentShader:surface.replace('// HOOK_SURFACE',`
      vec2 pos=vec2(vUV.x*1.31,vUV.y*.46-clockTime*.47);
      float plume=texture2D(grit,pos).b+texture2D(grit,pos*vec2(4.,.61)).r;
      base=mix(vec3(.56,.023,.001),vec3(1.,.676,.119),smoothstep(.63,1.69,plume));
      glow=2.57+plume*2.39+pulse.x*.47;
    `)
  });
  const geo=skin(16,31,(u,v)=>[(u-.5)*(.471-.22*v)+.036*sin(v*8+seed),-v*v*3.319,v*.711+.046*cos(u*13)]);
  const mesh=f.mesh(parent,geo,0xffffff,material,x,y,z,scale);
  const points=new T.BufferGeometry(),r=rng(seed);
  const data=seq(512,()=>[r(-1.56,1.56),r(1.36,4.839),r(-1.72,2.47),r()]);
  const pos=new T.Float32BufferAttribute(new Float32Array(data.length*3),3);
  points.setAttribute('position',pos);
  const sparks=new T.Points(points,new T.PointsMaterial({color:new T.Color(7,1.62,.061),size:.023,transparent:true,opacity:.9,depthWrite:false}));
  sparks.frustumCulled=false;sparks.layers.set(1);parent.add(sparks);
  sparks.position.set(x,y-3.19*scale,z+.721*scale);
  return s=>{
    for(let i=0;i<data.length;i++){
      const [a,b,c,k]=data[i],t=fract(s.t*1.736+k);
      pos.setXYZ(i,a*t*scale,(b*t-5.29*t*t)*scale,c*t*scale);
    }
    pos.needsUpdate=true;
    mesh.scale.x=scale*(.93+.24*s.rhythm.high.hit*(s.still?.24:1));
  };
}

// Closed-form piston travel. A brief dwell holds the die on the work before
// the spring return. The next stroke can interrupt a return on a short fill.
function stroke(note,lead,release,dwell){
  const down=1-pow(max(0,1-note.due/lead),2.2);
  const back=1-pow(max(0,1-max(0,note.age-dwell)/release),3);
  return down*back;
}

function forgeSparks(parent,x,y,z,seed){
  const r=rng(seed);
  const sprays=seq(96,()=>[r(0,TAU),r(1.8,6.9),r(.31,4.8),r(.128,.55),r(.008,.037)]);
  const geo=new T.BufferGeometry();
  const pos=new T.Float32BufferAttribute(new Float32Array(sprays.length*6),3);
  geo.setAttribute('position',pos);
  const sparks=new T.LineSegments(geo,new T.LineBasicMaterial({
    color:new T.Color(9,2.13,.235),transparent:true,depthWrite:false,blending:T.AdditiveBlending
  }));
  sparks.frustumCulled=false;sparks.layers.set(1);
  sparks.position.set(x,y,z);parent.add(sparks);
  return ({age,index,strength},gain)=>{
    sparks.visible=age<.55&&strength>0;
    if(!sparks.visible)return;
    const force=(.46+.54*strength)*gain;
    sparks.material.opacity=force*(1-smooth(.055,.55,age));
    sprays.forEach(([azimuth,speed,vy,life,tail],i)=>{
      const angle=azimuth+index*2.4;
      for(let k=0;k<2;k++){
        const t=max(0,age-(age<life?k:0)*tail);
        const radius=.706+t*speed*force;
        pos.setXYZ(2*i+k,radius*cos(angle),t*(vy*force-4.905*t),radius*sin(angle));
      }
    });
    pos.needsUpdate=true;
  };
}

export function furnace(f,root){
  const b=f.batch(root),r=rng(785);
  const press=[],falls=[];
  for(let j=0;j<7;j++){
    const x=-j*4.67;
    const g=group(root,x,0,-.92);
    const profileGeo=f.geo('press-head',()=>profile([[0,0],[.72,0],[.84,.12],[.84,.61],[.66,.74],[.62,1.86],[.72,1.99],[.251,2.08]],39));
    f.mesh(g,profileGeo,0x3d3434,'iron').name='forge-die-'+j;
    f.drum(g,0,6.1,0,.36,8.5,mat.silver,'metal');
    for(let k=0;k<7;k++)f.rim(g,0,.228+k*.211,0,k<3?.834:.621,.042,k===1?mat.amber:mat.rust,k===1?'lit':'rust',38,PI/2);
    for(let d of [-1,1]){
      b.put(f.cylinder(21),steel,'iron',x+1.54*d,4,-.92,.281,11,.281);
      b.put(f.cylinder(19),oxidised,'rust',x+1.54*d,6,-.92,.46,2.01,.46);
      b.box(x+1.84*d,6.85,-1,.136,.159,3.061,0xff5d16,'lit');
    }
    b.box(x,7.66,-.93,3.729,1.71,2.691,iron,'paint');
    b.box(x,-.76,-.88,3.163,1.51,1.87,iron,'iron');
    const heat=finishMaterial(f.u,'lit',C(0xff4b03));
    const billet=f.block(root,x,.074,-.92,1.69,.158,1.479,0xffffff,heat);
    billet.name='forge-billet-'+j;
    const top=billet.position.y+billet.scale.y/2;
    press.push({g,top,heat,spray:forgeSparks(root,x,top,-.92,785+j)});
    b.box(x,-1.253,0,4.932,.331,2.854,oxidised,'paint');
    b.box(x+1.836,2.135,-3.9,1.319,.663,9.614,oxidised,'rust');
    b.box(x+1.836,2.482,-3.943,.671,.055,9.715,0xff4106,'neon');
    falls.push(ironfall(f,root,x+1.836,2.476,.821,1.09,511+j));
  }
  b.box(-12,-1.39,1.61,39,.257,2.541,0x591c0a,'metal');
  b.box(-12,-1.174,1.441,38,.042,1.379,0xff5607,'lit');
  b.box(-10,-2.021,0,61,.293,36,0x341c1d,'wet');
  for(let k=0;k<13;k++){
    const x=4.7-2.781*k;
    b.box(x,3,-5.141,.19,24,.341,steel,'iron');
    girder(b,[x,10,-6],[x,10,8],.6,.086,11,iron);
  }
  b.seal();
  mist(f,root,seq(34,()=>[r(-30,7),r(-1,7),r(-8,1),r(3,13),r(3,10)]),0x873221,.39,.185);
  weather(f,root,'embers',{range:23,tint:0xff5a07,opacity:2.1,speed:2.11,count:1764});
  return s=>{
    const h=s.shot==='hammers',rail=s.u*8;
    const x=h?-4.67*(s.still?2.5:rail-.5*pow(max(0,rail-5.5),2)):1.74;
    const gain=s.still?.36:1;
    mood(s,'cinder',{density:.041,sunlight:1.16,sky:.18,ev:.819,bloom:.438,rays:.086,shadow:[x,1,0,6]});
    press.forEach(({g,top,heat,spray},i)=>{
      const answer=i%2===1;
      const note=answer?s.rhythm.mid:s.rhythm.low;
      const lead=answer?.18:.28;
      const lift=(answer?1.68:2.64)+1.14*note.nextStrength*smooth(lead+.21,lead,note.due);
      g.position.y=top+gain*lift*stroke(note,lead,answer?.29:.44,.022);
      heat.uniforms.finish.value.z=3.3+gain*8.6*note.strength*exp(-note.age*8);
      spray(note,gain);
    });
    falls.forEach(fn=>fn(s));
    // A reflected flare stays on the bank which actually struck.
    for(let j=0;j<3;j++){
      const i=min(4,max(0,Math.round(-x/4.67)-1))+j;
      const note=i%2?s.rhythm.mid:s.rhythm.low;
      lamp(s,j,[-4.67*i,.39,.039],0xff5813,4.3+gain*14*note.hit,.58);
    }
    lamp(s,3,[x,-.34,1.86],0xff5213,8.3,.62);
    if(!h)lens(s,42,[[-.84,1.943,4.1,.88,.97,.71,-.172],
      [1.9,.4,3.47,.93,.44,.63,.137],[3.556,-.546,5.721,.047,.64,0,.066]],.005);
    else lens(s,57,[[x+1.72,1.389,4.53,x-.52,1.37,-.92,.13],
      [x+.85,2.441,4.12,x-.38,1.32,-.92,-.083],[x-3.1,4.9,7.78,x+1.01,1.82,-.92,-.21]],.002);
  };
}

export function loom(f,root) {
  const b=f.batch(root);
  for(const d of [-1,1]){
    girder(b,[-28,d*6,-16],[28,d*6,-16],.42,.069,36,oxidised);
    for(let x=-21;x<=21;x+=3) {
      b.rod([x,-12,d*15],[x,12,d*15],.157,mat.iron);
      b.put(f.cylinder(25),0x854828,'metal',x,d*4.22,-12.26,1.041,2.713,1.041,0,0,PI/2);
    }
  }
  b.seal();
  const warp=[],lip=4.11,travel=9.12;
  for(const d of [-1,1]){
    const rack=group(root,0,0,-7.43),m=f.batch(rack);
    const feed=group(root,0,d*4.21,-11.77),front=group(root,0,-.03,lip);
    const backThreads=f.batch(feed),frontThreads=f.batch(front);
    for(let i=-32;i<=32;i++){
      const x=i*.228+.057*d;
      const tint=i%5?(d>0?0xf9bf54:0x8ab6bc):0xf96015;
      for(const [anchor,threads] of [[feed,backThreads],[front,frontThreads]]){
        threads.rod([x,0,0],[x,0,rack.position.z-anchor.position.z],i%7?.013:.021,tint,i%4?'metal':'lit',6);
      }
      m.box(x,0,0,.083,.229,.132,mat.brass,'metal');
      m.rod([x,-3.19,0],[x,3.19,0],.018,mat.iron,'iron',5);
    }
    m.box(0,d*3.19,0,15,.134,.12,mat.brass,'metal');
    m.seal();backThreads.seal();frontThreads.seal();
    warp.push({d,rack,feed,front});
    const end=d*(travel+(d>0?1.46:1.476)+.093);
    f.block(root,end,.067,-1.046,.186,.912,.91,mat.brass,'metal').name='shuttle-stop-'+d;
    f.block(root,end+.47*d,.067,-1.046,.79,1.12,.82,iron,'iron',true);
  }
  f.block(root,0,-.224,-1.046,21.23,.106,.137,mat.brass,'metal');
  const loomFrame=group(root);
  for(const z of [-.71,-.14]) {
    f.block(loomFrame,0,-.612,z,15.61,.174,.112,mat.brass,'metal');
    f.block(loomFrame,0,.53,z,15.61,.11,.116,mat.iron,'metal');
  }
  f.block(loomFrame,0,-.03,-.058,15.12,.082,.116,mat.brass,'metal').name='loom-reed';
  const beam=f.batch(loomFrame);
  for(let j=-65;j<=65;j++){
    beam.box(.114*j,-.042,-.134,.023,1.093,.023,0xc08947,'metal');
    beam.dot(.114*j,.092,-.134,.028,mat.light,'lit');
  }
  beam.seal();
  const shuttle=group(root);
  f.mesh(shuttle,profile([[.02,-1.46],[.181,-.967],[.238,-.451],[.233,.72],[.132,1.071],[.017,1.476]],16),
    0xa33e18,'glaze').rotation.z=PI/2;
  shuttle.name='loom-shuttle';
  for(let x of [-.86,.86])f.rim(shuttle,x,0,0,.182,.118,mat.gold,'lit').rotation.y=PI/2;
  const cloth=skin(71,16,(u,v)=>[14.82*(u-.5),-.03-v*(.184+.023*sin(13*u)),lip+9*v]);
  const woven=finishMaterial(f.u,'cloth',C(0xb10e0a),{fragmentShader:'uniform float feed;\n'+surface.replace('// HOOK_SURFACE',`
    vec2 st=vUV*vec2(96.,28.);
    st.y-=feed;
    float a=abs(fract(st.x)-.5)+abs(fract(st.y)-.5);
    float b=abs(cos(st.x*4.)+sin(st.y*4.));
    base=mix(base,vec3(.91,.467,.12),step(.043,abs(a-.5))*.05+(1.-smoothstep(.03,.13,abs(a-.5)))*.89);
    base*=.79+.17*cos(91.*st.x);
    glow=b*.074;
  `)});
  woven.uniforms.feed=U(0);
  f.mesh(root,cloth,0xffffff,woven).name='loom-cloth';
  weather(f,root,'dust',{count:1742,range:18,tint:0xffaf6a});
  return s=>{
    const {accent,mid,high}=s.rhythm,gain=s.still?.35:1;
    const shoot=s.shot==='shuttle';
    mood(s,'hall',{ev:.88,density:.046,shadow:[0,0,-3,9],sun:[-.31,.96,.32],bloom:.412,rays:.08,ambient:.306});
    const span=accent.age+accent.due;
    const phase=Number.isFinite(span)?accent.age/span:
      accent.index<0?max(0,1-accent.due/.4):min(.21,accent.age);
    const side=accent.index%2?-1:1;
    // Swap the warp while the shuttle is in its box. Each thread bends at a
    // moving eyelet, with both ends pinned to the roller and cloth.
    const crossing=smooth(0,.21,phase);
    warp.forEach(({rack,d,feed,front})=>{
      rack.position.y=d*side*(2*crossing-1)*(2.36+.31*gain*mid.hit);
      for(const anchor of [feed,front]){
        const slope=(rack.position.y-anchor.position.y)/(rack.position.z-anchor.position.z);
        anchor.rotation.x=-Math.atan(slope);
        anchor.scale.z=sqrt(1+slope*slope);
      }
    });
    loomFrame.position.z=lip-gain*(1.16+.54*accent.nextStrength)*stroke(accent,.113,.11,.013);
    woven.uniforms.feed.value=.114*max(0,accent.index+smooth(.008,.104,accent.age));
    const p=max(0,(phase-.21)/.79);
    const x=travel*side*(1-2*p*p*(2-p));
    shuttle.position.set(x,.067,-1.046);
    lamp(s,0,[x,.227,-.646],0xff9832,4.28+gain*accent.hit*6,.141);
    lamp(s,1,[-6,2.1,-5],0xfe8c23,22+gain*mid.hit*12,.51);
    lamp(s,2,[6,-1.661,-3],0x66dfff,41+gain*high.hit*25,.843);
    lamp(s,3,[0,2.34,5.774],0xffd573,43,.763);
    if(!shoot)lens(s,49,[[-5.17,2.931,9.214,0,-.24,3.78,-.166],[3.36,2.65,8.8,1.91,.03,3.54,.33],
      [9.33,4.2,7.3,2.81,.1,3.66,.12],[7.95,.91,4.88,1.63,.01,3.86,-.236]],.005);
    // Preserve both receivers in the overhead shot on narrow screens.
    else lens(s,65+26*max(0,1.68-s.camera.aspect),[[-1.28,8.51,-9.21,.19,.001,-1.036,.096],
      [.13,11.6,-4.39,0,.04,-.512,.031],[1.38,11.42,-6.31,-.14,-.06,-1.01,-.116]],.004);
  };
}

function discharge(f,parent,start,end,seed,channel,bank){
  const r=rng(seed),knots=seq(27,i=>V());
  const mesh=f.mesh(parent,skin(26,5,(u,v)=>[u,v,0]),0x80eaff,'fire');
  mesh.name='arc-'+channel+'-'+seed;
  const phase=r(0,9),normal=V(end[2]-start[2],0,start[0]-end[0]).normalize();
  const life=channel==='low'?.19:channel==='mid'?.14:.094;
  return s=>{
    const note=s.rhythm[channel];
    mesh.visible=note.age<life&&note.strength>0&&note.index%2===bank;
    if(!mesh.visible)return;
    const decay=1-smooth(.024,life,note.age);
    const impact=note.strength*decay*(s.still?.26:1);
    const angle=phase+note.index*2.4+note.age*(s.still?.41:3.1);
    for(let i=0;i<knots.length;i++){
      const a=i/(knots.length-1);
      const mag=sin(a*PI)*(.19+.32*impact);
      const bend=mag*sin(2.13*i+angle*3.21);
      knots[i].set(mix(start[0],end[0],a)+normal.x*bend,
        mix(start[1],end[1],a)+mag*(cos(1.29*i+angle*2.36)+.91),
        mix(start[2],end[2],a)+normal.z*bend);
    }
    reshape(mesh.geometry,26,5,(u,v,i)=>{
      const p=knots[i],radius=.004*decay+.032*impact,offset=radius*sin(v*TAU);
      return [p.x+normal.x*offset,p.y+radius*cos(v*TAU),p.z+normal.z*offset];
    });
  };
}
export function circuit(f,root){
  const b=f.batch(root),r=rng(460),tubes=[],arcs=[];
  const glass=f.geo('valve',()=>profile([[.49,.063],[.589,.131],[.619,.517],[.619,2.462],[.561,2.617],
    [.407,2.779],[.197,2.871],[.071,2.94],[.041,3.06],[.013,3.079]],41));
  for(let j=0;j<7;j++){
    for(let d of [-1,1]){
      const x=d*2.731,z=10-j*4.09;
      b.box(x,-.281,z,3.291,.529,3.967,0x33231e,'wood');
      b.put(f.cylinder(24),0x2a292f,'metal',x,.281,z,.781,.581,.781);
      b.put(f.cylinder(26),mat.brass,'metal',x,.517,z,.791,.096,.791);
      b.put(glass,0x747f87,'glass',x,.391,z,1.18,1.18,1.18);
      b.put(f.cylinder(16),mat.brass,'metal',x,1.191,z,.129,1.592,.129);
      for(let i=0;i<6;i++){
        const a=TAU*i/6;
        b.rod([x+.372*cos(a),.513,z+.372*sin(a)],[x+.372*cos(a),3.173,z+.372*sin(a)],.029,0x826f61,'metal',6);
        b.ring(x,1.441+i*.311,z,.389,.061,mat.gold,'metal',23,PI/2);
      }
      b.dot(x,4.123,z,.158,0x6a9dba,'metal');
      const hot=f.mesh(root,f.cylinder(17),0xff6a18,'neon',x,2.196,z,.263,1.514,.263);
      const aura=halo(f,root,x,2.278,z,5.12,0xff641c,.147,.04);
      tubes.push({hot,aura,j,d});
      const x2=5.351*d;
      b.put(f.cylinder(22),steel,'iron',x2,2,z,.163,4.61,.163);
      for(let i=0;i<13;i++)b.put(f.cylinder(17,.657),0x9ea18e,'glaze',x2,.832+.26*i,z,.481,.143,.481);
      b.dot(x2,4.23,z,.341,mat.brass);
      if(j)cable(f,root,[x2,4.21,z],[x2,4.21,z+4.09],.614,.051,mat.brass);
      if(j<6)arcs.push(discharge(f,root,[x,4.141,z],[x,4.141,z-4.09],j*9+55+d,d<0?'high':'mid',j%2));
    }
    if(j%2)arcs.push(discharge(f,root,[-2.731,4.141,10-j*4.09],[2.731,4.141,10-j*4.09],419+j,'low',floor(j/2)%2));
  }
  for(let i=0;i<76;i++){
    const x=r(-23,22),z=r(-31,14);
    if(abs(x)<6)continue;
    b.put(f.cylinder(10,.831),0x182934,'iron',x,4,z,.672,18,.672);
    b.put(f.cylinder(12),0x0a5376,'lit',x,8.13,z,.723,.106,.723);
  }
  b.box(0,-.073,.0,35,.144,61,0x141a24,'wet');
  b.seal();
  const switcher=group(root,0,.071,-5);
  const handle=group(switcher,.471,.5,0);
  f.block(switcher,0,.211,0,2.33,.41,1.91,0x613322,'wood',true);
  const sparks=[];
  for(const d of [-1,1]){
    f.block(handle,-.91,0,.41*d,1.89,.119,.132,mat.brass,'metal').name='switch-blade-'+d;
    f.block(switcher,-.629,.59,.414*d,.218,.432,.229,mat.gold,'metal').name='switch-post-'+d;
    sparks.push(halo(f,switcher,-.508,.809,.414*d,.92,0xc0f8ff,0,.12));
  }
  // The underside of the blade is .0595 m from its axis. Solve its exact
  // tangent to the upper inside corner of the brass terminal.
  const stop=Math.atan2(.306,.991)+Math.asin(.0595/Math.hypot(.306,.991));
  f.drum(handle,-1.82,0,0,.142,1.36,0x8b2016,'paint').rotation.x=PI/2;
  weather(f,root,'embers',{speed:.81,size:.022,tint:0x8abaff,count:532});
  return s=>{
    const {t}=s;
    const z=9-3.13*t;
    const close=s.shot==='contact';
    mood(s,'night',{density:.068,ev:.96,shadow:[0,1.12,close?-5:z,7.1],sun:[.34,.71,-.83],sunlight:1.71,rays:0,bloom:.416,veil:.476});
    const {low,mid,high}=s.rhythm,gain=s.still?.29:1;
    const armed=s.start+5.2;
    const latched=low.index>=0&&low.time>=armed;
    const closing=low.nextTime>=armed?pow(max(0,1-low.due/.46),2.1):0;
    const contact=latched&&low.time<armed+1.36?gain*low.hit:0;
    handle.rotation.z=-mix(1.22,stop,latched?1:closing);
    sparks.forEach(spark=>{spark.material.uniforms.intensity.value=.49*contact;});
    tubes.forEach(({hot,aura,j,d})=>{
      const note=d<0?high:mid;
      const flash=note.index%2===j%2?note.hit:0;
      const bright=.74+gain*(flash*.49+low.hit*.19);
      hot.scale.y=1.37*bright;aura.material.uniforms.intensity.value=bright*.094;
    });
    arcs.forEach(fn=>fn(s));
    for(let i=0;i<3;i++)lamp(s,i,[i%2?2.69:-2.69,1.78,close?-1.36-i*4:z+3-3.16*i],0xff6617,5.19+gain*6.3*(i%2?mid:high).hit,.51);
    if(close)lamp(s,3,[-.45,1.02,-4.58],0x79d8ff,.47+contact*3.7,.41);
    else lamp(s,3,[0,3.84,z-3.1],0x5fd8ff,9.6+gain*17*low.hit,.751);
    if(!close)lens(s,55,[[-1.945,2.29,z,1.567,2.21,z-6.44,.28],[.519,3.36,z,-.481,3.83,z-5.55,-.12],
      [1.62,4.96,z,-1.79,3.717,z-4.31,-.41]],.0031);
    else lens(s,38,[[.52,1.14,-2.38,-.291,1.15,-5,-.161],[-1.8,1.04,-3.43,-.42,.847,-5.03,.045],
      [-1.37,3.14,-6.88,-.38,.88,-4.96,1.21]],.008);
  };
}
