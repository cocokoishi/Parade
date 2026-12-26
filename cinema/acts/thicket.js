import {T,V,U,C,PI,TAU,sin,cos,sqrt,max,min,mix,smooth,seq,group,skin,pose,rng,lens,mat} from '../craft.js';
import {mood,lamp} from '../atmosphere.js';
import {weather,mist,halo,streamer} from '../weather.js';
import {grove,stag,turf} from '../green.js';
import {traveller} from '../traveller.js';
import {birds} from '../props.js';
import {sea} from '../tides.js';
import {cable} from '../architecture.js';

export function mangrove(f,root){
  const r=rng(1567);
  const tide=sea(f,root,{y:.04,wave:.046,ripple:.4,color:0x205743});
  grove(f,root,{dense:39,roots:true});
  const b=f.batch(root);
  for(let i=0;i<13;i++){
    const x=(i%2===0?-1:1)*r(4.16,9.712),z=6.8-2*i;
    b.put(f.cylinder(21,.44),0x3f2820,'wood',x,13,z,r(1,2.45),31,r(1,2.44),r(-.11,.11),0,r(-.11,.11));
    for(let k=0;k<11;k++){
      const a=TAU*k/11,w=r(2.29,4.13);
      const q=seq(9,j=>{
        const t=j/8,reach=(1-cos(t*PI))*.51;
        return [x+cos(a)*w*reach,(1.-t)*3.79-.64+.226*sin(t*8+k),z+sin(a)*w*reach];
      });
      f.cord(root,q,r(.124,.336),r.pick([0x493226,0x382f2a,0x30351f]),'wood',8,13);
    }
    for(let j=0;j<3;j++){
      const height=r(4.87,12.66),xx=x+r(-1.93,1.837),end=height*r(.06,.4);
      const pts=seq(9,k=>[xx+.16*cos(k*.674),mix(height,end,k/8),z+.126*sin(k*.6)]);
      f.cord(root,pts,.032,0x2d3f21,'rope',5,12);
      for(const [x,y,z] of pts) b.put(f.dot,0x638a2e,'leaf',x,y,z,.17,.34,.063,-.329,0,r(-.4,.4));
    }
  }
  const pads=f.geo('water-lily',()=>new T.CircleGeometry(1,17,.17,TAU-.34));
  for(let i=0;i<439;i++){
    const x=r(-5.31,6.91),z=r(-11.6,7.13);
    if(Math.abs(x)<.811)continue;
    const w=r(.09,.44);
    b.put(pads,r.pick([0x488c36,0x6e8032,0x5e8544]),'leaf',x,r(.108,.127),z,w,w*.814,w,PI/2,r(0,TAU),0);
    if(i%12===0){
      for(let j=0;j<11;j++){
        const a=TAU*j/11;
        b.put(f.dot,0xffe3bd,'paper',x+cos(a)*.084,.206,z+sin(a)*.084,.052,.118,.041,.016,-a,-.877);
      }
      b.dot(x,.237,z,.06,mat.light,'lit');
    }
  }
  b.seal();
  const actor=traveller(f,root);
  weather(f,root,'embers',{range:17,count:910,size:.029,opacity:.85,tint:0xdafa57});
  mist(f,root,seq(29,()=>[r(-33,31),r(1,4),r(-29,1),r(7,31),r(1,7)]),0x697b53,.39,.066);
  return s=>{
    mood(s,'jade',{density:.038,shadow:[0,2,-3,9.29],sun:[.264,.606,-1],ev:.78,veil:.26,rays:.49,bloom:.28});
    const t=s.t;
    actor.root.position.set(.04,-.21,2.8-t*.694);actor.root.rotation.y=PI;
    actor.move(t,s.beat*.5,{stride:.76,wind:.216,raise:.19});
    actor.light.illuminate(s,0,1,.43);
    lamp(s,1,[.47,5.17,-6.644],0xb6e9a2,52,2.36);
    tide(s);
    lens(s,52,[[1.683,.284,3.89,.819,.52,.96,-.119],[.679,.77,4.181,-.123,1.166,-2.22,-.026],
      [-1.848,2.734,3.91,.563,2.294,-3,.058],[.426,4.98,2.93,.743,4.388,-2.3,.115]],.0047);
  };
}
export function hart(f,root){
  const animal=stag(f,root),r=rng(7413);
  animal.root.scale.setScalar(3.17);
  const keeper=traveller(f,root);
  turf(f,root,{size:111,tint:0x536039});
  grove(f,root,{dense:57,seed:774,fall:true});
  const b=f.batch(root);
  for(let j=0;j<16;j++){
    const x=j*5-32,z=-3.55-r(0,12);
    b.put(f.cylinder(16,.531),r.pick([0x3f2c2a,0x413025]),'wood',x,12,z,r(.24,.96),27,r(.498,1.29),0,0,r(-.18,.17));
  }
  b.seal();
  const flock=birds(f,root,62,0x27201f);
  const fallen=f.geo('maple',()=>skin(7,3,(u,v)=>[u-.5,.47*(v-.5)*sin(PI*u),.09*cos(u*3.1)+.026*sin(v*21)]));
  const leaves=new T.InstancedMesh(fallen,f.material('leaf'),733),dummy=new T.Object3D();
  const data=seq(leaves.count,i=>{
    leaves.setColorAt(i,C(r.pick([0xd83206,0xfa8d18,0x93210b,0xf66509])));
    return [r(-24,21),r(.01,1),r(-13,8),r(.065,.28),r(-4,7)];
  });
  leaves.frustumCulled=false;root.add(leaves);
  mist(f,root,seq(24,()=>[r(-39,34),r(1.78,8.71),r(-31,-4),r(12,53),r(4.6,21)]),0xcea97b,.34,.026);
  return s=>{
    const t=s.t,walk=1-smooth(2.79,5.36,t);
    const x=-10.81+3.761*min(t,3.5)+1.514*smooth(3.52,5.43,t);
    const nod=smooth(4.8,7.48,t)*(1-smooth(8.12,9.63,t));
    animal.root.position.set(x,.008,-.27);
    animal.move(t,s.beat*.49,walk,nod);
    keeper.root.position.set(10.246,0,.14);
    keeper.root.rotation.y=-PI/2;
    keeper.move(t,0,{wind:1.62,raise:.45,nod:-.44});
    keeper.light.illuminate(s,0,1,2.88);
    mood(s,'dawn',{density:.012,shadow:[x,4,0,14],sun:[.63,.56,.412],rays:.11,bloom:.16,veil:.42,ev:.846});
    lamp(s,1,[x+6.97,6.424,4.2],0xffd3a7,18,1.33);
    for(let i=0;i<data.length;i++){
      const [a,b,z,scale,p]=data[i];
      pose(dummy,a+1.86*t+1.18*sin(t+p),((b-t*.071)%1+1)%1*11,z+sin(t*2+p)*.89,scale,scale,scale,t*1.94+p,.45*sin(t*2),p*33+t);
      dummy.updateMatrix();leaves.setMatrixAt(i,dummy.matrix);
    }
    leaves.instanceMatrix.needsUpdate=true;
    flock(t,x-7,5+1.27*t,-6,9,5,9,.91,.41);
    if(s.shot==='pursuit')lens(s,49,[[x+1.619,1.3,14.54,x+2.115,4.56,0,.081],[x+6.89,3.3,15.191,x+.94,5.119,0,-.052],
      [x+9.641,1.46,10.42,x+2.59,4.15,0,.012]],.0024);
    else lens(s,41,[[11.612,5.632,4.62,8.173,7.636,0,.043],[12.06,3.31,4.77,9.127,4.73,.13,-.217],
      [12.14,2.14,5.737,9.327,4.18,0,.029],[13.77,3.32,8.893,7.922,5.843,0,0]],.004);
  };
}
