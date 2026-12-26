import {T,C,V,U,PI,TAU,min,max,sqrt,abs,exp,sin,cos,mix,pow,seq,group,rng,skin,reshape,curve,profile,mat,pose,smooth,axis} from './craft.js';
import {finishMaterial,surface} from './surface.js';
import {cable,aerial,facade,pagoda,house} from './architecture.js';
import {streamer,mist} from './weather.js';

// The dorsal district has an independent rigid armature. Only the muscles,
// pleats and flippers move with the wave travelling down the caudal peduncle.
function citadel(f,root,luxury){
  const g=group(root,0,.29,0),b=f.batch(g),rand=rng(8352);
  g.scale.y=.81;
  const lit=facade(f,.065,.39);
  const grey=[0x4a4540,0x7a6652,0x353638,0x3f4343,0x544135];
  const cluster=group(g);
  for(let i=0;i<(luxury?137:67);i++){
    const a=rand(0,TAU),k=sqrt(rand()),x=1.08+cos(a)*k*5.2,z=sin(a)*k*1.58;
    const w=rand(.22,.74),h=rand(.46,1.77)+rand(.57,3.56)*(1-k);
    const y=1.38-.31*x*x/24-.13*abs(z);
    const shade=rand.pick(grey);
    b.box(x,y+h/2,z,w,h,w*.91,shade,lit);
    b.box(x,y+h,z,w*1.053,.063,w*.984,0x211d1c,'metal');
    if(i%3===0) {
      b.put(f.cylinder(10,.49),mat.rust,'rust',x,y+h+.341,z,w*.166,.73,w*.166);
      b.dot(x,y+h+.721,z,.016,mat.amber,'neon');
    }
    if(i%6===0)b.box(x,y+h-.31,z,w*1.16,.062,w*1.07,mat.brass,'paint');
    if(i%10===0)aerial(b,x,y+h,z,rand(.43,1.62),rand,0x534536);
  }
  for(let i=0;i<19;i++){
    const x=rand(-3.82,5.88),z=rand.pick([-1.28,1.25])+rand(-.21,.21);
    house(b,x,1.22-.26*x*x/23,z,rand(.37,.69),rand(.46,.89),.39,rand.pick(grey),true);
  }
  for(const x of [-2.21,3.51]){
    for(let j=0;j<4;j++){
      const z=(j-1.5)*.386;
      const h=1.59+sin(j+6*x)*.45;
      b.put(f.cylinder(17,.9),0x473629,'metal',x,3.5+h/2,z,.11,h,.11);
      for(let k=0;k<4;k++) b.put(f.cylinder(12),0x311c13,'metal',x,3.88+.113*k,z,.127,.064,.127);
      b.put(f.cylinder(18),0xa06b34,'metal',x,3.51+h,z,.139,.068,.139);
    }
  }
  // Mooring deck, crown, inclined cableways, fragile brass roof ornaments.
  b.box(.7,2.2,0,8.89,.226,3.28,0x393534,'paint');
  for(let i=0;i<=52;i++){
    const x=-3.57+i*.168;
    b.box(x,2.29,1.673,.029,.344,.055,mat.iron,'paint');
    if(i%2===0)b.dot(x,2.196,1.69,.029,0xff9d38,'neon');
  }
  for(const d of [-1,1])for(let j=0;j<2;j++){
    b.box(.701,2.34+j*.117,d*1.668,8.9,.028,.04,mat.brass,'iron');
  }
  b.box(.92,3.38,-.02,1.57,2.32,1.47,0x433732,lit);
  pagoda(f,g,.91,4.35,-.04,.326,4);
  aerial(b,-1.02,3.31,-.15,2.66,rand);
  aerial(b,4.73,2.21,.28,1.844,rand);
  for(const d of [-1,1]){
    for(let j=0;j<3;j++){
      const left=d===-1?-3.1:4.83;
      cable(f,g,[.9,7.18-j*.33,0],[left,3.32-j*.36,.48+d*.3],.79,.016,mat.dark,.096);
      cable(f,g,[.8,5.43-j*.29,.02],[left,2.34,1.48],.55+j*.19,.011,mat.dark);
    }
  }
  b.seal();
  const banners=[];
  for(let i=0;i<9;i++){
    const x=[-3.62,-2.21,-.87,.9,1.42,2.84,3.86,4.73,5.41][i];
    const y=[2.89,5.05,4.866,7.89,4.76,4.423,4.96,4.45,3.15][i];
    const z=(i%3)*.29+.029;
    f.rod(g,[x,y-.833,z],[x,y+.13,z],.016,mat.brass);
    const flag=streamer(f,g,x,y,z,rand(.59,1.26),rand(.076,.168),0xc0230a,i,.145);
    flag.flag.rotation.y=PI;
    banners.push(flag);
  }
  return t=>banners.forEach(p=>p.blow(t,.8));
}
// [vertical centre, height radius, half beam] from the lip to the flukes.
const stations=[
 [.043,.076,.034],[.063,1.36,1.61],[.084,1.771,2.173],
 [.08,1.986,2.38],[0,2.213,2.567],[-.033,2.326,2.68],
 [-.073,2.269,2.54],[-.17,2.094,2.33],[-.218,1.896,1.9],
 [-.29,1.60,1.54],[-.309,1.298,1.16],[-.328,.984,.81],
 [-.251,.699,.541],[-.129,.54,.38],[.012,.432,.327],[.144,.053,.049]
];
const whaleDye=surface.replace('// HOOK_SURFACE',`
  float u=vUV.x,a=vUV.y*6.2831853;
  float line=cos(a)+.254-.154*smoothstep(.15,.36,u)+.039*sin(21.*u);
  float boundary=line+.076*(w.g-.5)+.037*(grit3.r-.5);
  float cream=1.-smoothstep(-.116,.013,boundary);
  float spot=texture(field,p*1.48).g;
  float marks=smoothstep(.68,.77,spot+.159*patchValue);
  vec3 blue=vec3(.015,.046,.061)*(.54+.63*w.r+.73*patchValue);
  blue+=vec3(.046,.065,.074)*marks;
  float age=texture(field,p*.52).g;
  blue+=.067*smoothstep(.67,.8,age+.11*pits);
  base=mix(blue,vec3(.52,.51,.423)*(.84+pits*.47+f*.48),cream);
  float seam=cos(a)+.189+.051*sin(u*17.24)+.047*smoothstep(.14,.29,u);
  float corner=1.-smoothstep(.216,.273,u);
  float lip=exp(-abs(seam)*36.)*corner;
  base=mix(base,vec3(.0018,.0032,.0052),lip);
  base+=vec3(.061,.081,.079)*exp(-abs(seam+.071)*31.)*corner;
  float pleat=sin(a*71.+.33*sin(u*26.));
  float ribs=cream*(1.-smoothstep(.34,.68,u));
  base*=1.-ribs*(.16+.29*smoothstep(.23,.85,pleat));
  height=(w.g+.28*grit3.r)+.971*pleat*ribs-14.*lip;
  rough=.26+.19*f+.07*cream;
  relief=.026;
`.replaceAll('patchValue','texture(field,p*.059).y'));
export function whale(f,parent,{city=true,detail=true,bridle=false,baby=false}={}){
  const root=group(parent),tube=group(root);
  const n=detail?108:68,m=detail?60:36;
  const body=skin(n,m,(u,v)=>[u,v,0]);
  const hull=f.mesh(tube,body,0xffffff,finishMaterial(f.u,'skin',C(0x144452),{fragmentShader:whaleDye}));
  const rows=seq(n+1,i=>{
    const u=i/n;
    const [y,h,w]=curve(stations,u);
    const crest=sqrt(max(.0,u/.094));
    const k=smooth(.034,.094,u);
    return [y,mix(.078+1.48*crest,h,k),mix(.026+1.83*crest,w,k)];
  });
  const round=seq(m+1,i=>({a:TAU*i/m,c:cos(TAU*i/m),s:sin(TAU*i/m)}));
  const head=group(tube);
  const irisKey='leviathan-iris-v3';
  if(!f.tools.has(irisKey)){
    const pigment=surface.replace('// HOOK_SURFACE',`
      vec2 offset=vec2(-cos(vUV.x*2.*PI)*sin(PI*vUV.y),-cos(PI*vUV.y))-.021;
      float r=length(offset);
      float a=atan(offset.y,offset.x);
      vec2 polar=vec2(.5+a*.15915,r);
      float fibres=texture2D(grit,polar*vec2(5.16,.18)).b;
      float filaments=texture2D(grit,polar*vec2(9.71,.39)+fibres*.009).r;
      float furrow=sin(174.*a+7.*r+fibres);
      float root=smoothstep(.71,.94,r);
      float iris=smoothstep(.0,.61,r);
      float ring=exp(-abs(.58+.026*sin(a*21.)-r)*39.);
      float tint=fibres*.62+.68*filaments+.15*furrow;
      base=mix(vec3(.96,.469,.07),vec3(.146,.051,.009),iris);
      base*=max(.036,tint+.8*ring);
      base=mix(base,vec3(.007,.012,.016),root);
      vec2 pupil=offset-vec2(-.036,.028);
      float centre=length(pupil*vec2(.92,1.39));
      base=mix(vec3(.001,.002,.003),base,smoothstep(.435,.472,centre));
      glow=.56+.27*ring;
      height=.0;
      metal=.016;
      rough=.139;
    `).replace('// HOOK_SHADE',`
      float catchLight=length((offset-vec2(-.295,.367))*vec2(.79,1.21));
      col+=vec3(1.06,1.46,1.76)*exp(-22.*catchLight)*5.;
      col+=vec3(.63,.81,.91)*.28*exp(-49.*abs(offset.y-.38+.24*offset.x*offset.x))*exp(-1.7*length(offset));
      col+=vec3(.31,.117,.024)*max(.0,1.-length(offset-vec2(.37,-.216))*2.86);
    `);
    f.tools.set(irisKey,finishMaterial(f.u,'glaze',C(0x5f3719),{fragmentShader:pigment}));
    f.tools.get(irisKey).userData.print='iris';
  }
  const eyes=[],fins=[],tail=group(tube,-10,0,0);
  const zub=f.batch(head);
  const rand=rng(231);
  const finGeo=f.geo('whale-wing',()=>skin(35,24,(u,v)=>{
    const a=TAU*v;
    const edge=sqrt(max(0,sin(u*PI)))**.82;
    const w=(1.18-.42*u)*edge*(1+.078*sin(u*PI*13));
    return [-3.85*u+cos(a)*w+.661*edge,-.47*u+.161*edge+.209*edge*sin(a),5.087*u];
  },true));
  const tailGeo=f.geo('whale-fluke',()=>skin(40,21,(u,v)=>{
    const a=TAU*v;
    const h=sin(u*PI)**.66;
    const l=1.294*h+.57*(1.-u);
    return [-.16-u*2.217+.392*sin(u*6.8)+cos(a)*l,.119*(1-u)+.1*sin(PI*u)+sin(a)*(.32-.212*u)*sqrt(1-u),u*4.19];
  }));
  for(const d of [-1,1]){
    const wing=group(tube,2.66,-.85,d*1.896),fluke=group(tail);
    const fin=f.mesh(wing,finGeo,0x5c6c6c,'skin');
    fin.scale.z=d;
    f.mesh(fluke,tailGeo,0x1d3e4c,'skin').scale.z=d;
    fins.push({wing,fluke,d});
    const eye=group(head,5.77,-.016,d*2.418,d<0?PI:0);
    eye.rotation.y+=d*.113;
    f.orb(eye,0,0,0,.418,0x0b2023,'skin',.68,.385);
    const eyeball=f.orb(eye,.007,.002,.071,.154,0x171a18,'glaze',.89,.88);
    f.mesh(eye,f.ball,0xffffff,f.tools.get(irisKey),.002,.011,.173,.111,.094,.057);
    f.cord(eye,[[-.234,-.056,.11],[-.084,-.122,.156],[.056,-.132,.158],[.173,-.096,.149],[.269,-.027,.098]],.029,0x243438,'skin');
    if(detail){
      for(let j=0;j<4;j++){
        const x=-.44+j*.021,y=-.067-j*.061;
        f.cord(eye,[[x,y,.004],[x+.219,y-.052,.116],[x+.36,y-.137,.137],[x+.617,y-.062,.09]],.011,0x163137,'skin');
      }
    }
    const eyelid=f.cord(eye,[[-.302,-.02,.103],[-.184,.122,.137],[-.03,.159,.164],[.119,.129,.173],[.25,.014,.136]],.048,0x203338,'skin');
    eyes.push({eye,eyelid});
    if(detail)for(let i=0;i<123;i++){
      const u=rand(.045,.31),ang=rand(.76,2.12);
      const [a,h,w]=curve(stations,u);
      const amount=rand(.008,.041);
      zub.dot(10.87-21.78*u,a+cos(ang)*h,d*(w+.012)*sin(ang),amount,
        rand.pick([0x7f908b,0x243435,0x394b50]),'skin',.66,.66);
    }
  }
  zub.seal();
  const ridge=f.mesh(tube,f.geo('dorsal',()=>skin(17,12,(u,v)=>{
    const k=1-v;
    return [(u-.5)*2.56*k-1.26*v*v,.87*v+.62*sin(PI*v*.67),.165*sin(PI*u)*k];
  })),0x193741,'skin',-4.96,1.03,0);
  const gear=group(root);
  const belts=[];
  if(bridle){
    for(const x of [-2.03,3.83]){
      const b=group(gear,x,.01,0);
      const [,h,z]=curve(stations,(10.87-x)/21.78);
      for(const j of [-1,0,1]) {
        f.rim(b,j*.169,0,0,1,.034,j?mat.brass:mat.iron,'metal',72).scale.set(z*1.08,h*1.054,1.5);
        b.children.at(-1).rotation.y=PI/2;
      }
      for(const d of [-1,1]){
        f.block(b,0,-.22,d*(z*1.072),.69,.46,.126,mat.brass,'paint',true);
        f.rim(b,0,-.284,d*(z*1.103),.153,.28,mat.iron,'metal',22);
      }
      belts.push(b);
    }
  }
  const town=city?citadel(f,root,detail):null;
  function swim(t,force=1,breathing=0,release=0){
    const wave=u=>smooth(.39,1,u)*(1.89*sin(t*1.136-u*6.21)*force+.58*breathing);
    const yaw=u=>smooth(.49,.97,u)*.68*sin(t*.819-u*4.18)*force;
    const breathe=1+.018*sin(t*1.4)+.038*breathing;
    const moves=rows.map(([y,h,z],i)=>[y+wave(i/n),h*breathe,z,yaw(i/n)]);
    reshape(body,n,m,(u,v,i,j)=>{
      const {c,s}=round[j],[y,h,z,k]=moves[i];
      return [10.87-21.78*u,y+h*c,k+z*s];
    });
    tail.position.set(-10.11,wave(.962),yaw(.962));
    tail.rotation.z=-.38*cos(t*1.136-5.76)*force;
    ridge.position.y=1.03+wave(.725);
    for(const {wing,fluke,d} of fins){
      wing.rotation.x=d*(.53+.31*sin(1.25*t+.78)*force+.141*breathing);
      wing.rotation.y=d*(.051+.137*sin(t*1.25)*force);
      fluke.rotation.x=-d*(.093+.119*sin(t*1.136-.3)*force);
    }
    for(const {eyelid} of eyes)eyelid.position.y=-.11*(1-smooth(.016,.26,abs((t+1)%8-5.8)));
    for(const [i,b] of belts.entries()){
      b.position.y=-release*release*48;
      b.rotation.z=(i?1:-1)*release*1.54;
      b.scale.set(1,1+release*1.62,1+release);
      b.visible=release<1;
    }
    town?.(t);
  }
  swim(0);
  return {root,tube,eyes,tail,swim,gear};
}
