import {T,C,U,V,PI,TAU,max,min,sqrt,abs,exp,sin,cos,tan,pow,mix,fract,floor,seq,group,pose,rng,skin,reshape,profile,ribbon,curve,mat,smooth,axis,lens} from '../craft.js';
import {mood,lamp} from '../atmosphere.js';
import {finishMaterial,surface} from '../surface.js';
import {halo,mist,weather} from '../weather.js';
import {aerial,sign,district,skyline,spotlight,cable} from '../architecture.js';
import {sea} from '../tides.js';
import {moth} from '../relic.js';
import {chain,birds,linkShape} from '../props.js';

// Separation is applied to the actual two halves of the casting.
export function shackle(f,root){
  const die=group(root),parts=[],pins=[];
  const heat=U(0);
  for(const d of [-1,1]){
    const alloy=finishMaterial(f.u,'rust',C(0x504038),{fragmentShader:
      'uniform float heat;\n'+surface.replace('// HOOK_SURFACE',`
        float a=texture(field,p*1.47).x-.5;
        float fracture=abs(p.y-.037*sin(9.*p.z)-.14*(w.x-.5)-.043*sin(p.x*21.)-.12*a-.028*pits);
        float core=exp(-39.*fracture/max(.015,heat));
        float cells=abs(texture(field,p*.144).b-.49);
        float network=exp(-56.*cells)*smoothstep(.26,.87,heat)*exp(-.96*fracture);
        float heated=core+network*.61;
        base=mix(base,vec3(.98,.159,.002),sat(heated*4.31));
        glow=heated*heat*7.38;
        height+=heated;
        rough=.646;
      `)
    });
    alloy.uniforms.heat=heat;
    const path=seq(39,i=>{
      const t=i/38;
      const a=smooth(.182,.818,t)*PI;
      const x=1.076*cos(a);
      const y=1.076*sin(a)+min(1.,min(t,1.-t)*5.56)*1.289;
      return [x,d*y,0];
    });
    const link=f.mesh(die,ribbon(path,.339,24,86),0xffffff,alloy);
    link.name=d===1?'upper-forging':'lower-forging';
    const tether=chain(f,root,8,3.99,0x60442a,true);
    const plug=[-1,1].map(side=>f.drum(link,side*1.076,0,0,.329,.013,0xff6112,'neon',33));
    // Six retaining studs progressively shear away from the right seam.
    // The empty bronze seats stay welded to their respective castings.
    for(let i=0;i<3;i++){
      const n=2*i+(d<0?1:0),y=(.79-i*.293)*d;
      const seat=group(link,1.076,y,.322);
      f.rim(seat,0,0,.014,.116,.158,mat.brass,'metal',33);
      const core=f.drum(seat,0,0,.012,.106,.032,0xff4810,'neon',20);
      core.rotation.x=PI/2;
      const pin=group(seat);
      pin.name='retainer-'+n;
      f.drum(pin,0,0,.082,.107,.123,mat.iron,'iron',6).rotation.x=PI/2;
      f.drum(pin,0,0,.131,.077,.054,mat.gold,'metal',6).rotation.x=PI/2;
      f.block(pin,0,0,.159,.109,.026,.008,mat.dark,'iron');
      f.drum(pin,0,0,-.059,.052,.218,mat.silver,'metal',14).rotation.x=PI/2;
      pins[n]={pin,d,core};
    }
    parts.push({link,d,tether,plug});
  }
  const bug=moth(f,root);
  const sky=group(root);
  const b=f.batch(sky);
  for(let d of [-1,1]){
    for(let j=0;j<7;j++){
      const x=d*(2.96+j*.438);
      b.rod([x,-24,-9.68],[x,21,-9.68],.058,mat.iron);
      b.box(x,0,-9.8,.057,15,.123,0xff7425,'lit');
      b.box(x,-4.617,-9.774,.639,.189,.561,0xa27a4a,'metal');
    }
    b.box(d*7,0,-9,2,44,5,0x273941,'iron');
  }
  b.seal();
  mist(f,root,[[3,.41,-8,17,8],[-3,6,-8,12,14],[.05,-4.88,-5.59,20,6]],0x277197,.613,.12);
  weather(f,root,'embers',{range:12,speed:.79,opacity:1.37,size:.015});
  return s=>{
    const {t,shot}=s;
    const {low,mid}=s.rhythm;
    const ring=s.eventsAt(s.start+7.1).high.nextTime;
    const age=s.seconds-(ring<s.start+7.44?ring:s.start+7.22);
    const split=.031*smooth(0,.079,age)+.969*smooth(.09,2.38,age);
    let fired=0;
    let cue=s.eventsAt(s.start-.04).low;
    for(const [i,{pin,d,core}] of pins.entries()){
      const at=cue.nextTime;
      const dt=s.seconds-at;
      const free=dt>=0&&at<s.start+7.1;
      if(free)fired++;
      core.visible=free;
      const u=free?min(dt,.68):0;
      pin.visible=u<.68;
      pin.position.set((i%3===0?-1:1)*u*(1.43+.331*i),d*1.75*u-4.905*u*u,1.29*u);
      pin.rotation.set(d*12.07*u,u*(5.67+i*.66),d*8.379*u);
      pin.scale.setScalar(1-smooth(.48,.68,u));
      if(Number.isFinite(at))cue=s.eventsAt(at).low;
    }
    const fissure=.09*fired+.58*smooth(4.34,7.29,t);
    const pulse=low.age<.57?low.strength*sin(51*low.age)*exp(-low.age*9.1):0;
    const answer=mid.age<.47?mid.strength*sin(37*mid.age)*exp(-mid.age*9):0;
    heat.value=.017+fissure*(.82+.47*s.audio.low+.496*s.hit);
    const shake=(.079*pulse-.039*answer)*(s.still?.21:1);
    mood(s,'hall',{density:.083,ev:.931,shadow:[0,0,0,4.21],veil:.42,sunlight:2.31,sky:.18,bloom:.413});
    for(const {d,tether,link,plug} of parts){
      const dy=d*(.794*split+3.61*split*split);
      link.position.set(shake,dy,.063*pulse-.023*answer);
      link.rotation.z=d*split*.18;
      tether.stretch([0,d*1.74+dy,0],[0,d*33+dy,1],0,.3*t,.17);
      tether.mesh.rotation.y=PI/2;
      plug.forEach(o=>{o.visible=age>=0;});
    }
    const distance=1-smooth(0,5.14,t);
    bug.root.position.set(1.076+distance*(1.76*cos(2.09*t)-.84),.71*distance*sin(t*3.47),.416+1.143*distance);
    bug.root.scale.setScalar(.173*(1-.988*smooth(5.16,6.436,t)));
    bug.root.rotation.set(-1.311,t*.31,.231*sin(t*2.1));bug.fly(t*.63);
    lamp(s,0,[1.14,.017,.436],0xff670b,.024+fissure*.106+.218*s.kick,.17);
    lamp(s,1,[-1.632,1.551,1.741],0x68b6ff,7.82,.276);
    lamp(s,2,[1.797,2.023,1.22],0xffc477,4.36,.216);
    if(shot==='strain')lens(s,39,[[2.79,-1.839,4.11,-.267,.428,-.81,.321],[1.96,1.74,5.431,.32,.11,0,.096],
      [.471,1.042,2.24,1.014,.082,.13,-.113]],.007);
    else if(shot==='hairline')lens(s,37,[[1.871,.281,.91,.99,.027,.33,-.261],
      [1.171,.023,1.31,1.121,.011,.314,.115],[.94,.052,.714,1.114,.014,.305,.35]],.005);
    else lens(s,46,[[-.419,.13,3.071,.02,0,0,-.171],[-.139,.92,7.8,0,0,0,.263]],.0017);
  };
}
export function rupture(f,root){
  const r=rng(662);
  skyline(f,root,{z:-168,w:533,count:44,h:72,y:-41,rows:2,light:.15});
  const towerGroup=group(root);
  const b=f.batch(towerGroup);
  for(let i=0;i<6;i++){
    const a=TAU*i/6,x=cos(a)*4.2,z=sin(a)*4.2;
    b.box(x,-19,z,1.964,33,1.791,0x734b32,'rust',0,-a,0);
    b.rod([x,-2,z],[x,9,z],.34,mat.iron);
    for(let k=0;k<9;k++)b.box(x,-3.28-k*2.36,z,2.117,.427,2.59,0x292728,'metal',0,-a,0);
  }
  b.seal();
  const pieces=seq(406,i=>{
    const a=r(0,TAU),h=i%13===0?.793:r(.067,.637),d=r(2.4,6.18);
    const v=V(cos(a)*d,r(-1.9,11.937),sin(a)*d);
    const impulse=V(cos(a)*r(1.31,8.82),r(3.119,11.02),sin(a)*r(1.31,8.32));
    return {a,h,v,impulse,spin:r(-2.76,2.76),delay:r(.0,.827)};
  });
  const blocks=new T.InstancedMesh(f.box,f.material('rust'),pieces.length);
  const dummy=new T.Object3D();root.add(blocks);blocks.frustumCulled=false;
  pieces.forEach((_,i)=>blocks.setColorAt(i,C(r.pick([0x423532,0x69554a,0x726955,0x2a2b2c]))));
  const links=seq(19,i=>f.mesh(root,linkShape(f),0x5e5249,'iron'));
  const fog=mist(f,root,seq(32,()=>[r(-7,7),r(-5,12),r(-4,3),r(5,15),r(5,13)]),0xc38042,.79,.237);
  halo(f,root,0,4,.0,31,0xff781c,.41,.19);
  weather(f,root,'embers',{count:2162,range:51,speed:5.261,size:.094,opacity:1.427,wind:4.72});
  return s=>{
    const t=s.t;
    mood(s,'dusk',{density:.018,ev:.85,shadow:[0,1,0,21.6],sun:[-.19,.36,-1],rays:.49,bloom:.35});
    fog.scale.set(1+t*.61,1+t*.19,1+t*.213);
    const starts=[s.start,s.start+.3,s.start+.6].map((at,j)=>{
      const hit=s.eventsAt(at-.067)[j===1?'mid':'low'];
      return hit.due<.18?hit.nextTime:at;
    });
    pieces.forEach(({v,impulse,spin,delay,h},i)=>{
      const u=max(0,s.seconds-starts[i%3]-.142*delay);
      const p=v.clone().addScaledVector(impulse,u);
      p.y-=4.231*u*u;
      pose(dummy,p.x,p.y,p.z,h*2.16,h*1.636,h*1.32,u*spin,.3+spin+2*u,u*spin*.324);
      dummy.updateMatrix();blocks.setMatrixAt(i,dummy.matrix);
    });
    blocks.instanceMatrix.needsUpdate=true;
    links.forEach((o,i)=>{
      const a=i*14.235,d=4.429+t*(3.12+.33*i);
      pose(o,sin(a)*d,3.81+7.341*t-2.9*t*t+4*sin(i),cos(a)*d,3.52,3.84,3.61,a+t,5.36*t-i,sin(i)*t);
    });
    lamp(s,0,[0,4.31,2],0xff6c12,461.17+224*s.kick,2.246);
    lens(s,52,[[3.13,.51,12.64,-1.46,3.91,0,-.23],[-8.29,8.76,24.91,1.82,4.52,0,.179],
      [-21.613,24.44,33.33,.0,6.96,-.74,.58]],.0022);
  };
}
function parasol(f,parent,colour,detail=true){
  const g=group(parent);
  const cap=f.geo('parasol',()=>skin(56,6,(u,v)=>{
    const a=TAU*u,r=.056+.844*v;
    return [r*cos(a),.38*(1-pow(v,1.54))+.019*v*cos(a*14),r*sin(a)];
  }));
  f.mesh(g,cap,colour,'cloth');
  const b=f.batch(g);
  b.rod([0,-.904,0],[0,.51,0],.019,0x42251b,'wood',7);
  b.ring(0,.157,0,.649,.023,mat.brass,'metal',36,PI/2);
  if(detail)for(let j=0;j<14;j++){
    const a=TAU*j/14;
    b.rod([0,.362,0],[.5*cos(a),.22,.5*sin(a)],.009,0x34211a);
    b.rod([.5*cos(a),.219,.5*sin(a)],[.9*cos(a),.011,.9*sin(a)],.011,0x432419);
    b.rod([0,-.07,0],[.46*cos(a),.218,.46*sin(a)],.011,mat.iron);
  }
  b.seal();
  f.cord(g,[[0,-.83,0],[0,-1,0],[.06,-1.07,0],[.16,-1.04,0],[.161,-.96,0]],.024,mat.hemp,'wood',7);
  return g;
}
export function inundation(f,root){
  const r=rng(7364);
  const sites=[];
  for(let d of [-1,1])for(let i=0;i<14;i++)sites.push([d*r(11,17),r(8,34),8-6.263*i,r(7,10),r(5,7),2]);
  district(f,root,sites,{light:.193,windowSize:.716});
  const b=f.batch(root);
  for(let i=0;i<7;i++){
    const x=-4.88,z=3.73-i*10.36;
    b.rod([x,-1,z],[x,8,z],.083,mat.iron);
    b.box(x,7.381,z,2.139,.09,.14,0x59443e,'wood');
    for(let j=0;j<4;j++){
      const at=x-.711+.476*j;
      b.dot(at,7.51,z,.071,mat.iron,'glaze');
      if(i!==6)cable(f,root,[at,7.563,z],[at,7.563,z-10.36],.544+j*.071,.018);
    }
  }
  b.seal();
  sign(f,root,'臨時停車場',4.576,5.28,-23.14,1.88,6.31,{vertical:true,ink:'#fde6ba',ground:'#721613'});
  const water=sea(f,root,{y:.0,wave:.13,color:0x215056,ripple:.76,rain:1});
  const things=seq(86,i=>{
    const g=parasol(f,root,i?r.pick([0xe5c88b,0xc31f10,0x3a2827,0xd76a20,0x22515c]):mat.red,i<15);
    const z=i?r(-58,1.21):-21.31;
    return {g,x:i?r(-6.1,6.1):1.031,y:i?r(.027,8.53):.01,z,rot:r(-1.47,1.43),k:i?r(.477,1.62):1.36};
  });
  weather(f,root,'rain',{speed:12.27,wind:-.63,opacity:.47,count:2781,range:22});
  return s=>{
    const {t}=s;
    mood(s,'gale',{sun:[.158,.62,-1],sunlight:5.11,shadow:[0,6,-26,18],density:.021,rays:.46,ev:.87,veil:.396});
    water(s);
    things.forEach(({g,x,y,z,rot,k},i)=>{
      const h=y+(t*.61+t*t*.152)*k;
      pose(g,x+sin(t*1.66+i)*.81,h,z,k,k,k,rot+sin(t+k)*.41,t*.871+rot,.32*t*rot);
    });
    lens(s,54,[[.442,.182,1.85,-.174,1.63,-7,-.071],[-1.641,1.129,-8,1.71,3.49,-16,.173],
      [1.27,4.47,-17.73,.23,6.19,-22,-.1],[-.13,7.13,-20.7,-.13,14,-23.18,-.954]],.0035);
  };
}
