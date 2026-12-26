import {T,C,V,U,PI,TAU,max,min,sqrt,abs,exp,floor,sin,cos,mix,pow,fract,seq,group,pose,rng,skin,reshape,curve,mat,smooth,axis,lens} from '../craft.js';
import {surface,finishMaterial} from '../surface.js';
import {mood,lamp} from '../atmosphere.js';
import {weather,mist,streamer,flags} from '../weather.js';
import {cable,spotlight,aerial} from '../architecture.js';
import {traveller} from '../traveller.js';
import {birds} from '../props.js';

export {drum} from './percussion.js';

const mineralHeight=(x,z)=>-.035+.64*smooth(8,61,abs(z))*(1.+sin(x*.072+z*.114));

// Match the two triangles of the salt mesh. Even at the back of the parade
// each six-legged platform follows the actual slope beneath its feet.
function ground(x,z) {
  const step=560/110;
  const u=x/step,v=-z/step,i=floor(u),j=floor(v);
  const a=fract(u),b=fract(v);
  const y=(i,j)=>mineralHeight(step*i,-step*j);
  if(a+b<=1)return y(i,j)*(1-a-b)+y(i+1,j)*a+y(i,j+1)*b;
  return y(i+1,j)*(1-b)+y(i,j+1)*(1-a)+y(i+1,j+1)*(a+b-1);
}
export function saltland(f,root,seed=1271,cliff=false){
  const b=f.batch(root),r=rng(seed);
  const slab=f.geo('salt-floor',()=>skin(110,110,(u,v)=>{
    const x=560*(u-.5),z=560*(.5-v);
    return [x,mineralHeight(x,z),z];
  }));
  const mineral=finishMaterial(f.u,'wet',C(0xe6d8cd),{fragmentShader:surface.replace('// HOOK_SURFACE',`
    vec2 q=vW.xz*.311;
    q+=.086*vec2(w.x,grit3.r);
    q.y*=1.154701;
    vec2 pt=fract(q),tile=floor(q);
    vec2 neighbours=vec2(8.,9.);
    for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
      vec2 other=vec2(float(x),float(y));
      vec2 offset=vec2(hash(tile+other),hash(tile+other+71.))*.69+.155;
      vec2 dist=other+offset-pt;
      float delta=dot(dist,dist);
      neighbours=vec2(min(neighbours.x,delta),min(neighbours.y,max(neighbours.x,delta)));
    }
    float crack=(1.-smoothstep(.0,.049,neighbours.y-neighbours.x))*(.48+.72*grit3.r)*exp(-vD*.014);
    base*=.69+.42*w.r-crack*.79;
    rough=clamp(.21+.51*w.y+.3*crack,.14,.78);
    relief=.032;
    height+=crack;
  `)});
  if(!cliff)f.mesh(root,slab,0xffffff,mineral);
  const tower=f.geo('salt-stack',()=>skin(13,22,(u,v)=>{
    const a=u*TAU;
    const w=(1.-.76*v**3)*(1+.151*sin(a*8+.74*sin(v*12))+.092*sin(v*58)+.131*cos(v*17))*(1.+.12*sin(a*21));
    return [cos(a)*w+v**3*.61,v,sin(a)*w];
  },true));
  for(let i=0;i<111;i++){
    const a=r(0,TAU),d=r(62,187),w=r(3,19),h=r(21,93);
    const x=d*cos(a),z=d*sin(a);
    b.put(tower,r.pick([0xa78365,0x84503d,0x664f49,0x964936]),'cliff',x,-3,z,w,h,w*r(.48,1.1),r(-.136,.132),a,r(-.139,.169));
  }
  b.seal();
  mist(f,root,seq(28,()=>[r(-151,151),r(.19,11),r(-140,-39),r(36,97),r(5,16)]),0xd8b996,.61);
}
function silkPanel(f,p,a,w,h,col,tint){
  const geom=skin(52,10,(u,v)=>[u,v,0]);
  const paint=finishMaterial(f.u,'cloth',C(col),{fragmentShader:surface.replace('// HOOK_SURFACE',`
    float d=min(vUV.y,1.-vUV.y);
    float gilt=1.-smoothstep(.0,.007,abs(d-.073));
    gilt+=1.-smoothstep(.0,.003,abs(d-.091));
    float zig=1.-smoothstep(.003,.012,abs(d-.141-.026*cos(149.*vUV.x)));
    base=mix(base,vec3(.94,.472,.149),sat(gilt+zig*.78));
    wrap=.34;
  `)});
  f.mesh(p,geom,0xffffff,paint);
  return t=>reshape(geom,52,10,(u,v)=>{
    const wave=6.78*u-2.76*t+a;
    const fold=.281*sin(2.33*wave+.37*v)+.081*cos(4.31*wave+v);
    return [u*w,h*(v-.5)+u*.71*cos(wave)+.127*sin(wave*3.4),h*u*(.49*sin(wave)+fold)+.113*v];
  });
}
export function silk(f,root){
  const r=rng(936),panels=[];
  for(let i=0;i<11;i++){
    const x=r(-4,-2),z=-1.29-i*2.93,h=r(2.411,3.35);
    f.drum(root,x,.36,z,.062,10.95,mat.rust,'wood');
    const support=group(root,x,h,z,r(-.151,.118));
    panels.push(silkPanel(f,support,i,11,3.6,i%3?0x990805:0xb41b09));
    f.orb(root,x,5.813,z,.14,mat.gold);
  }
  saltland(f,root);
  return s=>{
    mood(s,'salt',{shadow:[0,3,0,8],density:.012,ev:.93,sunlight:6.19,rays:.19});
    panels.forEach((p,i)=>p(s.t*.78+i));
    lens(s,47,[[-.43,3.21,2.2,1.32,3.021,-1.5,.02],[2.67,3.74,3.72,-1.61,2.81,-1.64,-.41],
      [10.61,4.71,3.33,2.33,2.94,-5.34,-.71]],.0056);
  };
}

