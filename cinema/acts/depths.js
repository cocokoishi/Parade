import {T,C,U,V,PI,TAU,sin,cos,sqrt,abs,pow,exp,floor,max,min,mix,seq,group,pose,axis,rng,skin,reshape,curve,profile,lens,smooth,mat} from '../craft.js';
import {surface,finishMaterial,functions,vertex} from '../surface.js';
import {halo,weather,mist} from '../weather.js';
import {mood,lamp} from '../atmosphere.js';
import {chain,birds} from '../props.js';
import {traveller} from '../traveller.js';
import {pagoda,sign} from '../architecture.js';
import {boat} from './market.js';

function submerged(f,root,top=14,seed=9283) {
  const r=rng(seed);
  const roof=new T.ShaderMaterial({uniforms:{...f.u},side:T.DoubleSide,
    vertexShader:vertex,fragmentShader:functions+`
    varying vec3 vW;
    varying float vD;
    void main(){
      vec3 view=normalize(vW-cameraPosition);
      vec2 p=vW.xz*.031;
      vec2 flow=vec2(clockTime*.0134,clockTime*-.028);
      vec3 a=texture2D(grit,p+flow).rgb;
      vec3 b=texture2D(grit,p*vec2(1.31,2.467)-flow+a.xy*.34).rgb;
      float pattern=abs(a.x-.47+b.y*.33-.13);
      vec3 normal=normalize(vec3((a.x-b.r)*.76,1.,(b.g-a.g)*.86));
      float fres=pow(1.-sat(dot(normal,view)),2.);
      float sparkle=pow(sat(dot(normal,normalize(view-sunVec+vec3(0.,1.08,0.)))),29.);
      vec3 c=fogLight*(.36+.93*a.x)+skyLux*.46;
      c+=sunLux*(sparkle*.66+.37*exp(-pattern*33.));
      c*=1.-.54*fres;
      gl_FragColor=vec4(mix(fogLight,c,exp(-.035*vD)),1.);
    }`});
  const ocean=f.mesh(root,f.quad,0xffffff,roof,0,top,0,286,286,1,-PI/2);
  ocean.layers.set(1);
  weather(f,root,'dust',{count:1468,range:19,size:.036,speed:.44,wind:.079,tint:0x97efff,opacity:.67});
  const bubbles=f.batch(root);
  for(let i=0;i<116;i++){
    const p=r(.013,.073);
    bubbles.dot(r(-4,5),r(-9,top),r(-9,3),p,0x739992,'glass',r(.72,1.22));
  }
  const rising=bubbles.seal();
  const sha=new T.ShaderMaterial({uniforms:{...f.u},
    blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,transparent:true,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`
      varying vec2 v;
      uniform sampler2D grit;
      uniform float clockTime;
      uniform vec3 skyLux;
      void main(){
        float w=1.-smoothstep(.051,.48,abs(v.x-.5)/(1.13-.51*v.y));
        float k=texture2D(grit,vec2(v.x*.91+.013*clockTime,v.y*.061+.023*clockTime)).r;
        gl_FragColor=vec4(skyLux*vec3(.47,.92,.94),w*pow(k,1.36)*.67*smoothstep(.0,.84,v.y));
      }`});
  sha.forceSinglePass=true;
  const tubes=new T.InstancedMesh(f.quad,sha,27);
  const o=new T.Object3D();
  for(let i=0;i<tubes.count;i++){
    pose(o,r(-26,23),top-17,r(-28,2),r(.61,4.86),37,1,-.18,.06,-.31+r(-.05,.05)).updateMatrix();
    tubes.setMatrixAt(i,o.matrix);
  }
  tubes.layers.set(1);tubes.renderOrder=24;root.add(tubes);
  return t=>rising.forEach(o=>o.position.y=t*.326);
}
function seabed(f,root,y=-9,seed=3801) {
  const r=rng(seed);
  const b=f.batch(root);
  b.box(0,y-.56,0,270,1,270,0x395a60,'stone');
  const rock=f.geo('reef-rock',()=>new T.DodecahedronGeometry(1,1));
  for(let i=0;i<163;i++){
    const size=r(.36,5.81),x=r(-52,42),z=r(-52,47);
    if(abs(x)<5&&abs(z)<15)continue;
    b.put(rock,r.pick([0x4e6456,0x293f44,0x23373c]),'cliff',x,y-.13,z,size*r(1,1.4),size*r(1.2,4.9),size, r(-.42,.42),r(0,TAU),r(-.18,.18));
  }
  b.seal();
}
function shoal(f,root,count=321,seed=83){
  const r=rng(seed),rows=seq(count,i=>({d:r(.21,1.16),h:r(-.98,.98),a:r(0,TAU),k:r(.57,1.47),s:r(.81,1.08)}));
  const shape=f.geo('sardine',()=>skin(14,6,(u,v)=>{
    const a=v*TAU,w=.116*pow(max(0,sin(PI*u)),.61)*(1-.66*u)+.126*smooth(.839,.998,u);
    return [.5-u+.087*smooth(.83,1,u)*cos(a)**2,w*sin(a),w*cos(a)*(.43-.36*smooth(.7,.96,u))];
  }));
  const fish=new T.InstancedMesh(shape,f.material('metal',0x9dbbb9),count);
  fish.frustumCulled=false;root.add(fish);
  for(let i=0;i<count;i++)fish.setColorAt(i,C(r.pick([0x395a67,0x94b2a3,0xa4c3cc,0x447881])));
  const obj=new T.Object3D();
  return (t,cx,cy,cz,mx,my,mz,scale,rate)=>{
    for(let i=0;i<count;i++){
      const {d,h,a,k,s}=rows[i];
      const q=a*.71+rate*t*s;
      const y=h*my+.989*sin(q*1.548+h);
      const turn=sin(q*2.26+h*1.7)*.093;
      const size=scale*k;
      pose(obj,cx+sin(q)*mx*d,cy+y,cz+cos(q)*mz*d,size,size,size,turn,q+.07*cos(8*t+a),turn);
      obj.updateMatrix();fish.setMatrixAt(i,obj.matrix);
    }
    fish.instanceMatrix.needsUpdate=true;
  };
}
export function soundings(f,root){
  const ocean=submerged(f,root,5);
  const boat1=boat(f,root,{hero:true}),school=shoal(f,root,267);
  boat1.root.scale.setScalar(1.69);
  const froth=mist(f,root,seq(12,i=>[1.6*cos(i),3.69,.76*i-3.49,3,1.64]),0xacf5fe,.319,.42);
  return s=>{
    mood(s,'abyss',{density:.048,ev:.86,shadow:false,sun:[-.36,.77,.12],rays:.46,veil:.64});
    ocean(s.t);
    boat1.root.position.set(0,4.693,-3.46+s.t*1.62);
    boat1.move(s);
    froth.position.z=s.t*1.77-3;
    school(s.t,0,.1,-2,7,2.56,4.31,.56,-1.14);
    lens(s,69,[[.11,2.283,1.793,0,4.4,-2.1,.57],
      [-.16,1,1.614,.29,5,-.29,1.39],[.092,-3.9,2.66,0,4.919,-.18,2.82],
      [.5,-7.81,3.289,0,2.11,-2.67,4.62]],.002);
  };
}
function bell(f,parent,x,y,z,scale) {
  const mount=group(parent,x,y,z,0,scale);
  const pivot=group(mount,0,2.46,0),g=group(pivot,0,-2.46,0);
  const mantle=f.geo('bronze-shell',()=>profile([[.98,-.21],[1.062,-.18],[1.087,-.05],[.981,.015],[.968,1.182],
    [.921,1.783],[.846,1.978],[.71,2.121],[.384,2.216],[.127,2.269],[.001,2.281]],68));
  const bowl=f.mesh(g,mantle,0x497062,'metal');
  f.drum(g,0,-.162,0,.95,.043,0x061718,'iron');
  const b=f.batch(g);
  for(let i=0;i<18;i++){
    const a=i*TAU/18;
    for(let j=0;j<3;j++)b.dot(.934*sin(a),1.357+.149*j,.934*cos(a),.069,0x9c8447,'metal');
    if(!(i%3))b.box(.972*sin(a),.741,.972*cos(a),.041,1.336,.041,mat.brass,'metal',0,a,0);
  }
  for(let y of [0,.076,.277,1.218,1.83,1.902])b.ring(0,y,0,.984-.079*smooth(1.2,1.81,y),.027,mat.brass,'metal',48,PI/2);
  b.seal();
  f.rim(g,0,2.43,0,.26,.227,mat.brass,'metal',29);
  const wire=chain(f,mount,27,.307,mat.brass);
  wire.stretch([0,2.46,0],[0,12,0]);
  const boss=f.orb(g,0,.74,.97,.199,mat.brass,'metal',1,.39);
  return {pivot,boss};
}
// A short pressure wave throws a collar of air off the striking face. Water
// arrests the radial motion quickly, leaving the bubbles to rise.
function bellWake(f,root,point){
  const r=rng(5887),dummy=new T.Object3D();
  const air=seq(184,()=>[r(0,TAU),r(.3,1.6),r(.32,1.18),r(.006,.033),r(.04,.54)]);
  const bubbles=new T.InstancedMesh(f.bead,f.material('glass',0x9adfdd),air.length);
  bubbles.name='bell-wake';bubbles.position.copy(point);
  bubbles.layers.set(1);bubbles.frustumCulled=false;root.add(bubbles);
  return ({age,index,strength},gain)=>{
    bubbles.visible=age<1.03&&strength>0;
    if(!bubbles.visible)return;
    const kick=(.45+.55*strength)*gain;
    const wave=1-exp(-4.8*age);
    air.forEach(([a,speed,rise,size,z],i)=>{
      const direction=a+index*2.4;
      const radius=.326+wave*speed*kick;
      const scale=size*kick*(1-smooth(.36+size*7,1.03,age));
      dummy.position.set(cos(direction)*radius,sin(direction)*radius+rise*age*age,z*wave+.048);
      dummy.scale.set(scale,scale*(.76+.33*wave),scale);
      dummy.updateMatrix();bubbles.setMatrixAt(i,dummy.matrix);
    });
    bubbles.instanceMatrix.needsUpdate=true;
  };
}
export function belfry(f,root){
  const water=submerged(f,root,17),r=rng(219852);
  seabed(f,root,-14);
  const temple=pagoda(f,root,-12,-12,-17,1.283,5);
  temple.rotation.z=-.198;
  const bells=[bell(f,root,0,-1.67,0,2.43)];
  for(let i=0;i<13;i++)bells.push(bell(f,root,r.sign()*r(4,16),r(-11,8),r(-35,-7),r(.54,1.76)));
  const boss=bells[0].boss;
  boss.name='bell-boss';
  const point=boss.localToWorld(V(0,0,1)),wake=bellWake(f,root,point);
  const hammer=group(root),length=12;
  const face=f.drum(hammer,0,0,.043,.357,.086,0xa1633d,'wood',64);
  face.name='bell-striker';face.rotation.x=PI/2;
  f.drum(hammer,0,0,2.206,.356,4.24,0x532f20,'wood').rotation.x=PI/2;
  for(let z of [.096,.24,1,2.96,3.92,4.21])f.rim(hammer,0,0,z,.357,.1,mat.brass,'metal');
  const straps=[1,2.96].map(z=>({
    z,anchor:V(0,point.y+.341+length,point.z+z),
    rope:f.mesh(root,f.cylinder(12),mat.hemp,'rope')
  }));
  const fish=shoal(f,root,213);
  return s=>{
    mood(s,'abyss',{density:.044,ev:1.09,shadow:[0,0,0,8.84],sun:[-.419,.88,-.264],rays:.27});
    const {low,mid,high}=s.rhythm,gain=s.still?.43:1;
    // The two ropes form a parallelogram, so the log stays level. Sample the
    // return and next downswing analytically so seeking never misses a strike.
    const approach=1-pow(max(0,1-low.due/.35),2);
    const dwell=.043;
    const recoil=1-pow(max(0,1-max(0,low.age-dwell)/.43),3);
    const gap=gain*(1.12+.61*low.nextStrength*smooth(.61,.35,low.due))*approach*recoil;
    const rise=length-sqrt(length*length-gap*gap);
    hammer.position.set(0,point.y+rise,point.z+gap);
    for(const {z,anchor,rope} of straps)axis(rope,anchor,V(0,hammer.position.y+.341,hammer.position.z+z),.042);
    bells.forEach(({pivot},i)=>{
      const note=i===0?low:i%2?mid:high;
      // Contact and the bubble sheet start together. The main bell only
      // swings clear when the pendulum is released from the boss.
      const swing=i?note.age:max(0,note.age-dwell);
      const ring=swing<1.18?note.strength*exp(-3.8*swing)*sin(swing*(9+i*.93)):0;
      pivot.rotation.x=gain*ring*(i===0?.104*approach:.081);
      pivot.rotation.z=i?gain*ring*.051*(i%2?1:-1):0;
    });
    wake(low,gain);
    lamp(s,0,[0,point.y+.48,point.z+.48],0xffb756,.96+gain*low.hit*4.8,.31);
    lamp(s,1,[-4,3,-.413],0x35ffe8,36+gain*high.hit*6,.71);
    water(s.t);fish(s.t,.51,-3,2,4.68,1.13,5,.401,.42);
    if(s.shot==='abyss')lens(s,48,[[9.01,5.93,12.13,1.39,.14,-.39,-.22],[10.5,1.12,7.13,0,.44,.52,.105],
      [8,-4.31,3.4,-1.3,-.04,.36,.29]],.002);
    else lens(s,42,[[2.93,.68,3.33,-.12,.21,2.89,-.12],[2.26,-.19,3.92,.08,.14,2.91,.081]],.008);
  };
}
function ray(f,parent,x,y,z,size) {
  const g=group(parent,x,y,z,0,size);
  const geo=skin(46,22,(u,v)=>[u,v,0]);
  const sheet=finishMaterial(f.u,'skin',C(0x324856),{fragmentShader:surface.replace('// HOOK_SURFACE',`
    float wing=abs(vUV.x-.5)*2.;
    float ripple=sin(128.*wing+24.*vUV.y);
    base*=.91+.091*ripple;
    if(!gl_FrontFacing)base=mix(vec3(.73,.84,.763),base,smoothstep(.14,.42,wing));
    float fleck=smoothstep(.69,.84,texture(field,p*2.61).b);
    base+=vec3(.31,.43,.49)*fleck*smoothstep(.27,.53,wing);
  `)});
  f.mesh(g,geo,0xffffff,sheet);
  f.orb(g,0,.015,0,.517,0x263e47,'skin',.56,2.4);
  for(let d of [-1,1]){
    f.cord(g,[[.28*d,.03,.876],[.439*d,.094,1.22],[.52*d,.12,1.49],[.596*d,.084,1.628]],.096,0x789d9d,'skin',9);
    f.orb(g,.398*d,.106,.673,.126,0x17262b,'glaze',.89,1.44);
    for(let i=0;i<6;i++)f.orb(g,d*.23,-.242,.45-i*.134,.12,0x122327,'skin',.29,.174).rotation.y=d*.41;
  }
  f.cord(g,[[0,0,-.75],[.02,-.17,-1.73],[-.19,-.23,-2.31],[-.12,-.43,-3.64]],.03,0x304752,'skin');
  return {root:g,swim(t){
    reshape(geo,46,22,(u,v)=>{
      const x=2*u-1,a=abs(x),flap=t*1.79-1.36*a+v*.83;
      const y=.147*(1.-a)+a**1.48*1.13*sin(flap)+.076*sin(v*PI);
      const z=(v-.5)*2.43*(1.-a**.73)+.19-.43*a+.249*sin(PI*a);
      return [x*(3.44-.28*sin(flap)),y,z];
    },true);
  }};
}
export function drift(f,root){
  const water=submerged(f,root,14,731),fish=shoal(f,root,670,111);
  const rays=seq(8,i=>ray(f,root,0,0,0,i?(.57+.43*sin(i*37)**2):1.63));
  seabed(f,root,-10,517);
  return s=>{
    mood(s,'abyss',{sun:[-.56,.71,-.531],ev:.84,density:.06,rays:.46,shadow:[0,0,0,10]});
    water(s.t);
    const t=s.t;
    rays.forEach(({root:g,swim},i)=>{
      g.position.set(i?7*sin(i*8.12)+.88*cos(t):0,i?2.63*sin(i*5.16)+1.53:.319*sin(t),i?-i*2.51:-.2);
      g.rotation.z=.116*sin(t*1.41+i);
      swim(t+i);
    });
    fish(t,0,.8,0,11,3.1,7,.65,.647);
    if(s.shot==='shoal')lens(s,52,[[6,.28,9.74,-.13,.4,-1.96,.026],[.538,3.219,6.411,0,.105,-.751,-.22],
      [-5.51,2.01,2.152,1,.5,-1.1,-.32]],.0029);
    else lens(s,69,[[-1.656,-1.17,3,.209,.5,.163,-.33],[.2,-4.716,-.5,0,1,-.13,.55],
      [1.84,-1.19,-6.37,-.866,.741,.063,1.077]],.0024);
  };
}

