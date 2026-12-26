// Four independent actuators. Every position is an analytic function of
// the nearest attacks on its own channel, so a seek needs no simulation.
import {T,C,V,U,PI,TAU,abs,min,max,sin,cos,exp,mix,smooth,sat,group,skin,
  profile,rng,seq,axis,lens,mat} from '../craft.js';
import {finishMaterial,surface} from '../surface.js';
import {mood,lamp} from '../atmosphere.js';
import {mist,weather,halo} from '../weather.js';

// Contact starts on the onset. Let the material compress and relax over
// at least one 24 fps exposure, shortening it only for very fast doubles.
const strokeTypes={
  low: {hold:.046,rise:.158,fall:.129,rest:.32,peak:.906,depth:.044},
  mid: {hold:.043,rise:.102,fall:.089,rest:.294,peak:.751,depth:.034},
  high:{hold:.044,rise:.064,fall:.051,rest:.101,peak:.289,depth:.013},
  extra:{hold:.042,rise:.048,fall:.036,rest:.074,peak:.185,depth:.011}
};
const silence={time:-Infinity,index:-1,age:Infinity,due:Infinity,strength:0,nextStrength:0};

// The last rebound and the next backswing join at a single apex in fast
// passages. A longer gap lets the arm settle. There is no free-running beat.
function stroke(event,kind,scale) {
  const {age,due,time,index}=event;
  const type=strokeTypes[kind];
  const previous=Number.isFinite(age)&&age>=0;
  const next=Number.isFinite(due)&&due>=0;
  const strength=previous?sat(event.strength):0;
  const anticipation=next?sat(event.nextStrength):0;
  const interval=age+due;
  const hold=min(type.hold,max(.001,interval*.31));
  const contact=previous&&age<=hold;
  const compression=contact?type.depth*(.38+.62*strength)*sin(PI*age/hold)**2:0;
  const up=max(0,age-hold);
  const span=max(.001,up+due);
  const rise=min(type.rise,span*.53);
  const fall=min(type.fall,span*.47);
  const follow=previous?1-smooth(rise,type.rise*2.36,up):0;
  const wind=next?1-smooth(fall,type.fall*2.39,due):0;
  const height=mix(type.rest,type.peak*(.46+.54*strength)*.87,follow);
  const apex=mix(height,type.peak*(.53+.47*anticipation),wind);
  const carry=mix(.32,1,sat(span/(type.rise+type.fall)));
  const travel=contact?0:sin(.5*PI*sat(up/rise))*sin(.5*PI*sat(due/fall));
  const gap=contact?0:apex*travel*carry;
  return {time,index,strength,contact,age,gap:gap*scale,compression:compression*scale,
    energy:previous?strength*exp(-age/(type.rise*.74)):0};
}

