import {T,P,V,group,PI,TAU,seq,clamp,fract,sin,cos,max,min,abs,sqrt,pow,smooth,up,val} from './forge.js';
import {surface,vertex,common} from './light.js';
import {television} from './broadcast.js';
import {horn} from './observatory.js';

// Factory for articulated crowds. The detached graph is the full hierarchy of
// bones and rigid parts. All copies of one part share a hardware draw call.
export function ensemble(parent, roots) {
  const bins = new Map(), matrix=new T.Matrix4(), buffer=[];
  for (const root of roots) {
    root.updateMatrixWorld(true);
    root.traverse(o=>{
      if(!o.isMesh)return;
      const id=o.geometry.uuid+o.material.uuid;
      if(!bins.has(id))bins.set(id,{geo:o.geometry,mat:o.material,list:[]});
      const bin=bins.get(id);
      if(o.isInstancedMesh){
        for(let j=0;j<o.count;j++){
          const m=new T.Matrix4(), c=new T.Color(1,1,1);
          o.getMatrixAt(j,m);if(o.instanceColor)o.getColorAt(j,c);
          bin.list.push({o,offset:m,c});
        }
      }else bin.list.push({o,c:new T.Color(1,1,1)});
    });
  }
  for(const {geo,mat,list} of bins.values()) {
    const out=new T.InstancedMesh(geo,mat,list.length);
    out.frustumCulled=false;
    out.instanceMatrix.setUsage(T.DynamicDrawUsage);
    list.forEach((item,i)=>out.setColorAt(i,item.c));
    parent.add(out);buffer.push({out,list});
  }
  return ()=>{
    for(const root of roots)root.updateMatrixWorld(true);
    for(const {out,list} of buffer) {
      for(let i=0;i<list.length;i++){
        const {o,offset}=list[i];
        if(offset) out.setMatrixAt(i,matrix.multiplyMatrices(o.matrixWorld,offset));
        else out.setMatrixAt(i,o.matrixWorld);
      }
      out.instanceMatrix.needsUpdate=true;
    }
  };
}
export function fabric(f) {
  const key='woven-red';
  if(f.materials.has(key))return f.materials.get(key);
  const vert=vertex.replace('vBase=pigment;',`
    vBase=pigment;
    float d=1.-uv.x;
    float flutter=time*5.1+d*8.4+uv.y;
    p.z+=d*(.135+.082*wave.w)*sin(flutter);
    p.y+=d*.088*sin(flutter-.9)+d*d*.061*cos(time*4.+uv.y*6.);
    n.x=.75*d*cos(flutter);
    n.y=-.18*d*sin(flutter);
    if(uv.y<.032 || uv.y>.968 || uv.x<.02)vBase=vec3(1.,.67,.21);
  `);
  const mat=f.shader(surface,{pigment:val(V(.98,.071,.045)),traits:val(V(.24,.15,.19))},true,vert);
  f.materials.set(key,mat);return mat;
}
export function pennant(f,root,size=1) {
  const flag=group(root);flag.scale.setScalar(size);
  f.rod(flag,V(0,-.82,0),V(0,2.12,0),.019,P.gold);
  f.orb(flag,0,2.139,0,.055,P.brass);
  f.mesh(flag,f.geo('flag',()=>new T.PlaneGeometry(1.32,.77,24,7)),fabric(f),null,-.66,1.67,0);
  flag.rotation.y=-PI/2;
  return flag;
}
export function shadow(f,p,x,z,w,d,alpha=.75) {
  const key='grounding'+alpha;
  if(!f.materials.has(key)) {
    const m=f.shader(common+`
      void main() {
        float a=1.-smoothstep(.015,.51,length(vUV-.5));
        gl_FragColor=vec4(.006,.003,.012,a*a*${alpha.toFixed(2)});
      }
    `,{},true);
    m.transparent=true;m.depthWrite=false;f.materials.set(key,m);
  }
  const o=f.mesh(p,f.plate,f.materials.get(key),null,x,.012,z,w,d,1);o.rotation.x=-PI/2;return o;
}
function link(parent,a,b) {
  const v=b.clone().sub(a);
  parent.position.copy(a);
  parent.scale.y=v.length();
  parent.quaternion.setFromUnitVectors(up,v.normalize());
}
// The outward-bending solution of the two-link chain in the sagittal plane.
export function knee(a,b,reach,sign=1) {
  const y=b.y-a.y,z=b.z-a.z,l=Math.hypot(y,z);
  const k=sign*sqrt(max(.001,reach*reach-.25*l*l))/max(.001,l);
  return V((a.x+b.x)*.5,(a.y+b.y)*.5+k*z,(a.z+b.z)*.5-k*y);
}
function bone(f,p,r,col,armor,limb=false) {
  const link=group(p);
  const b=f.batch(link);
  b.put(f.cylinder(10,.84),'matte',col,0,.455,0,r,.91,r);
  b.put(f.cylinder(10),'metal',armor,0,.87,0,r*.86,.065,r*.86);
  b.put(f.cylinder(10),'metal',P.bronze,0,.9,0,r*.53,.22,r*.53);
  if(limb){
    b.box(r*.1,.45,r*.91,r*.069,.66,.022,P.brass);
    b.box(-r*.64,.43,0,.012,.6,r*1.39,P.steel);
  }
  b.seal();return link;
}
export const stride=1.54;
export function actor(f,kind=0,variant=0) {
  const root=group(null),upper=group(root),skull=group(upper,0,.876,.016);
  const suit=variant===1?0x6e0d14:variant===2?P.bone:0x151824;
  const belt=variant===2?P.bronze:P.gold;
  // An octagonal cut to the waist, followed by a flared double-breasted coat.
  const coat=f.geo('coat',()=>{
    const shape=[[.246,-.11],[.217,.084],[.17,.262],[.239,.493],[.29,.615],[.191,.685],[.103,.7]];
    return new T.LatheGeometry(shape.map(([x,y])=>new T.Vector2(x,y)),12);
  });
  f.mesh(upper,coat,suit,'cloth',0,0,0,1,1,.671);
  const tux=f.batch(upper);
  tux.put(f.cylinder(12,1),'metal',P.brass,0,.715,0,.085,.175,.085);
  tux.put(f.cylinder(8),'matte',P.coal,0,.061,0,.232,.055,.161);
  tux.box(0,.549,.157,.13,.212,.023,P.bone,'china');
  tux.box(0,.512,.178,.033,.231,.024,P.red,'enamel');
  for(const d of [-1,1]) {
    tux.box(d*.096,.493,.153,.07,.326,.024,0x343440,'metal',-d*.43);
    tux.box(d*.056,.63,.165,.078,.071,.026,P.white,'china',-.58*d);
    tux.box(d*.115,.114,.127,.128,.024,.025,P.slate);
    tux.bead(d*.047,.231,.13,.013,belt);
    tux.bead(d*.047,.316,.134,.013,belt);
    tux.bead(d*.047,.381,.14,.013,belt);
  }
  tux.box(0,.057,.158,.083,.068,.013,belt);
  tux.seal();
  const hands=[];
  let screen;
  if(kind===1) {
    screen=horn(f,skull,true);
    screen.position.set(0,0,-.149);screen.scale.setScalar(.53);screen.rotation.x=-.264;
  }else if(kind===2){
    f.drum(skull,.231,.189,0,P.bronze,'metal',28);
    f.drum(skull,.202,.194,.01,P.bone,'china',32);
    f.tire(skull,.212,.018,.089,P.gold,'polish',32);
    const dial=f.batch(skull);
    dial.circular(12,.168,.115,.032,.011,.013,P.coal,'metal');
    dial.seal();
    for(let i=0;i<2;i++){
      const p=group(skull,0,0,.129+i*.014);
      f.box(p,0,.053,0,.014,i?.115:.186,.014,i?P.red:P.black);
      hands.push(p);
    }
    f.orb(skull,0,0,.154,.021,P.brass);
  }else if(kind===4){
    f.mesh(skull,f.bead,P.coal,'polish',0,.03,0,.151,.204,.171);
    f.mesh(skull,f.cylinder(20,.84),P.black,'metal',0,.203,0,.156,.198,.161);
    f.mesh(skull,f.cylinder(24),P.brass,'metal',0,.139,0,.157,.04,.163);
    f.mesh(skull,f.cylinder(32),P.black,'polish',0,.113,0,.236,.027,.248);
    f.box(skull,0,.045,.159,.174,.029,.031,P.fire,'neon');
  }else{
    const tv=f.batch(skull);
    tv.basis(0,.049,0,0,0,0,.286);television(f,tv,kind===3?P.cyan:P.fire,true);
    tv.reset();
    for(const sign of [-1,1])tv.rod(V(0,.241,-.048),V(sign*.146,.416,-.081),.009,P.brass);
    tv.seal();
  }
  const flag=kind===3?pennant(f,root):null;
  const limbs=[-1,1].map(dir=>{
    const thigh=bone(f,root,.112,suit,belt,true),shin=bone(f,root,.092,suit,P.brass,true);
    const legJoint=f.orb(root,0,0,0,.092,P.bronze);
    const boot=group(root);
    f.box(boot,0,-.028,.069,.177,.145,.329,P.black,'polish',true);
    f.box(boot,0,-.095,.075,.178,.028,.347,P.bronze);
    const shoulder=bone(f,root,.089,suit,P.brass),forearm=bone(f,root,.079,suit,P.bone);
    const elbow=f.orb(root,0,0,0,.071,P.bronze);
    const hand=f.mesh(root,f.bead,P.gold,'metal',0,0,0,.059,.088,.071);
    return {dir,thigh,shin,legJoint,boot,shoulder,forearm,elbow,hand};
  });
  function walk(phase,strength=1,hit=0){
    const phi=TAU*phase, lean=cos(phi);
    // At double support both heels are near the floor. Body peaks at mid-stance.
    const hip=1.025-.039*cos(2*phi)*strength;
    upper.position.set(.036*sin(phi)*strength,hip,0);
    upper.rotation.set(.069+hit*.025,.139*lean*strength,-.051*sin(phi)*strength);
    skull.rotation.y=-.094*lean*strength;
    skull.rotation.x=.09*cos(2*phi)*strength-.135;
    hands.forEach((o,i)=>{o.rotation.z=-phase*(i?.4:2.2);});
    for(const {dir,thigh,shin,legJoint,boot,shoulder,forearm,elbow,hand} of limbs){
      const p=fract(phase+(dir<0?.5:0)),q=(p-.5)*2,lift=p<.5?0:sin(q*PI);
      const z=(p<.5?.25-p:q*.5-.25-.102*sin(TAU*q))*stride*strength;
      const a=V(.124*dir,hip,0),b=V(.124*dir,.109+lift*(.179+.065*sin(TAU*q))*strength,z);
      const m=knee(a,b,.501);
      link(thigh,a,m);link(shin,m,b);legJoint.position.copy(m);
      boot.position.copy(b);boot.rotation.x=lift*(.64-q*.88)*strength;
      const swing=.321*lean*dir*strength;
      const top=V(.266*dir+upper.position.x,hip+.576,.032-.035*dir*lean);
      const grip=flag&&dir===1;
      const wrist=grip?V(.307,hip+.407,.46):
        V(.323*dir,hip-.043+abs(swing)*.31,.081-swing);
      const pivot=knee(top,wrist,.346,-1);
      link(shoulder,top,pivot);link(forearm,pivot,wrist);
      elbow.position.copy(pivot);hand.position.copy(wrist);
      if(grip){flag.position.copy(wrist);flag.rotation.set(-.09,-PI/2,.018);}
    }
  }
  return {root,walk};
}
