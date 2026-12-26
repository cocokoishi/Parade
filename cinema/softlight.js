// Deferred shading for the depth-buffered JavaScript projection. Only the
// visible sample gets lit. A pixel carries a material key and an XYZ normal.
// Position comes from reciprocal camera depth, so windows, stone and ripples
// keep their place as the camera moves, even without WebGL.
import {V,sat,min,max,sqrt,abs,sin,cos,floor,mix,rng,smooth} from './craft.js';
export const pack=(r,g,b)=>0xff000000|(min(255,max(0,r))|0)|(min(255,max(0,g))<<8)|(min(255,max(0,b))<<16);
export const tone=x=>255*sqrt(sat((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14)));
export const srgb=(x,e)=>[tone(x.r*e),tone(x.g*e),tone(x.b*e)];
const side=256;
export const grid=new Float32Array(side*side);
const rnd=rng(579122);
for(let i=0;i<grid.length;i++)grid[i]=rnd();
export function veil(x,y){
  const a=floor(x),b=floor(y),l=a&255,r=(a+1)&255,t=(b&255)*side,d=((b+1)&255)*side;
  const u=x-a,v=y-b;
  return mix(mix(grid[t+l],grid[t+r],u),mix(grid[d+l],grid[d+r],u),v);
}

const clip=(x)=>min(1,max(0,x));
const ao=(d,z)=>min(1,max(0,(d*z-1.013)*19))*max(0,1-(d*z-1)*1.02);
const fourth=x=>x*x*x*x;
const repeat=x=>x-floor(x);
export class SoftLight {
  constructor(){
    this.keys=new Map();this.mats=[null];this.layers=[];
  }
  resize(w,h){
    this.ids=new Uint32Array(w*h);
  }
  clear(){
    this.ids.fill(0);
    this.mats.length=1;
    this.keys.clear();
    this.layers.length=0;
  }
  register(material,object){
    const f=material.uniforms.finish?.value;
    const facade=material.userData.facade;
    const iris=material.userData.print==='iris';
    const signature=iris?object:facade||((f?.w||0)*1000+Math.round((f?.x||0)*100));
    let slot=this.keys.get(signature);
    if(slot!==undefined)return slot;
    slot=this.mats.length;
    this.mats.push({kind:f?.w||0,rough:f?.x??.79,metal:f?.y||0,facade,
      eye:iris?object.matrixWorld.clone().invert().elements:null});
    this.keys.set(signature,slot);
    return slot;
  }
  // Match the moving box of rain, sparks and dust used by the GPU shader.
  particles(r,s,object){
    const mat=object.material?.uniforms;
    if(!mat?.space||!object.geometry.attributes.seed)return;
    const {w,h,depth,g:ctx}=r,p=object.geometry.attributes.position;
    const seed=object.geometry.attributes.seed.array;
    const range=mat.space.value,speed=mat.speed.value,time=mat.clockTime.value;
    const camera=s.camera,eye=camera.position;
    const m=r.sceneVP.elements;
    const wrap=(x,y)=>(repeat((x-y)/range+.5)-.5)*range+y;
    const [red,green,blue]=srgb(mat.tint.value,1);
    const rain=object.isLineSegments;
    const color='rgb('+red+','+green+','+blue+')';
    ctx.fillStyle=color;ctx.strokeStyle=color;
    ctx.lineWidth=max(.61,h/1550);
    for(let i=0;i<p.count;i+=rain?2:1){
      const k=seed[i*2];
      const dx=mat.wind.value*(.79+k*.4),dy=speed*(.81+k*.4);
      const x=wrap(p.getX(i)*range+time*dx+sin(k*715+time*1.44)*min(1,1.45/abs(speed)),eye.x);
      const y=wrap(p.getY(i)*range+time*dy,eye.y);
      const z=wrap(p.getZ(i)*range-.4*time+.46*cos(k*54+time*.91),eye.z);
      const Z=m[3]*x+m[7]*y+m[11]*z+m[15];
      if(Z<.14)continue;
      const X=m[0]*x+m[4]*y+m[8]*z+m[12],Y=m[1]*x+m[5]*y+m[9]*z+m[13];
      if(abs(X)>Z||abs(Y)>Z)continue;
      const px=w*(.5+.5*X/Z),py=h*(.5-.5*Y/Z);
      if(depth[floor(py)*w+floor(px)]>1/Z)continue;
      const distance=sqrt((x-eye.x)**2+(y-eye.y)**2+(z-eye.z)**2);
      const a=(1-smooth(.29,.54,distance/range))*(.22+.86*k*k)*smooth(.13,1.23,Z)*mat.opacity.value;
      if(a<.02)continue;
      ctx.globalAlpha=sat(a*s.fx.fade);
      if(rain){
        const dt=.012+k*.016;
        const rZ=Z+dt*(m[3]*dx+m[7]*dy-.4*m[11]);
        const rX=X+dt*(m[0]*dx+m[4]*dy-.4*m[8]);
        const rY=Y+dt*(m[1]*dx+m[5]*dy-.4*m[9]);
        ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(w*(.5+.5*rX/rZ),h*(.5-.5*rY/rZ));ctx.stroke();
      }else{
        const size=min(5,max(.6,mat.scale.value*(170+430*k)/Z*.43));
        ctx.beginPath();ctx.arc(px,py,size,0,6.2831853);ctx.fill();
      }
    }
    ctx.globalAlpha=1;
  }
  halo(r,s,object) {
    const u=object.material.uniforms;
    const {w,h,g:ctx,depth}=r;
    const point=V().setFromMatrixPosition(object.matrixWorld);
    const z=-point.applyMatrix4(s.camera.matrixWorldInverse).z;
    if(z<.01)return;
    point.applyMatrix4(s.camera.projectionMatrix);
    const x=(1+point.x)*w*.5,y=(1-point.y)*h*.5;
    const size=object.matrixWorld.getMaxScaleOnAxis();
    const rad=min(1.3*h,h*.223*size*s.camera.projectionMatrix.elements[5]/z);
    if(x<-rad||x>w+rad||y<-rad||y>h+rad||rad<.75)return;
    if(x>0&&x<w&&y>0&&y<h&&depth[floor(y)*w+floor(x)]>1/max(.01,z-.128*size))return;
    const rgb=srgb(u.tone.value,.84);
    const color=rgb.map(x=>Math.round(x)).join(',');
    const strength=min(1,u.intensity.value*3.6);
    ctx.globalAlpha=strength*s.fx.fade;
    const grad=ctx.createRadialGradient(x,y,0,x,y,rad);
    grad.addColorStop(0,'rgba('+color+',.94)');
    grad.addColorStop(.074,'rgba('+color+',.62)');
    grad.addColorStop(.21,'rgba('+color+',.28)');
    grad.addColorStop(.49,'rgba('+color+',.068)');
    grad.addColorStop(1,'rgba('+color+',0)');
    ctx.fillStyle=grad;
    ctx.fillRect(x-rad,y-rad,rad*2,rad*2);
    if(u.streak.value>.01){
      ctx.globalAlpha=sat(strength*u.streak.value*3.46)*s.fx.fade;
      const stripe=ctx.createLinearGradient(x-rad,y,x+rad,y);
      stripe.addColorStop(0,'rgba('+color+',0)');
      stripe.addColorStop(.5,'rgba('+color+',.75)');
      stripe.addColorStop(1,'rgba('+color+',0)');
      ctx.fillStyle=stripe;
      ctx.fillRect(x-rad,y-.5,rad*2,max(1,h/990));
    }
    ctx.globalAlpha=1;
  }
  // A summed-area image of the photograph and a second one of the light
  // sources. The circle of confusion sets the area gathered for each pixel.
  lens(r,s){
    const {w,h,colour:c,depth}=r;
    const f=s.fx;
    const n=w+1,N=n*(h+1);
    if(this.stride!==n||this.height!==h){
      this.integral=Array.from({length:6},()=>new Uint32Array(N));
      this.stride=n;this.height=h;
    }
    const [R,G,B,U,V,W]=this.integral;
    for(let y=0;y<h;y++){
      let red=0,green=0,blue=0,u=0,v=0,q=0;
      for(let x=0,i=(y+1)*n+1,j=y*w;x<w;x++,i++,j++){
        const rgb=c[j],r=rgb&255,g=(rgb>>8)&255,b=(rgb>>16)&255;
        const k=max(0,(max(r,g,b)*.78+(r+g+b)*.073-136)/117);
        red+=r;green+=g;blue+=b;
        u+=r*k*k;v+=g*k*k;q+=b*k*k;
        R[i]=red+R[i-n];G[i]=green+G[i-n];B[i]=blue+B[i-n];
        U[i]=u+U[i-n];V[i]=v+V[i-n];W[i]=q+W[i-n];
      }
    }
    const narrow=max(2,Math.round(.013*h)),wide=max(6,narrow*4);
    const gain=f.bloom*2.47;
    for(let y=0;y<h;y++){
      const y0=max(0,y-narrow)*n,y1=min(h,y+narrow+1)*n;
      const y2=max(0,y-wide)*n,y3=min(h,y+wide+1)*n;
      for(let x=0,i=y*w;x<w;x++,i++){
        const rgb=c[i];
        let red=rgb&255,green=(rgb>>8)&255,blue=(rgb>>16)&255;
        const dof=min(.022,abs(1-f.focus*depth[i])*f.aperture)*h;
        if(dof>.65){
          const width=max(1,Math.round(dof*.74));
          const lx=max(0,x-width),rx=min(w,x+width+1);
          const up=max(0,y-width)*n,low=min(h,y+width+1)*n;
          const a=up+lx,b=up+rx,c=low+lx,d=low+rx;
          const m=n/((rx-lx)*(low-up));
          const k=.936*smooth(.65,2.75,dof);
          red=mix(red,(R[d]+R[a]-R[b]-R[c])*m,k);
          green=mix(green,(G[d]+G[a]-G[b]-G[c])*m,k);
          blue=mix(blue,(B[d]+B[a]-B[b]-B[c])*m,k);
        }
        const lx=max(0,x-narrow),rx=min(w,x+narrow+1);
        const a=y0+lx,b=y0+rx,d=y1+lx,e=y1+rx;
        const left=max(0,x-wide),right=min(w,x+wide+1);
        const g=y2+left,j=y2+right,k=y3+left,l=y3+right;
        const near=gain*.53*n/((rx-lx)*(y1-y0)),far=gain*.47*n/((right-left)*(y3-y2));
        red+=near*(U[e]+U[a]-U[b]-U[d])+far*(U[l]+U[g]-U[j]-U[k]);
        green+=near*(V[e]+V[a]-V[b]-V[d])+far*(V[l]+V[g]-V[j]-V[k]);
        blue+=near*(W[e]+W[a]-W[b]-W[d])+far*(W[l]+W[g]-W[j]-W[k]);
        c[i]=pack(red,green,blue);
      }
    }
  }
  shade(raster,s){
    const {w,h,colour,depth}=raster;
    const {ids,mats}=this;
    const c=s.camera,view=c.matrixWorld.elements;
    const a=c.projectionMatrix.elements[0],b=c.projectionMatrix.elements[5];
    const sx=2/(a*w),sy=2/(b*h);
    const dx=sx*view[0],dy=sx*view[1],dz=sx*view[2];
    const u=s.f.u,sun=u.sunVec.value,lux=u.sunLux.value;
    const light=clip((lux.r+lux.g+lux.b)*.176);
    const water=u.haze.value.w>.1;
    const time=u.clockTime.value;
    const fog=u.haze.value.x;
    const cast=s.fx.contrast;
    const fx=s.fx.tint;
    const maxStep=Math.ceil(h*.014);
    for(let y=0;y<h;y++){
      const vy=1/b-y*sy;
      let vx=-view[0]/a+view[4]*vy-view[8];
      let ry=-view[1]/a+view[5]*vy-view[9];
      let rz=-view[2]/a+view[6]*vy-view[10];
      for(let x=0;x<w;x++,vx+=dx,ry+=dy,rz+=dz){
        const at=y*w+x,normal=ids[at],d=depth[at];
        if(!normal||!d)continue;
        const m=mats[normal>>>24];
        const k=m.kind;
        const c=colour[at];
        let red=c&255,green=(c>>8)&255,blue=(c>>16)&255;
        if(k===11)continue;
        const z=1/d,X=view[12]+z*vx,Y=view[13]+z*ry,Z=view[14]+z*rz;
        const nx=(normal&255)/127-1,ny=((normal>>8)&255)/127-1,nz=((normal>>16)&255)/127-1;
        if(m.eye){
          const v=m.eye;
          const px=X*v[0]+Y*v[4]+Z*v[8]+v[12]-.021,py=X*v[1]+Y*v[5]+Z*v[9]+v[13]-.021;
          const rad=sqrt(px*px+py*py),a=Math.atan2(py,px);
          const filaments=veil(a*136,rad*5)+.32*veil(a*371+rad*1.75,rad*9);
          const pigment=(.6*sin(133*a+rad*7.27)+.4*sin(239*a+filaments*3))*32;
          const pupil=smooth(.181,.223,.846*(px+.036)**2+1.93*(py-.028)**2);
          const striae=filaments*147+pigment+77/(1+((rad-.6)*31)**2);
          const amber=(.69+striae/135)*(1-smooth(.69,.92,rad))*pupil;
          const glint=226/(1+134*((px+.296)**2+(py-.367)**2))+62/(1+1296*(py-.38+.24*px*px)**2);
          red=6+amber*127+glint;green=14+amber*66+glint*1.23;blue=18+amber*14+glint*1.6;
        }
        const flat=abs(ny)>.71;
        const horiz=abs(nx)>.6?Z:X,vert=flat?Z:Y;
        const haze=1/(1+fog*z*.82);
        const coarse=veil(horiz*.74+Y*.27,vert*.66+X*.13)-.5;
        const grain=veil(horiz*4.63+Z*.83,vert*4.17+Y*.47)-.5;
        let detail=1;
        let shimmer=0;
        if(m.facade&&!flat){
          const gx=horiz/(1.69*m.facade.scale),gy=Y/(2.68*m.facade.scale);
          const row=floor(gy),col=floor(gx);
          const rand=grid[(col*637+row*1559+floor((X*nx+Z*nz)*6)*1753)&65535];
          const fx=repeat(gx),fy=repeat(gy);
          const stroke=abs(fx-.5)>.448||abs(fy-.5)>.346;
          if(!stroke&&abs(fx-.5)>.036&&abs(fy-.51)>.027){
            if(rand>1-m.facade.light){
              const strength=(fy>rand?.67:1)*min(1.,haze*1.42);
              const warm=grid[(row*433)&65535]>.18;
              red=mix(red,warm?255:177,strength);
              green=mix(green,warm?209:231,strength);
              blue=mix(blue,warm?133:255,strength);
              detail=1.06;
            }else detail=.57+rand*.33;
          }else detail=.72+grain*.23;
        }else if(k===0||k===9){
          detail=1+.28*coarse+.21*grain;
          if(k===9)detail+=.16*(veil(horiz*.036,vert*.73+.34*coarse)-.5);
        }else if(k===1||k===2){
          const oxide=max(0,grain+.76*coarse-.31);
          detail=.989+.21*grain+.08*coarse;
          if(k===2){red+=82*oxide;green*=1-.48*oxide;blue*=1-.79*oxide;}
        }else if(k===3||k===4){
          detail=1+grain*.103+coarse*.13;
          if(k===4)detail+=(veil(horiz,vert*9+coarse)-.5)*.31;
        }else if(k===5){
          const speck=max(0,coarse+.47*grain-.16);
          shimmer=speck*76;
          detail=1+grain*.28;
        }else if(k===6)detail=1+coarse*.26;
        else if(k===8)detail=.97+coarse*.48+grain*.36;
        const inv=1/sqrt(vx*vx+ry*ry+rz*rz);
        const facing=(nx*vx+ny*ry+nz*rz)*inv;
        const nv=clip(abs(facing));
        const nl=nx*sun.x+ny*sun.y+nz*sun.z;
        const sunDot=(sun.x*vx+sun.y*ry+sun.z*rz)*inv;
        const reflection=nl*facing<0?clip(sunDot-2*nl*facing+grain*.014):0;
        let spec=fourth(fourth(reflection));
        if(m.rough<.52)spec*=spec;
        if(m.rough<.29)spec*=spec;
        const edge=fourth(1-nv);
        const reflectionStrength=clip(1.16-m.rough);
        const cool=edge*(45+93*reflectionStrength)+shimmer;
        const warm=spec*light*reflectionStrength*(77+166*m.metal+53*reflectionStrength);
        let exposure=1;
        const step=min(maxStep,max(2,(h*.14*d)|0));
        if(x>step&&x<w-step&&y>step&&y<h-step){
          const off=w*step;
          const block=ao(depth[at-step],z)+ao(depth[at+step],z)+ao(depth[at-off],z)+ao(depth[at+off],z);
          exposure=1-block*.107;
        }
        if(water){
          const a=sin(X*1.04+Z*.36+time*.71+coarse*.39)+sin(Z*1.41-Y*.73+time*.41);
          const caustic=1/(1+a*a*95);
          blue+=31*caustic;green+=28*caustic;
        }
        const factor=exposure*mix(1,detail,haze)*(m.metal>.62?.879:1);
        red=red*factor+haze*(cool*.67+warm);
        green=green*factor+haze*(cool*.87+warm*.83);
        blue=blue*factor+haze*(cool+warm*.62);
        colour[at]=pack((96+(red-96)*cast)*fx[0],(96+(green-96)*cast)*fx[1],(96+(blue-96)*cast)*fx[2]);
      }
    }
  }
}
