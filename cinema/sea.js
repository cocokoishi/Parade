import {T,P,V,group,val,seq,rand,TAU,PI,sin,cos,abs,pow,max,min,floor,sqrt,mix,clamp,smooth,aim,dolly} from './forge.js';
import {surface,vertex,common} from './light.js';
import {skyline} from './city.js';
import {ensemble} from './rig.js';

// Parameterised rings follow the taper of the carp. Cross-section and
// scale brushwork use material coordinates, so marks travel with the skin.
function skin(f){
  return f.geo('koi-skin',()=>{
    const g=new T.BufferGeometry(), points=[],uv=[],indices=[],n=55,m=32;
    for(let i=0;i<=n;i++){
      const u=i/n;
      const r=.042+.87*pow(max(0,sin(PI*pow(u,.724))),.633)*(1-.23*u)+.115*u**6;
      for(let j=0;j<=m;j++){
        const a=TAU*j/m, k=i*(m+1)+j;
        points.push(2.24-4.33*u,cos(a)*r+.145*sin(PI*u),sin(a)*r*.757);
        uv.push(u,j/m);
        if(i*j)indices.push(k-m-2,k-1,k,k-m-2,k,k-m-1);
      }
    }
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();return g;
  });
}
function paintKoi(f,paint) {
  const key='brocade'+paint;
  if(f.materials.has(key))return f.materials.get(key);
  const vert=vertex.replace('  vN=',`
    float u=clamp((2.24-p.x)/4.33,0.,1.);
    float a=time*2.61-7.*u;
    p.z+=.76*u*u*sin(a);
    p.y+=.12*u*u*cos(a*.72);
    n.x+=.135*n.z*(2.*u*sin(a)-7.*u*u*cos(a));
    vN=`);
  const dye=surface.replace('  float shade=',`
    vec2 skin=vUV;
    float dx=skin.x;
    vec2 tile=skin*vec2(24.,26.);
    tile.x+=.5*mod(floor(tile.y),2.);
    vec2 q=fract(tile)-.5;
    float k=hash(floor(tile));
    float arc=length(vec2((q.x+.38)*.72,q.y));
    float pattern=.72*sin(15.*dx+2.8*cos(21.*skin.y))+.41*cos(skin.y*34.-dx*9.)+.4*sin(31.*dx+51.*skin.y);
    vec3 bone=vec3(.97,.86,.61);
    vec3 patternColor=mix(base,bone,smoothstep(.09,.17,pattern));
    patternColor=mix(patternColor,vec3(.05,.051,.07),smoothstep(.97,1.03,pattern));
    float mask=smoothstep(.21,.24,dx);
    float trim=(1.-smoothstep(.008,.055,abs(arc-.569)))*smoothstep(-.39,-.22,q.x);
    base=mix(base,patternColor,.34+.66*mask)*(.9+k*.15*mask);
    base=mix(base,vec3(.16,.053,.017),trim*mask*.97);
    base+=vec3(.47,.271,.058)*mask*(1.-smoothstep(.002,.045,abs(arc-.49)));
    float shade=`);
  const mat=f.shader(dye,{pigment:val(new T.Color().setHex(paint,T.LinearSRGBColorSpace)),traits:val(V(.821,.49,.04))},true,vert);
  f.materials.set(key,mat);return mat;
}
// Each fin is a curved fan of gold rays over a translucent-looking web.
function fan(f,p,tip,height,extent,sign,paint,taper) {
  const root=group(p);const n=17,m=8,key='sail'+[tip,height,extent,sign,taper];
  const pt=(i,j)=>{
    const u=i/n,v=j/m;
    const l=extent*(.35+.61*sin(u*PI*.77)+.12*sin(u*3.9))*(1-.079*abs(sin(PI*u*6)));
    return V(-v*l+.12*(u-.5),sign*height*v*(u*1.16+.133*cos(3.34*u)+tip),
      sin(PI*v)*(.081+.25*u)+v*v*taper);
  };
  const geo=f.geo(key,()=>{
    const points=[],indices=[];
    for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
      const k=i*(m+1)+j;
      points.push(...pt(i,j).toArray());
      if(i*j)indices.push(k-m-2,k-1,k,k-m-2,k,k-m-1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));
    g.setIndex(indices);g.computeVertexNormals();return g;
  });
  f.mesh(root,geo,f.mat(paint,'enamel',true));
  const ribs=f.batch(root);
  for(let i=0;i<=n;i+=2)for(let j=0;j<m;j+=2){
    ribs.rod(pt(i,j),pt(i,j+2),i%4?.008:.014,i%4?P.brass:P.gold,'metal',5);
  }
  ribs.seal();return root;
}
export function carp(f,paint=P.red,articulated=true) {
  const root=group(null);
  f.mesh(root,skin(f),paintKoi(f,paint));
  const y=.107;
  for(const side of [-1,1]) {
    const socket=group(root,1.72,y+.098,side*.411);socket.rotation.set(0,side>0?.31:PI-.31,0);
    f.drum(socket,.165,.081,0,P.black,'polish',20);
    f.tire(socket,.148,.028,.046,P.gold,'polish',24);
    f.orb(socket,0,0,.064,.123,P.black,'polish');
    f.orb(socket,.043,.045,.168,.031,P.white,'lit');
    const tips=[V(2.19,-.026,.084*side),V(2.487,-.24,.179*side),V(2.31,-.54,.551*side),
      V(1.78,-.762,.956*side),V(.918,-.58,1.07*side)];
    f.pipe(root,tips,.017,P.gold,'metal',19);
    if(articulated) {
      for(let j=0;j<3;j++) {
        const u=j*.067;
        f.pipe(root,[V(1.19+u,.783,0),V(1.04+u,.498,side*.56),V(.93+u,.061,side*.637),
          V(.96+u,-.324,side*.54),V(1.04+u,-.595,.04*side)],.022,j===0?P.bronze:P.gold,'metal',18);
      }
    }
  }
  const mouth=f.tire(root,.113,.04,0,P.brass,'metal',24);
  mouth.position.set(2.189,.017,0);mouth.rotation.y=PI/2;mouth.scale.y=.57*mouth.scale.y;
  const fluke=group(root);
  f.mesh(fluke,f.bead,P.bronze,'polish',.026,0,0,.196,.17,.144);
  f.mesh(fluke,f.cylinder(16),P.gold,'metal',-.02,0,0,.169,.049,.169).rotation.z=PI*.5;
  const top=fan(f,fluke,.036,1.05,1.723,1,paint,.16);
  const bottom=fan(f,fluke,.024,.91,1.502,-1,paint,-.13);
  const crest=fan(f,root,-.03,.46,1.96,1,P.rust,.046);
  crest.position.set(.753,.76,0);crest.rotation.z=.081;
  const sides=seq(2,i=>{
    const h=fan(f,root,.013,.56,1.34,-1,paint,.421);
    h.position.set(.88,-.153,i===0?.56:-.56);
    if(i)h.scale.z=-1;return h;
  });
  return {root,update(s){
    const t=s.env.time.value, b=t*2.61-7;
    fluke.position.set(-2.071,.12*cos(.72*b),.76*sin(b));
    fluke.rotation.y=.53*sin(b-1.12)+.184*sin(2*b);
    fluke.rotation.z=.15*cos(.75*b);
    top.rotation.x=.14*sin(b);bottom.rotation.x=-.17*sin(b);
    crest.rotation.x=.22*sin(b+.7);
    for(let j=0;j<2;j++){
      const wave=sin(t*3.27+j*.128)*.28;
      sides[j].rotation.set(wave+(j?.37:-.37),.19*sin(b+.7),.177+wave+s.audio.voice*.23);
    }
  }};
}
function sea(f,root) {
  const vert=vertex.replace('vBase=pigment;',`
    vBase=pigment;
    float a=p.x*1.211+time*.91;
    float b=p.y*1.92+time*1.2;
    p.z=.093*sin(a)*cos(b)+.066*cos(a*1.342+b)+.04*cos(b*2.12-a);
  `);
  const mat=f.shader(common+`
  uniform vec3 zenith;
  uniform vec3 sunColor;
  uniform vec3 sunDirection;
  float noise(vec2 a) {
    vec2 i=floor(a),s=fract(a);s=s*s*(3.-2.*s);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),s.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),s.x),s.y);
  }
  void main(){
    vec2 p=vW.xz;
    float a=noise(p*vec2(2.12,6.03)+vec2(time*.45,time*1.4));
    float k=noise(p*vec2(.8,1.83)+vec2(time*.84,time*.48));
    vec3 n=normalize(vec3((a-.5)*.165,1.,(k-.5)*.42+.147*cos(p.y*9.+p.x*2.+time*2.57)));
    vec3 view=normalize(vW-cameraPosition);
    vec3 refl=reflect(view,n);
    float scatter=pow(max(0.,dot(refl,sunDirection)),163.);
    float gleam=pow(max(0.,dot(refl,sunDirection)),29.);
    float rim=pow(1.-abs(view.y),3.);
    vec3 c=mix(zenith,fog,.08+.52*rim)*(.52+.41*k+.26*a);
    c+=sunColor*(scatter*1.4+gleam*.49)*(.61+.73*a);
    c+=cool*.37*smoothstep(.68,1.,a)*rim;
    gl_FragColor=vec4(mix(c,fog,smoothstep(12.,85.,vZ)),1.);
  }`,{},true,vert);
  const surface=f.mesh(root,f.geo('water',()=>new T.PlaneGeometry(170,170,105,104)),mat,null,0,-2.15,-4);
  surface.rotation.x=-PI*.5;
  for(let i=0;i<3;i++){
    const r=rand(171+i*121), a=[];
    let last=V(-84,-5,-18);
    for(let j=0;j<108;j++){
      const x=j*1.58-84, z=-24-i*7+r(-1.8,1.6);
      const h=-2+(.24+.76*smooth(2,16,abs(x-4)))*r(.81,10+i*1.7);
      const p=V(x,h,z),foot=V(x,-5,z+4),corner=V(x+.42,-5,z+1.4);
      for(const v of [last,foot,p,p,foot,corner])a.push(...v.toArray());
      last=p;
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();
    f.mesh(root,g,f.mat(i===0?0x12172b:0x30404b,'matte',true));
  }
}
function folded(f,points,paint) {
  const key='fold'+points.join('/');
  const geo=f.geo(key,()=>{
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.computeVertexNormals();return g;
  });
  return {geo,mat:f.mat(paint,'china',true)};
}
export function crane(f) {
  const root=group(null);
  const face=(p,verts,col)=>{
    const {geo,mat}=folded(f,verts,col);f.mesh(p,geo,mat);
  };
  const wings=[];
  for(const d of [-1,1]){
    face(root,[-1,.27,0,.43,.09,d*.124,.22,-.17,0],P.bone);
    face(root,[-.32,.14,d*.1,.524,.091,d*.121,.18,-.13,d*.015],P.red);
    face(root,[.2,-.13,0,.54,.58,0,.38,.089,d*.124],P.white);
    face(root,[.382,.43,0,.54,.58,0,.91,.32,0],P.fire);
    const p=group(root,0,.045,0);wings.push(p);
    face(p,[-.42,0,0,.34,0,0,-.59,.11,1.37*d],P.white);
    face(p,[-.42,0,0,-.59,.11,1.37*d,-.774,-.089,.642*d],P.gold);
    face(p,[.29,.012,0,-.139,.057,.483*d,-.082,.06,.491*d],P.rust);
  }
  return {root,flap(t){wings[0].rotation.x=-.26+cos(t)*.64;wings[1].rotation.x=.26-cos(t)*.64;}};
}
export function tide(f,root) {
  sea(f,root);
  const upside=group(root,0,11,-4);
  upside.rotation.z=PI;
  skyline(f,upside,231,74,-9,0,.62);
  const school=seq(7,i=>carp(f,[P.red,P.gold,P.teal,0xbc2319,P.red,P.bone,P.gold][i],i===0));
  const birds=seq(27,()=>crane(f));
  const koiGroup=group(root),craneGroup=group(root);
  const swim=ensemble(koiGroup,school.map(o=>o.root));
  const flock=ensemble(craneGroup,birds.map(o=>o.root));
  const r=rand(8298),spread=birds.map(()=>[r(-15,14),r(-.63,4.64),r(-14,.1)]);
  return s=>{
    const {t,u,beat,still,fx,env,audio,v,camera,hit}=s;
    const night=v>1,quiet=v===4,tilt=(v===1||v===3);
    upside.visible=tilt;
    env.depth.value.set(5.2,.026);
    env.sunDirection.value.set(.236*cos(t*.37),quiet?.166:.201,-1).normalize();
    env.disk.value.set(quiet?.136:.259+audio.energy*.014,1);
    fx.bloom=quiet?.24:.415+.172*audio.air;
    fx.dust=.336;
    koiGroup.visible=!quiet;
    const run=s.still?.5:u;
    if(!quiet){
      school.forEach((fish,i)=>{
        const main=i===0, a=t*.41+i*2.78;
        const z=main?0:-3.5-i*.98;
        fish.root.position.set(main?1.4*sin(t*.66):sin(a)*8.1,main?.5+.48*sin(.771*t):.8+1.91*cos(a*.97),z);
        fish.root.rotation.set(.131*sin(t*.967+i),.25*sin(a)-.17,.141*cos(t*.941+i));
        fish.root.scale.setScalar(main?1.38:.44+.18*cos(i*1.43));
        fish.update(s);
      });swim();
    }
    birds.forEach(({root,flap},i)=>{
      const [x,y,z]=spread[i];
      const hero=i===0 && quiet;
      root.position.set(hero?mix(-4,5,run):((x+19+t*1.41)%34)-17,
        hero?.16+sin(t*.68)*.59:y+.48*sin(t*.88+i)+(quiet?-.12:2.74),hero?1.54:z-4);
      root.rotation.set(-.12*cos(t+i),.286*sin(t+i),.128*cos(.77*t+i));
      root.scale.setScalar(hero?1.29:quiet?.72:.37);flap(t*2.67+i);
    });flock();
    if(quiet)dolly(camera,s,[[-4.78,1.96,9.24,.12,.1,0],[-.31,1.33,9.16,0,.611,0],
      [3.21,-.43,5.64,1.1,.3,0],[6.92,.71,8.7,3.4,.91,0]],.042*sin(t*.64),46);
    else if(!tilt)dolly(camera,s,[[6.47,-.49,6.73,.26,.03,0],[3.1,1.46,7.61,.22,.64,0],
      [-.53,1.13,7.27,-.11,.72,0],[-3.02,-.26,6.21,-.78,.31,.09],[-5.8,.88,7.56,-.33,.79,0]],
      .072*sin(t*.9)+.052*hit,49);
    else dolly(camera,s,[[-1.24,-.98,6.31,.052,1.11,.01],[4.27,-1.43,5.27,1.34,1.12,.36],
      [7.44,1.74,2.737,1.25,.41,.42],[2.27,4.31,5.15,.52,.09,0],[-1.82,1.7,7.55,.1,.74,0]],
      smooth(.52,.91,run)*TAU+.118*sin(t),51);
  };
}