// A central flat patch supports the spherical beater through its short
// compression stroke. The radial wave travels outwards and dies at the rim.
function hide(f,parent,kind) {
  const n=84,m=43;
  const geo=skin(n,m,(u,r)=>[r*cos(TAU*u),0,r*sin(TAU*u)]);
  const phase=U(-1),tone=U(0),hover=U(1),tip=U(0);
  const shader=finishMaterial(f.u,'leather',C(kind==='low'?0xd69b56:0xd4b797),{
    fragmentShader:'uniform float impactRadius, force, gap, centre;\n'+
    surface.replace('// HOOK_SURFACE',`
      float r=vUV.y;
      float a=vUV.x*6.2831853;
      float scar=texture2D(grit,vec2(cos(a),sin(a))*r*.74).x;
      float warp=.0045*(scar-.5);
      float wear=.74+.18*scar+.18*w.r;
      float stripe=1.-smoothstep(.004,.008,abs(r+warp-.868));
      stripe+=1.-smoothstep(.001,.003,abs(r+warp-.898));
      stripe+=smoothstep(.955,.98,r);
      float ring=1.-smoothstep(.01,.017,abs(r+.026*sin(a*3.)-.744));
      float mark=step(.12,sin(a*3.-r*13.))*ring;
      base*=wear*mix(1.,.68,smoothstep(.65,1.,r));
      base=mix(base,vec3(.119,.013,.008),sat(stripe+mark)*.85);
      float scuff=(1.-smoothstep(.065,.32,r+warp))*(.64+.36*scar);
      base*=1.-.31*scuff;
      float footprint=length(vec2(r*cos(a)-centre,r*sin(a)));
      base*=1.-.61*exp(-gap*11.-43.*footprint*footprint);
      height=.22*grit3.y+.09*scar;relief=.0035;
      float shock=exp(-76.*abs(r-impactRadius));
      float ping=force*(shock*1.91+2.13*exp(-5.*r*r));
      glow+=ping;
      base+=vec3(.275,.056,.005)*ping;
      rough=.73+.15*scar;
    `)
  });
  Object.assign(shader.uniforms,{impactRadius:phase,force:tone,gap:hover,centre:tip});
  const head=f.mesh(parent,geo,0xffffff,shader);
  head.name=kind+'-head';
  const pos=geo.attributes.position;
  pos.setUsage(T.DynamicDrawUsage);
  geo.boundingSphere=new T.Sphere(V(),1.016);
  return (state,compression,clearance,x,quiet)=>{
    const t=state.age;
    const audible=t<.43;
    phase.value=audible?t*5.17:-1;
    tone.value=state.energy*(quiet?.24:1);
    hover.value=clearance;tip.value=x;
    for(let j=0;j<=m;j++){
      const r=j/m;
      const travel=t-r*.069;
      const wave=audible&&travel>=0?
        .027*state.strength*sin(TAU*15.1*travel)*exp(-14.1*travel)*smooth(.14,.31,r)*(1-r*r):0;
      const y=wave-compression*(1-smooth(.048,.58,r));
      for(let i=j*(n+1);i<(j+1)*(n+1);i++)pos.setY(i,y);
    }
    pos.needsUpdate=true;geo.computeVertexNormals();
  };
}

// Fine gilding rests in the drum's shallow centre. The outward wave reaches
// the distant grains slightly later than those immediately under the beater.
function scatter(f,parent,kind,amount){
  const random=rng(kind==='low'?62371:62039);
  const grains=seq(amount,()=>[random(.066,.848),random(0,TAU),random(.61,3.43),
    random(.019,.46),random(0,.026),random()]);
  const geo=new T.BufferGeometry();
  const positions=new T.Float32BufferAttribute(new Float32Array(amount*3),3);
  positions.setUsage(T.DynamicDrawUsage);
  geo.setAttribute('position',positions);
  geo.setAttribute('weight',new T.Float32BufferAttribute(grains.map(g=>g[5]),1));
  const amp=U(0),size=U(1);
  const cloud=new T.Points(geo,new T.ShaderMaterial({
    uniforms:{amp,size},transparent:true,depthWrite:false,
    vertexShader:`
      attribute float weight;
      uniform float amp,size;
      varying float intensity;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(size*(.9+weight*2.75)/max(.02,-eye.z),1.,10.);
        intensity=(.31+.67*weight)*(.26+amp*1.44);
      }`,
    fragmentShader:`
      varying float intensity;
      void main(){
        float a=1.-smoothstep(.02,.5,length(gl_PointCoord-vec2(.5)));
        gl_FragColor=vec4(2.38,1.113,.37,a*intensity);
      }`
  }));
  cloud.name=kind+'-grains';
  cloud.layers.set(1);cloud.frustumCulled=false;
  parent.add(cloud);
  return (state,quiet,h)=>{
    amp.value=state.energy*(quiet?.14:1);
    size.value=h/780;
    const lifted=state.age<.77;
    for(let i=0;i<amount;i++){
      const [d,a,v,p,wait]=grains[i];
      const t=lifted?max(0,state.age-d*.069-wait):0;
      const speed=v*(.43+.57*state.strength)*(quiet?.47:1);
      const y=max(0,t*(speed-4.905*t));
      const r=d+p*y*(.81+.17*cos(state.index+17*i));
      positions.setXYZ(i,r*cos(a),.004+y,r*sin(a));
    }
    positions.needsUpdate=true;
  };
}

