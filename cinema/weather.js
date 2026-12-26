import {T,U,V,C,PI,TAU,sin,cos,seq,rng,max,min,group,pose,skin,reshape} from './craft.js';
const billVert=`
varying vec2 v;
void main(){
  vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
  p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
  gl_Position=projectionMatrix*p;
  v=uv;
}`;
export function halo(f,p,x,y,z,size,color,intensity=.36,streak=0){
  const shader=new T.ShaderMaterial({
    uniforms:{tone:U(C(color)),intensity:U(intensity),streak:U(streak)},
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:billVert,
    fragmentShader:`
      varying vec2 v;
      uniform vec3 tone;
      uniform float intensity,streak;
      void main(){
        vec2 a=(v-.5)*2.;
        float d=length(a);
        float e=max(0.,1.-d);
        float light=e*e*e/(.061+d*d*6.);
        float rays=exp(-abs(a.y)*170.)*pow(max(0.,1.-abs(a.x)),4.)*10.;
        gl_FragColor=vec4(tone,(light+rays*streak)*intensity);
      }`
  });
  const o=f.mesh(p,f.quad,0xffffff,shader,x,y,z,size);
  o.frustumCulled=false;o.renderOrder=23;return o;
}
// A three-dimensional box of particles recycles around the moving camera.
// Each drop is a line segment in world coordinates, including its wind vector.
export function weather(f,root,type='rain',options={}){
  const rain=type==='rain',dust=type==='dust',embers=type==='embers',snow=type==='snow';
  const rnd=rng(5409);
  const n=options.count??(rain?2300:1050);
  const positions=[],seed=[];
  const slices=rain?2:1;
  for(let i=0;i<n;i++) {
    const x=rnd(),y=rnd(),z=rnd(),k=rnd();
    for(let j=0;j<slices;j++){positions.push(x,y,z);seed.push(k,j);}
  }
  const geom=new T.BufferGeometry();
  geom.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geom.setAttribute('seed',new T.Float32BufferAttribute(seed,2));
  const shader=new T.ShaderMaterial({
    uniforms:{...f.u,space:U(options.range||26),speed:U(options.speed??(rain?-16:embers?2.84:snow?-1.36:.29)),
      wind:U(options.wind??(rain?3.6:.58)),scale:U(options.size??(dust?.021:.034)),
      tint:U(C(options.tint??(rain?0xb8ddf1:embers?0xff9636:dust?0xd3e1cc:0xf9fbff))),
      opacity:U(options.opacity??(rain?.24:embers?1.2:.61))},
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`
    attribute vec2 seed;
    uniform float clockTime,space,speed,scale,wind;
    varying float alpha;
    void main(){
      float k=seed.x;
      vec3 p=position*space;
      vec3 drift=vec3(wind*(.79+k*.4),speed*(.81+k*.4),-.4);
      p+=clockTime*drift;
      p.x+=sin(k*715.+clockTime*1.44)*min(1.,1.45/abs(speed));
      p.z+=.46*cos(k*54.+clockTime*.91);
      p=mod(p-cameraPosition+space*.5,space)-space*.5;
      float fade=1.-smoothstep(.29,.54,length(p)/space);
      p+=drift*seed.y*(.012+k*.016);
      vec4 eye=viewMatrix*vec4(p+cameraPosition,1.);
      float d=max(.1,-eye.z);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=clamp(scale*(240.+600.*k)/d,1.,16.);
      alpha=fade*(.22+k*k*.86)*smoothstep(.13,1.23,d);
    }`,
    fragmentShader:`
    uniform vec3 tint;
    uniform float opacity;
    varying float alpha;
    void main(){
      float a=alpha;
      #ifndef RAIN
        a*=1.-smoothstep(.03,.5,length(gl_PointCoord-.5));
      #endif
      gl_FragColor=vec4(tint,a*opacity);
    }`,
    defines:rain?{RAIN:1}:{}
  });
  const o=rain?new T.LineSegments(geom,shader):new T.Points(geom,shader);
  o.frustumCulled=false;o.layers.set(1);o.renderOrder=27;root.add(o);return o;
}
// Turbulent, depth-tested banks of condensation. Their silhouettes and curl
// evolve in local coordinates. A moving observer sees the nearer layers slide.
export function mist(f,root,places,tint=0xb2c2c3,opacity=.25,speed=.09){
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,
    uniforms:{...f.u,tint:U(C(tint)),opacity:U(opacity),speed:U(speed)},
    vertexShader:`
      varying vec2 v;
      varying float seed,fade;
      void main(){
        vec4 m=instanceMatrix*vec4(0.,0.,0.,1.);
        vec4 p=modelViewMatrix*m;
        vec2 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
        p.xy+=position.xy*size;
        gl_Position=projectionMatrix*p;
        seed=dot(m.xyz,vec3(.142,-.564,.198));
        fade=smoothstep(0.,max(1.,size.y*.67),-p.z);
        v=uv;
      }`,
    fragmentShader:`
      uniform sampler2D grit;
      uniform float clockTime,speed,opacity;
      uniform vec3 tint;
      varying vec2 v;
      varying float seed,fade;
      void main(){
        vec2 p=v-.5;
        float d=length(p);
        vec2 q=v*.78+vec2(seed-clockTime*speed*.21,-clockTime*speed*.3+seed);
        float a=texture2D(grit,q).r+.43*(texture2D(grit,q*2.6+clockTime*speed*.03).r-.5);
        float f=smoothstep(.0,.47,.48-d+.24*(a-.5));
        float k=f*smoothstep(.13,.73,a);
        gl_FragColor=vec4(tint*(.49+a*.79),k*opacity*fade);
      }`
  });
  material.forceSinglePass=true;
  const o=new T.InstancedMesh(f.quad,material,places.length);
  const dummy=new T.Object3D();
  places.forEach(([x,y,z,w,h],i)=>{pose(dummy,x,y,z,w,h,1).updateMatrix();o.setMatrixAt(i,dummy.matrix);});
  o.frustumCulled=false;o.layers.set(1);o.renderOrder=17;root.add(o);return o;
}
// Cloth pinned along a narrow edge. The arc length is nearly constant under gusts.
export function streamer(f,parent,x,y,z,length,width,col=0xad1c0c,phase=0,drop=.16){
  const geom=skin(44,5,(u,v)=>[u,v,0]);
  const flag=f.mesh(parent,geom,col,'cloth',x,y,z);
  function blow(t,strength=1){
    reshape(geom,44,5,(u,v)=>{
      const k=t*4.1+phase-10*u-.71*v;
      const p=u*length;
      const fold=.117*sin(k)+.054*sin(k*1.8)+.07*cos(t*1.23+phase-u*5.7);
      return [p*(.94+.025*sin(k)),(v-.5)*width*(1-.31*u)+p*(.047*cos(k*.78)-drop)+
        .086*p*sin(t*1.56+phase),p*fold*strength+.066*width*sin(k*1.43)*v];
    });
  }
  blow(0);return {flag,blow};
}
export function flags(f,parent,sites,scale=1,tint=0xc63519){
  const rnd=rng(3669),b=f.batch(parent);
  const cloth=sites.map(([x,y,z,h],i)=>{
    b.rod([x,y,z],[x,y+h,z],.041*scale,0x484138,'metal');
    b.dot(x,y+h,z,.081*scale,0xcc995a,'metal');
    return streamer(f,parent,x,y+h-.43*scale,z,rnd(1.75,3.89)*scale,rnd(.18,.77)*scale,tint,i*1.37,rnd(.01,.21));
  });
  b.seal();
  return t=>cloth.forEach(o=>o.blow(t));
}