function pageTint(f){
  const key='waterlogged-paper';
  if(f.tools.has(key))return f.tools.get(key);
  const paper=typeof document==='undefined'?new OffscreenCanvas(1,1):document.createElement('canvas');
  paper.width=1024;paper.height=1360;
  const g=paper.getContext('2d',{willReadFrequently:true});
  g.fillStyle='#fbebbe';g.fillRect(0,0,1024,1360);
  g.strokeStyle='#826242';g.lineWidth=3;g.strokeRect(51,57,922,1246);
  g.lineWidth=1.6;g.strokeRect(58,65,908,1231);
  g.textAlign='center';g.textBaseline='middle';
  const note=[
    '燈台守の日誌','第七水門　満潮','',
    '今朝も鯨の声で目が覚めた。','昨晩からの雨はまだ止まない。','駅前の家々は二階まで沈んだ。','海上線の赤い電車は今夜が最後。','',
    '銅の燈に一匹の蛾が宿った。','その翅は夜明けの色をしている。','古い海図を開いてみる。','沈んだ書庫の先に塩の原がある。','鹿の角を目印に東へ進むこと。','',
    '夜の行列が岬に着くころ、','鎖の塔にこの灯を届けよう。','あの子が空を泳げるように。'
  ];
  for(let i=0;i<note.length;i++){
    g.fillStyle=i>1?'#36281d':'#211b19';
    const size=i===0?58:37;
    g.font='bold '+size+'px "Noto Serif CJK JP","Yu Mincho",serif';
    Array.from(note[i]).forEach((ch,j)=>g.fillText(ch,909-i*49,148+j*53));
  }
  g.strokeStyle=g.fillStyle='#932416';g.lineWidth=7;g.strokeRect(119,1094,119,123);
  g.font='bold 45px "Noto Serif CJK JP",serif';
  Array.from('灯塔水印').forEach((s,i)=>g.fillText(s,154+i%2*51,1127+Math.floor(i/2)*51));
  const page=new T.CanvasTexture(paper);page.colorSpace=T.SRGBColorSpace;page.flipY=false;
  const code='uniform sampler2D record;\n'+surface.replace('// HOOK_SURFACE',`
    base=texture2D(record,vUV).rgb;
    base*=.57+.48*smoothstep(.0,.12,min(vUV.x,1.-vUV.x));
    base*=.72+.46*w.r;
  `);
  const matl=finishMaterial(f.u,'paper',C(0xffdfa1),{fragmentShader:code});
  matl.uniforms.record=U(page);
  f.tools.set(key,matl);return matl;
}
export function library(f,root){
  const r=rng(16742);
  const water=submerged(f,root,15.2);
  const b=f.batch(root),papers=[];
  const leather=[0x7c3925,0x5b2225,0x62341d,0x9c5732,0x341f22,0x112e31,0x302622,0xb78a3e];
  for(const d of [-1,1]){
    for(let i=-3;i<=4;i++){
      const z=-i*3.6;
      b.box(4.63*d,5.21,z,.23,15.72,3.57,0x35261d,'wood');
      b.box(4.231*d,5.16,z-1.78,.67,16.16,.214,0x5d3828,'wood');
      b.box(4.103*d,5.16,z-1.61,.72,16.31,.134,0x71472d,'wood');
      for(let j=-2;j<13;j++){
        b.box(4.281*d,j,z,.629,.076,3.61,0x673d24,'wood');
        let k=-1.49;
        while(k<1.532){
          const width=r(.07,.248),h=r(.48,.884);
          if(r()>.19) {
            b.box(4.294*d,j+h*.5,z+k,.463,h,width*.913,r.pick(leather),'leather',r(-.068,.068));
            if(j<4&&j>-.5)b.box(4.051*d,j+.178,z+k,.047,.044,width,0xd8b873,'metal');
          }
          k+=width;
        }
      }
      if(i%2===0) {
        for(const y of [3.49,7.4]){
          b.box(3.664*d,y,z,1.53,.164,7.2,0x3d251b,'wood');
          b.box(2.936*d,y+1.1,z,.069,.074,7.2,mat.brass,'wood');
          for(let j=-8;j<=8;j++)b.rod([d*2.936,y,z+.411*j],[d*2.936,y+1.1,z+.411*j],.032,mat.brass);
        }
      }
      b.rod([4*d,9.46,z],[4*d,11.26,z],.088,mat.brass);
      f.cord(root,[[4*d,10.26,z],[3.412*d,11.281,z],[2.313*d,11.926,z],[0,12.37,z]],.18,0x453d36,'stone',10);
    }
  }
  for(let j=-15;j<16;j++)b.box(0,-.064,j*.891,9.91,.121,.884,j%2?0x211c18:0x42362a,'wet');
  b.seal();
  const actors=group(root);
  const hero=traveller(f,actors);
  const tome=group(root,-.171,1.482,1.016,.35,.92);
  const leaves=[];
  for(let d of [-1,1]){
    const half=group(tome);
    f.block(half,d*.272,-.113,0,.564,.037,.796,0x6e2a18,'leather',true);
    f.block(half,d*.269,-.057,0,.518,.091,.764,0xdfbd7f,'paper');
    f.mesh(half,skin(23,4,(u,v)=>[u*.534*d,.026*sin(PI*u)+.011,(v-.5)*.753]),0xffffff,pageTint(f));
    half.rotation.z=d*.34;
  }
  for(let i=0;i<4;i++){
    const sheet=group(tome);
    f.mesh(sheet,skin(24,8,(u,v)=>[.526*u,.041+.061*sin(PI*u)+.023*v,(v-.5)*.748]),0xffffff,pageTint(f));
    leaves.push(sheet);
  }
  const loose=f.geo('page',()=>skin(7,8,(u,v)=>[u-.5,v-.5,.057*cos(u*4.91+v*1.87)+.11*v*v]));
  const total=319, swarm=new T.InstancedMesh(loose,pageTint(f),total);
  const data=seq(total,()=>[r(.17,4.34),r(.12,10),r(-14.3,8.93),r(0,8),r(.157,.48)]);
  const dummy=new T.Object3D();
  swarm.frustumCulled=false;root.add(swarm);
  weather(f,root,'embers',{range:17,count:352,opacity:.44,size:.017,speed:.481});
  return s=>{
    const t=s.t,first=s.shot==='pages';
    mood(s,'abyss',{density:.047,ev:1.02,shadow:[0,1,0,6],rays:.195,veil:.6,sun:[.24,.964,.071]});
    water(t);
    tome.rotation.set(.28+.224*cos(t),.49*t,.13*sin(t*2.5));
    tome.position.y=1.43+.061*t+.149*cos(t*.8);
    leaves.forEach((o,i)=>o.rotation.z=.41+2.21*smooth(.0,1.46,(t+i*.48)%3.6));
    for(let i=0;i<total;i++){
      const [d,h,z,k,size]=data[i],a=k+t*(.42+.081*d);
      pose(dummy,d*cos(a),h+.267*t+sin(k+2*t)*.37,z+sin(a)*d*.76,
        size,size*1.41,size,sin(t+k)*1.224,a*.62,a*1.62);
      dummy.updateMatrix();swarm.setMatrixAt(i,dummy.matrix);
    }
    swarm.instanceMatrix.needsUpdate=true;
    actors.position.set(.641,.008,4.157-t*.622);
    actors.rotation.y=PI+.119;
    hero.move(t,s.beat*.5,{stride:.72,wind:1.45,raise:.293,look:sin(t)*.451,nod:-.24});
    hero.light.illuminate(s,0,1,.693);
    lamp(s,1,[-.63,2.39,1.371],0xffb35d,first?.964:3.71,.36);
    lamp(s,2,[-3.571,4.21,-3.48],0xff7227,26,.75);
    lamp(s,3,[3.14,2.96,3.8],0xff782a,17,.49);
    if(first)lens(s,38,[[.428,2.21,1.576,-.21,1.61,1.001,-.21],[-.71,2.26,1.86,-.175,1.522,1.03,.24],
      [-1.211,1.823,.917,-.21,1.51,1.01,.44]],.016);
    else lens(s,57,[[1.89,.711,6.19,-.381,2.011,-2.7,.036],[-1.791,3.32,4.98,.72,2.71,-3,-.18],
      [-.25,9.34,2.816,1.13,.292,-2.17,-.966]],.0016);
  };
}