function shell(f,g,small) {
  const b=f.batch(g);
  const shell=f.geo('lacquer-shell',()=>profile([[.004,-1.676],[.813,-1.676],[.95,-1.64],
    [1.046,-1.577],[1.14,-1.22],[1.19,-.815],[1.14,-.41],[1.046,-.088],[1.01,-.017]],72));
  f.mesh(g,shell,small?0x183c46:0x811a12,'glaze');
  for(const y of [-.024,-1.613]){
    b.ring(0,y,0,1.018,.034,0x331916,'leather',68,PI/2);
    b.ring(0,y<=-1?y+.153:y-.153,0,1.089,.029,0xc99846,'metal',68,PI/2);
    b.ring(0,y<=-1?y+.191:y-.191,0,1.096,.012,0xe0bb71,'metal',58,PI/2);
    for(let i=0;i<63;i++){
      const a=TAU*i/63;
      b.dot(1.02*cos(a),y+.025,1.02*sin(a),.023,i%3===0?0xb57b33:0x2c1d18,'metal',.73);
    }
  }
  for(let i=0;i<29;i++){
    const a=TAU*i/29;
    const pt=(angle,y,r)=>[r*cos(angle),y,r*sin(angle)];
    b.rod(pt(a,-.172,1.095),pt(a+.094,-.821,1.215),.014,mat.hemp,'rope',6);
    b.rod(pt(a+.094,-.821,1.215),pt(a+.197,-1.476,1.093),.014,mat.hemp,'rope',6);
    b.dot(...pt(a+.094,-.821,1.218),.032,0xe2a853);
    b.dot(...pt(a,-.114,1.061),.039,0x23191a);
  }
  b.put(f.cylinder(26,.79),0x39262a,'iron',0,-2.79,0,.619,2.469,.619);
  b.ring(0,-1.693,0,.833,.063,mat.brass,'metal',48,PI/2);
  b.ring(0,-1.935,0,.611,.039,mat.gold,'metal',48,PI/2);
  b.ring(0,-2.063,0,.583,.021,mat.brass,'metal',48,PI/2);
  b.seal();
}

function drumRig(f,stage,kind,x,y,z,yaw,tilt,scale){
  const small=kind==='mid';
  const outer=group(stage,x,y,z);
  outer.rotation.x=tilt;
  const root=group(outer,0,0,0,yaw,scale);
  const membrane=hide(f,root,kind);
  const debris=scatter(f,root,kind,small?367:973);
  shell(f,root,small);
  // A hinged bachi driven by a telescopic ram at the far end of its lever.
  const axle=1.58,pivot=.711;
  const radius=small?.164:.198;
  const length=Math.hypot(axle,pivot-radius);
  const arm=group(root,axle,pivot,0);
  arm.name=kind+'-arm';
  const frame=f.batch(root);
  for(const d of [-1,1]){
    frame.box(axle,-.684,d*.173,.114,2.795,.086,0x542919,'paint');
    frame.rod([axle,.013,d*.173],[axle+.62,-1.34,d*.173],.042,mat.rust,'metal');
    frame.rod([axle,-.23,d*.173],[.72,-1.85,d*.173],.047,mat.iron,'iron');
    frame.ring(axle,pivot,d*.209,.146,.23,mat.brass,'metal',33);
    frame.ring(axle,pivot,d*.226,.082,.22,mat.iron,'iron',27);
    frame.dot(axle,pivot,d*.245,.058,mat.gold,'metal',1,.56);
  }
  frame.rod([axle,pivot,-.21],[axle,pivot,.21],.121,mat.brass,'metal',32);
  frame.box(1.928,-1.336,0,.984,.183,.522,0x481917,'paint');
  frame.box(1.503,-1.778,0,1.93,.183,.523,mat.iron,'iron');
  frame.seal();

  const beam=f.batch(arm);
  beam.rod([-length+.044,0,0],[.599,0,0],.058,0xc3975c,'wood',26);
  for(const [p,w,r,col,kind] of [[-length+.184,.14,.089,mat.brass,'metal'],
     [-length+.29,.061,.067,0x402c20,'leather'],[-.403,.325,.072,0xae2712,'cloth'],
     [.381,.26,.132,mat.iron,'iron'],[.378,.094,.136,mat.brass,'metal']]){
    beam.rod([p-w/2,0,0],[p+w/2,0,0],r,col,kind,22);
  }
  for(let j=0;j<9;j++){
    const p=-.56+j*.039;
    beam.ring(p,0,0,.073,.065,j%3===0?mat.gold:0x491815,'rope',22,0,PI/2);
  }
  beam.seal();
  // The striking cap is a free bearing. Its bottom pole stays on the local
  // vertical, so the sampled surface vertex coincides with the membrane.
  const cap=f.mesh(arm,f.geo('bachi-ball',()=>new T.SphereGeometry(1,48,32)),
    small?0xf1d0a1:0xeec793,'wood',-length,0,0,radius);
  cap.name=kind+'-mallet';
  const collar=group(cap);
  f.rim(collar,0,.426,0,.913,.064,0x631810,'leather',48,PI/2);
  f.rim(collar,0,.537,0,.85,.046,mat.gold,'metal',48,PI/2);
  f.rim(collar,0,.635,0,.779,.044,0x5d1b11,'leather',48,PI/2);
  const ram=f.mesh(root,f.cylinder(23),mat.silver,'polish');
  const sleeve=f.mesh(root,f.cylinder(21),0x68231b,'paint');
  const piston=V(axle+.591,-1.213,0);
  const pin=f.orb(arm,.583,0,0,.098,mat.brass,'metal');
  const end=V(),coupling=V();
  const flare=halo(f,root,0,.078,.11,1.62,small?0x75d4eb:0xffae4b,0);
  return (lane,quiet,height)=>{
    const state=stroke(lane,kind,scale);
    const compression=state.compression/scale;
    const gap=state.gap/scale;
    const angle=Math.asin((pivot-radius+compression-gap)/length);
    arm.rotation.z=angle;cap.rotation.z=-angle;
    arm.updateMatrix();
    end.copy(pin.position).applyMatrix4(arm.matrix);
    coupling.copy(piston).lerp(end,.61);
    axis(ram,piston,end,.047);axis(sleeve,piston,coupling,.103);
    const x=axle-length*cos(angle);
    membrane(state,compression,gap,x,quiet);
    debris(state,quiet,height);
    flare.material.uniforms.intensity.value=state.energy*(quiet?.015:.113);
    return state;
  };
}

