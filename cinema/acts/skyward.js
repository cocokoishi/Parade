import {T,C,U,V,PI,TAU,max,min,sqrt,abs,exp,sin,cos,pow,mix,fract,floor,seq,group,pose,rng,skin,reshape,profile,ribbon,curve,mat,smooth,axis,lens,noise} from '../craft.js';
import {mood,lamp} from '../atmosphere.js';
import {finishMaterial,surface,vertex,functions} from '../surface.js';
import {mist,weather,halo,flags} from '../weather.js';
import {aerial,sign,district,skyline,highrise,facade,pagoda,cable,handrail,house} from '../architecture.js';
import {sea} from '../tides.js';
import {whale} from '../leviathan.js';
import {birds} from '../props.js';

function spill(f,parent,x,y,z,w,height,seed=1){
  const geo=f.geo('cascade'+seed,()=>skin(15,25,(u,v)=>{
    const d=v*v;
    return [(u-.5)*(1.+v*.51)+.034*sin(21*u+v*3+seed),-d,.127*sin(u*21)+v*.91+.32*d];
  }));
  const mat=new T.ShaderMaterial({uniforms:{...f.u},side:T.DoubleSide,transparent:true,depthWrite:false,
    vertexShader:vertex.replace('vW=(modelMatrix',`
      p.x+=vUV.y*vUV.y*.261*sin(3.1*vUV.y+clockTime*1.73);
      p.z+=.186*sin(clockTime*1.7+vUV.y*11.)*vUV.y;
      vW=(modelMatrix`),
    fragmentShader:functions+`
      varying vec2 vUV;
      varying vec3 vW;
      varying float vD;
      uniform vec3 pigment;
      void main(){
        vec2 u=vUV;
        vec2 q=u*vec2(3.8,.78)-vec2(0.,clockTime*.81);
        float a=texture2D(grit,q).g*.48+texture2D(grit,q*.42).r*.61;
        float b=texture2D(grit,q*vec2(.83,1.416)).r;
        float edge=smoothstep(.0,.171,min(u.x,1.-u.x));
        float veins=texture2D(grit,vec2(u.x*4.6,u.y*1.91-clockTime*1.788)).b;
        float foam=smoothstep(.341,.84,a+.12*b+.23*(veins-.5));
        float brightness=.44+foam*.93+.26*b;
        vec3 water=vec3(.66,.94,.98)*brightness;
        float f=edge*foam*(1.-smoothstep(.23,.99,u.y))*.793;
        gl_FragColor=vec4(fogged(water,vW,vD),f);
      }`
  });
  mat.forceSinglePass=true;
  const mesh=f.mesh(parent,geo,0xffffff,mat,x,y,z,w,height,w);
  mesh.renderOrder=11;
  return mesh;
}
function breakers(f,root,count){
  const r=rng(7195),pos=new T.Float32BufferAttribute(new Float32Array(count*3),3);
  const geo=new T.BufferGeometry();geo.setAttribute('position',pos);
  const data=seq(count,()=>[r(-1,1),r(.0,TAU),r(.11,1),r(.3,1.1),r()]);
  const foam=new T.Points(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      varying float alpha;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(96./max(1.,-p.z),1.,20.);
        alpha=smoothstep(-.13,.41,position.y)*(.47+.39*sin(position.z*7.49+position.x*21.));
      }`,
    fragmentShader:`varying float alpha;
      void main(){float w=1.-smoothstep(.04,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(.91,1.,1.,alpha*w);}`
  }));
  foam.layers.set(1);foam.frustumCulled=false;foam.renderOrder=18;root.add(foam);
  return (t,cx,size,energy)=>{
    for(let i=0;i<data.length;i++){
      const [x,a,h,z,j]=data[i];
      const age=fract(j+t*.594);
      const R=size*(.56+z*.43+age*.91);
      const y=age*(1.-age)*4.*(energy*h+1.17);
      pos.setXYZ(i,cx+size*x*1.71+cos(a)*R,y-.071,sin(a)*R);
    }
    pos.needsUpdate=true;
  };
}
export function breach(f,root){
  const whale1=whale(f,root,{city:true,detail:true});
  const water=sea(f,root,{range:830,wave:.319,color:0x0b484b,ripple:1.339,speed:1.2});
  const spray=breakers(f,root,6921);
  const r=rng(31593);
  const froth=mist(f,root,seq(44,()=>[r(-12,12),r(-.71,3.96),r(-7,7),r(5,19),r(3,9)]),0x98c8ef,.657,.357);
  const falls=seq(16,i=>spill(f,root,0,0,0,r(.661,3.001),r(14,26),i+1));
  const birds1=birds(f,root,163,0x0f1e2f);
  skyline(f,root,{w:441,count:54,z:-126,h:41,y:-10,light:.17,rows:1});
  weather(f,root,'rain',{range:39,count:1471,opacity:.193,speed:-14});
  return s=>{
    const {t,shot}=s,tail=shot==='flukes';
    const surfaceX=17.21-t*5.393;
    const y=-10.641+3.716*t,bank=.49+.306*sin(t*.411);
    mood(s,'storm',{density:.0038,sunlight:4.8,sun:[-.161,.343,-1],ev:.684,shadow:[0,14,0,42],rays:.099,veil:.276,bloom:.193});
    f.u.sunLux.value.setHex(0xffcd8b).multiplyScalar(6.71);
    f.u.lowerSky.value.setHex(0xffb381);
    f.u.cloudBase.value.setHex(0x163344);
    pose(whale1.root,t*1.11-2.51,y,-1.7,2.813,2.813,2.813,-.095,.213,bank);
    // The flukes reach the bottom of their stroke at the downbeat, then
    // trace an eight-beat arc. Water strikes the surface much more often.
    const cycle=((s.beat-472)*TAU/8+.962*6.21-PI/2)/1.136;
    whale1.swim(cycle,1.12,.18+.21*s.audio.voice);
    falls.forEach((p,i)=>{
      const u=i/15;
      const x=mix(-9.77,8.773,u);
      const z=(i%2?1:-1)*(1.311+1.22*sin(PI*u));
      p.position.copy(whale1.root.localToWorld(V(x,-.37,z)));
      p.visible=p.position.y>0;
      p.scale.y=1.73*max(.13,p.position.y)+1.166;
      p.scale.x=(.49+1.58*abs(sin(18*u)))*(.918+.213*cos(t*2.63+i));
      p.scale.z=p.scale.x*(i%2?1:-1);
    });
    const thrust=s.rhythm.low;
    const lift=thrust.age<.57?thrust.strength*sin(9.1*thrust.age)*exp(-thrust.age*5.7)*(s.still?.14:1):0;
    spray(t,surfaceX,7.1,4.39+1.23*s.hit+2.91*lift);
    froth.position.x=surfaceX;froth.scale.y=.82+.23*s.kick+.49*lift;
    birds1(t,3,11+t*1.94,3,39,7,14,.95,.156);
    water(s);
    if(!tail)lens(s,53,[[14,.94,24,17,3,-.17,-.123],[19.151,1.41,32,8.71,9.607,.018,.068],
      [17.91,5.13,38,5.81,15.83,-.711,.213],[-3.5,11.71,38.4,2.45,18.72,0,.046]],.0012);
    else lens(s,59,[[-48.1,6.431,20,-19,3.18,1,-.121],[-41,3.41,17.768,-18,5.38,1.33,-.162],
      [-33.673,5.51,19.16,-12,14.28,-3,-.349]],.0014);
  };
}

function island(f,parent,index,scale=1) {
  const r=rng(5921+index),root=group(parent);
  const radius=8.66;
  const geom=skin(index<6?99:40,index<6?27:13,(u,v)=>{
    const a=u*TAU;
    const n=noise(cos(a)*7,sin(a)*7,index*1.75);
    const facet=.81+.136*cos(5*a)+.094*sin(13*a+index)+.21*n;
    const shelf=.061*sin(v*23.+a*2.1)+.062*noise(u*47,v*8,index+7);
    const d=radius*(.17+.641*smooth(.0,.46,v)+.19*v)*facet*(1.+shelf);
    const edge=.391+1.614*noise(sin(a)*5,cos(a)*5,index)+.267*sin(a*12.+index);
    return [d*cos(a)+.641*sin(4*v),-11.79*pow(1.-v,1.193)*edge*.65+.369*(v-1.)*cos(19*a),d*sin(a)];
  },true);
  f.mesh(root,geom,0x705a4a,'cliff');
  const b=f.batch(root);
  b.put(f.cylinder(33),0x4e5331,'cliff',0,-.28,0,7.336,.66,7.336);
  for(let k=0;k<46;k++){
    const a=r(0,TAU),d=r(5.21,7.4),h=r(.921,6.116);
    b.put(f.cylinder(6,2.346),0x493f37,'cliff',d*cos(a),-h*.51,d*sin(a),r(.246,.533),h,r(.31,.79),r(-.17,.14),a,r(-.26,.26));
    b.put(f.bead,0x44532c,'leaf',d*cos(a),.337,d*sin(a),.48,.981,.491);
  }
  const crag=f.geo('slate',()=>new T.DodecahedronGeometry(1,0));
  const leaf=f.geo('island-vine',()=>skin(3,3,(u,v)=>[(u-.5)*.193*(1-v),-v*1.52,.151*cos(v*4.)]));
  for(let j=0;j<(index<6?133:29);j++){
    const a=r(0,TAU),u=r(.0,.961),radius=6.8-u*2.8,h=r(.331,1.711);
    const x=cos(a)*radius,z=sin(a)*radius,y=-u*9.8;
    b.put(crag,r.pick([0x78675a,0x4a4951,0x7c7167,0x514338]),'cliff',x,y,z,h,h*r(.51,2.09),h*r(.72,1.61),r(0,TAU),a);
    if(index<6&&j%5===0){
      b.rod([x,y,z],[x+r(-1.41,.93),y-r(1.94,9.1),z+r(-1.21,1.21)],r(.026,.12),0x654334,'rust',6);
      b.box(x,-1.23,z,.526,r(3.4,8.1),.513,0x625648,'stone',.086,a);
    }
    if(j<64){
      const X=7.28*cos(a),Z=7.28*sin(a);
      b.put(crag,r.pick([0x626821,0x366139,0x7f8539]),'leaf',X,.116,Z,.876,r(.367,1.186),.77,.0,a);
      b.put(leaf,0x425d23,'leaf',X,-.31,Z,3.321,r(1.16,3.6),3.18,.26,a,.19);
    }
  }
  for(let j=0;j<(index<3?19:7);j++){
    const a=r(0,TAU),d=r(2.1,5.63),x=cos(a)*d,z=sin(a)*d;
    if(index%3===1)highrise(f,b,x,r(2.1,12.1),z,r(.87,2.13),r(.99,1.763),r,facade(f,.142,.23),0);
    else house(b,x,.031,z,r(.913,1.81),r(.81,2.11),r(.811,1.071),0x62342b,r()>.61);
  }
  if(index%3!==1&&index<8)pagoda(f,root,0,0,0,.681,index%2?4:5);
  else aerial(b,.08,0,-.76,9.36,r);
  if(index<6) {
    for(let k=0;k<3;k++){
      const a=k*2.1+r(.46,1.452);
      const flow=spill(f,root,7.56*cos(a),.017,7.56*sin(a),r(1.11,2.86),r(29,63),k*6+index);
      flow.rotation.y=PI/2-a;
      const ribbon=spill(f,root,7.86*cos(a+.137),-.09,7.86*sin(a+.137),r(.37,.813),r(19,37),111+index*4+k);
      ribbon.rotation.y=PI/2-a;
    }
    for(let k=0;k<17;k++){
      const a=r(0,TAU);
      cable(f,root,[4.71*cos(a),-3,4.71*sin(a)],[5.02*cos(a),-r(8,19),6.51*sin(a)],1.41,.049,mat.dark,1.26);
    }
  }
  b.seal();root.scale.setScalar(scale);return root;
}
function clouds(f,root,level=0,seed=944) {
  const r=rng(seed),b=f.batch(root);
  // Dense cloud floor below the camera, with a separate moving bank of vapour.
  const sheet=skin(134,123,(u,v)=>{
    const x=620*(u-.5),z=620*(v-.5);
    const h=noise(x*.014,z*.014,714)*17.619+noise(x*.041,z*.044,seed)*6.42;
    return [x,level-20+h,z];
  },true);
  const m=finishMaterial(f.u,'paper',C(0xe8f1ee),{fragmentShader:surface.replace('// HOOK_SHADE',`
    float cloudNoise=w.x+.242*grit3.r;
    vec3 cloudShadow=vec3(.212,.29,.39);
    vec3 cloudSun=vec3(1.18,1.01,.87);
    col=mix(cloudShadow,cloudSun,smoothstep(.016,1.3,n.y*.4+.174*dot(n,sunVec)+cloudNoise*.51));
  `)});
  f.mesh(root,sheet,0xffffff,m);
  const places=[];
  for(let i=0;i<114;i++){
    const x=r(-174,165),z=r(-179,78);
    const h=r(-11,4),k=r(19,54);
    places.push([x,level+h,z,k*2.11,k*.76]);
  }
  mist(f,root,places,0xffeddb,.746,.036);
  mist(f,root,seq(31,i=>[r(-136,129),level+r(0,11),r(-103,28),r(16,66),r(9,24)]),0xfff8e9,.52,.027);
}
export function uplift(f,root) {
  const r=rng(98434);
  const islands=seq(21,i=>{
    const set=island(f,root,i,i===0?1.571:i<3?1.22:r(.476,1.348));
    const x=i===0?-9:i===1?23:i===2?-42:r(-112,106);
    const y=i<3?[8,16,7][i]:r(3,31);
    const z=i<3?[-11,-28,-39][i]:r(-124,-43);
    return {set,x,y,z};
  });
  const flock=birds(f,root,137,0x385366);
  clouds(f,root,-23.7);
  const cables=[];
  for(let i=0;i<4;i++)cables.push(cable(f,root,[-5,16,-16],[22,18,-28],12+i*.941,.079,0x393438,.832*i));
  return s=>{
    const {t}=s;
    mood(s,'sun',{sun:[.32,.479,-1],density:.0068,shadow:[-9,12,-11,27],ev:.87,rays:.117,veil:.571,cloud:.64,bloom:.191});
    const y=2.36*t-8.91;
    islands.forEach(({set,x,y:base,z},i)=>{
      const impulse=s.eventsAt(s.seconds-.029*i).low;
      const heave=impulse.age<.58?sin(impulse.age*9.3)*exp(-impulse.age*5)*impulse.strength:0;
      set.position.set(x+.679*sin(t*.49+i),base+y+.88*cos(t*.72+i)+.74*heave,z);
      set.rotation.set(.027*cos(t*.812+i),i*.428+.103*sin(t*.23+i),.041*cos(t*.46+i));
    });
    cables.forEach(o=>o.position.y=y);
    flock(t,0,12+y,-8,43,9,7,1.26,.19);
    if(s.shot==='cascades')lens(s,53,[[2.81,-12.576,11.21,-3.51,-.86,-17,.187],
      [-9.84,-6.27,21.643,3.32,7.78,-16.876,-.077],[8.61,8.28,10.69,-5,14.17,-10.45,-.189]],.0017);
    else lens(s,58,[[3.87,11.766,8.44,3,16.77,-18.71,.19],[6.78,29.55,-7.77,-6.72,12.456,-20.87,.593],
      [15.44,53,-13.47,-23.26,13.15,-46.67,-.388]],.0011);
  };
}
export function firmament(f,root) {
  const lead=whale(f,root,{city:true});
  const pod=seq(6,i=>whale(f,root,{detail:false,city:false,baby:true}));
  const birds1=birds(f,root,184,0x852a17);
  clouds(f,root,0,1285);
  return s=>{
    const {t}=s;
    mood(s,'dawn',{sun:[-.29,.182,-1],density:.0057,ev:.749,veil:.204,lapse:.004,shadow:[0,18,0,28],disc:.671,rays:.17,cloud:.71,bloom:.246});
    const x=t*4.618-6.49,y=15+3.27*sin(.678*t);
    pose(lead.root,x,y,-4.93,1.928,1.928,1.928,-.056,-.188,.031+.127*cos(.678*t));
    const cycle=((s.beat-504)*TAU/8+.962*6.21-PI/2)/1.136;
    lead.swim(cycle,1,.18*s.audio.voice);
    pod.forEach(({root:g,swim},i)=>{
      const k=1.24+.42*sin(i*16);
      pose(g,x-21-14.5*i,14.87+6.1*sin(t*.56+i*2.731),-24.33-13.16*(i%3),k,k,k,.16,.12,.224*sin(t*.43+i));
      swim(cycle-.69*(i+1),1.23);
    });
    birds1(t,x+12,19,4,37,6.64,27,.763,.341);
    if(s.shot==='crest')lens(s,48,[[x-11.356,y+10.71,-5.233,x+9.47,y+4.83,-5.16,.07],
      [x+3.71,y+9.77,6.36,x+.517,y+5.309,-7.59,-.14],[x+15.45,y+8.294,21.76,x-7.546,y+3.36,-4.19,-.384]],.0027);
    else lens(s,41,[[x+18,10.31,34,x-12,17,-14,-.11],[x+5.41,18.86,59,x-21,17,-17,.019],
      [x-18,31.88,78,x-41.96,15.68,-21.71,.012]],.00083);
  };
}