function jelly(f,g,n,style){
  const k=style==='rose'?[0xff578e,0xff9556]:[0x39c9fb,0x5decec];
  const dome=finishMaterial(f.u,'glass',C(k[0]),{
    transparent:true,depthWrite:false,
    vertexShader:vertex.replace('vW=(modelMatrix',`
      float wobble=sin(clockTime*1.91+vUV.y*3.2);
      p.xz*=1.+wobble*.097;
      p.y-=wobble*.097;
      vW=(modelMatrix`),
    fragmentShader:surface.replace('// HOOK_SHADE',`
      float rib=abs(cos(56.55*vUV.x+.92*sin(vUV.y*6.28)));
      float vein=pow(rib,28.)*.61+pow(rib,4.)*.16;
      float cell=1.-smoothstep(.02,.08,abs(w.y-.41));
      float edge=.13+.167*cell+pow(1.-nv,2.43)*.754+vein;
      float rim=1.-smoothstep(.0,.14,1.-vUV.y);
      col=base*(edge*2.68+.08)+rim*vec3(.88,.49,.31)*2.;
      alpha=sat(.148+.59*edge+.21*rim);
    `)
  });
  const bell=f.geo('medusa'+n,()=>skin(n,19,(u,v)=>{
    const a=TAU*u,c=v*1.89,b=sin(c)*(1.+.026*cos(a*18));
    return [b*cos(a),.79*cos(c)+.046*sin(18*a)*v,b*sin(a)];
  }));
  const m=f.mesh(g,bell,0xffffff,dome);
  m.layers.set(1);m.renderOrder=21;
  f.orb(g,0,.16,0,.33,k[1],'lit',.61,.87);
  halo(f,g,0,.146,0,5.28,k[0],.061);
  const tendrils=f.geo('filaments'+n,()=>skin(4,28,(u,v)=>{
    const a=TAU*u,w=.031*(1.-v*.884);
    return [w*cos(a),-v*3.46,w*sin(a)];
  }));
  const threads=finishMaterial(f.u,'lit',C(k[1]),{
    vertexShader:vertex.replace('vW=(modelMatrix',`
      float t=clockTime*1.331+vUV.y*6.674;
      p.x+=.243*sin(t+1.4*p.z)*vUV.y+.046*sin(t*4.)*vUV.y;
      p.z+=.21*cos(t*1.5+p.x*.821)*vUV.y;
      vW=(modelMatrix`),
    transparent:true,depthWrite:false,
    fragmentShader:surface.replace('// HOOK_SHADE',`
       alpha=.53*(1.-vUV.y*.77);
       col*=.746;
    `)
  });
  threads.forceSinglePass=true;
  const strips=f.batch(g);
  for(let i=0;i<n/2;i++){
    const a=TAU*2*i/n,d=.12+.682*(.5+.5*sin(14.23*i));
    strips.put(tendrils,C(0xffffff),threads,d*sin(a),.138,d*cos(a),.614+.49*d,.629+.471*sin(i*7),1);
  }
  strips.seal();
}
export function medusae(f,root){
  const r=rng(8718),water=submerged(f,root,28);
  const swarm=seq(32,i=>{
    const size=i?r(.24,1.53):1.76;
    const g=group(root,i?r(-13,14):0,0,i?r(-23,-2):0,r(0,TAU),size);
    jelly(f,g,i?22:78,i%4?'jade':'rose');
    return {g,y:i?r(-13,13):0,p:r(.7,1.286)};
  });
  return s=>{
    const t=s.t;
    mood(s,'deep',{shadow:false,ev:1.28,density:.058,bloom:.48,rays:.067,ambient:.19,veil:.66});
    water(t);
    swarm.forEach(({g,y,p},i)=>{
      g.position.y=y+.256*sin(1.93*t+i)+t*.643*p;
      g.rotation.z=.14*sin(.556*t+i);
    });
    const h=swarm[0].g.position.y;
    if(s.shot==='tentacles')lens(s,43,[[-1.316,h-1.89,2.859,-.268,h-.92,0,-.336],[1.39,h-.51,3.021,-.533,h+.231,.57,.07],
      [3.26,h+1.221,.11,.871,h+.18,-.37,.66]],.007);
    else lens(s,66,[[7.91,h-1.21,5.791,.183,h,-.98,.07],[-.71,h-4.31,8.96,.816,h,0,.133],
      [-1.6,h-6.98,.62,.16,h+2,.13,-1.562]],.001);
  };
}
