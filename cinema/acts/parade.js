import {T,C,V,U,PI,TAU,max,min,sqrt,abs,exp,floor,sin,cos,mix,pow,fract,seq,group,pose,rng,skin,reshape,curve,profile,mat,smooth,axis,lens} from '../craft.js';
import {surface,finishMaterial} from '../surface.js';
import {mood,lamp} from '../atmosphere.js';
import {weather,mist,halo,streamer,flags} from '../weather.js';
import {cable,spotlight,aerial} from '../architecture.js';
import {traveller} from '../traveller.js';
import {birds,chain} from '../props.js';
import {mask,saltland} from './rite.js';

// Bind the moving pieces of each pilgrim to an instance. The anatomy of the
// crowd is updated before submission, with one draw per shared mould and finish.
function bind(parent,actors){
  const bins=new Map();
  for(const p of actors)p.rig.traverse(obj=>{
    if(!obj.isMesh)return;
    const id=obj.geometry.uuid+'/'+obj.material.uuid;
    if(!bins.has(id))bins.set(id,{geo:obj.geometry,mat:obj.material,links:[]});
    bins.get(id).links.push(obj);
  });
  const groups=Array.from(bins.values());
  groups.forEach(batch=>{
    const {geo,mat,links}=batch;
    const mesh=batch.mesh=new T.InstancedMesh(geo,mat,links.length);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled=false;parent.add(mesh);
    if(mat.userData.noShadow)mesh.layers.set(1);
  });
  return ()=>{
    actors.forEach(a=>a.rig.updateMatrixWorld(true));
    for(const {mesh,links} of groups){
      for(let i=0;i<links.length;i++)mesh.setMatrixAt(i,links[i].matrixWorld);
      mesh.instanceMatrix.needsUpdate=true;
    }
  };
}
const trail=z=>8.53*sin(z*.158);
const bearing=z=>Math.atan(8.53*.158*cos(.158*z));
// A pleated shoulder cape with a pair of gilt hems. The collar falls
// behind the chin, leaving the painted mouth clear through the full nod.
function mantle(f,body,dye,detail){
  const panel=(u,v,edge=0)=>{
    const a=u*TAU,c=cos(a),s=sin(a),fall=v*v*(2-v);
    const pleat=v*(.019*cos(14*a+.43*v)+.009*sin(7*a+v));
    const x=s*(.175+.251*fall+pleat+edge);
    const y=1.482-.263*v+v*(.028*abs(s)-.032*c+.011*sin(7*a));
    const z=c*(.179+.173*fall+pleat+edge);
    return [x,y,z];
  };
  f.mesh(body,f.geo('mantle'+detail,()=>skin(detail?88:36,detail?17:6,(u,v)=>panel(u,v),true)),dye,'cloth');
  f.drum(body,0,1.488,-.007,.089,.143,0x381e1a,'cloth',24,.68);
  for(const [j,band] of [.829,.933].entries()){
    if(!detail&&!j)continue;
    f.mesh(body,f.geo('hem'+j+detail,()=>skin(detail?96:36,2,(u,v)=>
      panel(u,band+v*(j?.023:.049),.004),true)),j?mat.brass:mat.gold,'cloth');
  }
  if(!detail)return;
  const gold=group(body,0,1.35,.26);
  f.rim(gold,0,.009,0,.041,.116,mat.gold,'metal',24);
  f.mesh(gold,f.bead,0x9e1c11,'paint',0,.009,-.003,.036,.036,.019);
  for(const d of [-1,1]){
    f.cord(body,seq(27,j=>{
      const q=j/26;
      return panel(d*.31*q,.412-.316*q,.008);
    }),.0049,mat.brass,'metal',6,32);
    for(let j=0;j<5;j++)f.mesh(gold,f.dot,mat.gold,'metal',d*.017,-.036-.019*j,.033+.014*j,.009);
  }
}
function pilgrim(f,i){
  const detail=abs(i-8)<=2;
  const rig=group(null),body=group(rig),head=group(body,0,1.683,.06);
  const colours=[0x28464a,0x854132,0xa88143,0x445a74,0x57382c,0x887055,0x8c1310];
  const dye=colours[(i*5)%colours.length];
  f.mesh(body,f.geo('overcoat',()=>skin(19,8,(u,v)=>{
    const a=TAU*u;
    const r=(.176+.217*(1-v)**2+.084*exp1(v)-.108*smooth(.862,1,v))*(1.+.096*cos(a*9.));
    return [r*sin(a),.106+1.367*v,.714*r*cos(a)-.121*max(0.,-cos(a))*(1.-v)];
  })),dye,'cloth');
  function exp1(v){return Math.exp(-((v-.87)**2)*68);}
  f.drum(body,0,.96,0,.237,.118,0x48251a,'leather',13);
  f.block(body,0,.968,.242,.074,.071,.018,mat.brass,'metal');
  mantle(f,body,dye,detail);
  mask(f,head,false,detail);
  f.mesh(head,f.geo('temple-veil'+detail,()=>skin(detail?48:16,detail?16:7,(u,v)=>{
    const a=.58+u*(TAU-1.16);
    const r=.412+.421*smooth(0,.69,v)+.036*v*cos(11*a);
    return [r*sin(a),.811-2.425*v,.78*r*cos(a)-.205-.332*v];
  },true)),dye,'cloth');
  f.rim(head,0,.784,0,.69,.049,mat.brass,'metal',32,PI/2);
  for(let d of [-1,1]){
    f.mesh(head,f.dot,mat.gold,'metal',.754*d,-.15,.067,.091);
    f.rod(head,[.754*d,-.17,.091],[.756*d,-.907,.081],.03,mat.brass);
    f.mesh(head,f.dot,0xb5150b,'cloth',.754*d,-1.069,.074,.079,.266,.085);
  }
  head.scale.setScalar(.176);
  if(i%3!==2) {
    f.drum(head,0,1.161,0,i%3?.961:2.32,i%3?1.561:1.091,i%3===1?0x141823:0xa1774a,i%3?'cloth':'wood',16,i%3?.746:.063);
    f.rim(head,0,.631,0,i%3?.94:2.26,.049,mat.brass,'metal',16,PI/2);
  }
  const arm=group(body,.3,1.322,0);
  f.rod(arm,[0,0,0],[.101,-.267,.124],.092,dye,'cloth',8);
  f.rod(arm,[.101,-.267,.124],[.114,-.19,.431],.089,dye,'cloth',8);
  f.mesh(arm,f.dot,mat.dark,'leather',.111,-.187,.461,.079);
  const torch=group(arm,.117,-.191,.463);
  f.drum(torch,0,.182,0,.021,2.113,mat.hemp,'wood',7);
  f.rod(torch,[0,1.194,0],[0,1.194,.351],.023,mat.iron);
  f.rod(torch,[0,1.194,.317],[0,.979,.317],.007,mat.brass);
  f.mesh(torch,f.bead,i%3?0xfc9426:0xffce84,'lit',0,.871,.317,.153,.196,.153);
  for(const y of [.69,1.05])f.drum(torch,0,y,.317,.081,.058,mat.iron,'metal',9);
  const other=f.rod(body,[-.23,1.361,0],[-.263,.938,.163],.096,dye,'cloth',9);
  const shoes=[-1,1].map(d=>f.mesh(rig,f.dot,mat.coal,'leather',.117*d,.087,.042,.081,.089,.173));
  return {rig,move(t,beat,accent,reply){
    const a=PI*(beat+(i%2)),theta=rig.rotation.y,z=rig.position.z;
    shoes.forEach((o,k)=>{
      const side=k?1:-1,phase=fract((beat+i+k)*.5)*2;
      const swing=max(0,phase-1);
      // Lock the planted shoe in world coordinates along the same curve as
      // the procession. Swing the other around to the next contact point.
      const anchor=z+.588*(.5-phase+2*smooth(0,1,swing));
      const turn=bearing(anchor);
      const dx=trail(anchor)-rig.position.x+side*.117*cos(turn);
      const dz=anchor-z-side*.117*sin(turn);
      o.position.set(dx*cos(theta)-dz*sin(theta),.054+.155*sin(PI*swing),dx*sin(theta)+dz*cos(theta));
      o.rotation.set(.351*sin(TAU*swing),turn-theta,0);
    });
    body.position.y=.057*sin(a)**2-.031*accent;
    body.rotation.set(.049,.057*cos(a),.038*sin(a));
    arm.rotation.x=.053*sin(a)-.209*reply;
    torch.rotation.x=.113*cos(a*.55)-.11+.136*reply;
    head.rotation.y=-.646+.173*sin(.81*t+i);
    head.rotation.x=.064*cos(a*2)+.041+.19*accent;
  }};
}
export function pilgrims(f,root){
  const figures=seq(63,i=>pilgrim(f,i)),update=bind(root,figures);
  const keeper=traveller(f,root,{ceramic:false});
  saltland(f,root,774);
  const r=rng(19812);
  const red=flags(f,root,seq(33,i=>[11.4*sin(i*.273)+r(3,7),0,26-i*2.14,r(2.84,6.76)]),.89);
  const party=mist(f,root,seq(16,i=>[9*sin(i*.63),r(.11,.34),22-i*4,r(5,11),r(1.9,4)]),0xfa6931,.34);
  weather(f,root,'embers',{range:25,count:824,wind:2.16,speed:1.3,size:.029});
  return s=>{
    const {t,beat,shot,u}=s,near=shot==='masks';
    const step=beat-260;
    const at=i=>step*.588+15-i*1.09;
    const pos=trail;
    const {low,mid}=s.rhythm;
    const nod=low.age<.56?low.strength*sin(low.age*19)*exp(-low.age*6):0;
    const raise=mid.age<.53?mid.strength*sin(mid.age*9)*exp(-mid.age*4):0;
    for(let i=0;i<figures.length;i++){
      const p=figures[i],z=at(i);
      p.rig.position.set(pos(z),0,z);
      p.rig.rotation.y=bearing(z);p.move(t,step,nod,raise);
    }
    const z=at(8),X=pos(z);
    keeper.root.visible=!near;keeper.root.position.set(pos(z+2)-2.16,0,z+2);
    keeper.root.rotation.y=Math.atan(1.35*cos(.158*(z+2)));
    keeper.move(t,beat*.5,{wind:.96,stride:1,raise:.46});
    update();red(t);
    mood(s,'dusk',{density:.016,shadow:[X,0,z,near?4:19],sun:[-.62,.139,-1],ev:.814,veil:.354,bloom:.439,sky:.39,ambient:.228,rays:.131});
    for(let i=0;i<4;i++){
      const q=at(i+6);
      lamp(s,i,[pos(q)-.367,2.11,q+.452],0xff7827,1.21+.86*mid.hit*(s.still?.12:1),.276);
    }
    if(near)lens(s,36,[[X-1.94,1.32,z+.721,X+.174,1.667,z-.11,-.068],
      [X-1.17,1.687,z+.595,X,1.715,z,.011],[X-.681,1.865,z+.916,X-.066,1.686,z+.094,.071]],.018);
    else lens(s,47,[[X-3.57,2.32,z+6.66,X-1.62,1.82,z-3.31,-.07],
      [-4.31,10.47,z+13,.1,.39,-4.76,.286],[-1.98,31,2.33,-.631,.89,-1.246,1.03]],.002);
  };
}

