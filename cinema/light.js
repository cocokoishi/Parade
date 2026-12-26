// Three-point lighting, two broad strip reflectors, thin-film edge tints and
// height fog share world coordinates. Colour is authored in display space.
export const vertex = `
varying vec3 vN;
varying vec3 vW;
varying vec3 vBase;
varying vec2 vUV;
varying float vZ;
uniform vec3 pigment;
uniform float time;
uniform vec4 wave;
uniform vec4 pulse;
void main(){
  vec3 n=normal;
  vec4 p=vec4(position,1.);
  vBase=pigment;
  #ifdef USE_INSTANCING
    mat3 m=mat3(instanceMatrix);
    n/=max(vec3(.0001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
    n=m*n;
    p=instanceMatrix*p;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vBase*=instanceColor;
  #endif
  vN=normalize((vec4(normalMatrix*n,0.)*viewMatrix).xyz);
  vW=(modelMatrix*p).xyz;
  vUV=uv;
  vec4 v=viewMatrix*vec4(vW,1.);
  vZ=-v.z;
  gl_Position=projectionMatrix*v;
}`;
export const common=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vBase;
varying vec2 vUV;
varying float vZ;
uniform float time;
uniform vec3 lit;
uniform vec3 cool;
uniform vec3 fog;
uniform vec3 sun;
uniform vec2 depth;
uniform vec4 pulse;
uniform vec4 wave;
uniform vec3 traits;
vec3 haze(vec3 c) {
  float f=max(vZ-depth.x,0.)*depth.y;
  return mix(c,fog,1.-exp(-f-f*f*.22));
}
float hash(vec2 p) {
  vec3 a=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  a+=dot(a,a.yzx+19.19);
  return fract((a.x+a.y)*a.z);
}
`;
export const surface=common+`
void main(){
  vec3 n=normalize(vN)*(gl_FrontFacing ? 1.:-1.);
  vec3 V=normalize(cameraPosition-vW);
  vec3 h=normalize(sun+V);
  float gloss=traits.x;
  float metal=traits.y;
  float emission=traits.z;
  float NoV=max(dot(n,V),.001);
  vec3 R=reflect(-V,n);
  float fresnel=pow(clamp(1.-NoV,0.,1.),3.);
  float light=smoothstep(-.51,1.,dot(n,sun));
  float back=pow(max(dot(n,normalize(vec3(-.58,.34,-.82))),0.),2.);
  float edge=smoothstep(.32,1.,dot(n,normalize(vec3(.84,.22,-.21))));
  vec3 base=vBase;
  float shade=clamp(.6+.4*n.y,.1,1.);
  vec3 ambient=vec3(.085,.073,.066)+cool*(.21*shade);
  vec3 c=base*(ambient+light*lit*(.94-metal*.24)+cool*(back*.36+edge*.42));
  float spec=pow(max(dot(n,h),0.),mix(5.,145.,gloss));
  float ribbon=pow(max(0.,1.-abs(R.y-.48)*1.63),mix(3.,14.,gloss));
  float rim=pow(max(0.,1.-abs(R.x+.435)*2.38),mix(3.,20.,gloss));
  float narrow=pow(max(0.,1.-abs(R.y+.29)*4.),6.);
  vec3 env=lit*(spec*1.2+ribbon*.95+rim*.39)+cool*(narrow*.93+edge*.29);
  env += mix(lit,cool,.52-.45*n.x)*fresnel*(.38+.32*gloss);
  c+=env*mix(vec3(.13*gloss+.07),base*1.16+.05,metal);
  c+=base*emission*(.92+.17*pulse.w+.12*pulse.x);
  c+=pow(1.-min(NoV,1.),4.)*cool*.13*gloss;
  gl_FragColor=vec4(haze(c),1.);
}`;

export const skyVert=`
varying vec3 ray;
void main(){
  ray=position;
  vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=p.xyww;
}`;
export const skyFrag=`
varying vec3 ray;
uniform vec3 zenith;
uniform vec3 fog;
uniform vec3 nadir;
uniform vec3 sunColor;
uniform vec3 sunDirection;
uniform vec2 disk;
uniform float time;
uniform vec4 pulse;
void main(){
  vec3 r=normalize(ray);
  vec3 c=mix(fog,r.y>0.?zenith:nadir,pow(abs(r.y),.54));
  float d=length(r-sunDirection);
  float R=max(.0001,disk.x);
  float halo=exp(-max(d-R,0.)*5.);
  c+=sunColor*halo*disk.y*.36;
  float ball=1.-smoothstep(R-.0015,R+.0015,d);
  float haloLine=1.-smoothstep(.0006,.0018,abs(d-R*1.083));
  float stripes=1.-.125*step(.8,sin(r.y*166.))*smoothstep(.01,.32,.1-r.y);
  c=mix(c,sunColor*stripes,ball*disk.y);
  c+=haloLine*disk.y*sunColor*.54;
  gl_FragColor=vec4(c,1.);
}`;

export const screenVert=`
varying vec2 v;
void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
export const finish=`
varying vec2 v;
uniform sampler2D film;
uniform sampler2D bloom;
uniform vec2 px;
uniform vec3 fx;
uniform float fade;
void main(){
  vec2 p=v-.5;
  vec2 d=fx.x*p*dot(p,p)*.009;
  vec3 c=texture2D(film,v).rgb;
  if(fx.x>.025){
    c.r=texture2D(film,v+d).r;
    c.b=texture2D(film,v-d).b;
  }
  c+=texture2D(bloom,v).rgb*fx.y;
  float shade=smoothstep(.17,.78,dot(p,p)*1.33);
  c*=1.-shade*.53;
  c=(c-.15)*1.048+.15;
  float g=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  c+=(g-.5)*.024;
  c=mix(c,vec3(dot(c,vec3(.26,.65,.09))),fx.z);
  gl_FragColor=vec4(c*fade,1.);
}`;
export const defocus=`
varying vec2 v;
uniform sampler2D inputImage;
uniform vec2 delta;
uniform float threshold;
vec3 sampleAt(vec2 uv){
  vec3 c=texture2D(inputImage,uv).rgb;
  return c*smoothstep(threshold,threshold+.31,max(c.r,max(c.g,c.b)));
}
void main(){
  vec2 d=delta;
  vec3 c=sampleAt(v)*.227027;
  c+=(sampleAt(v+1.384615*d)+sampleAt(v-1.384615*d))*.316216;
  c+=(sampleAt(v+3.230769*d)+sampleAt(v-3.230769*d))*.070270;
  gl_FragColor=vec4(c,1.);
}`;
