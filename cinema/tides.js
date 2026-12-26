import {T,U,C,V,min,max,group,PI,TAU,sin,cos,sat,rng,skin} from './craft.js';
import {functions} from './surface.js';
const wave=`
uniform vec4 sea;
float swell(vec2 p) {
  float a=clockTime*sea.w;
  return sin(p.x*.77+p.y*.43+a*1.21)*.56+cos(p.y*.33-p.x*.48+a*.93)*.53
    +sin(p.x*1.319+p.y*1.563-a*1.36)*.2+sin(p.y*3.75-p.x*.48+a*2.1)*.11;
}`;
const waterVertex=`
uniform float clockTime;
varying vec3 here;
varying float depthZ;
`+wave+`
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  p.y+=sea.x*swell(p.xz);
  here=p.xyz;
  vec4 eye=viewMatrix*p;depthZ=-eye.z;
  gl_Position=projectionMatrix*eye;
}`;
const waterFragment=functions+wave+`
uniform mat4 reflected;
uniform float level;
uniform sampler2D image;
uniform vec3 pigment;
varying vec3 here;
varying float depthZ;
float circles(vec2 p) {
  vec2 cell=floor(p);
  float t=fract(hash(cell+23.)+clockTime*1.56);
  vec2 o=(vec2(hash(cell),hash(cell-43.))-.5)*.25;
  float d=length(fract(p)-.5-o);
  float delta=d-t*.36;
  return cos(delta*94.)*exp(-abs(delta)*42.)*sin(t*PI);
}
float ripples(vec2 p){
  vec2 scroll=vec2(clockTime*sea.w*.046,-clockTime*sea.w*.024);
  float d=texture2D(grit,p*vec2(.067,.263)+scroll).r;
  d+=texture2D(grit,vec2(.118,.63)*p.yx*.72-scroll*.6).g*.87;
  d+=texture2D(grit,p*vec2(.32,1.1)-scroll).b*.22;
  return d;
}
void main(){
  vec3 view=normalize(cameraPosition-here);
  vec2 p=here.xz;
  float k=.04;
  float center=swell(p);
  vec2 grad=(vec2(swell(p+vec2(k,0.)),swell(p+vec2(0.,k)))-center)/k*sea.x;
  float r=ripples(p);
  if(sea.z>.01 && depthZ<56.) r+=sea.z*(circles(p*2.12)+circles(p*1.37+.23))*(1.-smoothstep(21.,48.,depthZ));
  vec3 n=normalize(vec3(-grad.x,1.,-grad.y));
  n=bump(n,here,r,sea.y*.039);
  vec3 mirrorDir=reflect(-view,n);
  vec4 ref=reflected*vec4(here.x,level,here.z,1.);
  vec2 uv=ref.xy/ref.w*.5+.5;
  uv+=vec2(n.x*.062,n.z*.158)*clamp(1.-view.y*.32,.5,1.);
  vec3 reflection=texture2D(image,clamp(uv,.001,.999)).rgb;
  float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
  reflection=mix(skybox(mirrorDir,.23),reflection,smoothstep(-.02,.015,edge));
  float fresnel=pow(1.-sat(dot(view,n)),3.8);
  float sh=shadeAt(here,n);
  float foam=smoothstep(1.18,1.72,center+.16*r)*min(1.,sea.x*3.);
  vec3 base=pigment*(.25+skyLux)*(.69+.33*r+.31*sh);
  vec3 col=mix(base,reflection,.32+.66*fresnel)+foam*(.12+.68*skyLux);
  float spec=max(0.,dot(sunVec,mirrorDir));
  col+=sunLux*(pow(spec,346.)*.64+pow(spec,64.)*.069)*sh;
  for(int j=0;j<4;j++){
    vec4 light=lamps[j];
    if(light.w<0.)continue;
    vec3 l=light.xyz-here;
    vec3 gleam=power[j]/(light.w*light.w+dot(l,l));
    col+=gleam*(.036+.29*pow(max(0.,dot(normalize(l),mirrorDir)),27.));
  }
  gl_FragColor=vec4(fogged(col,here,depthZ),1.);
}`;
export function sea(f,parent,{y=0,range=550,wave=.14,ripple=.82,rain=0,color=0x1b575e,speed=1,x=0,z=0}={}){
  const key='ocean'+range;
  const e=t=>Math.sign(t)*range*(.024*Math.abs(t)+.976*Math.pow(Math.abs(t),2.9));
  const geo=f.geo(key,()=>skin(146,146,(u,v)=>[e(2*u-1),0,e(1-2*v)]));
  const material=new T.ShaderMaterial({
    vertexShader:waterVertex,fragmentShader:waterFragment,
    uniforms:{...f.u,reflected:U(new T.Matrix4()),image:U(null),sea:U(new T.Vector4(wave,ripple,rain,speed)),
      pigment:U(C(color)),level:U(y)},side:T.DoubleSide
  });
  const mesh=new T.Mesh(geo,material);parent.add(mesh);
  mesh.layers.set(2);mesh.frustumCulled=false;
  mesh.position.set(x,y,z);mesh.renderOrder=3;
  return s=>{s.water=mesh;return mesh;};
}
