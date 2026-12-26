import { T, P, V, val, group, rand, seq, PI, TAU, sin, cos, min, max, abs, floor, mix, smooth, clamp, aim, dolly } from './forge.js';
import { display } from './broadcast.js';
import { common,vertex } from './light.js';
import { halo } from './observatory.js';

export function cityGlass(f) {
  const name='cityGlass';
  if(f.materials.has(name))return f.materials.get(name);
  const vert=vertex.replace('void main(){','varying vec2 panes; varying float seed; varying float cap;\nvoid main(){')
    .replace('mat3 m=mat3(instanceMatrix);',`mat3 m=mat3(instanceMatrix);
      vec3 dim=vec3(length(m[0]),length(m[1]),length(m[2]));
      cap=abs(normal.y);
      panes=uv*(dim.x<1.1?18.:1.)*vec2(abs(normal.x)>.5?dim.z:dim.x,dim.y)*vec2(1.28,1.55);
      seed=float(gl_InstanceID);
    `);
  const fragment=common+`
    varying vec2 panes;
    varying float seed;
    varying float cap;
    void main(){
      float s=floor(seed+.5);
      vec3 N=normalize(vN);
      vec3 c=vBase*(.27+.6*max(0.,dot(N,sun)));
      float fy=fract(panes.y),fx=fract(panes.x);
      float roof=cap;
      if(roof<.4){
        float h=hash(floor(panes)+s*2.57);
        float room=step(.17,fx)*step(fx,.85)*step(.23,fy)*step(fy,.73);
        float blinds=step(fy,.325)+.37;
        float light=step(.63+.13*sin(s+floor(panes.y)),h);
        vec3 bulbs=mix(lit,cool,step(.53,fract(s*.618)));
        c+=bulbs*(.29+.43*blinds+wave.w*.13)*light*room;
        c*=.92+.12*fy;
        c+=.04*min(1.,smoothstep(.91,1.,fx)+smoothstep(.9,.96,fy));
        float glint=pow(max(0.,dot(reflect(normalize(vW-cameraPosition),N),sun)),19.);
        c+=lit*.33*glint;
      }
      gl_FragColor=vec4(haze(c),1.);
    }
  `;
  const shader=f.shader(fragment,{},false,vert);
  f.materials.set(name,shader);return shader;
}
export function tower(f,b,x,y,z,w,h,d,r,detail=true) {
  b.put(f.cube,cityGlass(f),[0x172130,0x263041,0x273240,0x382b31,0x4c4540][floor(r(0,5))],
    x,y-h*.5,z,w,h,d);
  b.box(x,y,z,w+.07,.19,d+.07,P.coal);
  if(!detail)return;
  b.box(x+.1,y+.26,z,w*.57,.57,d*.46,P.slate);
  b.box(x-w*.23,y-.15,z+d*.495,w*.08,.32,.22,P.steel);
  if(r()<.46) {
    const a=r(1.3,5.8);
    b.box(x,y+a*.5,z,.087,a,.087,P.coal);
    b.box(x,y+a*.76,z,.94,.069,.1,P.coal);
    b.bead(x,y+a,z,.112,P.fire,'lit');
  } else if(r()<.65) {
    b.put(f.cylinder(12),'metal',P.rust,x,y+.897,z,.79,1.693,.79);
    b.put(f.cylinder(12),'polish',P.steel,x,y+1.712,z,.835,.155,.835);
  }
  if(r()<.42) b.box(x-w*.456,y-h*.5,z+d*.5,.058,h,.043,P.gold,'dim');
}
export function truss(b,a,c,width,n,depth=0,metal=P.steel) {
  const u=V(0,width*.5,depth),v=V(0,-width*.5,-depth);
  for (const d of [u,v]) b.rod(a.clone().add(d),c.clone().add(d),.077,metal);
  for(let i=0;i<n;i++){
    const m=a.clone().lerp(c,i/n),e=a.clone().lerp(c,(i+1)/n);
    b.rod(m.clone().add(i%2?u:v),e.clone().add(i%2?v:u),.047,metal);
  }
}
export function pylon(b,h=16,r=1,power=true) {
  const top=h*.742;
  const p=(j,k)=>V(cos(k*PI*.5+PI*.25)*r*(1.15-.83*j),j*top,sin(k*PI*.5+PI*.25)*r*(1.15-.83*j));
  for(let i=0;i<4;i++){
    const n=6;b.rod(p(0,i),p(1,i),.074,P.coal);
    for(let j=0;j<n;j++){
      b.rod(p(j/n,i),p((j+1)/n,i+1),.049,P.coal);
      b.rod(p(j/n,i+1),p((j+1)/n,i),.042,P.steel);
    }
    b.rod(p(1,i),V(0,h,0),.062,P.coal);
  }
  for(let j=0;j<3;j++) {
    const y=top*(1+j*.142),w=r*(j===1?2.52:1.94);
    b.box(0,y,0,2*w,.11,.17,P.coal);
    for(const dir of [-1,1]){
      b.rod(V(dir*w,y,0),V(0,y+.71,0),.045,P.bronze);
      if(power)b.put(newCylinder(b),'metal',P.steel,w*dir,y-.16,0,.119,.45,.119);
    }
  }
  b.bead(0,h,0,.154,P.fire,'neon');
}
const newCylinder=b=>b.f.cylinder(8);
export function skyline(f,p,seed,length,z,low=0,ratio=1) {
  const b=f.batch(p),r=rand(seed);
  let x=-length*.5;
  while(x<length*.5) {
    const w=r(2,6)*ratio,h=r(3,16)*ratio;
    tower(f,b,x,low+h,z+r(-1,1),w,h+8,3*ratio,r);
    x+=w+.24;
  }
  b.seal();
}
function bridgeSpan(f,root,index,signs) {
  const b=f.batch(root),r=rand(4512+index*305);
  // Direction of travel is -Z. Cable hang and sleepers repeat at the exact
  // distances the virtual locomotive travels in eighths of a bar.
  b.box(0,-.46,-12,11.5,.89,24.011,P.coal,'metal');
  b.box(0,.012,-12,4.45,.024,24,P.black,'matte');
  for (const dir of [-1,1]) {
    b.box(2.87*dir,.054,-12,.081,.096,24,P.fire,'lit');
    b.box(1.43*dir,.17,-12,.146,.24,24,P.silver,'polish');
    b.box(1.43*dir,.284,-12,.174,.037,24,P.gold,'metal');
    b.box(4.37*dir,.31,-12,.26,.64,24,P.bronze);
    b.box(4.37*dir,.652,-12,.12,.071,24,P.white,'lit');
    b.box(5.1*dir,.86,-12,.174,.085,24,P.slate);
    b.box(5.1*dir,1.5,-12,.174,.087,24,P.steel);
    for(let j=0;j<12;j++)b.box(5.1*dir,.776,-2*j,.12,1.6,.12,P.coal);
    for(let j=0;j<3;j++) {
      const x=dir*4.18;
      b.box(x,.28,-j*8-.62,.24,.54,4,P.black);
      b.box(x,.33,-j*8-.62,.45,.076,2.9,P.fire,'neon');
    }
    for(let j=0;j<4;j++){
      const x=r(9.5,13.1)*dir, z=-3.4-j*6, h=r(3.4,19.1);
      tower(f,b,x,h,z,6.5,h+28,5.31,r);
      if(j%2===0 && h>5) {
        const y=h-4,dx=dir*3.64;
        b.box(x-dx,y,z,.236,7.2,2.75,P.coal);
        b.put(f.plate,signs,r()<.5?P.red:P.teal,x-dx-dir*.127,y,z,2.59,6.75,1,[0,-dir*PI/2,0]);
        b.box(x-dx,y,z+1.35,.27,7.13,.084,P.gold,'lit');
      }
      tower(f,b,dir*r(18,24),r(11,29),z,7.9,62,6.1,r,false);
    }
    if(index%2===0) {
      b.basis(6.54*dir,-3,-13,0,0,0,.81);pylon(b,18,1.01);b.reset();
    }
    // The suspended wires and braced crossbeams are real tubes in space.
    for(let j=0;j<2;j++){
      const x=dir*(3.87+j*1.16),y=6.58+j*1.5;
      const pts=seq(9,i=>V(x,y-(.91+j*.67)*sin(PI*i/8),-3*i));
      for(let i=0;i<8;i++)b.rod(pts[i],pts[i+1],.031,P.black,'matte',4);
      b.box(x,y,-.02,.19,.17,.51,P.gold);
    }
  }
  for(let j=0;j<24;j++)b.box(0,.084,-j,4.12,.104,.37,j%3?P.bronze:P.steel,'matte');
  for(let j=0;j<2;j++) {
    const z=-12*j;
    for(const dir of [-1,1]) {
      const x=4.84*dir;
      b.box(x,3.84,z,.265,7.63,.35,P.coal);
      b.box(x,3.68,z+.19,.047,6.99,.032,P.bronze);
      b.rod(V(x,4.57,z),V(x*.58,6.72,z),.12,P.bronze);
      b.box(x*.93,3.96,z,.62,1.63,.43,P.black);
      for(let k=0;k<3;k++) b.put(f.cylinder(16),'neon',k===index%3?P.fire:P.gold,
        x*.93,4.48-k*.52,z+.237,.18,.142,.18,[PI/2,0,0]);
    }
    truss(b,V(-5,7.22,z),V(5,7.22,z),.827,14);
    b.box(0,6.757,z,2.11,.11,.36,P.white,'lit');
    for(let n=-1;n<2;n++)b.box(1.62*n,7.245,z+.071,.093,1.21,.201,P.silver);
  }
  b.seal();
}
export function express(f,root) {
  const ad=display(f,true);
  const spans=seq(6,i=>{
    const p=group(root);
    bridgeSpan(f,p,i,ad);return p;
  });
  const gate=group(root);
  const rims=seq(3,i=>halo(f,gate,4.12+i*.31,36,i===1?P.gold:P.rust,false));
  const road=group(root),reverse=group(root);
  const b=f.batch(reverse);
  const r=rand(1883);
  for(let j=0;j<32;j++){
    const x=r(3,25)*(j%2?1:-1), z=-r(2,105);
    tower(f,b,x,r(2,11),z,r(3,6),33,r(3,6),r,false);
  }
  b.seal();reverse.position.y=23;reverse.rotation.z=PI;
  const train=f.batch(road);
  for(let j=0;j<7;j++) {
    const z=-j*10.12;
    train.put(f.round,'polish',P.coal,0,0,z,2.52,3.41,10);
    for(const sign of [-1,1]){
      train.box(sign*1.264,-.38,z,.061,.18,9.61,P.red,'neon');
      for(let k=0;k<7;k++) train.box(sign*1.261,.42,z-3.66+k*1.22,.061,1.04,.946,k%3?P.white:P.gold,'lit');
    }
    train.box(0,.38,z+4.998,2.1,1.31,.083,P.slate,'polish');
    train.box(0,-.84,z+4.977,2.1,.165,.18,P.white,'neon');
    train.box(0,-2.03,z,1.41,.67,6,P.coal);
  }
  train.seal();
  return s=>{
    const {camera,u,still,v,kick,audio,t,down,env,fx}=s;
    const speed=v%2?24/.96:24/1.2;
    const distance=t*speed+7+v*27;
    for(let i=0;i<spans.length;i++) {
      const pos=distance-i*24;
      spans[i].position.z=pos-144*floor((pos+96)/144);
    }
    reverse.visible=v===3;
    const q=still?.52:u;
    const tilt=v%2 ? PI*smooth(.142,.851,q):0;
    env.depth.value.set(1.52,v>=2?.027:.041);
    env.sunDirection.value.set(-.024+sin(t*.31)*.094,.17,-1).normalize();
    env.disk.value.set(.154+audio.low*.019,1);
    gate.position.set(0,3.65,-(1-((t/4.8+.3)%1))*83+8.5);
    gate.visible=v===1||v===3;
    rims.forEach((o,j)=>{o.rotation.z=t*(j%2?.47:-.62)+j*.16;o.scale.setScalar(4.17+j*.26+.19*kick);});
    road.visible=v>1;
    road.position.set((v===2?1:-1)*3.38,2.73,-68+t*23.6);
    const sway=still?0:sin(t*.87);
    const altitude=still?2.39:1.35+1.5*(.5+.5*cos(TAU*q));
    const x=v>=2 ? -1.51*(v===2?1:-1)+.42*sway : 1.63*sway;
    const y=altitude+(.36+down*.15)+.078*audio.bass;
    const roll=still?0:tilt+.116*sin(t*1.3)*(v%2?2:1);
    fx.bloom=.41+.34*audio.air;
    aim(camera,x,y,.1,.18*cos(t*.91),2.96+.54*sin(t*.89),-17,roll,still?68:65+8*sin(t*.68)+2*kick);
  };
}
