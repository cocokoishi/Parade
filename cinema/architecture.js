import {T,C,U,V,PI,TAU,sin,cos,mix,floor,min,max,pow,abs,group,seq,skin,profile,rng,mat,pose} from './craft.js';
import {finishMaterial,surface} from './surface.js';
import {halo} from './weather.js';

// Facade cells are evaluated in model space, with inset jambs, blinds,
// separate panes, and independently lit rooms behind the glass.
export function facade(f,scale=1,light=.19) {
  const key='facade/'+scale+'/'+light;
  if(f.tools.has(key))return f.tools.get(key);
  const fragmentShader=surface.replace('// HOOK_SURFACE',`
    vec2 q=vec2(abs(n.x)>.63?vRest.z:vRest.x,vRest.y);
    q/=vec2(1.69,2.68)*${scale.toFixed(5)};
    vec2 cell=floor(q);
    vec2 a=fract(q);
    vec2 df=fwidth(q);
    float keep=1.-smoothstep(.46,1.45,max(df.x,df.y));
    float r0=hash(cell+floor(vRest.xz*.31));
    float floorID=hash(vec2(cell.y,floor(dot(vRest.xz,n.xz)*.6)));
    float shutter=hash(vec2(cell.x,.34));
    float room=hash(cell*.34+.51);
    float lit=step(1.-${light.toFixed(4)},room*.64+r0*.66-.17);
    float frame=smoothstep(.046,.076,min(a.x,1.-a.x))*smoothstep(.15,.21,min(a.y,1.-a.y));
    frame*=smoothstep(.009,.023,abs(a.x-.51));
    frame*=smoothstep(.003,.017,abs(a.y-.58));
    if(abs(n.y)<.41){
      base*=.81+.33*floorID;
      base*=.56+.44*smoothstep(.0,.08,min(a.y,1.-a.y));
      base*=.7+.3*shutter;
      float wall=step(.13,shutter)*step(.07,floorID);
      float blend=wall*frame*keep;
      vec3 dark=vec3(.025,.04,.05)*(.3+r0);
      vec3 warm=mix(vec3(1.,.375,.086),vec3(.49,.87,1.),step(.82,floorID));
      float blind=.42+.58*step(a.y,r0*.91+.22);
      base=mix(base,mix(dark,warm*blind,lit),blend);
      glow=lit*blend*(1.1+1.94*r0);
      metal=mix(metal,.33,blend);
      rough=mix(rough,.22,blend);
      relief*=.27;
    }
  `);
  const m=finishMaterial(f.u,'stone',C(0xffffff),{fragmentShader});
  m.userData.facade={scale,light};
  f.tools.set(key,m);return m;
}
export function aerial(b,x,y,z,h,rnd,paint=0x51463f,lights=true){
  const w=h*.077;
  const k=h*.0054;
  const r=6;
  const p=(i,j)=>{
    const a=[.0,2.094,4.189][i%3],u=j/r;
    return [x+cos(a)*w*(1.04-.84*u),y+u*h,z+sin(a)*w*(1.04-.84*u)];
  };
  for(let j=0;j<r;j++){
    for(let i=0;i<3;i++){
      b.rod(p(i,j),p(i,j+1),k,paint,'rust',5);
      b.rod(p(i,j),p(i+1,j),k*.78,paint,'metal',5);
      b.rod(p(i,j),p(i+1,j+1),k*.64,paint,'metal',5);
    }
  }
  b.rod([x,y+h*.83,z],[x,y+h*1.24,z],k,paint);
  if(lights)b.dot(x,y+h*1.2,z,.014*h,0xff2816,'neon');
  if(rnd()>.38)for(let i=0;i<4;i++)b.box(x,y+h*(.51+i*.121),z,w*(2-i*.24),.014*h,.026*h,paint,'metal');
}
export function highrise(f,b,x,h,z,w,d,r,style=null,det=1,y=0){
  const c=r.pick([0x797572,0x454d4d,0x625951,0x333f40,0x7f7971,0x465457,0x44413d,0x8b8173]);
  const trim=r.pick([mat.iron,0x353a3e,0x4f4a44,0x382d29,0x675548]);
  b.box(x,y+h*.5,z,w,h,d,c,style||'stone');
  b.box(x,y+h,z,w*1.057,.26,d*1.073,trim,'paint');
  const side=r.sign();
  const width=w*r(.16,.29);
  if(r()>.24){
    b.box(x+side*.27*w,y+h*.51,z+.16*d,width,h*1.02,d*.77,trim,'paint');
    if(det>1)for(let j=-1;j<=1;j++)b.box(x+side*.27*w+j*width*.24,y+h*.51,z+.557*d,.134,h*1.02,.2,0x242b2b,'iron');
  }
  for(let i=0;i<det+1;i++){
    const s=r(.13,.34)*w;
    b.box(x+r(-.31,.31)*w,y+h+.43*s,z+r(-.31,.31)*d,s,.89*s,.78*s,trim,'paint');
  }
  if(r()<.42){
    const t=w*r(.51,1.34);
    b.put(f.cylinder(14,.81),trim,'rust',x+w*.23,y+h+t*.46,z-.17*d,.051*w,t,.051*w);
    for(let j=0;j<4;j++)b.put(f.cylinder(14),0x424448,'iron',x+w*.23,y+h+t*(.41+.18*j),z-.17*d,.057*w,.021*t,.057*w);
  }
  if(det&&r()<.25)aerial(b,x-.17*w,y+h,z+.139*d,w*r(.59,2.07),r);
  if(det>1){
    const levels=floor(h/4.74);
    for(let i=1;i<levels;i++){
      if(i%3===0||det>2)b.box(x,y+3.87*i,z,w*1.033,.187,d*1.047,trim,'stone');
    }
    if(r()>.4){
      for(let i=0;i<4;i++)b.box(x+.489*w,y+h*.78,z+.15*d*i,.42,.42*h,.52,mat.iron,'metal');
    }
  }
}
export function district(f,g,sites,{windowSize=1,light=.2,seed=7123,detail=1,floor=-6}={}){
  const b=f.batch(g),r=rng(seed),finish=facade(f,windowSize,light);
  for(const [x,top,z,w,d,level] of sites)highrise(f,b,x,top-floor,z,w,d,r,finish,level??detail,floor);
  b.seal();
}
export function skyline(f,root,{z=-48,w=320,count=50,rows=2,h=42,y=-6,size=1,seed=182,light=.19,gap=0,offset=0}={}){
  const r=rng(seed),sites=[];
  for(let j=0;j<rows;j++){
    for(let i=0;i<count;i++){
      const x=w*((i+r(.08,.91))/count-.5)+offset;
      if(abs(x-offset)<gap)continue;
      const width=w/count*r(.63,1.38);
      const a=h*(.26+.85*r()**2+.18*j);
      sites.push([x,y+a,z+width*r(-.44,.66)-j*w/count*2,width,width*r(.6,1.7),j?0:1]);
    }
  }
  district(f,root,sites,{windowSize:size,light,seed:seed*2,floor:y});
}
export function cable(f,root,a,b,sag,r=.038,color=0x282524,tension=0){
  const pts=seq(7,i=>{
    const t=i/6;
    return [mix(a[0],b[0],t),mix(a[1],b[1],t)-4*sag*t*(1-t),mix(a[2],b[2],t)+sin(t*PI)*tension];
  });
  return f.cord(root,pts,r,color,'rope',6,23);
}
export function house(b,x,y,z,w,h,d,col=0x51352e,warm=true){
  b.box(x,y+h*.5,z,w,h,d,col,'wood');
  const pitch=.43;
  for(const sign of [-1,1]){
    b.box(x,y+h+d*.125,z+sign*d*.279,w*1.23,.09*w,d*.679,0x22272a,'paint',sign*pitch,0,0);
    b.box(x,y+h*.63,z+sign*d*.504,w*.728,h*.265,d*.019,warm?mat.light:0x2e373c,warm?'lit':'glass');
    for(let i=-2;i<=2;i++)b.box(x+w*i*.144,y+h*.6,z+sign*d*.525,w*.033,h*.4,.048*d,0x21202a,'wood');
  }
  b.box(x,y+h+d*.259,z,w*1.29,.147*w,d*.087,0x303034,'glaze');
}
// Curved eaves with separate bargeboards, timbers and ridge beams.
export function pagoda(f,parent,x,y,z,scale=1,levels=4){
  const g=group(parent,x,y,z,0,scale),b=f.batch(g);
  const roof=f.geo('templeEave',()=>skin(22,11,(u,v)=>{
    const p=u*2-1;
    return [p*(.51+.49*v),.56*(1-v)**2+.14*p**4-.056*v,.51+.49*v];
  }));
  for(let i=0;i<levels;i++){
    const w=3.26-i*(1.38/levels),h=i*2.57;
    b.box(0,h+.95,0,w*.87,2.12,w*.87,0x582822,'wood');
    for(let j=0;j<4;j++){
      b.basis(0,h,0,PI*j*.5);
      b.box(0,1.14,w*.44,w*.8,1.1,.068,0xff9b3f,'lit');
      for(let k=-4;k<=4;k++){
        b.box(w*k*.106,1.12,w*.457,.081,1.2,.081,0x432115,'wood');
        if(k%2===0)b.box(w*k*.118,.99,w*.532,.124,2.06,.124,0x661907,'paint');
      }
      for(let k=0;k<3;k++)b.box(0,.44+k*.31,w*.465,w, .078,.093,0x482622,'wood');
      b.box(0,1.74,w*.5,w*1.52,.246,.241,0x572119,'wood');
      b.put(roof,0x272f36,'glaze',0,1.94,0,w,w*.56,w);
      for(let k=-5;k<=5;k++){
        const p=k/5;
        b.rod([p*w,1.937+.078*w*p**4,w],[p*w*.49,1.96+.28*w+.078*w*p**4,.51*w],.039,0x45392e,'metal',6);
      }
      b.box(0,1.865,w,w*1.92,.08,.096,0x967346,'metal');
      b.reset();
    }
    b.box(0,h+1.925,0,w*1.49,.17,w*1.49,0x342720,'wood');
  }
  const top=levels*2.57;
  b.rod([0,top-.42,0],[0,top+3.6,0],.096,mat.brass);
  for(let i=0;i<8;i++)b.ring(0,top+.42+i*.29,0,.49-i*.043,.152,mat.brass,'metal',14,PI/2);
  b.seal();return g;
}
export function handrail(f,parent,a,b,{height=1.08,radius=.029,steps=12,color=mat.rust}={}){
  const m=f.batch(parent);
  const p=(t,y)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)+y,mix(a[2],b[2],t)];
  for(let i=0;i<=steps;i++)m.rod(p(i/steps,0),p(i/steps,height),radius*1.3,color,'paint');
  for(const h of [.44,1])m.rod(p(0,h*height),p(1,h*height),radius,color,'rust');
  m.seal();
}
export function spotlight(f,g,x,y,z,size=.22,tint=mat.light){
  f.orb(g,x,y,z,size,tint,'neon');
  return halo(f,g,x,y,z,size*24,tint,.18,.047);
}