// Hammered brass cymbals. One stays fixed to the stand, the other slides
// on the clutch rod. The outer lips meet first and then flex under load.
function cymbals(f,stage){
  const scale=.788;
  const root=group(stage,1.93,.511,-.383,0,scale);
  root.rotation.x=.192;
  const b=f.batch(root);
  b.put(f.cylinder(25),0x84603d,'metal',0,-1.19,0,.043,4.91,.043);
  b.put(f.cylinder(31),0x62241f,'paint',0,-2.279,0,.087,3.48,.087);
  b.put(f.cylinder(32),0x241714,'leather',0,-.283,0,.157,.132,.157);
  for(const y of [-.47,-.795,-1.872])b.ring(0,y,0,.108,.23,mat.gold,'metal',27,PI/2);
  for(let i=0;i<3;i++){
    const a=i*TAU/3;
    b.rod([.007,-1,0],[.671*cos(a),-3.57,.671*sin(a)],.036,mat.iron,'iron',10);
  }
  b.seal();
  const dome=f.geo('beaten-brass',()=>profile([[.061,.232],[.124,.235],[.185,.22],[.231,.158],
    [.317,.119],[.467,.091],[.601,.059],[.762,.036],[.947,.015],[1,0],[1,.013],
    [.976,.026],[.741,.055],[.558,.091],[.373,.119],[.271,.145],[.207,.231],[.162,.25],[.061,.251]],92));
  const sheen=U(0);
  const metal=finishMaterial(f.u,'metal',C(0xe8a647),{
    fragmentShader:'uniform float gleam;\n'+surface.replace('// HOOK_SURFACE',`
      float r=length(p.xz);
      float engrave=.5+.5*cos(r*381.);
      height+=.18*engrave;
      relief=.0019;
      base*=.82+.23*engrave;
      rough=.28+.076*pits;
      glow=gleam*(.073+.96*smoothstep(.709,.78,r));
    `)
  });
  metal.uniforms.gleam=sheen;
  const top=f.mesh(root,dome,0xffffff,metal),bottom=f.mesh(root,dome,0xffffff,metal);
  top.name='high-top';bottom.name='high-bottom';
  bottom.rotation.x=PI;
  const clutch=group(root);
  f.drum(clutch,0,.343,0,.097,.183,0x3f221e,'leather');
  f.drum(clutch,0,.411,0,.128,.039,mat.gold,'metal');
  f.drum(clutch,0,.458,0,.094,.061,mat.iron,'iron');
  return (lane,quiet)=>{
    const state=stroke(lane,'high',scale);
    const t=state.age;
    const ring=t<.3?.031*sin(t*94)*exp(-13*t):0;
    const gap=state.gap/scale;
    const wobble=ring*smooth(0,.056,gap)*state.strength;
    top.rotation.z=wobble;top.position.y=gap+abs(sin(wobble));
    top.scale.y=1-state.compression*4;
    clutch.position.y=top.position.y-.24*state.compression*4;
    sheen.value=state.energy*(quiet?.18:.94);
    return state;
  };
}