// A painted porcelain face. Coordinates on the curved shell drive the swept
// brows, vermilion eye paint, lips, and the crown of broken gold leaf.
export function mask(f,parent,large=false,detail=large){
  const key='lacquer-mask';
  let porcelain=f.tools.get(key);
  if(!porcelain){
    porcelain=finishMaterial(f.u,'bone',C(0xf9ebd3),{fragmentShader:surface.replace('// HOOK_SURFACE',`
      vec2 q=(vUV-.5)*2.;
      float x=abs(q.x),y=q.y;
      float eyes=y-.113-.27*(x-.4);
      float pupil=length(vec2((x-.419)*3.87,eyes*18.4));
      float stroke=length(vec2((x-.416)*2.93,(eyes-.04)*6.2));
      float brow=abs(y-.444-.159*(x-.24)+.234*sin(x*5.73));
      float red=smoothstep(.017,.01,brow)*step(.296,x)*step(x,.89);
      red+=1.-smoothstep(.148,.169,length(vec2(x-.581,y+.121)));
      red+=1.-smoothstep(.79,.91,stroke);
      red+=1.-smoothstep(.94,1.01,length(vec2(x*3.46,(y+.528-.032*cos(18.*x))*14.1)));
      vec3 lacquer=vec3(.53,.018,.007);
      base=mix(base,lacquer,sat(red));
      base=mix(base,vec3(.007,.006,.011),1.-smoothstep(.84,1.,pupil));
      base=mix(base,vec3(.018,.011,.01),smoothstep(.027,.0,abs(y+.509))*step(x,.18));
      float gold=1.-smoothstep(.072,.091,length(vec2(x,y-.506)));
      gold+=smoothstep(.711,.725,y+.051*cos(q.x*10.));
      gold+=1.-smoothstep(.004,.014,abs(y-.681+.049*cos(q.x*10.)));
      base=mix(base,vec3(.88,.424,.061),sat(gold));
      metal=.31*sat(gold);
      rough=.34;
      relief=.0016;
    `.replace('smoothstep(.017,.01,brow)','(1.-smoothstep(.01,.017,brow))').replace('smoothstep(.027,.0,abs(y+.509))','(1.-smoothstep(.0,.027,abs(y+.509)))'))});
    porcelain.userData.print='mask';f.tools.set(key,porcelain);
  }
  const face=f.geo('ceramic'+detail,()=>skin(detail?58:15,detail?54:16,(u,v)=>{
    const y=(v-.5)*2,x=(u-.5)*2,w=sqrt(max(.0,1.-y*y));
    const nose=.172*Math.exp(-x*x*56.-((y+.093)**2)*9.);
    const cheek=.053*Math.exp(-((abs(x)-.48)**2)*14.-((y+.242)**2)*24);
    const eye=.084*Math.exp(-((abs(x)-.41)**2)*15.-((y-.116)**2)*144);
    const lip=.071*Math.exp(-x*x*9.-((y+.506)**2)*66.);
    return [w*sin(x*1.43)*(.74+y*.122),y,w*.598*cos(1.38*x)+nose+cheek+lip-eye];
  }));
  f.mesh(parent,face,0xffffff,porcelain);
  f.orb(parent,0,.066,-.151,.752,0x201c1d,'leather',1.37,.66);
  if(!large)return;
  const b=f.batch(parent);
  for(let i=-18;i<=18;i++){
    const a=i*.078;
    const x=sin(a),y=cos(a);
    const h=1.169+.281*cos(a*4.)+.039*(i%2);
    b.rod([x*.52,.473+y*.32,-.183],[x*h,.41+y*h,-.293],.017,mat.gold);
    b.box(x*h,.41+y*h,-.293,.038,.349,.031,i%2?0x764420:0xe3bb6d,'metal',0,0,-a);
    b.dot(x*h,.41+y*h,-.238,.032,mat.amber,'lit');
  }
  for(let d of [-1,1]){
    b.ring(.714*d,-.097,.129,.167,.061,mat.gold);
    for(let i=0;i<8;i++)b.dot(.71*d,-.256-i*.086,.129,.031,0xdf9c56);
    b.put(f.cylinder(9,.19),0xb31c0b,'cloth',.714*d,-1.016,.123,.101,.401,.101);
    for(let j=0;j<9;j++){
      b.box(d*(.71+j*.046),.162,-.221,.061,1.62+.3*cos(j),.134,0x151419,'wood',0,0,-d*.116);
    }
  }
  b.seal();
}
// Individual crystals leap out from the rim of the contact patch. Gravity
// brings them back while this foot is still bearing the platform's weight.
function saltSpray(f,foot,seed) {
  const r=rng(seed),batch=f.batch(foot),stamp=new T.Object3D();
  const gem=f.geo('salt-crystal',()=>new T.OctahedronGeometry(1));
  const grains=seq(134,()=>{
    batch.put(gem,r.pick([0xdcb89b,0xe9c295,0xfff7e9,0xffddae]),'wet',0,0,0,1);
    return [r(0,TAU),r(1.04,5.9),r(.4,2.39),r(.008,.046),r(-17,17)];
  });
  const [spray]=batch.seal();
  spray.name='foot-salt';
  spray.layers.set(1);spray.frustumCulled=false;
  const haze=mist(f,foot,seq(9,i=>[.96*cos(TAU*i/9),.175,.96*sin(TAU*i/9),r(1.35,2.83),r(.39,.94)]),0xf7cea2,.54,.3);
  return (age,force)=>{
    spray.visible=haze.visible=age>=0&&age<.538&&force>.03;
    if(!spray.visible)return;
    haze.material.uniforms.opacity.value=.47*force*smooth(0,.041,age)*(1-smooth(.089,.534,age));
    let n=0;
    for(const [a,speed,up,size,spin] of grains){
      const y=age*(up*(.68+.36*force)-4.905*age);
      if(y<0)continue;
      const rad=.51+age*speed*(.42+.58*force);
      stamp.position.set(rad*cos(a),y+size+.0225,rad*sin(a));
      stamp.scale.set(size,.66*size,.39*size);
      stamp.rotation.set(spin*age,a,spin*age*.82);
      stamp.updateMatrix();
      spray.setMatrixAt(n++,stamp.matrix);
    }
    spray.count=n;
    spray.instanceMatrix.needsUpdate=true;
  };
}
function float(f,parent,detailed=true,variant=0) {
  const root=group(parent),body=group(root),face=group(body,0,2.92,.691);
  face.scale.setScalar(2.666);mask(f,face,true);
  if(variant){
    const original=face.children[0].material;
    // The colourways share the same lighting, depth textures and camera.
    // Cloning a shader would also attempt to clone its live render targets.
    const key='lacquer-colourway-'+(variant%2);
    let finish=f.tools.get(key);
    if(!finish){
      const fragmentShader=original.fragmentShader.replace('metal=.31*sat(gold);',variant%2?
        'base=mix(base*vec3(.032,.047,.059),vec3(.91,.39,.029),sat(gold+red));metal=.61;':
        'base=mix(base*vec3(.79,.09,.036),vec3(.026,.009,.004),sat(red));metal=.27;');
      finish=finishMaterial(f.u,'bone',original.uniforms.pigment.value,{fragmentShader});
      finish.userData.print='mask';
      f.tools.set(key,finish);
    }
    face.children[0].material=finish;
    for(const d of [-1,1]){
      f.cord(face,[[d*.59,.49,.02],[d*.95,.79,-.23],[d*1.32,1.21,-.13],[d*1.19,1.74,.16]],.057,mat.brass,'metal');
      f.cord(face,[[d*.94,.82,-.21],[d*1.52,.916,-.31],[d*1.71,1.37,-.14]],.032,mat.iron,'metal');
    }
  }
  const b=f.batch(body);
  b.box(0,.0,0,7.41,.564,4.47,0x623d31,'wood');
  b.box(0,-.18,0,7.87,.184,4.74,mat.brass,'metal');
  b.box(0,.261,0,7.77,.178,4.66,0xb1170b,'paint');
  for(let i=-12;i<=12;i++){
    b.box(i*.304,.0,2.28,.086,.51,.167,mat.brass,'metal');
    b.put(f.cylinder(12),0xff6f1b,'lit',i*.304,-.536,2.223,.107,.406,.117);
  }
  const veils=[];
  for(let d of [-1,1]){
    for(let k=0;k<4;k++){
      const x=d*(3.627-k*.44),h=5.34+k*.473;
      b.rod([x,-.227,-k*.596],[x,h,-k*.596],.046,mat.brass);
      b.dot(x,h,-k*.596,.109,mat.gold);
      if(k<2||detailed){
        const cloth=streamer(f,body,x,h-.56,-k*.596,5.3+k,.864,0xb2230d,d+k,.288);
        cloth.flag.rotation.y=PI*.54;
        veils.push(cloth);
      }
      b.rod([x,.27,-k*.596],[x*.736,h*.556,-k*.596-1.17],.061,0x533222);
    }
  }
  b.seal();
  const legs=[];
  for(let i=-1;i<=1;i++)for(let d of [-1,1]){
    const g=group(root);
    const femur=f.mesh(g,f.cylinder(10,.67),0x6c4127,'wood');
    const shin=f.mesh(g,f.cylinder(11,1.54),0x46241b,'wood');
    const tendon=f.mesh(g,f.cylinder(9),mat.brass,'metal');
    const cap=f.orb(g,0,0,0,.274,0x8c2c16,'paint');
    const collars=seq(5,j=>f.mesh(g,f.cylinder(14),j%2?mat.brass:mat.iron,'metal'));
    const servo=f.mesh(g,f.cylinder(11),mat.brass,'metal');
    const joint=f.mesh(g,f.cylinder(20),0x323638,'iron');
    const foot=group(g);
    const sole=f.drum(foot,0,.146,0,.533,.247,mat.iron,'iron',14,.71);
    sole.name='sole';
    f.drum(foot,0,.281,0,.354,.019,mat.gold);
    f.drum(foot,0,.437,0,.237,.44,mat.rust,'metal');
    const scatter=detailed?saltSpray(f,foot,391+73*i+d):null;
    legs.push({g,foot,shin,femur,tendon,cap,d,i,collars,servo,joint,scatter});
  }
  return {root,body,move(t,beat,low,still){
    const impulse=low.age<.55&&low.age>=0?low.strength*sin(low.age*25)*exp(-low.age*8):0;
    const hip=6.284+ground(root.position.x,root.position.z)+.176*sin(beat*PI)**2-.48*impulse;
    body.position.y=hip;
    body.rotation.set(.033*cos(beat*PI*.5)-.037*impulse,.036*sin(t),.047*sin(beat*PI));
    face.rotation.y=.131*sin(t*1.24);
    face.rotation.x=.078+.126*cos(t*.42)+.087*impulse;
    veils.forEach(p=>p.blow(t,1.38));
    for(const {foot,shin,femur,tendon,cap,d,i,collars,servo,joint,scatter} of legs) {
      const phase=fract(beat*.5+(i===0?0:.5)+(d>0?0:.5)),swing=max(0,phase-.5)*2;
      const stride=phase<.5?1-4*phase:-1+2*smooth(0,1,swing);
      const h=V(i*2.679,hip,d*1.781);
      const toe=V(i*3.67,0,d*2.88+stride*.765);
      toe.y=ground(root.position.x+toe.x,root.position.z+toe.z)-.0225+sin(swing*PI)*1.27;
      const kn=V(i*3.49+sin(t)*.34,(hip+toe.y)*.51+.119,d*4.367+stride*.498);
      foot.position.copy(toe);cap.position.copy(kn);
      foot.rotation.x=.213*sin(swing*TAU);
      scatter?.(phase<.5?low.age:Infinity,low.strength*(still?.18:1));
      toe.y+=.377;
      axis(shin,toe,kn,.131);axis(femur,kn,h,.196);
      axis(servo,kn.clone().add(V(-.231,0,0)),toe.clone().add(V(-.211,.312,0)),.046);
      axis(joint,kn.clone().add(V(-.338,0,0)),kn.clone().add(V(.338,0,0)),.171);
      collars.forEach((o,k)=>{
        const t=[.092,.16,.714,.755,.896][k];
        axis(o,toe.clone().lerp(kn,t),toe.clone().lerp(kn,t+.029),.206);
      });
      axis(tendon,kn.clone().add(V(.23,0,0)),h.clone().add(V(.38,-.23,0)),.048);
    }
  }};
}
export function salt(f,root){
  saltland(f,root);
  const troupe=seq(5,i=>float(f,root,!i,i)),escort=traveller(f,root);
  troupe[0].root.name='lead-platform';
  const flock=birds(f,root,67,0x2a1c1a);
  const r=rng(7634);
  const fog=mist(f,root,seq(32,()=>[r(-11,12),r(.0,1.51),r(-8,8),r(2.46,8),r(1.54,4.16)]),0xe2c8a4,.49,.21);
  weather(f,root,'dust',{range:36,count:601,size:.06});
  return s=>{
    const {t,beat}=s,low=s.rhythm.low;
    const first=s.eventsAt(s.start).low.index+1;
    // Alternating tripods. Forward travel and the backwards motion of a
    // planted foot use precisely the same phase, even across an uneven beat.
    const pending=low.index<first;
    const phase=pending?-min(1,low.due/.6):
      low.index-first+low.age/(low.age+low.due);
    const z=phase*1.53-6.2;
    const close=s.shot==='footfall';
    mood(s,'salt',{density:.0072,ev:.741,sun:[.94,.39,.471],shadow:[0,5,z,18],rays:.08,veil:.53});
    for(const [i,g] of troupe.entries()){
      g.root.position.set(i?((i%2?1:-1)*13.756*Math.ceil(i/2)):0,.0,z-i*9.67);
      g.move(t+i*.426,phase+(i%2),low,s.still);
    }
    fog.position.z=z;fog.material.uniforms.opacity.value=.42+.29*s.kick;
    flock(t,6,14,z,19,3,8,1.21,.174);
    escort.root.position.set(-4.918,0,z+6);
    escort.move(t,beat*.5,{stride:.93,wind:1.4});
    lamp(s,0,[-2,6,z+4.11],0xff7a33,17,2);
    if(!close)lens(s,44,[[11.083,2.36,z+23.62,-1.63,6.14,z+2,.049],
      [-4.216,4.121,z+20.363,-1.83,6.896,z-.87,-.048],
      [-12.694,7.233,z+7.441,-1.179,6.849,z-1,-.087]],.0019);
    else lens(s,48,[[3.316,.345,z+7,.92,1,z+3,.092],
      [1.71,.653,z+2.87,-2.36,.62,z+2.39,.186],[-.62,.16,z-.926,-3.81,1.493,z-2.87,-.083]],.0034);
  };
}