// Text is typeset on the device, then wrapped in the same lighting shader as
// the ceramic enamel, rust and lamps around it.
export function sign(f,parent,text,x,y,z,w,h,options={}){
  const {ink='#fff3c9',ground='#172329',vertical=false,rotation=0,light=1.8,trim=true}=options;
  const key=['letter',text,ink,ground,vertical,light,trim,w/h].join(':');
  let face=f.tools.get(key);
  if(!face){
    const paper=typeof document==='undefined'?new OffscreenCanvas(1,1):document.createElement('canvas');
    const a=w>=h?1024:Math.ceil(1024*w/h),b=h>w?1024:Math.ceil(1024*h/w);
    paper.width=a;paper.height=b;
    const g=paper.getContext('2d',{willReadFrequently:true});
    g.fillStyle=ground;g.fillRect(0,0,a,b);
    g.fillStyle=g.strokeStyle=ink;
    if(trim){g.lineWidth=Math.max(2,.011*min(a,b));const p=.061*min(a,b);g.strokeRect(p,p,a-2*p,b-2*p);}
    const chars=Array.from(text);
    const size=min(vertical?a*.76:b*.78,vertical?b/(chars.length+.51):a/(chars.length+.54));
    g.font='bold '+size+'px "Noto Serif CJK JP","Yu Mincho",serif';
    g.textBaseline='middle';g.textAlign='center';
    chars.forEach((char,i)=>{
      const d=i-(chars.length-1)*.5;
      g.fillText(char,a*.5+(vertical?0:d*a*.891/chars.length),b*.502+(vertical?d*b*.893/chars.length:0));
    });
    const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;
    const fragmentShader='uniform sampler2D typeplate;\n'+surface.replace('// HOOK_SURFACE',`
      vec3 letter=texture2D(typeplate,vUV).rgb;
      base=letter*(.82+.31*w.r);
      glow=${light.toFixed(3)};
    `);
    face=finishMaterial(f.u,'glaze',C(0xffffff),{fragmentShader});
    face.uniforms.typeplate=U(map);f.tools.set(key,face);
  }
  return f.mesh(parent,f.quad,0xffffff,face,x,y,z,w,h,1,0,rotation,0);
}
