import {T,C,U,V,PI,TAU,min,max,sin,cos,abs,sqrt,mix,rng,seq,group,mat,up,pose,skin,ribbon} from './craft.js';

export function linkShape(f,high=false){
  return f.geo('chain-link'+high,()=>{
    const n=high?16:7;
    const pts=seq(n*2,i=>{
      const t=(i%n)/(n-1)*PI+(i>=n?PI:0);
      return [.269*cos(t),.269*sin(t)+(i>=n?-.301:.301),0];
    });
    return ribbon(pts,.089,high?12:6,high?46:19,true);
  });
}
export function chain(f,root,count,width,colour=mat.iron,high=false){
  const geo=linkShape(f,high);
  const mesh=new T.InstancedMesh(geo,f.material('iron',colour),count);
  mesh.frustumCulled=false;root.add(mesh);
  const pose=new T.Object3D();
  function stretch(a,b,sag=0,t=0,k=0) {
    const path=u=>V(mix(a[0],b[0],u)+k*sin(PI*u)*cos(t+u*3),mix(a[1],b[1],u)-4*sag*u*(1-u),mix(a[2],b[2],u)+k*sin(u*PI)*sin(t+u*5));
    for(let j=0;j<count;j++){
      const v=path(j/count),w=path((j+1)/count),dir=V().subVectors(w,v);
      pose.position.copy(v).lerp(w,.5);
      pose.scale.set(width,dir.length(),width);
      pose.quaternion.setFromUnitVectors(up,dir.normalize());
      pose.rotateY((j%2)*PI/2+.34+.4*sin(j*1.13+t*.27));
      pose.updateMatrix();mesh.setMatrixAt(j,pose.matrix);
    }
    mesh.instanceMatrix.needsUpdate=true;
  }
  return {mesh,stretch};
}
export function birds(f,root,n,colour=0xe6dbcb,seed=129){
  const shape=f.geo('seabird-wings',()=>skin(10,4,(u,v)=>{
    const w=sin(u*PI)**.56;
    return [u*.66,.11*w-.051*u*u,(-.093+.203*v)*(.75*w+.39)-.22*u*u];
  }));
  const wings=new T.InstancedMesh(shape,f.material('paper',colour),n*2);
  const bodies=new T.InstancedMesh(f.dot,f.material('paper',colour),n);
  root.add(wings,bodies);wings.frustumCulled=bodies.frustumCulled=false;
  const rand=rng(seed),rows=seq(n,i=>({a:rand(0,TAU),r:rand(.42,1.6),h:rand(-1,1),p:rand(.69,1.18),size:rand(.46,1.12)}));
  const body=new T.Object3D(),tip=new T.Object3D();body.add(tip);
  return (t,x,y,z,w,h,d,size=1,speed=.23)=>{
    for(let i=0;i<n;i++){
      const k=rows[i],a=k.a+t*speed*k.p;
      pose(body,x+sin(a)*w*k.r,y+k.h*h+sin(1.65*a)*h*.38,z+cos(a)*d*k.r,size*k.size,size*k.size,size*k.size,
        .09*sin(t*1.5+k.a),a+PI*.5,-.34+.23*sin(1.27*a));
      body.updateMatrixWorld();
      const wing=.14+.42*sin(t*5.2*k.p+k.a);
      for(let j=0;j<2;j++){
        const sign=j?1:-1;tip.scale.set(sign,1,1);
        tip.rotation.z=sign*wing;tip.updateMatrixWorld();
        wings.setMatrixAt(i*2+j,tip.matrixWorld);
      }
      pose(tip,0,0,0,.043,.054,.21);tip.updateMatrixWorld();
      bodies.setMatrixAt(i,tip.matrixWorld);
    }
    wings.instanceMatrix.needsUpdate=bodies.instanceMatrix.needsUpdate=true;
  };
}
export function railtrack(f,parent,{length=200,z=-52,y=0,x=0,width=1.21,bridge=true}={}) {
  const b=f.batch(parent);
  for(const d of [-1,1]){
    b.box(x+d*width,y,z,.089,.121,length,mat.silver,'metal');
    b.box(x+d*width,y-.061,z,.164,.058,length,mat.rust,'rust');
    if(bridge){
      b.box(x+d*(width+.65),y-.42,z,.244,.624,length,0x6c3e26,'paint');
      b.box(x+d*(width+.65),y-.711,z,.359,.097,length,mat.iron,'metal');
    }
  }
  for(let i=-length/2;i<length/2;i+=.71)b.box(x,y-.168,z+i,width*2+.68,.161,.221,0x494138,'wood');
  if(bridge){
    for(let i=-length/2;i<length/2;i+=11.36){
      b.box(x,y-1.07,z+i,width*3.77,.734,.81,mat.rust,'paint');
      b.box(x,y-12.37,z+i,1.15,22.43,1.26,0x64554c,'stone');
      for(const d of [-1,1]){
        b.rod([x,y-4.28,z+i],[x+1.78*d,y-.89,z+i],.17,mat.iron);
        b.rod([x+1.83*d,y-.67,z+i],[x+1.83*d,y-2.02,z+i+5.68],.096,mat.rust);
        b.rod([x+1.83*d,y-.67,z+i+11.36],[x+1.83*d,y-2.02,z+i+5.68],.096,mat.rust);
      }
    }
  }
  b.seal();
}
