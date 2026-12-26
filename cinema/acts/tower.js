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
    mesh.scale.x=scale*(.93+.237*sin(4.37*s.t)+.164*s.audio.low);
  };
}
export function furnace(f,root){
  const b=f.batch(root),r=rng(785);
  const press=[],falls=[];
  for(let j=0;j<7;j++){
    const x=-j*4.67;
    const g=group(root,x,0,-.92);
    const profileGeo=f.geo('press-head',()=>profile([[0,0],[.72,0],[.84,.12],[.84,.61],[.66,.74],[.62,1.86],[.72,1.99],[.251,2.08]],39));
    f.mesh(g,profileGeo,0x3d3434,'iron');
    f.drum(g,0,6.1,0,.36,8.5,mat.silver,'metal');
    for(let k=0;k<7;k++)f.rim(g,0,.228+k*.211,0,k<3?.834:.621,.042,k===1?mat.amber:mat.rust,k===1?'lit':'rust',38,PI/2);
    press.push(g);
    for(let d of [-1,1]){
      b.put(f.cylinder(21),steel,'iron',x+1.54*d,4,-.92,.281,11,.281);
      b.put(f.cylinder(19),oxidised,'rust',x+1.54*d,6,-.92,.46,2.01,.46);
      b.box(x+1.84*d,6.85,-1,.136,.159,3.061,0xff5d16,'lit');
    }
    b.box(x,7.66,-.93,3.729,1.71,2.691,iron,'paint');
    b.box(x,-.76,-.88,3.163,1.51,1.87,iron,'iron');
    b.box(x,.086,-.874,1.69,.158,1.379,0xff4b03,'lit');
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
    const {t,shot}=s;
    const h=shot==='hammers',x=h?-18.38*s.u:1.74;
    mood(s,'cinder',{density:.041,sunlight:1.16,sky:.18,ev:.819,bloom:.438,rays:.086,shadow:[x,1,0,6]});
    press.forEach((o,i)=>{
      const p=fract(s.beat*.5-.185*i);
      o.position.y=.182+4.219*pow(abs(sin(PI*p)),.674);
      o.rotation.y=.31*sin(s.t*2.1+i);
    });
    falls.forEach(fn=>fn(s));
    for(let j=0;j<4;j++)lamp(s,j,[x+4-3.86*j,j%2?.34:-.344,.57],0xff5213,7.341+2.428*s.kick,.58);
    if(!h)lens(s,35,[[.78,1.943,2.523,1.94,1.997,1.075,-.172],
      [2.573,.193,3.1,1.891,.056,1.611,.137],[3.556,-.546,5.721,.047,.64,0,.066]],.011);
    else lens(s,61,[[x+4.79,1.389,4.393,x-3.71,1.449,-1,.13],
      [x+2.533,2.441,2.38,x-6,2,-1,-.137],[x-1.382,3.4,6.47,x+2.94,1.661,.021,-.261]],.002);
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
  const warp=[];
  for(const d of [-1,1]){
    const rack=group(root),m=f.batch(rack);
    for(let i=0;i<141;i++){
      const x=(i-70)*.228+.072*d;
      m.rod([x,d*4.21,-11.77],[x,.144*d,4.13],i%7?.013:.021,
        i%5?(d>0?0xf9bf54:0x8ab6bc):0xf96015,i%4?'metal':'lit',6);
      m.box(x,d*3.462,-8.021,.111,.229,.132,mat.brass,'metal');
      m.rod([x,d*2.66,-7.43],[x,d*6.19,-7.43],.018,mat.iron,'iron',5);
    }
    m.seal();warp.push(rack);
  }
  const loomFrame=group(root);
  for(const z of [1.83,2.691]) {
    f.block(loomFrame,0,-.612,z,31,.174,.112,mat.brass,'metal');
    f.block(loomFrame,0,.53,z,31,.11,.116,mat.iron,'metal');
  }
  const beam=f.batch(loomFrame);
  for(let j=-91;j<92;j++){
    beam.box(.157*j,.17,2.381,.023,1.379,.023,0xc08947,'metal');
    beam.dot(.157*j,.092,2.381,.028,mat.light,'lit');
  }
  beam.seal();
  const shuttle=group(root);
  f.mesh(shuttle,profile([[.02,-1.46],[.181,-.967],[.238,-.451],[.233,.72],[.132,1.071],[.017,1.476]],16),
    0xa33e18,'glaze').rotation.z=PI/2;
  for(let x of [-.86,.86])f.rim(shuttle,x,0,0,.182,.118,mat.gold,'lit').rotation.y=PI/2;
  const cloth=skin(71,16,(u,v)=>[32*(u-.5),-.03-.184*v-.023*sin(13*u),4.11+9*v]);
  const woven=finishMaterial(f.u,'cloth',C(0xb10e0a),{fragmentShader:surface.replace('// HOOK_SURFACE',`
    vec2 st=vUV*vec2(96.,28.);
    st.y-=floor(clockTime*1.67)*.114;
    float a=abs(fract(st.x)-.5)+abs(fract(st.y)-.5);
    float b=abs(cos(st.x*4.)+sin(st.y*4.));
    base=mix(base,vec3(.91,.467,.12),step(.043,abs(a-.5))*.05+(1.-smoothstep(.03,.13,abs(a-.5)))*.89);
    base*=.79+.17*cos(91.*st.x);
    glow=b*.074;
  `)});
  f.mesh(root,cloth,0xffffff,woven);
  weather(f,root,'dust',{count:1742,range:18,tint:0xffaf6a});
  return s=>{
    const {t,beat}=s;
    const shoot=s.shot==='shuttle';
    mood(s,'hall',{ev:.88,density:.046,shadow:[0,0,-3,9],sun:[-.31,.96,.32],bloom:.412,rays:.08,ambient:.306});
    warp.forEach((o,i)=>{o.position.y=(i?-1:1)*.257*cos(beat*PI);});
    loomFrame.position.z=-.86*(1.-cos(beat*TAU));
    const x=11.77*sin(PI*beat*.5);
    shuttle.position.set(x,.067,-1.046);
    lamp(s,0,[x,.227,-.646],0xff9832,4.28,.141);
    lamp(s,1,[-8,2.1,-5],0xfe8c23,22,.51);
    lamp(s,2,[6,-1.661,-3],0x66dfff,41,.843);
    lamp(s,3,[0,2.34,5.774],0xffd573,43,.763);
    if(!shoot)lens(s,47,[[-5.17,2.931,9.214,0,-.24,3.78,-.166],[4.308,1.03,4.87,-1,.08,-5.41,.37],
      [3.427,.051,-.752,-3,.411,-8.16,.164],[-.741,.039,-6.138,1.52,.433,-12.67,-.236]],.006);
    else lens(s,53,[[-7.5,.731,-3.82,-.31,.001,-1.071,.149],
      [.652,.721,-4.431,2.01,.71,1.43,.29],[4.013,4.31,-2.01,-1.07,.01,-.67,1.12]],.004);
  };
}

function discharge(f,parent,start,end,seed){
  const r=rng(seed),knots=seq(27,i=>V());
  const mesh=f.mesh(parent,skin(26,5,(u,v)=>[u,v,0]),0x80eaff,'fire');
  const phase=r(0,9);
  return (t,impact)=>{
    const angle=t*1.29+phase;
    mesh.visible=sin(t*2.6+phase)+impact*.39>-.13;
    if(!mesh.visible)return;
    for(let i=0;i<knots.length;i++){
      const a=i/(knots.length-1);
      const mag=sin(a*PI)*.48;
      knots[i].set(mix(start[0],end[0],a)+mag*sin(4*i+angle*7.67)*.21,
        mix(start[1],end[1],a)+mag*(cos(1.29*i+angle*2.36)+.91),
        mix(start[2],end[2],a)+mag*sin(2.13*i+angle*3.21));
    }
    reshape(mesh.geometry,26,5,(u,v,i)=>{
      const p=knots[i],radius=.011+.016*impact;
      return [p.x,p.y+radius*cos(v*TAU),p.z+radius*sin(v*TAU)];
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
      tubes.push({hot,aura});
      const x2=5.351*d;
      b.put(f.cylinder(22),steel,'iron',x2,2,z,.163,4.61,.163);
      for(let i=0;i<13;i++)b.put(f.cylinder(17,.657),0x9ea18e,'glaze',x2,.832+.26*i,z,.481,.143,.481);
      b.dot(x2,4.23,z,.341,mat.brass);
      if(j)cable(f,root,[x2,4.21,z],[x2,4.21,z+4.09],.614,.051,mat.brass);
      if(j<6)arcs.push(discharge(f,root,[x,4.141,z],[x,4.141,z-4.09],j*9+55+d));
    }
    if(j%2)arcs.push(discharge(f,root,[-2.731,4.141,10-j*4.09],[2.731,4.141,10-j*4.09],419+j));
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
  for(const d of [-1,1]){
    f.block(handle,-.91,0,.41*d,1.89,.119,.132,mat.brass,'metal');
    f.block(switcher,-.629,.59,.414*d,.218,.432,.229,mat.gold,'metal',true);
  }
  f.drum(handle,-1.82,0,0,.142,1.36,0x8b2016,'paint').rotation.x=PI/2;
  weather(f,root,'embers',{speed:.81,size:.022,tint:0x8abaff,count:532});
  return s=>{
    const {t,u}=s;
    const z=9-3.13*t;
    const close=s.shot==='contact';
    mood(s,'night',{density:.068,ev:.96,shadow:[0,1.12,close?-5:z,7.1],sun:[.34,.71,-.83],sunlight:1.71,rays:0,bloom:.416,veil:.476});
    const k=smooth(5.61,6.171,t);
    handle.rotation.z=-1.22*(1-k)-.173*k;
    tubes.forEach(({hot,aura},i)=>{
      const note=s.sample(-i*.064);
      const bright=.32+.91*note.attack+.63*note.low;
      hot.scale.y=1.37*bright;aura.material.uniforms.intensity.value=bright*.094;
    });
    arcs.forEach(fn=>fn(t,s.hit));
    for(let i=0;i<3;i++)lamp(s,i,[i%2?2.69:-2.69,1.78,close?-1.36-i*4:z+3-3.16*i],0xff6617,5.19+7.249*s.audio.low,.51);
    lamp(s,3,[0,3.34,close?-4.92:z],0x5fd8ff,11.619+15*s.hit,.751);
    if(!close)lens(s,55,[[-1.945,2.29,z,1.567,2.21,z-6.44,.28],[.519,3.36,z,-.481,3.83,z-5.55,-.12],
      [1.62,4.96,z,-1.79,3.717,z-4.31,-.41]],.0031);
    else lens(s,36,[[.52,1.14,-2.38,-.291,1.21,-5,-.161],[-1.8,.783,-3.997,-.312,.847,-5.03,.045],
      [-1.37,3.14,-6.88,.134,1,-4.96,1.21]],.012);
  };
}
