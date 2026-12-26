// A depth-buffered software projection of the very same Three.js scene.
// Used for the first projection while WebGL compiles, and on devices whose
// browser cannot create a WebGL 2 context. Vertices stay in three dimensions.
import {T,C,sat,min,max,sqrt,abs,floor,mix} from './craft.js';
import {SoftLight,pack,tone,srgb,grid,veil} from './softlight.js';
const makeTri=()=>({x:0,y:0,z:0});
const white=C(0xffffff);
export class Raster {
  constructor(canvas){
    this.canvas=canvas;this.g=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
    this.local=new T.Matrix4();
    this.world=new T.Matrix4();this.m=new T.Matrix4();this.normalMatrix=new T.Matrix3();
    this.sceneVP=new T.Matrix4();
    this.source=new Float32Array(90000);
    this.cuts=[makeTri(),makeTri(),makeTri(),makeTri(),makeTri()];
    this.luminous=[];this.labels=[];
    this.light=new SoftLight();this.tag=0;
  }
  resize(w,h){
    if(w===this.w&&h===this.h)return;
    this.canvas.width=this.w=w;this.canvas.height=this.h=h;
    this.pixels=this.g.createImageData(w,h);
    this.colour=new Uint32Array(this.pixels.data.buffer);
    this.depth=new Float32Array(w*h);this.light.resize(w,h);
  }
  horizon(s){
    const {camera}=s,w=this.w,h=this.h,c=this.colour;
    const u=s.f.u,world=camera.matrixWorld.elements;
    const exposure=s.fx.exposure;
    const hi=srgb(u.upperSky.value,exposure),lo=srgb(u.lowerSky.value,exposure*.92);
    const floor=srgb(u.groundLux.value,exposure);
    const sun=u.sunVec.value.clone().multiplyScalar(900).add(camera.position).project(camera);
    const sx=w*(.5+.5*sun.x),sy=h*(.5-.5*sun.y);
    const ax=2/camera.projectionMatrix.elements[0],ay=2/camera.projectionMatrix.elements[5];
    this.sunPixel=sx;
    const sea=s.water?.position.y;
    const underwater=u.haze.value.w>0;
    this.rays=[world[1]*ax/w,-world[5]*ay/h,.5*(world[5]*ay-world[1]*ax)-world[9]];
    for(let y=0;y<h;y++){
      const off=y*w;
      const row=this.rays[1]*y+this.rays[2];
      for(let x=0;x<w;x++){
        const altitude=row+x*this.rays[0],dx=(x-sx)/h,dy=(y-sy)/h;
        const rx=x/h,ry=y/h;
        const glow=sun.z<1?max(0,1/(.34+(dx*dx+dy*dy)*13)-.16)*61:0;
        const bank=veil(rx*7,ry*13)*.54+veil(rx*15,ry*32)*.27+veil(rx*57,ry*111)*.19;
        const cloud=(bank-.5)*(underwater?57:127);
        const g=altitude>=0?hi:floor;
        const k=sat(.052+abs(altitude)*(altitude>0?1.81:4.67));
        const shade=underwater?.53+altitude*.43:sea!==undefined&&altitude<0?.67:1.;
        const f=cloud+glow;
        c[off+x]=pack((mix(lo[0],g[0],k)+f)*shade,(mix(lo[1],g[1],k)+f*.91)*shade,
          (mix(lo[2],g[2],k)+f*.78)*shade);
      }
    }
  }
  // Split a triangle into horizontal spans. The linearly interpolated value
  // stored per sample is reciprocal eye distance, as for a perspective GPU.
  scan(x0,y0,z0,x1,y1,z1,x2,y2,z2,col){
    if(y1<y0){let t=x0;x0=x1;x1=t;t=y0;y0=y1;y1=t;t=z0;z0=z1;z1=t;}
    if(y2<y0){let t=x0;x0=x2;x2=t;t=y0;y0=y2;y2=t;t=z0;z0=z2;z2=t;}
    if(y2<y1){let t=x1;x1=x2;x2=t;t=y1;y1=y2;y2=t;t=z1;z1=z2;z2=t;}
    const start=max(0,Math.ceil(y0)),end=min(this.h,Math.ceil(y2));
    if(start>=end)return;
    const dy=y2-y0;
    const ax=(x2-x0)/dy,az=(z2-z0)/dy;
    const det=(x1-x0)-ax*(y1-y0);
    if(abs(det)<.016)return;
    const dz=((z1-z0)-az*(y1-y0))/det;
    let left=x0+(start-y0)*ax,z=z0+(start-y0)*az;
    const dx1=(x1-x0)/(y1-y0),dx2=(x2-x1)/(y2-y1);
    const w=this.w,c=this.colour,d=this.depth,ids=this.light.ids;
    for(let y=start;y<end;y++,left+=ax,z+=az){
      const other=y<y1?x0+dx1*(y-y0):x1+dx2*(y-y1);
      const a=max(0,Math.ceil(min(left,other))),b=min(w,Math.ceil(max(left,other)));
      let depth=z+dz*(a-left);
      const stop=y*w+b;
      for(let px=y*w+a;px<stop;px++,depth+=dz){
        if(depth>d[px]){d[px]=depth;c[px]=col;ids[px]=this.tag;}
      }
    }
  }
  clipped(a,b,c,limit,col){
    const v=this.source,out=this.cuts;
    let j=0;
    for(let k=0;k<3;k++){
      const p=k===0?c:k===1?a:b,q=k===0?a:k===1?b:c;
      const z1=v[p+2],z2=v[q+2];
      if((z1>limit)!==(z2>limit)){
        const t=(limit-z1)/(z2-z1),s=out[j++];
        s.x=mix(v[p],v[q],t)/limit;s.y=mix(v[p+1],v[q+1],t)/limit;s.z=1/limit;
      }
      if(z2>limit){
        const s=out[j++];s.x=v[q+4];s.y=v[q+5];s.z=1/z2;
      }
    }
    for(let k=2;k<j;k++){
      const l=out[0],m=out[k-1],n=out[k];
      this.scan(l.x,l.y,l.z,m.x,m.y,m.z,n.x,n.y,n.z,col);
    }
  }
  geometry(obj){
    const s=this.shot,u=s.f.u;
    const mat=obj.material,uniform=mat.uniforms;
    if(!uniform?.pigment||uniform.image||!obj.geometry?.attributes?.position)return;
    const finish=uniform.finish?.value,kind=finish?.w;
    if(kind===7)return;
    const pigment=uniform.pigment.value||white;
    const stamp=this.light.register(mat,obj)<<24;
    const count=obj.isInstancedMesh?obj.count:1;
    const geom=obj.geometry,P=geom.attributes.position,N=geom.attributes.normal;
    if(!N)return;
    const n=P.count,index=geom.index?.array,idx=index?index.length:n;
    if(n*10>this.source.length)this.source=new Float32Array(n*10);
    const points=P.array,normals=N.array;
    const src=this.source,halfX=this.w*.5,halfY=this.h*.5;
    const pixelUnit=s.camera.projectionMatrix.elements[5]*halfY;
    const tint=obj.instanceColor?.array;
    const code=mat.userData?.print;
    const uv=geom.attributes.uv?.array;
    const shadow=u.sunVec.value;
    const near=s.camera.near,far=s.camera.far;
    const haze=u.haze.value,lighting=u.sunLux.value,ambient=u.skyLux.value;
    const fog=u.fogLight.value;
    const fogR=tone(fog.r+.007),fogG=tone(fog.g+.013),fogB=tone(fog.b+.021);
    const g=finish?.z||0;
    if(!geom.boundingSphere)geom.computeBoundingSphere();
    const bounds=geom.boundingSphere,centre=bounds.center;
    this.calls++;
    for(let i=0;i<count;i++){
      let matrix=obj.matrixWorld;
      if(obj.isInstancedMesh){
        this.local.fromArray(obj.instanceMatrix.array,i*16);
        matrix=this.world.multiplyMatrices(obj.matrixWorld,this.local);
      }
      const M=this.m.multiplyMatrices(this.sceneVP,matrix).elements;
      const x=centre.x,y=centre.y,z=centre.z;
      const W=M[3]*x+M[7]*y+M[11]*z+M[15];
      const radius=matrix.getMaxScaleOnAxis()*bounds.radius;
      if(W+radius<near||W-radius>far)continue;
      const X=M[0]*x+M[4]*y+M[8]*z+M[12],Y=M[1]*x+M[5]*y+M[9]*z+M[13];
      if(abs(X)>W+radius*(1+s.camera.projectionMatrix.elements[0])||abs(Y)>W+radius*(1+s.camera.projectionMatrix.elements[5]))continue;
      const diameter=radius*pixelUnit/max(.001,W);
      if(diameter<.34)continue;
      let baseR=pigment.r*(tint?tint[3*i]:1),baseG=pigment.g*(tint?tint[3*i+1]:1),baseB=pigment.b*(tint?tint[3*i+2]:1);
      if(kind===5){baseR=.039;baseG=.073;baseB=.09;}
      if(uniform.typeplate){
        this.labels.push({image:uniform.typeplate.value.image,X,Y,W,m:M.slice(0),w:diameter});
      }
      const visibility=Math.exp(-max(0,W)*haze.x*1.078);
      const e=s.fx.exposure;
      let lr=ambient.r*.815+g,lg=ambient.g*.815+g,lb=ambient.b*.815+g;
      const E=matrix.elements;
      if(W<24)for(let j=0;j<4;j++){
        const light=u.lamps.value[j];
        if(light.w<0)continue;
        const power=u.power.value[j];
        const factor=.29/((E[12]-light.x)**2+(E[13]-light.y)**2+(E[14]-light.z)**2+light.w**2+.008);
        lr+=factor*power.r;lg+=factor*power.g;lb+=factor*power.b;
      }
      const red=visibility*tone(baseR*e*(lr+lighting.r*.181));
      const green=visibility*tone(baseG*e*(lg+lighting.g*.181));
      const blue=visibility*tone(baseB*e*(lb+lighting.b*.181));
      const fr=fogR*(1-visibility),fg=fogG*(1-visibility),fb=fogB*(1-visibility);
      if(g>1.1&&W>0&&diameter>1.6&&this.luminous.length<78){
        this.luminous.push([(1+X/W)*halfX,(1-Y/W)*halfY,min(diameter*1.31,21),red,green,blue]);
      }
      if(diameter<1.17&&W>0){
        const ax=Math.round((1+X/W)*halfX),ay=Math.round((1-Y/W)*halfY);
        if(ax>=0&&ay>=0&&ax<this.w&&ay<this.h){
          const k=ay*this.w+ax;
          if(this.depth[k]<1/W){this.colour[k]=pack(red+fr,green+fg,blue+fb);this.depth[k]=1/W;this.light.ids[k]=0;}
        }
        continue;
      }
      this.triangles+=idx/3;
      const A=this.normalMatrix.getNormalMatrix(matrix).elements;
      for(let j=0,k=0;j<n*3;j+=3,k+=10){
        const vx=points[j],vy=points[j+1],vz=points[j+2];
        const w=M[3]*vx+M[7]*vy+M[11]*vz+M[15];
        const a=halfX*(w+M[0]*vx+M[4]*vy+M[8]*vz+M[12]);
        const b=halfY*(w-M[1]*vx-M[5]*vy-M[9]*vz-M[13]);
        src[k]=a;src[k+1]=b;src[k+2]=w;src[k+4]=a/w;src[k+5]=b/w;src[k+6]=1/w;
        const nx=normals[j],ny=normals[j+1],nz=normals[j+2];
        const ax=A[0]*nx+A[3]*ny+A[6]*nz,ay=A[1]*nx+A[4]*ny+A[7]*nz,az=A[2]*nx+A[5]*ny+A[8]*nz;
        const unit=1/sqrt(max(1.e-12,ax*ax+ay*ay+az*az));
        const sun=unit*(ax*shadow.x+ay*shadow.y+az*shadow.z);
        let k1=g>1?1:.609+.126*unit*ay+.62*max(0,sun)+.083*sun;
        if(kind===5&&geom.attributes.uv){
          const v=geom.attributes.uv.array[2*j/3+1];
          if(v>.301&&v<.699)k1*=2.07;
        }
        src[k+3]=k1;
        src[k+7]=unit*ax;src[k+8]=unit*ay;src[k+9]=unit*az;
      }
      for(let j=0;j<idx;j+=3){
        const a=index?index[j]*10:j*10,b=index?index[j+1]*10:a+10,c=index?index[j+2]*10:b+10;
        const low=min(src[a+2],src[b+2],src[c+2]);
        const x0=src[a+4],y0=src[a+5],x1=src[b+4],y1=src[b+5],x2=src[c+4],y2=src[c+5];
        if(low>near&&(max(x0,x1,x2)<0||min(x0,x1,x2)>=this.w||max(y0,y1,y2)<0||min(y0,y1,y2)>=this.h))continue;
        const value=(src[a+3]+src[b+3]+src[c+3])*.347;
        let col=pack(red*value+fr,green*value+fg,blue*value+fb);
        const nx=src[a+7]+src[b+7]+src[c+7];
        const ny=src[a+8]+src[b+8]+src[c+8];
        const nz=src[a+9]+src[b+9]+src[c+9];
        const inv=127/sqrt(nx*nx+ny*ny+nz*nz+1.e-9);
        this.tag=stamp|((nx*inv+127.5)|0)|(((ny*inv+127.5)|0)<<8)|(((nz*inv+127.5)|0)<<16);
        if(uv&&code==='mask'){
          const x=abs(uv[2*a/10]-.5)*2,y=uv[2*a/10+1]*2-1;
          if((x-.42)**2+((y-.12-.28*(x-.4))*3.4)**2<.075)col=pack(29,20,17);
          else if((x-.57)**2+(y+.12)**2<.037||(x<.32&&abs(y+.52)<.066))col=pack(169,36,14);
          else if(y>.688)col=pack(194,138,69);
        }
        if(low<=near){
          if(max(src[a+2],src[b+2],src[c+2])>near)this.clipped(a,b,c,near,col);
        }else this.scan(x0,y0,src[a+6],x1,y1,src[b+6],x2,y2,src[c+6],col);
      }
    }
  }
  finish(s){
    const {w,h,colour:c,depth:z}=this,sea=s.water?.position.y;
    const D=sea===undefined?0:s.camera.position.y-sea;
    const [rx,ry,rz]=this.rays;
    for(let y=h-1;y>=0;y--){
      const t=y/h-.5;
      for(let x=0;x<w;x++){
        const k=x+y*w;
        let a=c[k],red=a&255,green=(a>>8)&255,blue=(a>>16)&255;
        const alt=x*rx+y*ry+rz;
        if(D>0&&alt<0&&-alt>D*z[k]&&ry<-.00001){
          const broad=veil(x*.023,y*.298+s.t*.58);
          const fine=veil(x*.112-s.t*.43,y*.96+s.t*.341);
          const ripples=(broad+fine-1);
          const amount=1-1/(1-alt*7);
          const ty=floor(y-2*alt/ry+(.036*ripples*amount)*h);
          const tx=floor(x+.017*h*amount*(fine-.5));
          const q=c[max(0,min(w-1,tx))+max(0,min(h-1,ty))*w];
          const u=.59+.39*ripples;
          const lateral=(x-this.sunPixel)/h;
          const flare=max(0,ripples-.28)*min(1,s.f.u.sunLux.value.r*.3)*
            (18+422/(1+lateral*lateral*103));
          red=13+u*(q&255)+flare;green=22+u*((q>>8)&255)+flare*.84;blue=29+u*((q>>16)&255)+flare*.63;
        }
        const g=grid[(k*53+k%53)&65535]*8-4;
        const l=(s.fx.fade||.01)*(.992-.96*((x/w-.5)**2+t*t));
        c[k]=pack(red*l+g,green*l+g,blue*l+g);
      }
    }
    this.light.lens(this,s);
    const ctx=this.g;
    ctx.putImageData(this.pixels,0,0);
    for(const {image,X,Y,W,m} of this.labels){
      if(W<=0||!image)continue;
      const x=w*(1+X/W)*.5,y=h*(1-Y/W)*.5;
      const width=w*.5*m[0]/W,height=h*.5*m[5]/W;
      if(abs(width)>w*1.51||abs(width)<3||abs(height)>h)continue;
      ctx.drawImage(image,x-abs(width)*.5,y-abs(height)*.5,abs(width),abs(height));
    }
    ctx.globalCompositeOperation='lighter';
    for(const [x,y,r,R,G,B] of this.luminous){
      const grad=ctx.createRadialGradient(x,y,0,x,y,r);
      grad.addColorStop(0,'rgba('+R+','+G+','+B+',.093)');
      grad.addColorStop(1,'rgba('+R+','+G+','+B+',0)');
      ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    for(const item of this.light.layers){
      if(item.isMesh)this.light.halo(this,s,item);
      else this.light.particles(this,s,item);
    }
    ctx.globalCompositeOperation='source-over';
  }
  render(world,s){
    this.shot=s;this.calls=0;this.triangles=0;
    this.depth.fill(0);this.labels.length=0;this.luminous.length=0;this.light.clear();
    this.horizon(s);
    world.updateMatrixWorld(true);
    this.sceneVP.multiplyMatrices(s.camera.projectionMatrix,s.camera.matrixWorldInverse);
    world.traverseVisible(o=>{
      if(o.isPoints||o.isLineSegments||o.material?.uniforms?.streak){
        this.light.layers.push(o);
      }else if(o.isMesh)this.geometry(o);
    });
    this.light.shade(this,s);
    this.finish(s);
    return {calls:this.calls,triangles:this.triangles};
  }
}
