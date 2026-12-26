import {T,P,V,val,group,rand,seq,TAU,PI,sin,cos,max,min,abs,clamp,mix,smooth,aim,dolly} from './forge.js';
import {common,vertex} from './light.js';
import {eye} from './observatory.js';

const message = ['行進','発電','無限','受信','反復','幻灯','増幅','回路','空想','電波','機械','覚醒','軌道','時計','信号','浮遊'];
function textMap(vertical) {
  const tex=document.createElement('canvas');tex.width=1024;tex.height=1024;
  const q=tex.getContext('2d');
  q.fillStyle='#000';q.fillRect(0,0,1024,1024);
  q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff';
  for(let i=0;i<16;i++){
    const x=128+i%4*256,y=128+Math.floor(i/4)*256;
    q.strokeStyle='white';q.lineWidth=5;q.strokeRect(x-118,y-118,236,236);
    q.font='900 105px "Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans CJK JP",sans-serif';
    if(vertical){
      q.save();q.translate(x,y);q.scale(1.75,.95);
      q.fillText(message[i][0],0,-58);
      q.fillText(message[i][1],0,48);
      q.restore();
    }else{
      q.save();q.translate(x,y);q.scale(1,1.34);q.fillText(message[i],0,-6);q.restore();
    }
  }
  const map=new T.CanvasTexture(tex);map.anisotropy=4;return map;
}
const broadcastVertex=vertex.replace('void main(){','varying float key;\nvoid main(){')
  .replace('vBase=pigment;',`
    vBase=pigment;
    key=0.;
    #ifdef USE_INSTANCING
      key=mod(float(gl_InstanceID)*7.,16.);
    #endif
   `);