// A solenoid below the open corner triangle plays the soft subdivisions.
// Its vertical striker meets the bottom of the horizontal bar from below.
function triangle(f,stage){
  const root=group(stage,-.841,.879,-2.392,.153);
  const bell=group(root);
  const silver=finishMaterial(f.u,'metal',C(0xcbe8ff));
  const r=.026,ball=.048;
  const bar=f.rod(bell,[-.354,0,0],[.354,0,0],r,0xffffff,silver,24);
  bar.name='extra-bar';
  f.cord(bell,[[.352,0,0],[.392,.021,0],[.385,.081,0],
    [.232,.346,0],[.058,.624,0],[0,.657,0],[-.058,.624,0],[-.223,.35,0],
    [-.378,.098,0]],r,0xffffff,silver,12,58);
  f.rim(root,0,.69,0,.079,.115,mat.gold,'metal',24,0).rotation.y=PI/2;
  f.rod(root,[0,.76,0],[0,1.33,0],.011,mat.hemp,'rope');
  f.rod(root,[0,-3.321,-.466],[0,1.33,-.466],.046,mat.iron,'iron');
  f.rod(root,[0,1.32,-.466],[0,1.32,.09],.036,mat.brass,'metal');
  f.rod(root,[0,-.619,-.466],[0,-.619,0],.059,mat.iron,'iron');
  f.drum(root,0,-.579,0,.086,.49,0x631d12,'paint');
  f.drum(root,0,-.35,0,.091,.064,mat.brass,'metal');
  const plunger=group(root);
  f.drum(plunger,0,-.17,0,.019,.34,mat.silver,'metal');
  const cap=f.orb(plunger,0,0,0,ball,mat.gold,'metal');
  cap.name='extra-mallet';
  return (lane,quiet)=>{
    const state=stroke(lane??silence,'extra',1);
    bell.position.y=state.compression;
    const t=state.age;
    bell.rotation.y=t<.31?.139*state.strength*sin(56*t)*exp(-12*t)*(quiet?.3:1):0;
    plunger.position.y=bell.position.y-r-ball-state.gap;
    silver.uniforms.finish.value.z=state.energy*(quiet?.38:2.64);
    return state;
  };
}