// Cut-paper owls and swallows carry the pennants beyond the ridge. Each wing
// consists of folded facets, bridle strings, a spar and an embroidered edge.
function kite(f,root,scale,tint,i) {
  const g=group(root,0,0,0,0,scale);
  const wings=[];
  const shade=[tint,mat.paper,0xc23514,0x164761,0xe4962e];
  const b=f.batch(g);
  b.rod([0,.01,-1.58],[0,.21,1.79],.027,mat.hemp,'wood');
  for(const d of [-1,1]){
    b.rod([0,-.702,0],[d*1.61,.154,.36],.008,mat.hemp,'rope',5);
    const h=group(g);
    const points=[[0,0,1.81],[.527*d,.38,.91],[1.89*d,.226,.631],[2.49*d,.236,.113],
      [1.391*d,-.23,-.248],[.61*d,-.042,-.776],[.24*d,-.146,-1.63],[0,.229,-1.071],[0,.009,.25],[1.273*d,.13,.221]];
    const facets=[[0,1,8],[8,1,9],[1,2,9],[2,3,9],[3,4,9],[9,4,5],[9,5,8],[8,5,7],[5,6,7]];
    for(const [j,p] of facets.entries()){
      const geo=f.geo('swallow'+d+'/'+j,()=>{
        const q=new T.BufferGeometry();
        q.setAttribute('position',new T.Float32BufferAttribute(p.flatMap(k=>points[k]),3));
        q.setAttribute('uv',new T.Float32BufferAttribute([0,0,0,1,1,1],2));
        q.computeVertexNormals();return q;
      });
      f.mesh(h,geo,shade[[0,1,2,0,1,4,0,3,1][j]],'paper');
    }
    for(let j=0;j<6;j++)f.rod(h,points[j],points[j+1],.016,mat.iron,'wood',6);
    const tail=streamer(f,g,.217*d,-.147,-1.613,4.69,.176,d===1?mat.red:mat.paper,i+d,.078);
    tail.flag.rotation.y=PI/2;
    wings.push({h,d,tail});
  }
  b.seal();
  return {g,move(t,drum,reply){
    for(const {h,d,tail} of wings){
      h.rotation.z=(.124*sin(t*2.67+i)-.41*drum+.26*reply)*d;
      tail.blow(t,.712+.43*reply);
    }
  }};
}
export function kites(f,root){
  saltland(f,root,738);
  const r=rng(6676);
  const swarm=seq(39,i=>{
    const actor=kite(f,root,i?r(.47,1.42):1.46,r.pick([0xe13c1c,0x142932,0xffde7b,0x296554]),i);
    const a=i?r(-19,19):0,b=i?r(8,24):14.31,z=i?r(-37,18):0;
    return {...actor,a:i&&abs(a)<7&&abs(z)<10?(a<0?-9:9):a,b,z,k:r(.7,1.63)};
  });
  const cloud=mist(f,root,seq(38,()=>[r(-96,91),r(5,15),r(-99,21),r(13,52),r(8,17)]),0xf2cbb5,.63);
  const birds1=birds(f,root,97,0x141f23);
  return s=>{
    const {t,shot}=s;
    mood(s,'sun',{sun:[-.448,.566,-1],ev:.913,density:.013,bloom:.161,shadow:[0,14,1,19],rays:.32});
    for(let i=0;i<swarm.length;i++){
      const {g,a,b,z,k,move}=swarm[i];
      const {low,mid}=i?s.eventsAt(s.seconds-.0071*abs(a)-.0023*abs(z)):s.rhythm;
      const snap=e=>e.age<.5?e.strength*sin(e.age*13.3)*exp(-e.age*6.2)*(s.still?.25:1):0;
      const drive=snap(low),answer=snap(mid);
      g.position.set(a+1.261*sin(i+t*k),b+.65*cos(t*1.541+i)+.5*drive,z+2.99*t);
      g.rotation.set(.154+.19*sin(t*1.51+i),.176*cos(t+i),.36*cos(t*1.161+i));
      move(t,drive,answer);
    }
    const {x,y,z}=swarm[0].g.position;
    birds1(t,0,17,z-6,26,9,19,1.61,.24);
    if(shot==='flight')lens(s,61,[[x+1.042,y-4.91,z+6.79,x-.76,y,z-.84,.266],
      [x-3.12,y-2.56,z+3.15,x+.88,y,z+.312,.578],[x-4.972,y+.726,z-5.64,x,y,z,1.26]],.0023);
    else lens(s,59,[[x-3.84,y+3.22,z-5.73,x,y,z+1.11,1.28],[x,y+4.45,z-1.22,x+1.179,y,z+.18,2.24],
      [x+5.176,y+7.48,z+3,x,y-4.88,z-1.18,3.11],[x+9.72,y+6,z+4.16,x+.92,y-7,z-2.05,6.24]],.002);
  };
}
