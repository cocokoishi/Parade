import {T,C,U,V,PI,TAU,max,min,sqrt,abs,floor,sin,cos,mix,pow,seq,group,pose,rng,skin,reshape,curve,profile,mat,smooth,axis,lens,noise} from './craft.js';
import {finishMaterial,surface} from './surface.js';
import {mist,halo,streamer} from './weather.js';
import {cable} from './architecture.js';

export function turf(f,root,{y=0,size=68,tint=0x44592b,seed=139,slope=0}={}){
  const r=rng(seed);
  const ground=skin(98,98,(u,v)=>{
    const x=(u-.5)*size,z=(.5-v)*size;
    const h=noise(x*.16,z*.13)*.71+noise(x*.86,z*.42)*.144;
    return [x,y+h*smooth(1.26,6.12,abs(z))+slope*x,z];
  });
  f.mesh(root,ground,tint,'stone');
  const b=f.batch(root);
  const rock=f.geo('moss-rock',()=>new T.DodecahedronGeometry(1,0));
  const blade=f.geo('sedge',()=>skin(1,3,(u,v)=>[(u-.5)*(.84-.79*v)*.19,v,.33*v*v]));
  for(let i=0;i<4813;i++){
    const x=r(-24,24),z=r(-13,14),h=noise(x*.16,z*.13)*.71+noise(x*.86,z*.42)*.144;
    const at=y+h*smooth(1.26,6.12,abs(z))+slope*x;
    if(i%13===0&&abs(z)>1.){
      const a=r(.1,.9);
      b.put(rock,r.pick([0x37472d,0x354636,0x697138]),'stone',x,at,z,a,a*r(.3,.83),a*r(.64,1.6),r(-.3,.3),r(0,TAU));
    }else{
      const s=r(.09,.42);
      b.put(blade,r.pick([0x6c872d,0x5a6624,0x384d1b,0x959430]),'leaf',x,at-.02,z,s,s,s,r(-.37,.37),r(0,TAU));
    }
  }
  b.seal();
}
export function grove(f,parent,{dense=51,seed=82,roots=false,open=5,xShift=0,fall=false}={}){
  const b=f.batch(parent),r=rng(seed);
  const twig=f.geo('branch-tree',()=>skin(19,17,(u,v)=>{
    const a=u*TAU,warp=a+.13*sin(v*13+3*a);
    const w=(.37+.78*(1-v)+.71*(1-v)**11)*(1+.134*cos(6*warp)+.088*sin(13*warp+v*7));
    return [w*cos(a)+v*v*.72,v,w*sin(a)+sin(5.76*v)*.33];
  },true));
  const barkType=finishMaterial(f.u,'wood',C(0xffffff),{fragmentShader:surface.replace('// HOOK_SURFACE',`
    vec2 at=vec2((vRest.x+vRest.z)*.621,vRest.y*.043);
    vec3 cracks=texture2D(grit,at+w.rg*.041).rgb;
    float gash=smoothstep(.24,.88,cracks.g*.57+cracks.r*.91);
    float moss=smoothstep(.41,.69,w.x+.29*f+.23*pits);
    base=base*(.27+.92*gash)*(.73+.59*cracks.b);
    base=mix(base,vec3(.097,.152,.018)*(.32+grit3.g),moss*.77);
    height=cracks.g*.27+cracks.b*.13+w.x+.081*grit3.b;
    rough=.85;
    relief=.19;
  `)});
  const leaf=f.geo('willow',()=>skin(2,1,(u,v)=>[(u-.5),(.55-abs(u-.5))*(v-.5),.19*sin(PI*u)]));
  const curved=f.geo('mangrove',()=>skin(9,18,(u,v)=>{
    const a=TAU*u,k=.034+.132*(1-v);
    return [.81*(1-cos(PI*v))*.5+k*cos(a),1.-v+.136*sin(v*TAU),k*sin(a)+.17*sin(v*5.)];
  }));
  for(let i=0;i<dense;i++){
    const x=xShift+r(-54,54),z=i%9?r(-7,-39):fall?r(27,43):r(7,33);
    const w=r(.37,1.47),h=r(16,49);
    const bark=r.pick([0x373427,0x3e3128,0x2a3125,0x3c332b,0x2b261a]);
    b.put(twig,bark,barkType,x,-1,z,w,h,w*.89,r(-.094,.08),r(0,TAU),r(-.073,.042));
    for(let j=0;j<6;j++){
      const a=r(0,TAU),k=h*r(.29,.81),R=r(3.72,7.82);
      const p=V(x+R*cos(a),k+3,z+R*sin(a));
      b.rod([x,k-.76,z],p,w*.257,bark,'wood',7);
      b.rod([x,k+.366,z],p,w*.182,bark,'wood',6);
      if(roots)b.put(curved,bark,barkType,x,2.89,z,w*r(2,6),4.69,w*2.61,.0,a,.0);
      const colour=fall?r.pick([0xd6370a,0xa33307,0xe27117,0x91270b]):r.pick([0x385e2a,0xa0a632,0x657b1d,0x345924]);
      for(let k=0;k<72;k++) {
        const radius=r(.13,1.02);
        b.put(leaf,colour,'leaf',p.x+r(-3.6,3.6),p.y+r(-1.29,1.61),p.z+r(-3.46,3.46),
          radius*1.93,radius*2.42,radius,r(-1,1),r(-PI,PI),r(-PI,PI));
      }
    }
  }
  b.seal();
}
export function stag(f,parent) {
  const root=group(parent),body=group(root),neck=group(body,.651,.114,.0);
  const segment=(pts,n=27,m=18)=>skin(n,m,(u,v)=>{
    const [x,y,h,w]=curve(pts,u),a=TAU*v;
    return [x,y+h*cos(a),w*sin(a)];
  },true);
  const color=0x76422b;
  const material=finishMaterial(f.u,'leather',C(color),{fragmentShader:surface.replace('// HOOK_SURFACE',`
    float m=texture(field,vRest*3.06).x;
    float spots=smoothstep(.655,.762,m)*smoothstep(-.06,.081,vRest.y);
    base=mix(base,vec3(.81,.657,.383),spots*.81);
    base*=.55+.82*texture2D(grit,vec2(vUV.x*1.2,vUV.y*16.)).r;
    base+=vec3(.35,.32,.28)*(1.-smoothstep(-.346,-.129,vRest.y));
    height+=texture2D(grit,vec2(vUV.x*.72,vUV.y*3.17)).g;
    relief=.006;
    wrap=.113;
  `)});
  f.mesh(body,segment([[-1.21,.072,.06,.05],[-1.06,.096,.251,.271],[-.78,.023,.399,.342],
    [-.41,-.021,.342,.301],[.14,-.09,.383,.339],[.691,-.043,.456,.38],[1.006,.011,.309,.218],
    [1.082,.167,.051,.096]]),0xffffff,material);
  f.orb(body,-1.106,.213,-.016,.113,0xf1e0b5,'cloth',1.72,.73).rotation.z=.739;
  const neckgeo=skin(31,26,(u,v)=>{
    const [x,y,w,d]=curve([[-.216,-.18,.43,.348],[.193,.157,.341,.295],[.412,.573,.227,.179],
      [.553,.931,.157,.127],[.59,1.113,.047,.071]],v);
    const a=TAU*u;
    return [x+cos(a)*w,y-sin(PI*v)*.076*cos(a),sin(a)*d];
  },true);
  f.mesh(neck,neckgeo,0xffffff,material);
  const head=group(neck,.584,.944,.0);
  f.mesh(head,segment([[-.276,.034,.112,.103],[-.127,.043,.232,.201],[.037,.046,.216,.197],
    [.181,.0,.172,.134],[.307,-.048,.144,.118],[.461,-.091,.103,.11],[.538,-.091,.051,.069]]),
    0xffffff,material);
  f.orb(head,.493,-.066,0,.103,0x1a1110,'leather',.747,1.111);
  const crown=group(head),b=f.batch(crown),r=rng(8462);
  const legs=[],votive=[];
  for(const d of [-1,1]){
    f.orb(head,.123,.083,d*.157,.061,0x332118,'leather',.76,.61);
    f.orb(head,.138,.081,d*.182,.039,0x110c07,'glaze',.72,.493);
    f.orb(head,.153,.093,d*.199,.008,0xfee5c9,'lit');
    f.orb(head,.019,.168,d*.107,.032,0xebe1bd,'cloth',.73,1.37);
    f.cord(head,[[.193,.143,.133*d],[.129,.178,d*.157],[.052,.186,.16*d]],.011,0xdfb983,'cloth');
    f.cord(head,[[.503,-.12,d*.086],[.43,-.149,d*.084],[.31,-.142,d*.091]],.01,0x231711);
    const ear=group(head,-.094,.178,d*.104);
    ear.rotation.x=1.03*d;ear.rotation.z=.591;
    f.mesh(ear,skin(14,16,(u,v)=>{
      const a=u*TAU,k=pow(max(0,sin(PI*v)),.83);
      return [.051*k*cos(a),.446*v,.122*k*sin(a)];
    }),0x795338,'leather');
    f.orb(ear,.036,.197,.009,.016,0xdea986,'cloth',11,4.9);
    const antler=[[-.075,.157,d*.103],[-.223,.431,d*.229],[-.362,.726,d*.417],
      [-.563,.881,d*.673],[-.659,1.011,d*.891],[-.562,1.247,d*1.13],[-.387,1.461,d*1.23]];
    const tine=(a,c,w)=>{
      const v=V(...a),t=V(...c),dir=V().subVectors(t,v);
      const o=new T.Object3D();axis(o,v,t,w);o.updateMatrix();
      b.add(f.cylinder(11,.71),0xbd9c68,'bone',o.matrix);
      b.dot(...a,w*1.069,0xba9559,'bone');
    };
    for(let j=0;j<6;j++) {
      tine(antler[j],antler[j+1],.066-j*.0076);
      if(j){
        const [x,y,z]=antler[j];
        const top=[x+.237,y+.286,z-.103*d];
        tine(antler[j],top,.043-j*.0036);
        tine(top,[x+.406,y+.621-j*.039,z-.082*d],.022);
        if(j%2===0){
          const glow=group(head,x,y,z),length=.277+.031*j;
          f.rod(glow,[0,0,0],[0,-length,0],.0047,mat.brass);
          f.orb(glow,0,-length-.041,0,.048,mat.cream,'lit',1.45,1.01);
          f.drum(glow,0,-length+.019,0,.038,.026,mat.brass);
          halo(f,glow,0,-length,0,.516,0xff970f,.053);
          votive.push(glow);
        }
      }
    }
    for(const step of [-1,1]){
      const x=step*.721;
      const skinMesh=skin(12,28,(u,v)=>[u,v,0]);
      f.mesh(root,skinMesh,0xffffff,material);
      const toe=group(root);
      f.orb(toe,0,0,0,.067,0x28211a,'leather',1,.92);
      f.orb(toe,.062,-.011,.0,.059,0x231812,'leather',.84,.96);
      legs.push({step,d,skinMesh,toe});
    }
  }
  b.seal();
  const band=f.rim(neck,.424,.598,0,.211,.151,0xa81c0c,'cloth',43,PI/2);
  band.rotation.z=-.29;
  f.orb(neck,.626,.546,0,.068,mat.gold,'metal',1.24,.89);
  const streamer1=streamer(f,neck,.377,.627,.134,1.672,.089,mat.red,.74,.173);
  streamer1.flag.rotation.y=PI;
  function move(t,step,force=1,nod=0){
    body.position.y=1.222+.079*force*sin(step*TAU);
    neck.rotation.z=.019*sin(t*2)-nod*.786;
    head.rotation.z=-.122+.036*cos(t*2.12)-nod*.231;
    head.rotation.y=.137*cos(t*.816);
    streamer1.blow(t,1.41);
    votive.forEach((o,i)=>{o.rotation.z=.293*force*sin(4.98*t+.61*i)+nod*.72;});
    for(const leg of legs){
      const {d,step:fore}=leg;
      const a=step*PI+(d===-1?PI:0)+(fore===1?0:PI*.64);
      const x=fore*.727,z=d*.242;
      const hip=V(x,body.position.y-.14,z);
      const foot=V(x+.43*cos(a)*force,.074+.224*max(0,sin(a))*force,z);
      const knee=V(mix(x,foot.x,.326)+.163*fore,body.position.y*.623,z+.042*d);
      const ankle=V(foot.x-(fore===1?.049:.18),foot.y+.249,z);
      const upper=hip.clone().lerp(knee,.48);
      const rows=[
        [x,hip.y+.433,z,0.06,.058],
        [x,hip.y+.233,z,.246,.144],
        [hip.x,hip.y,z,.258,.15],[upper.x,upper.y,z,.197,.127],
        [knee.x,knee.y,z,.105,.078],
        [mix(knee.x,ankle.x,.4),mix(knee.y,ankle.y,.39),z,.08,.057],
        [ankle.x,ankle.y,z,.064,.057],
        [mix(ankle.x,foot.x,.54),mix(ankle.y,foot.y,.53),z,.046,.041],
        [foot.x,foot.y,z,.052,.049]
      ];
      const ring=seq(29,i=>curve(rows,i/28));
      reshape(leg.skinMesh,12,28,(u,v,i,j)=>{
        const [x,y,z,rx,rz]=ring[j];
        return [x+rx*cos(u*TAU),y,z+rz*sin(u*TAU)];
      });
      leg.toe.position.copy(foot);
    }
  }
  return {root,move,head};
}
