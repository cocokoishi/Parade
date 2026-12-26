import {T,V,U,max,min} from './craft.js';
import {flatVertex} from './atmosphere.js';
const common=`
varying vec2 v;
uniform sampler2D beauty,depthPass;
uniform vec2 clip;
uniform vec2 texel;
float zAt(vec2 uv) {
  float d=texture2D(depthPass,uv).r;
  return clip.x*clip.y/max(clip.y-(clip.y-clip.x)*d,.00001);
}
float luma(vec3 x){return dot(x,vec3(.2126,.7152,.0722));}
float sat(float x){return clamp(x,0.,1.);}
float grain(vec2 uv){
  return fract(52.982*fract(dot(uv,vec2(.06711056,.00583715))));
}
`;
const bloomFilter=common+`
uniform sampler2D source;
uniform vec2 offset;
uniform float cutoff;
vec3 readHDR(vec2 p) {
  vec3 c=min(vec3(24.),texture2D(source,p).rgb);
  if(cutoff<0.)return c;
  float lum=max(max(c.r,c.b),c.g);
  return c*smoothstep(.32,2.,lum);
}
void main(){
  vec2 d=offset;
  vec3 c=readHDR(v)*.227027;
  c+=(readHDR(v+d*1.384615)+readHDR(v-d*1.384615))*.316216;
  c+=(readHDR(v+d*3.230769)+readHDR(v-d*3.230769))*.070270;
  gl_FragColor=vec4(c,1.);
}`;
// Screen-space shafts. A light can be the sun or an actual point in the set.
const scatter=common+`
uniform vec3 light;
uniform float gain;
uniform mat4 fromLens, worldToLight;
uniform vec2 invFocus;
uniform vec4 medium;
uniform vec3 sunDirection, radiance, shadowInfo;
uniform sampler2D blocker;
uniform highp sampler3D vapour;
uniform float seconds;
// March only where the camera's ray crosses the lit shadow volume. The
// depth buffer ends the integral at the first surface, even during a dive.
vec3 inScattering(){
  if(shadowInfo.z<.01 || gain<.005 || medium.x<=.0)return vec3(0.);
  vec3 ray=mat3(fromLens)*vec3((2.*v-1.)*invFocus,-1.);
  vec3 start=fromLens[3].xyz;
  vec3 local=(worldToLight*vec4(start,1.)).xyz*.5+.5;
  vec3 slope=mat3(worldToLight)*ray*.5;
  vec3 rec=1./(slope+vec3(1.e-8));
  vec3 ta=(vec3(.004)-local)*rec,tb=(vec3(.996)-local)*rec;
  vec3 lo=min(ta,tb),hi=max(ta,tb);
  float enter=max(0.,max(max(lo.x,lo.y),lo.z));
  float exitAt=min(zAt(v),min(min(hi.x,hi.y),hi.z));
  if(exitAt<=enter)return vec3(0.);
  float stepSize=(exitAt-enter)/28.;
  float distance=enter+stepSize*grain(gl_FragCoord.xy);
  float sum=0.;
  float mu=dot(normalize(ray),sunDirection);
  float phase=.2+.8*pow(max(0.,mu),5.);
  float attenuation=exp(-medium.x*enter*.73);
  float fall=exp(-stepSize*medium.x*.73);
  for(int i=0;i<28;i++){
    vec3 point=local+slope*distance;
    float depth=texture2D(blocker,point.xy).r;
    float light=smoothstep(-.00018,.00018,depth-point.z);
    float boundary=max(abs(point.x-.5),abs(point.y-.5));
    float edge=1.-smoothstep(.38,.5,boundary);
    vec3 world=start+ray*distance;
    vec3 domain=world*.029+vec3(seconds*.019,-seconds*.008,.18);
    float smoke=textureLod(vapour,domain,1.).x;
    sum+=light*edge*attenuation*(.36+smoke*1.33);
    distance+=stepSize;
    attenuation*=fall;
  }
  float density=1.-exp(-sum*stepSize*medium.x*1.28);
  vec3 transmittance=mix(vec3(1.),vec3(.27,.81,.97),medium.w);
  return transmittance*radiance*phase*density*min(.098,gain*.51);
}
void main(){
  vec2 path=light.xy-v;
  vec3 c=vec3(0.);
  if(gain>0.&&light.z>0.){
    float factor=1.;
    float h=grain(gl_FragCoord.xy);
    vec2 p=v;
    for(int i=0;i<22;i++){
      p=v+path*(float(i)+h)*.036;
      vec3 tap=min(texture2D(beauty,p).rgb,vec3(5.));
      c+=factor*tap*smoothstep(.25,1.8,luma(tap));
      factor*=.946;
    }
    c*=gain*.094*exp(-dot(path,path)*2.);
  }
  gl_FragColor=vec4(c+inScattering(),1.);
}`;
const negative=common+`
uniform sampler2D bloomSmall,bloomLarge,hazePass;
uniform vec4 film;
uniform vec4 lens;
uniform float fade;
uniform float time;
uniform vec3 tint;
float occlusion(float z){
  float r=clamp(.43/z,.004,.033);
  vec2 stepSize=vec2(texel.x/texel.y,1.)*r;
  float a=0.;
  vec2 d=vec2(.981,.19);
  for(int i=0;i<10;i++){
    float k=(float(i)+1.)*.1;
    d=mat2(-.737369,.67549,-.67549,-.737369)*d;
    float c=zAt(v+d*stepSize*k);
    float b=zAt(v-d*stepSize*k);
    float bound=z*r*k*2.8+.001;
    float p=clamp((z-c)/bound,-1.,1.);
    float q=clamp((z-b)/bound,-1.,1.);
    a+=max(0.,p+q-.085)*(1.-smoothstep(.075,.72,abs(c-b)/z));
  }
  return min(.49,.091*a)*(1.-smoothstep(90.,215.,z));
}
vec3 linearColor(vec2 uv){
  return texture2D(beauty,uv).rgb;
}
vec3 resolve(float z) {
  vec3 centre=linearColor(v);
  vec3 l=linearColor(v-vec2(texel.x,0.)),r=linearColor(v+vec2(texel.x,0.));
  vec3 t=linearColor(v-vec2(0.,texel.y)),b=linearColor(v+vec2(0.,texel.y));
  vec2 diff=vec2(luma(b-t),luma(l-r));
  float w=length(diff);
  vec2 off=texel*diff/(.0006+w);
  if(w>.09){
    vec3 aa=(linearColor(v+off*.56)+linearColor(v-off*.56))*.5;
    centre=mix(centre,aa,.49*smoothstep(.02,.26,w));
  }else{
    centre=max(vec3(0.),centre*1.14-(l+r+t+b)*.035);
  }
  float blur=min(.022,abs(1.-lens.x/max(z,.001))*lens.y);
  if(blur<texel.y*.65)return centre;
  float weights=1.;
  vec3 sum=centre;
  vec2 d=vec2(1.,0.);
  for(int i=0;i<28;i++){
    d=mat2(-.737369,.67549,-.67549,-.737369)*d;
    vec2 pos=v+blur*vec2(texel.x/texel.y,1.)*d*sqrt((float(i)+.5)/28.);
    float other=zAt(pos);
    vec3 c=min(vec3(9.),linearColor(pos));
    float weight=1.+.58*min(3.,luma(c));
    if(z>lens.x&&other<lens.x*.84)weight*=.041;
    sum+=c*weight;weights+=weight;
  }
  vec3 soft=sum/weights;
  return mix(centre,soft,smoothstep(.63,2.15,blur/texel.y));
}
vec3 tone(vec3 x){
  x*=film.x;
  x=mix(x,vec3(luma(x)),.076);
  x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);
  x=pow(max(x,vec3(0.)),vec3(.454545));
  float y=luma(x);
  x+=vec3(-.009,.006,.018)*(1.-y);
  x+=vec3(.058,.012,-.049)*film.w;
  x=mix(vec3(y),x,film.z);
  return clamp((x-.41)*lens.w+.41,.0,1.);
}
void main(){
  float z=zAt(v);
  vec3 c=resolve(z);
  vec2 p=v-.5;float d2=dot(p,p);
  c*=1.-occlusion(z);
  vec3 glow=texture2D(bloomSmall,v).rgb*.46+texture2D(bloomLarge,v).rgb*.64;
  vec3 scatter=texture2D(hazePass,v).rgb;
  c+=glow*film.y+scatter;
  c*=1.-lens.z*smoothstep(.042,.61,d2);
  c=tone(c)*tint;
  float g=grain(gl_FragCoord.xy+floor(time*20.)*.731)-.5;
  c+=g*.023*(1.-.42*smoothstep(.35,1.,luma(c)));
  gl_FragColor=vec4(c*fade,1.);
}
`;
export function screenMaterial(code,uniforms){
  return new T.ShaderMaterial({vertexShader:flatVertex,fragmentShader:code,uniforms,depthTest:false,depthWrite:false});
}
export class Darkroom {
  constructor(renderer,env) {
    this.r=renderer;
    const room=this.screen=new T.Scene();
    this.camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
    const gl=renderer.getContext();
    this.hdr=!!gl.getExtension('EXT_color_buffer_float');
    const type=this.hdr?T.HalfFloatType:T.UnsignedByteType;
    const target=(depth=false)=>new T.WebGLRenderTarget(2,2,{type,depthBuffer:depth,stencilBuffer:false});
    this.main=target(true);
    this.main.depthTexture=new T.DepthTexture(2,2,T.UnsignedIntType);
    this.mirror=target(true);this.sky=target(false);
    this.sky.texture.generateMipmaps=true;
    this.sky.texture.minFilter=T.LinearMipmapLinearFilter;
    this.sky.texture.wrapS=T.RepeatWrapping;
    this.small=target();this.large=target();this.shaft=target();
    this.scratch1=target();this.scratch2=target();
    const shared={beauty:U(this.main.texture),depthPass:U(this.main.depthTexture),clip:U(new T.Vector2()),texel:U(new T.Vector2())};
    this.blur=screenMaterial(bloomFilter,{source:U(null),offset:U(new T.Vector2()),cutoff:U(1)});
    this.scatter=screenMaterial(scatter,{...shared,light:U(V()),gain:U(.1),
      fromLens:U(new T.Matrix4()),invFocus:U(new T.Vector2()),blocker:env.shadowDepth,
      worldToLight:env.sunMatrix,medium:env.haze,sunDirection:env.sunVec,radiance:env.sunLux,
      shadowInfo:env.shadowSize,seconds:env.clockTime,vapour:env.field});
    this.grade=screenMaterial(negative,{...shared,bloomSmall:U(this.small.texture),bloomLarge:U(this.large.texture),
      hazePass:U(this.shaft.texture),film:U(new T.Vector4()),lens:U(new T.Vector4()),fade:U(1),time:U(0),tint:U(V(1,1,1))});
    this.quad=new T.Mesh(new T.PlaneGeometry(2,2),this.grade);
    this.quad.frustumCulled=false;room.add(this.quad);
  }
  resize(w,h,samples){
    const m=this.main;
    if(m.width===w&&m.height===h&&m.samples===samples)return;
    if(m.samples!==samples){m.dispose();m.samples=samples;}
    m.setSize(w,h);
    const half=(fb,x)=>fb.setSize(max(1,Math.ceil(w/x)),max(1,Math.ceil(h/x)));
    half(this.mirror,samples>0||w*h>=3600000?1.18:1.56);
    half(this.scratch1,4);half(this.small,4);half(this.shaft,4);
    half(this.scratch2,12);half(this.large,12);
    this.grade.uniforms.texel.value.set(1/w,1/h);
  }
  pass(output,material) {
    this.quad.material=material;
    this.r.setRenderTarget(output);this.r.render(this.screen,this.camera);
  }
  soften(input,scratch,output,k,filter){
    const u=this.blur.uniforms;
    u.offset.value.set(k/scratch.width,0);
    u.source.value=input.texture;u.cutoff.value=filter?1:-1;
    this.pass(scratch,this.blur);
    u.offset.value.set(0,k/output.height);u.source.value=scratch.texture;u.cutoff.value=-1;
    this.pass(output,this.blur);
  }
  print(s){
    const {camera,fx}=s;
    const g=this.grade.uniforms;
    g.clip.value.set(camera.near,camera.far);
    this.soften(this.main,this.scratch1,this.small,.98,true);
    this.soften(this.small,this.scratch2,this.large,1.73,false);
    const light=fx.light?V(...fx.light):s.f.u.sunVec.value.clone().multiplyScalar(1500).add(camera.position);
    light.project(camera);
    this.scatter.uniforms.light.value.set(light.x*.5+.5,light.y*.5+.5,light.z<1?1:-1);
    const scatter=this.scatter.uniforms;
    scatter.gain.value=fx.shaft;
    scatter.fromLens.value.copy(camera.matrixWorld);
    scatter.invFocus.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5]);
    this.pass(this.shaft,this.scatter);
    g.film.value.set(fx.exposure,fx.bloom,fx.saturation,fx.warm);
    g.lens.value.set(fx.focus,fx.aperture,fx.vignette,fx.contrast);
    g.fade.value=fx.fade;g.time.value=s.still?0:s.seconds;
    g.tint.value.fromArray(fx.tint);
    this.pass(null,this.grade);
  }
}