function hall(f,root){
  const b=f.batch(root),r=rng(8224);
  b.put(f.cylinder(102),0x2f1a1a,'wood',0,-2.52,0,6.44,.412,6.44);
  for(let j=0;j<5;j++){
    b.ring(0,-2.293,0,2.51+j*.61,.011,mat.brass,'metal',84,PI/2);
    b.ring(0,-2.286,0,2.61+j*.61,.008,0x711a12,'paint',84,PI/2);
  }
  for(let i=0;i<96;i++){
    const a=TAU*i/96;
    b.box(4.72*cos(a),-2.279,4.72*sin(a),.182,.049,.72,i%3?mat.iron:mat.brass,'iron',0,-a+.07);
  }
  for(let i=0;i<27;i++){
    const a=i*PI/26;
    const x=6.316*cos(a),z=-5.33*sin(a)-1.976;
    const h=r(3.69,8.1);
    b.put(f.cylinder(24),i%2?0x632316:0x874724,'metal',x,h*.5-3,z,.131,h,.131);
    for(let j=0;j<3;j++)b.ring(x,h-3-.157*j,z,.144,.145,mat.gold,'metal',27,PI/2);
    if(i%3===0){
      b.box(x,.71,z-.72,.346,11.7,.346,0x441510,'wood');
      const y=r(1.017,3.36);
      b.put(f.cylinder(18,.91),0x90330d,'lit',x,y,z+.419,.236,.81,.236);
      b.box(x,y+1.1,z+.419,.029,2.07,.029,mat.iron,'iron');
      for(const d of [-1,1])b.put(f.cylinder(20),0x351619,'iron',x,y+d*.396,z+.419,.236,.066,.236);
    }
  }
  for(let i=-2;i<3;i++){
    b.ring(0,.26,-4.77,3.089+i*.119,.011,i%2?mat.brass:0x561817,'metal',106);
  }
  for(let i=0;i<59;i++){
    const a=PI*i/58;
    b.box(3.33*cos(a),.26+3.33*sin(a),-4.74,.054,.29,.077,
      i%3?0x9c632b:0xa94608,i%3?'metal':'ember',0,0,a-PI/2);
  }
  b.seal();
  mist(f,root,seq(17,()=>[r(-9,9),r(-3,2),r(-13,-4),r(5,11),r(2,6)]),0x73200e,.44,.196);
  weather(f,root,'embers',{size:.024,wind:.48,opacity:.82,speed:1.96,count:413,range:13});
}

export function drum(f,root){
  hall(f,root);
  const bass=drumRig(f,root,'low',0,0,.228,1.123,.158,1.133);
  const answer=drumRig(f,root,'mid',-1.72,.544,-1.279,PI-.47,.237,.764);
  const hat=cymbals(f,root);
  const tick=triangle(f,root);
  return s=>{
    const {shot,still}=s;
    const low=bass(s.rhythm.low,still,s.height);
    const mid=answer(s.rhythm.mid,still,s.height);
    const high=hat(s.rhythm.high,still);
    const extra=tick(s.rhythm.extra,still);
    s.impact=root.userData.impact={low,mid,high,extra};
    const force=still?.23:1;
    const body=low.energy*force,side=mid.energy*force,metal=high.energy*force;
    mood(s,'night',{shadow:[0,.26,-.411,4.3],density:.053,fog:0x54262b,veil:.527,
      ambient:.533,ev:.977,rays:.116,bloom:.254,sun:[-.36,.57,-.62],disc:0,sky:.36});
    const u=f.u;
    u.sunLux.value.setHex(0xffc387).multiplyScalar(3.97);
    u.skyLux.value.setHex(0x8ba8d4).multiplyScalar(.545);
    lamp(s,0,[-.38,.611,.622],0xffaf49,.414+body*2.26,.341);
    lamp(s,1,[-1.54,1.223,-.896],0x60c0ff,1.13+3.451*side,.317);
    lamp(s,2,[1.611,1.63,-.37],0xffcd6e,1.535+metal*.86,.21);
    lamp(s,3,[.19,1.697,-3.26],0xff431c,6.71+1.67*body,.471);
    if(shot==='mallet'){
      lens(s,39,[[-.746,.832,2.878,0,.566,.147,.059,41.5],
        [-.964,1.39,3.573,-.19,.386,-.13,-.09,39],
        [.321,2.412,3.8,0,.283,-.163,.054,39]],.009);
    }else if(shot==='tutti'){
      lens(s,46,[[-1.639,1.11,3.862,-.311,.284,-.21,-.162],
        [.442,1.374,3.391,.031,.343,-.079,.136]],.008);
    }else if(shot==='brass'){
      lens(s,39,[[3.317,.882,.938,1.741,.485,-.264,.126],
        [2.617,1.429,1.868,1.511,.421,-.175,-.073]],.008);
    }else{
      lens(s,50,[[1.42,1.746,3.339,-.188,.31,-.269,.112],
        [-.333,3.32,3.056,-.373,.247,-.308,-.136],
        [-1.193,1.37,2.971,-.568,.481,-.416,.089]],.004);
    }
  };
}
