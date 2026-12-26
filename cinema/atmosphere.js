import {T,C,V,U,seq,rng,mix,fract,ease,floor,min,max} from './craft.js';
import {functions} from './surface.js';

// Two periodic noise fields, synthesized at launch. No files or image maps.
function lattice(volume) {
  const N=volume?64:512, count=N*N*(volume?N:1);
  const bytes=new Uint8Array(4*count),sum=new Float32Array(count);
  const dice=rng(volume?30683:92016);
  let gain=1;
  for(let k=0;k<=(volume?4:6);k++){
    const tiles=4<<k,mask=tiles-1,dim=tiles*tiles;
    const src=new Float32Array((volume?tiles:1)*dim);
    for(let i=0;i<src.length;i++)src[i]=dice();
    const coords=seq(N,i=>{const d=i*tiles/N;return [floor(d), (floor(d)+1)&mask,ease(fract(d))];});
    let i=0;
    for(let z=0;z<(volume?N:1);z++){
      const [l,h,r]=coords[z];
      for(let y=0;y<N;y++){
        const [b,t,v]=coords[y],l0=l*dim+b*tiles,l1=l*dim+t*tiles,h0=h*dim+b*tiles,h1=h*dim+t*tiles;
        for(let x=0;x<N;x++,i++){
          const p=coords[x],a=p[0],c=p[1],u=p[2];
          const lo=mix(mix(src[l0+a],src[l0+c],u),mix(src[l1+a],src[l1+c],u),v);
          let value=lo;
          if(volume) value=mix(lo,mix(mix(src[h0+a],src[h0+c],u),mix(src[h1+a],src[h1+c],u),v),r);
          sum[i]+=(value-.5)*gain;
          if(k===0)bytes[4*i+1]=value*255;
          if(k===2)bytes[4*i+2]=value*255;
          if(k===(volume?4:6))bytes[4*i+3]=value*255;
        }
      }
    }
    gain*=.58;
  }
  for(let i=0;i<count;i++)bytes[4*i]=max(0,min(255,128+sum[i]*211));
  const tex=volume?new T.Data3DTexture(bytes,N,N,N):new T.DataTexture(bytes,N,N);
  tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping;
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;
  tex.needsUpdate=true;return tex;
}
export function shared(textures=true){
  return {
    clockTime:U(0), pulse:U(new T.Vector4()),spectrum:U(new T.Vector4()),
    sunVec:U(V()),sunLux:U(C(0)),skyLux:U(C(0)),groundLux:U(C(0)),
    fogLight:U(C(0)),haze:U(new T.Vector4()),weather:U(new T.Vector4()),
    upperSky:U(C(0)),lowerSky:U(C(0)),cloudBase:U(C(0)),cloudLight:U(C(0)),
    lamps:U(seq(4,()=>new T.Vector4(0,0,0,-1))),power:U(seq(4,()=>C(0))),
    field:U(textures?lattice(true):null),grit:U(textures?lattice(false):null),environment:U(null),
    shadowDepth:U(null),sunMatrix:U(new T.Matrix4()),shadowSize:U(V())
  };
}
export const flatVertex=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
// Integrate optical thickness and sunward transmittance through a slab of
// three-dimensional stratocumulus. Subsequent viewpoints sample the full dome.
export const cloudBake=`
varying vec2 v;
uniform highp sampler3D field;
uniform sampler2D grit;
float clouds(vec3 p){
  vec3 q=p*vec3(.092,.134,.092);
  vec4 broad=textureLod(field,q+.27,0.).rgba;
  float f=broad.x;
  f+=.34*(textureLod(field,q*3.73+vec3(.239,.46,.85),0.).x-.5);
  f+=.11*(textureLod(field,q*15.56,0.).x-.5);
  float h=abs(p.y-1.38);
  return max(0.,f-.495-.54*h*h);
}
void main(){
  float lon=(v.x-.5)*6.2831853;
  float lat=v.y*1.5707963;
  vec3 ray=vec3(cos(lon)*cos(lat),sin(lat),sin(lon)*cos(lat));
  vec3 light=normalize(vec3(1.,.32,0.));
  float y=ray.y+.115;
  float stepLength=.102/y;
  float trans=1., lit=0., ambient=0.;
  float j=textureLod(grit,v*9.74,0.).a;
  for(int i=0;i<16;i++){
    vec3 p=ray*((.61+(float(i)+.5+(j-.5)*.42)*.102)/y);
    p.y+=.115*length(p);
    float d=clouds(p);
    if(d<.001)continue;
    float m=trans*(1.-exp(-d*stepLength*27.5));
    float shadow=clouds(p+light*.19)*.61+clouds(p+light*.54)*.47;
    float silver=exp(-shadow*11.);
    lit+=m*silver;
    ambient+=m*smoothstep(.52,2.1,p.y);
    trans-=m;
    if(trans<.008)break;
  }
  vec2 cirrus=ray.xz*.229/(y+.13);
  cirrus.x+=.036*texture2D(grit,cirrus).y;
  float veil=texture2D(grit,cirrus*vec2(.38,2.1)).x;
  gl_FragColor=vec4(1.-trans,lit,ambient,veil);
}`;
export const skyVertex=`
varying vec3 dir;
void main(){
  dir=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=p.xyww;
}`;
export const skyFragment=functions+`
varying vec3 dir;
void main(){
  vec3 rd=normalize(dir);
  if(haze.w>.01){gl_FragColor=vec4(fogLight,1.);return;}
  vec3 sky=skybox(rd,0.);
  float d=length(rd-sunVec);
  float rim=1.-smoothstep(.012,.015,d);
  sky+=sunLux*(rim*7.5+.133*exp(-d*12.))*weather.y;
  gl_FragColor=vec4(sky,1.);
}`;
// sky, horizon, dark and lit cloud, haze, direct, ambient, bounce, direction,
// mist density, height falloff, cloud amount, solar disc, cloud angle
const looks={
 storm:[0x142537,0xb3cfcd,0x142335,0xd3dddf,0x8da7ac,0xffe1b9,3.5,0xa2bed1,.62,0x526475,[.57,.27,-.93],.018,.012,.994,.04,.2],
 gale:[0x0b1521,0xb2d7de,0x111b31,0xcee2e9,0x688499,0xcbe8ff,2.8,0x91b6d7,.46,0x47515b,[-.76,.44,-.95],.023,.021,1.1,0,-.18],
 rain:[0x060e23,0x76929f,0x0a1826,0x96b5c7,0x496379,0x9fd3ff,1.94,0x83b4dc,.54,0x253545,[.48,.33,-.8],.051,.03,1.,0,.19],
 night:[0x080b1d,0x465e8c,0x070f22,0x415585,0x253854,0x8dbdf4,2.32,0x729cd5,.32,0x24243a,[-.33,.41,-.74],.014,.02,.79,.19,.68],
 abyss:[0x3eaeae,0x103e5a,0x03243a,0x5e9f9d,0x0a495d,0x72d9df,3.72,0x84c5c9,.53,0x15293b,[.26,.96,-.22],.057,.009,.33,0,-.45],
 deep:[0x21748b,0x05132b,0x051b21,0x124455,0x082339,0x66c4ef,2.21,0x6093d3,.38,0x0c162c,[-.23,.84,.12],.081,.008,.18,0,.42],
 dusk:[0x3a5682,0xffb48a,0x393752,0xffb491,0xcb8773,0xffaa5b,5.8,0xa3b1ca,.53,0x6f4e44,[-.51,.19,-.86],.014,.028,.81,.46,.57],
 salt:[0x287483,0xffe3ad,0x50556c,0xffedcd,0xdab895,0xffd79a,6.2,0xabbfd6,.69,0xb99c75,[.7,.45,-.89],.006,.013,.57,.44,-.37],
 cinder:[0x27142e,0xff4c17,0x1b1324,0xff8839,0x9c462c,0xff872e,6.6,0x9c909d,.42,0x71321a,[-.3,.36,-.89],.026,.021,.92,.64,.13],
 hall:[0x07121f,0x738e98,0x0f2335,0x6e94a3,0x334555,0xffc794,2.9,0x899eb1,.31,0x302426,[-.74,.56,.32],.031,.047,.67,0,.21],
 dawn:[0x355579,0xffc28f,0x554666,0xffc794,0xfac18f,0xffbe77,6.8,0xd6ced4,.55,0x835040,[.44,.171,-1],.009,.011,.72,.7,-.43],
 sun:[0x154787,0xa9deef,0x627696,0xfff3df,0xb3d4d6,0xffebbf,5.47,0xd2dff5,.6,0x7f8887,[-.54,.68,-.49],.006,.016,.72,.46,.42],
 grass:[0x4b8cb2,0xffe1a1,0x887769,0xffedba,0xe2c59d,0xffdc8e,5.9,0xbdd6eb,.64,0xb29a6c,[.82,.31,-.5],.009,.008,.42,.48,.87],
 jade:[0x193844,0xffefbb,0x1c3033,0xffefba,0x9dada2,0xffefa2,5.2,0xb5c4cc,.54,0x30504b,[-.44,.53,-.52],.048,.08,.95,.18,.5]
};
export function mood(s,name,options={}){
  const f=s.f.u;
  const [top,bottom,base,white,fog,sun,strength,sky,ambient,ground,dir,density,lapse,cover,disk,rotation]=looks[name];
  f.sunVec.value.fromArray(options.sun||dir).normalize();
  f.sunLux.value.setHex(sun).multiplyScalar(options.sunlight??strength);
  f.skyLux.value.setHex(sky).multiplyScalar(options.ambient??ambient);
  f.groundLux.value.setHex(ground).multiplyScalar(options.bounce??.29);
  f.fogLight.value.setHex(options.fog??fog).multiplyScalar(options.veil??.76);
  f.haze.value.set(options.density??density,options.lapse??lapse,options.sea??0,+(name==='deep'||name==='abyss'));
  f.weather.value.set(options.cloud??cover,options.disc??disk,options.rotation??rotation,options.sky??1);
  f.cloudBase.value.setHex(base);f.cloudLight.value.setHex(white);
  f.upperSky.value.setHex(top);f.lowerSky.value.setHex(bottom);
  s.fx.exposure=options.ev??1.16;
  s.fx.bloom=options.bloom??.22;
  s.fx.shaft=options.rays??.15;
  s.fx.shadow=options.shadow;
  s.fx.contrast=options.contrast??1.013;
  s.fx.warm=options.warm??0;
}
export function lamp(s,i,point,color,power,size=.4){
  const u=s.f.u;
  if(point.isObject3D)point=point.getWorldPosition(V());
  if(point.isVector3)point=point.toArray();
  u.lamps.value[i].set(...point,size);
  u.power.value[i].set(color).multiplyScalar(power);
}