export function display(f,sign=false,mono=false) {
  const name='crt'+sign+mono;
  if(f.materials.has(name))return f.materials.get(name);
  const mat=f.shader(common+`
  uniform sampler2D message;
  uniform float ad;
  uniform float mono;
  varying float key;
  void main(){
    vec2 p=vUV-.5;
    float radius=length(p);
    vec2 uv=p*(1.+.16*dot(p,p))+.5;
    float scan=sin(353.*uv.y);
    float chan=mod(floor(key+.5)+floor((time-1.5324)/2.4),5.);
    float tag=mod(floor(key+.5)+floor((time-1.5324)/4.8),16.);
    vec2 cell=vec2(mod(tag,4.),3.-floor(tag/4.));
    vec3 hot=vBase;
    vec3 c=vec3(.004,.007,.019);
    if(ad>.5|| (chan<1. && mono<.5)){
      float glyph=texture2D(message,(cell+clamp(vUV,.006,.994))/4.).r;
      c=mix(hot*.57,vec3(1.,.91,.64),glyph);
      c*=.86+.14*wave.z;
    }else if(chan<3. || mono>.5) {
      vec2 d=vec2(p.x*1.2,p.y+sin(time*4.+key)*.05);
      float k=length(d);
      float size=.224+.035*wave.w+.073*pulse.w;
      float eye=1.-smoothstep(size,size+.009,k);
      float z=1.-smoothstep(.069,.09,k);
      float halo=.23*exp(-abs(k-size-.058)*133.);
      c=hot*(eye-z+halo);
      c+=vec3(.8)*step(length(d+vec2(.047,-.018)),.021);
    }else if(chan<4.) {
      float path=p.y-.15*sin(uv.x*19.+time*11.)*wave.w-.09*sin(uv.x*71.+time*18.)*pulse.y-.02*scan;
      c=hot*(.14+.96*exp(-abs(path)*45.));
      c+=hot*.27*step(.945,fract(uv.x*26.));
    }else{
      vec2 xy=uv*vec2(225.,115.);
      float h=hash(floor(xy)+floor(time*17.));
      c+=hot*h*(.35+wave.z*.84);
    }
    float edge=ad>.5 ? 1. : (1.-smoothstep(.45,.51,pow(pow(abs(p.x),6.)+pow(abs(p.y),6.),1./6.)));
    c*=edge*(1.+.075*scan);
    c+=vec3(.08,.15,.19)*max(0.,1.-abs(dot(normalize(vN),normalize(cameraPosition-vW))))+.026*cool;
    gl_FragColor=vec4(haze(c),1.);
  }`,{message:val(textMap(sign)),ad:val(+sign),mono:val(+mono)},false,broadcastVertex);
  f.materials.set(name,mat);
  return mat;
}
export function television(f,b,col=P.fire,small=false){
  const crt=f.geo('curved-screen',()=>{
    const p=new T.PlaneGeometry(1,1,12,8), a=p.attributes.position;
    for(let i=0;i<a.count;i++) a.setZ(i,.116*(.5-a.getX(i)**2-a.getY(i)**2));
    p.computeVertexNormals();return p;
  });
  b.put(small?f.cube:f.round,'metal',P.coal,0,0,0,1.91,1.41,1.23);
  b.box(0,0,.601,1.8,1.28,.077,P.brass);
  b.box(0,0,.657,1.765,1.242,.053,P.black);
  b.put(crt,display(f,false,small),col,-.139,0,.693,1.37,1.075,1);
  b.box(.693,0,.68,.241,1.166,.041,P.bronze);
  for(let i=0;i<2;i++) b.put(f.cylinder(14),'polish',P.steel,.691,.387-i*.257,.746,.093,.117,.093,[PI/2,0,0]);
  if(!small){
    for(let i=0;i<8;i++)b.box(.687,-.119-.048*i,.715,.193,.024,.031,P.black);
    for(let j=0;j<8;j++)b.box(.016,.699,.231-j*.083,1.33,.031,.028,P.black);
    for(const k of [-1,1]){
      b.box(k*.951,-.14,0,.036,.62,.74,P.black);
      for(let j=0;j<7;j++)b.box(k*.977,-.38+j*.077,0,.016,.018,.59,P.bronze);
    }
  }
  b.bead(.685,-.522,.745,.039,col,'neon');
}
export function broadcast(f,root){
  const theatre=group(root),ceiling=group(root);
  const r=rand(851),rack=f.batch(theatre);
  for(let row=-3;row<=3;row++)for(let i=-6;i<=6;i++){
    const theta=i*.273;
    const x=sin(theta)*8.052,z=6.4-cos(theta)*8.052;
    if(row===0&&i===0)continue;
    rack.basis(x,1.684*row,z,0,-theta,r(-.052,.052),1.052);
    television(f,rack,[P.cyan,P.gold,P.fire,P.fire,P.cyan][(i+15+row*2)%5]);
  }
  rack.reset();
  for(let j=-4;j<4;j++){
    const y=j*1.689+.846;
    for(let i=-6;i<6;i++) {
      const p=k=>V(8.21*sin(k*.273),y,6.4-8.21*cos(k*.273));
      rack.rod(p(i),p(i+1),.071,P.brass);
      if(i%3===1)rack.rod(p(i).add(V(0,.02,.08)),p(i+1).add(V(0,.02,.08)),.034,P.fire,'neon');
    }
  }
  rack.seal();
  const centre=group(theatre,0,0,-.9), glint=eye(f,centre,.78,false);
  const roof=f.batch(ceiling);
  for(const sign of [-1,1])for(let i=-13;i<=13;i++){
    roof.box(i*.7,5.97*sign,3.25,.478,.52,19,P.slate);
    roof.box(i*.7,5.683*sign,3.25,.034,.034,19,i%2?P.gold:P.fire,'neon');
  }
  roof.seal();
  const lines=group(theatre);
  for(let j=0;j<9;j++){
    const x=r(-8,8),a=V(x,7,r(0,5)),d=x>0?1:-1;
    const c=V(x*.8,2.3+sin(j)*.29,1+r(0,2));
    f.pipe(lines,[a,c,V(x+1.64*d,4.9,5),V(6*d,8,8)],.033,j%3?P.coal:P.brass,'metal',22);
  }
  return s=>{
    const {t,u,hit,kick,beat,env,fx,camera,still,v}=s;
    theatre.rotation.set(0,0,v===2?.14*sin(t*.61):0);ceiling.rotation.z=theatre.rotation.z;
    centre.position.z=-.9+kick*.29;glint.update(s,.18*sin(2.1*t),.19*cos(t*1.67));
    env.depth.value.set(5,.067);
    fx.bloom=.77+hit*.29;fx.fringe+=.36*hit;
    if(v===0)dolly(camera,s,[[.1,0,.97,.1,0,-.97],[1.42,.3,3.16,-.48,.18,-.92],
      [3.82,-1,5.32,-1.29,.21,-.75],[-1.26,1.17,6.98,0,0,-.88]],-.07+u*.34,56-hit*3);
    else if(v===1)dolly(camera,s,[[-5.04,1.91,5.73,-2.31,0,-1.59],[-3.31,-1,4.74,1.8,.71,-1],
      [.7,0,8.6,0,0,0],[3.61,1.31,3.88,2.65,1.5,-.84],[.0,.0,1.02,0,0,-1]],-.23+u*1.7,62-downAngle(kick));
    else dolly(camera,s,[[0,1,7.9,0,0,0],[2.75,2.26,4.9,-.34,.1,0],[-.6,-1.1,4.8,0,0,-.45],
      [-3.84,.5,2.63,-2.7,.0,-1],[.02,.03,1.09,.0,.0,-.9]],s.still?0:PI*(1.-smooth(0,.94,u)),61-3*hit);
  };
}
function downAngle(kick){return kick*4.2;}
