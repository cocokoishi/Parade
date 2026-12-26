import * as T from 'three';

// All lighting stays in linear HDR until the lens pass. The 3-D lattice is
// sampled in the object's rest frame, so the surface travels with the actor.
export const vertex=`
varying vec3 vW, vN, vRest, vTint;
varying vec2 vUV;
varying float vD;
uniform vec3 pigment;
uniform float clockTime;
uniform vec4 pulse, spectrum;
void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;
  vUV=uv;
  vTint=pigment;
  #ifdef USE_INSTANCING
    mat3 m=mat3(instanceMatrix);
    n=m*(n/max(vec3(1.e-10),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
    p=instanceMatrix*p;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vTint*=instanceColor;
  #endif
  vec3 scale=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));
  vRest=p.xyz*scale;
  vW=(modelMatrix*p).xyz;
  vN=normalize((vec4(normalMatrix*n,0.)*viewMatrix).xyz);
  vec4 eye=viewMatrix*vec4(vW,1.);
  vD=-eye.z;
  gl_Position=projectionMatrix*eye;
}`;
export const functions=`
const float PI=3.14159265359;
uniform float clockTime;
uniform vec4 pulse, spectrum;
uniform vec3 sunVec,sunLux,skyLux,groundLux,fogLight;
uniform vec3 upperSky,lowerSky,cloudBase,cloudLight;
uniform vec4 weather;
uniform vec4 haze;
uniform vec4 lamps[4];
uniform vec3 power[4];
uniform sampler2D environment,shadowDepth,grit;
uniform highp sampler3D field;
uniform mat4 sunMatrix;
uniform vec3 shadowSize;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
vec2 latlon(vec3 v) {
  return vec2(atan(v.z,v.x)*.159154943+.5,asin(clamp(v.y,-1.,1.))*.318309886+.5);
}
vec3 skybox(vec3 dir,float rough) {
  vec3 r=normalize(dir);
  vec2 uv=latlon(r);
  float y=max(0.,r.y);
  float ang=atan(sunVec.z,sunVec.x);
  uv.x+=weather.z-ang*.159155+clockTime*.00048;
  uv.y=max(.001,uv.y*2.-1.);
  vec4 d=textureLod(environment,uv,rough*7.2);
  float facing=max(0.,dot(sunVec,r));
  vec3 clearSky=mix(lowerSky,upperSky,pow(y,.56));
  clearSky+=.44*cloudLight*max(0.,d.a-.48)*(1.-y*.46);
  vec3 sky=clearSky*(1.-sat(d.r*weather.x));
  vec3 cloud=cloudBase*d.r+cloudLight*(.42*d.b+.91*d.g);
  cloud+=cloudLight*pow(facing,7.)*(d.g*.52+d.r*.06);
  sky+=cloud*weather.x;
  sky+=sunLux*(.25*pow(facing,16.)+.91*pow(facing,94.))*(1.03-d.r*.96);
  sky=mix(lowerSky*.58+.32*fogLight,sky,smoothstep(-.023,.111,y));
  return mix(groundLux,sky,smoothstep(-.44,.0,r.y))*weather.w;
}
vec3 fogged(vec3 c,vec3 w,float d){
  vec3 dir=normalize(w-cameraPosition);
  float alt=clamp((.7*w.y+.3*cameraPosition.y-haze.z)*haze.y,-1.15,2.8);
  float t=max(d,0.)*haze.x*exp(-alt);
  float f=1.-exp(-t*(1.+.045*t));
  vec3 veil=fogLight+sunLux*(.012+.046*pow(max(0.,dot(dir,sunVec)),10.));
  if(haze.w>.01){
    vec2 p=w.xz*.009-dir.xz*2.+clockTime*.009;
    float shaft=texture2D(grit,p).x;
    veil*=.48+pow(shaft,2.)*2.+.6*max(0.,dir.y);
    c*=exp(-t*vec3(.89,.21,.08));
  }
  return mix(c,veil,f);
}
float shadeAt(vec3 w,vec3 n){
  if(shadowSize.z<.001)return 1.;
  vec4 proj=sunMatrix*vec4(w+n*shadowSize.y*.51,1.);
  vec3 at=proj.xyz/proj.w*.5+.5;
  float fade=smoothstep(.41,.49,max(abs(at.x-.5),abs(at.y-.5)));
  if(fade>=1.||at.z>.999||at.z<0.)return 1.;
  float bias=shadowSize.x*(.24+.44*(1.-max(0.,dot(n,sunVec))));
  vec2 s=at.xy/shadowSize.x-.5;
  vec2 st=floor(s),f=fract(s);
  float z=at.z-bias;
  float sum=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++) {
    vec2 q=vec2(float(x),float(y));
    float depth=texture2D(shadowDepth,(st+.5+q)*shadowSize.x).r;
    vec2 k=1.5-abs(q-f*.65);
    sum+=sat((depth-z)*6500.+.5)*max(.03,k.x)*max(.03,k.y);
  }
  return mix(1.,clamp(sum/((2.5-.65*f.x)*(2.5-.65*f.y)),0.,1.),(1.-fade)*shadowSize.z);
}
vec3 brdf(vec3 albedo,vec3 n,vec3 v,vec3 l,float rough,float metal){
  float nv=max(dot(n,v),.01),nl=max(dot(n,l),0.);
  vec3 h=normalize(v+l);
  float nh=max(dot(n,h),.0),vh=max(dot(v,h),.0);
  float a2=sq(sq(rough));
  float D=a2/(PI*sq(nh*nh*(a2-1.)+1.)+.000001);
  float k=.5*sq(rough);
  float vis=.25/(mix(nv,1.,k)*mix(nl,1.,k)+.0001);
  vec3 F0=mix(vec3(.042),albedo,metal);
  vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  return nl*(albedo*(1.-metal)*(1.-F)/PI+D*F*vis);
}
vec3 bump(vec3 n,vec3 w,float v,float amp) {
  vec3 x=dFdx(w), y=dFdy(w), a=cross(y,n), b=cross(n,x);
  float d=dot(x,a);
  vec3 g=(dFdx(v)*a+dFdy(v)*b)*sign(d)/max(1.e-11,abs(d));
  return normalize(n-clamp(g*amp,-.54,.54));
}`;
export const surface=functions+`
varying vec3 vW,vN,vTint,vRest;
varying vec2 vUV;
varying float vD;
uniform vec4 finish;
void main(){
  vec3 v=normalize(cameraPosition-vW);
  vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.);
  vec3 base=vTint;
  float rough=finish.x,metal=finish.y,glow=finish.z;
  float kind=finish.w;
  float alpha=1.;
  vec3 p=vRest;
  vec4 w=texture(field,p*.087+.131);
  vec4 grit3=texture(field,p*.81+.412);
  float f=w.x-.5;
  float pits=grit3.x-.5;
  float height=grit3.x;
  float relief=.007;
  float wrap=0.;
  float dust=0.;
  if(kind<.5){ // basalt & lime plaster
    float streak=texture2D(grit,p.xz*.057+p.y*.008).r;
    base*=max(.12,1.+1.74*f+pits*.61);
    base*=mix(vec3(.36,.32,.25),vec3(1.),smoothstep(.19,.55,streak));
    relief=.038;
    height+=.55*w.y;
  }else if(kind<1.5){ // brushed and pitted metal
    float oxidation=smoothstep(.61,.86,w.x+.13*grit3.y);
    base=mix(base,base*.25+vec3(.072,.028,.008),oxidation*.68);
    base*=1.+f*.25+pits*.21;
    rough+=.23*(grit3.x-.28)+.27*oxidation;
    relief=.0047;
  }else if(kind<2.5){ // galvanized or painted steel with rust at chips
    float rust=smoothstep(.51,.72,w.r+(grit3.g-.5)*.47);
    base=mix(base*(1.+f*.74),vec3(.18,.046,.009)*(.72+pits),rust);
    base*=1.+.71*pits;
    relief=.015;
    height=grit3.g+w.r*.3;
    rough+=rust*.24;
    metal*=1.-rust*.75;
  }else if(kind<3.5){ // spun cloth, velvet and paper
    vec2 fiber=vUV*vec2(410.,326.);
    float keep=1.-smoothstep(.18,.51,length(fwidth(fiber)));
    float thread=sin(fiber.x*6.28)*sin(fiber.y*6.28)*keep;
    base*=.98+f*.56+pits*.43+.13*thread;
    wrap=.17;
    height+=thread*.23;
    relief=.0019;
  }else if(kind<4.5){ // driftwood and braided rope
    float grain=texture2D(grit,vec2(p.x*.23+p.z*.11,p.y*2.+w.r*.13)).b;
    base*=max(.2,1.+1.3*(grain-.5)+pits*.55+f*.51);
    height+=grain;relief=.009;
  }else if(kind<5.5){ // cetacean skin
    vec4 markings=texture(field,p*vec3(.021,.039,.037));
    float patina=smoothstep(.52,.78,markings.r+.24*pits+.22*f);
    base=mix(base,base*2.7+vec3(.058,.08,.089),patina);
    base*=.96+.49*f+.41*pits;
    height+=w.g*.55; relief=.022;
    rough+=f*.33;
    wrap=.036;
  }else if(kind<6.5){ // foliage
    base*=1.+.96*f+pits*.42;wrap=.26;
  }else if(kind<7.5){ // blown glass
    relief=.001;
    float edge=1.-sat(dot(v,n));
    alpha=.04+.68*pow(edge,2.3);
  }else if(kind<8.5){ // damp surfaces
    base*=max(.12,.85+1.33*f+.74*pits);
    rough+=max(0.,w.r-.54)*1.6;
    relief=.011;
  }else if(kind<9.5){ // coarse stone outcrops
    vec4 rock=texture(field,p*.0125);
    float band=texture2D(grit,vec2(p.z*.001+p.x*.006,p.y*.08+w.r*.018)).y;
    base*=max(.14,.51+rock.x+f+1.18*(band-.5)+pits*.23);
    height=w.r+band*.24; relief=.26;
  }else if(kind<10.5){ // lacquer, enamel
    height=w.g;relief=.00052;
  }else if(kind<11.5){ // tiny emitters, hot filaments
    gl_FragColor=vec4(fogged(base*glow*(1.+.08*pulse.z),vW,vD),1.);return;
  }else if(kind<12.5){ // paper diffusers
    base*=.95+.28*f+.22*pits;
    glow*=.88+.29*pulse.z;
    wrap=.28;
  }else{
    base*=.93+f*.35+pits*.18;
  }
  // HOOK_SURFACE
  n=bump(n,vW,height,relief);
  float nv=max(.001,dot(n,v));
  float fresnel=pow(max(0.,1.-nv),4.);
  // Filter the specular lobe by the subpixel normal variance. Fine
  // highlights on wet metal and glazed porcelain remain stable in a pan.
  vec3 dxn=dFdx(n),dyn=dFdy(n);
  float variance=min(.072,.21*(dot(dxn,dxn)+dot(dyn,dyn)));
  rough=clamp(sqrt(rough*rough+variance),.071,.98);
  vec3 R=reflect(-v,n);
  vec3 env=skybox(R,rough);
  vec3 F0=mix(vec3(.038),base,metal);
  vec3 ambient=mix(groundLux,skyLux,n.y*.5+.5);
  vec3 col=base*(1.-metal*.88)*ambient;
  col+=env*(F0*(1.-.42*rough)+fresnel*(1.-F0)*(1.-rough*.79));
  float sh=shadeAt(vW,n);
  col+=sunLux*brdf(base,n,v,sunVec,rough,metal)*sh;
  col+=base*sunLux*wrap*(.23+max(0.,-dot(n,sunVec))*.67)*sh;
  col+=skyLux*fresnel*wrap*1.3;
  for(int j=0;j<4;j++){
    vec4 light=lamps[j];
    if(light.w<0.)continue;
    vec3 dl=light.xyz-vW;
    float d=dot(dl,dl);
    vec3 l=normalize(dl);
    vec3 intensity=power[j]/(light.w*light.w+d);
    col+=intensity*(brdf(base,n,v,l,rough,metal)+base*wrap*.23);
    if(kind>6.5&&kind<7.5)col+=intensity*pow(max(0.,dot(l,R)),156.)*3.;
  }
  if(kind==5. || kind==8. || kind==10.){
    float coat=kind==8.?smoothstep(.28,.73,w.y):kind==5.?.46:.62;
    float fres=.038+.96*fresnel;
    vec3 film=skybox(R,.128)*fres;
    film+=sunLux*brdf(vec3(.0),n,v,sunVec,.147,.0)*sh;
    col=col*(1.-coat*fres)+coat*film;
  }
  col+=base*glow;
  if(kind>6.5&&kind<7.5) {
    col+=env*.39;
    alpha=sat(alpha+length(col)*.094);
  }
  // HOOK_SHADE
  gl_FragColor=vec4(fogged(col,vW,vD),alpha);
}
`;
const finishes={
  stone:[.84,.012,0,0],metal:[.26,.85,0,1],iron:[.35,.77,0,1],polish:[.108,.88,0,1],
  paint:[.39,.42,0,2],rust:[.59,.58,0,2],cloth:[.79,.01,0,3],paper:[.75,0,0,3],
  wood:[.59,.02,0,4],rope:[.66,.024,0,4],skin:[.26,.055,0,5],leaf:[.61,.015,0,6],
  glass:[.081,.36,0,7],wet:[.14,.065,0,8],cliff:[.94,.008,0,9],glaze:[.159,.08,0,10],
  ember:[.6,0,1.5,11],neon:[.4,0,9,11],fire:[.4,0,31,11],lit:[.88,0,3.3,12],
  bone:[.51,.02,0,13],leather:[.42,.05,0,13]
};
export function finishMaterial(shared,kind,col,overrides={}){
  const props=finishes[kind];
  if(!props)throw new Error('Unknown finish '+kind);
  const mat=new T.ShaderMaterial({
    vertexShader:vertex,fragmentShader:surface,
    uniforms:{...shared,pigment:{value:col},finish:{value:new T.Vector4(...props)}},
    side:T.DoubleSide,transparent:kind==='glass',depthWrite:kind!=='glass',...overrides
  });
  if(props[3]===11)mat.userData.noShadow=true;
  return mat;
}
