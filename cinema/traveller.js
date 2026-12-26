import {T,C,V,U,PI,TAU,max,min,sin,cos,abs,pow,sqrt,mix,ease,smooth,sat,group,pose,skin,reshape,profile,curve,axis,seq,mat} from './craft.js';
import {lantern} from './relic.js';
import {streamer} from './weather.js';
import {finishMaterial,surface} from './surface.js';

export function glove(f,parent,sign=1,open=false) {
  const g=group(parent),hide=0x311e1b;
  f.orb(g,0,0,0,.049,hide,'leather',1.18,.81);
  for(let j=0;j<4;j++){
    const h=group(g,0,-.006,.013-(j-1)*.022);
    h.rotation.y=.057*j;
    const l=.029+.008*sin(j);
    const a=V(-sign*.019,-l,.0),b=open?V(-sign*.013,-l*2.32,.008*(1-j)):V(sign*.021,-l-.025,0);
    if(open){
      h.position.set((j-1.5)*.022,-.028,.0);
      h.rotation.z=(j-1.5)*.159;
      a.set(0,-.047,.012);
      b.set(.003,-.057-l*.944,-.006);
    }
    f.rod(h,V(open?0:-sign*.037,.007,0),a,.0116,hide,'leather');
    f.rod(h,a,b,.0119,hide,'leather');f.orb(h,...a.toArray(),.012,hide,'leather');
    f.orb(h,...b.toArray(),.011,hide,'leather');
  }
  f.orb(g,sign*.036,-.011,.029,.018,hide,'leather',1.94,.95).rotation.x=.38;
  if(open) {
    g.scale.setScalar(1.19);
    f.rod(g,[.034,.023,.006],[.079,-.038,.018],.012,hide,'leather');
    f.orb(g,.074,-.041,.018,.015,hide,'leather');
  }
  f.drum(g,0,.047,0,.049,.035,0x502d1e,'leather');
  f.drum(g,0,.058,0,.051,.009,mat.brass);
  return g;
}

const cloakSurface=surface.replace('// HOOK_SURFACE',`
  float hem=1.-smoothstep(.0,.006,abs(vUV.y-.046));
  hem+=1.-smoothstep(.0,.0023,abs(vUV.y-.069));
  float braid=sin(vUV.x*212.);
  hem+=(1.-smoothstep(.001,.006,abs(vUV.y-.102-.013*braid)))*.74;
  float line=1.-smoothstep(.002,.007,abs(vUV.x-.5));
  base=mix(base,vec3(.59,.251,.069),sat(hem+line*.66));
  metal+=sat(hem)*.48;
  base*=.71+.29*smoothstep(.08,.19,vUV.y);
  float canvas=texture2D(grit,vUV*vec2(11.7,6.8)).b-.5;
  float seam=1.-smoothstep(.0005,.0038,abs(vUV.x-.5));
  height+=.047*canvas+.46*seam;
  base*=1.+.34*canvas;
  rough-=.095*max(0.,canvas+.18);
`);
function cloak(f,parent,tint){
  const n=68,m=22;
  const cloth=skin(n,m,(u,v)=>[u,v,0]);
  const custom=finishMaterial(f.u,'cloth',C(tint),{fragmentShader:cloakSurface});
  const garment=f.mesh(parent,cloth,0xffffff,custom);
  const pattern=seq(n+1,i=>{
    const a=(i/n-.5)*TAU;
    return {a,c:cos(a),d:sin(a),fold:.055*sin(15*a)+.021*sin(23*a)};
  });
  const rows=seq(m+1,j=>{
    const v=j/m;
    return curve([[.385,.32,.025],[.346,.282,.02],[.283,.229,.022],
      [.202,.178,.016],[.215,.151,.025],[.284,.176,.021],[.118,.125,.0]],v);
  });
  // A cross section of the coat must enclose both moving legs. Project
  // the articulated bones onto each panel's radial normal in torso space.
  // A smooth support function prevents popping as a knee crosses the fabric.
  function support(a,b,y,d,c,r){
    const dy=a.y-b.y;
    const q=a.x*d+a.z*c;
    const dp=q-(b.x*d+b.z*c);
    // A tilted leg intersects a horizontal slice in an ellipse. Find its
    // farthest contact by sweeping a sphere between the two bone endpoints.
    const peak=y+r*dp/Math.sqrt(dy*dy+dp*dp+1e-12);
    const k=sat((a.y-peak)/max(.0001,dy));
    const offset=a.y-k*dy-y;
    if(abs(offset)>r)return -1;
    return q-k*dp+sqrt(max(0,r*r-offset*offset));
  }
  function clearance(leg,y,d,c){
    return max(support(leg.hip,leg.knee,y,d,c,.115),support(leg.knee,leg.ankle,y,d,c,.108));
  }
  function wind(t,step,force,walk,legs){
    reshape(cloth,n,m,(u,v,i,j)=>{
      const {a,c,d,fold}=pattern[i], [w,h]=rows[j];
      const loose=pow(1-v,2.6);
      const wave=sin(t*3.4+v*7.1+2.2*d);
      const billow=(1-c)*.5*loose;
      const broad=1+fold*1.41+.154*loose*sin(a*8+wave)+.018*sin(t*1.9+17*v);
      const x=w*d*broad+loose*(.101*wave+.052*cos(t*2))*force;
      const z=h*c*broad-(.25+force*.42+.09*wave)*billow+.194*walk*step*d*loose;
      const y=-.698+v*1.289+(.048*wave+.058*sin(7*a+t*2.42)+.089*force)*billow+.015*sin(11*a)*loose;
      if(!legs||y>.094)return [x,y,z];
      const extent=max(clearance(legs[0],y,d,c),clearance(legs[1],y,d,c));
      const gap=extent-(x*d+z*c);
      const push=.5*(gap+sqrt(gap*gap+.00047))*(1-smooth(.032,.094,y));
      return [x+push*d,y,z+push*c];
    });
  }
  wind(0,0,1,0);
  return wind;
}
function face(f,parent,tint,ceramic) {
  const head=group(parent,0,.667,.029);
  const geom=f.geo('pilgrimHood',()=>skin(54,34,(u,v)=>{
    const a=(u-.5)*TAU, c=cos(a),d=sin(a);
    const w=mix(.146,.174,smooth(.32,.0,v))+.004*cos(13*a+v*4);
    const k=sqrt(max(.00001,1-pow(smooth(.49,1,v),1.62)));
    const peak=smooth(.74,.98,v);
    return [w*k*d,-.173+.407*v+.048*c*(1-v),.164*c*k-.03+.091*c*smooth(.45,.7,v)-peak*.061];
  }));
  f.mesh(head,geom,tint,'cloth');
  f.orb(head,0,.014,.104,.11,0x0d0d10,'cloth',1.39,.76);
  const oval=f.geo('hood-seam',()=>skin(62,7,(u,v)=>{
    const a=u*TAU,r=v*TAU;
    return [(.114+.012*cos(r))*sin(a),.011+(.166+.014*cos(r))*cos(a),.144+.057*cos(a)+.012*sin(r)];
  }));
  f.mesh(head,oval,tint,'cloth');
  if(ceramic){
    const mask=f.geo('pilgrim-mask',()=>skin(40,30,(u,v)=>{
      const a=(u-.5)*PI,y=v*2-1;
      const w=sqrt(max(.0,1-y*y))*(.089+.013*y);
      const x=w*sin(a);
      const nose=expThin(x,y);
      return [x,.013+y*.124,.142+.052*cos(a)*(1-.44*y*y)+nose+.012*y];
    }));
    function expThin(x,y){return Math.exp(-(x*x*3610+y*y*17))*.022;}
    f.mesh(head,mask,0xf3e6c6,'bone');
    for(const d of [-1,1]){
      f.orb(head,d*.039,.038,.19,.023,0x140f13,'leather',.12,.21).rotation.z=.23*d;
      f.orb(head,d*.061,.011,.184,.006,tint,'glaze',1.8,.94);
    }
  }
  f.mesh(head, f.geo('cowl',()=>profile([[.19,-.168],[.19,-.142],[.14,-.125],[.174,-.112],[.122,-.1]],42)),
    0x621816,'cloth');
  return head;
}
// The heel, welt and vamp share a last. The ankle is the origin so the
// sole touches the floor at exactly the height used by the walking rig.
function walkingBoot(f,parent,d){
  const boot=group(parent);
  const outline=(a,width,halfLength,forward)=>{
    const z=cos(a),x=sin(a);
    const across=Math.sign(x)*pow(abs(x),.79);
    const toe=Math.sign(z)*pow(abs(z),.87);
    return [across*width*(.93+.075*z+.05*cos(3*a)),forward+halfLength*toe];
  };
  const upper=f.geo('boot-vamp',()=>skin(40,28,(u,v)=>{
    const a=u*TAU;
    const [w,y,length,z]=curve([
      [.072,-.083,.151,.054],[.074,-.059,.15,.055],[.072,-.033,.146,.054],
      [.068,-.012,.133,.039],[.064,.004,.105,.021],[.064,.026,.076,.001],
      [.068,.046,.072,-.007],[.069,.068,.073,-.006],[.074,.084,.076,-.006]
    ],v);
    const fold=.0037*sin(v*47+sin(3*a))*smooth(.2,.71,v);
    const [x,p]=outline(a,w+fold,length+fold,z);
    return [x,y,p];
  }));
  const sole=f.geo('boot-sole',()=>skin(40,9,(u,v)=>{
    const q=.935+.066*smooth(0,.3,v)*(1-smooth(.71,1,v));
    const [x,z]=outline(u*TAU,.076*q,.154*q,.055);
    const arch=.011*max(0,1-abs(z-.015)*24);
    return [x,-.104+.031*v+arch*(1-v)+.014*smooth(.135,.21,z),z];
  }));
  f.mesh(boot,upper,0x38221b,'leather');
  f.mesh(boot,sole,0x171619,'paint');
  const edge=f.geo('boot-welt',()=>skin(44,7,(u,v)=>{
    const [x,z]=outline(u*TAU,.074+.003*cos(TAU*v),.152+.003*cos(TAU*v),.055);
    return [x,-.073+.004*sin(TAU*v)+.009*smooth(.135,.21,z),z];
  }));
  f.mesh(boot,edge,0x97613a,'leather');
  const soleFace=f.geo('boot-tread',()=>skin(40,2,(u,v)=>{
    const [x,z]=outline(u*TAU,.072*v,.15*v,.055);
    return [x,-.102+.013*smooth(.135,.21,z),z];
  }));
  f.mesh(boot,soleFace,0x161216,'leather');
  f.drum(boot,0,.048,-.006,.073,.026,0x563420,'leather',30,1.015);
  f.block(boot,d*.073,.05,-.005,.008,.032,.041,mat.brass,'metal');
  f.block(boot,d*.079,.05,-.005,.004,.018,.03,0x37201c,'leather');
  f.cord(boot,[[-.008,.027,-.072],[0,.08,-.084],[0,.108,-.074],[0,.089,-.063]],.007,0x47261a,'leather',5,12);
  return boot;
}

function paddedSleeve(f,parent,tint,cuff){
  const geo=f.geo(cuff?'sleeve-lower':'sleeve-upper',()=>skin(32,26,(u,v)=>{
    const a=u*TAU;
    const twist=2.73*sin(a+.62)+1.55*cos(a*3+.24);
    const loose=.23+.77*(cuff?smooth(.35,1,v):1-smooth(0,.63,v));
    const crease=.073*sin(31*v+twist)+.052*cos(43*v+2.07*twist)+.04*sin(5*a+v*3.5);
    const radius=(cuff?1.+.32*v:1.02+.112*v)+loose*crease+.068*sin(v*PI);
    return [sin(a)*radius,v-.5,cos(a)*radius];
  }));
  return f.mesh(parent,geo,tint,'cloth');
}


function joint(a,b,length,d=1){
  const mid=a.clone().lerp(b,.5);
  const axis=V().subVectors(a,b).normalize();
  const forward=V(0,0,d);
  const off=forward.clone().addScaledVector(axis,-axis.dot(forward)).normalize();
  return mid.addScaledVector(off,sqrt(max(.0012,length*length-.25*a.distanceToSquared(b))));
}
// Local +Z is forward. Two-link legs keep the planted boot fixed during the
// stance half of a step, even if the viewer jumps directly to the next shot.
export function traveller(f,parent,{tint=0xc4160c,carry=true,ceramic=false,scarf=true}={}){
  const root=group(parent),body=group(root),head=face(f,body,tint,ceramic);
  const cape=cloak(f,body,tint),skinTint=0x372624;
  const fast=f.batch(body);
  const leather=0x482319;
  for(const d of [-1,1]){
    f.cord(body,[[.121*d,.529,-.09],[.163*d,.418,-.164],[.119*d,.293,-.2],[.167*d,.114,-.168]],.019,leather,'leather');
  }
  const pouch=group(body,-.074,.213,-.194);
  f.block(pouch,0,0,0,.244,.187,.103,0x5e321c,'leather',true);
  f.block(pouch,0,.036,-.051,.252,.119,.031,0x643620,'leather',true);
  f.block(pouch,0,-.009,-.071,.04,.113,.018,0x411f17,'leather');
  f.block(pouch,0,-.026,-.081,.062,.035,.008,mat.brass,'metal');
  for(const d of [-1,1]){
    f.block(pouch,d*.089,-.011,-.079,.013,.157,.012,0x452411,'leather');
    f.orb(pouch,d*.089,-.046,-.09,.008,mat.brass);
  }
  const rivets=f.batch(pouch);
  for(const d of [-1,1]){
    for(let j=0;j<4;j++)rivets.dot(.093*d,-.044+j*.035,-.089,.0037,0xc68939);
    rivets.dot(.109*d,.069,-.071,.0063,0xdfa759);
    f.cord(pouch,[[.115*d,-.069,-.047],[.127*d,.023,-.043],[.119*d,.082,-.033]],.0035,0x9f6035,'leather');
  }
  for(let j=0;j<19;j++)rivets.box((j-9)*.0119,-.013,-.0675,.0066,.0019,.0016,0xca9a65,'cloth');
  rivets.box(0,-.026,-.088,.049,.024,.008,0x46241a,'leather');
  rivets.box(0,-.023,-.093,.007,.024,.004,mat.brass,'metal');
  rivets.seal();
  for(let i=0;i<5;i++)fast.dot(.006,.436-i*.081,.174-i*.002,.012,mat.brass);
  fast.ring(0,.097,.0,.221,.114,0x362019,'leather',36,PI/2);
  fast.box(0,.101,.199,.086,.053,.019,mat.brass,'metal');
  fast.box(0,.101,.211,.064,.032,.008,0x372a21,'leather');
  fast.put(f.soft,0x503326,'leather',-.216,.038,.071,.143,.154,.095,.14,-.22,-.12);
  fast.put(f.soft,0x8c5642,'leather',-.227,.073,.11,.145,.072,.035,.14,-.22,-.12);
  for(const d of [-1,1]){
    fast.rod([.071*d,.52,.076],[.135*d,.07,.154],.011,0x63382a,'leather');
    fast.rod([.1*d,.51,.079],[.03*d,.361,.186],.0034,mat.brass,'metal',5);
  }
  fast.dot(0,.357,.186,.031,mat.brass);
  fast.dot(0,.357,.207,.021,0x3b818c,'glaze');fast.seal();
  const sash=scarf?streamer(f,body,.04,.572,-.106,1.44,.139,tint,.7,.222):null;
  if(sash)sash.flag.rotation.y=PI/2;
  const limbs=[-1,1].map(d=>{
    const boot=walkingBoot(f,root,d);
    const gloveGroup=glove(f,root,d,!carry&&d===1);
    const limb=(colour,kind,n=16,taper=.88)=>f.mesh(root,f.cylinder(n,taper),colour,kind);
    return {d,boot,hand:gloveGroup,thigh:limb(0x20242c,'cloth'),shin:limb(skinTint,'leather',16,1.222),
      knee:f.orb(root,0,0,0,.076,skinTint,'leather'),shoulder:f.orb(root,0,0,0,.09,tint,'cloth'),
      sleeve:paddedSleeve(f,root,tint,false),elbow:f.orb(root,0,0,0,.091,tint,'cloth'),
      cuff:paddedSleeve(f,root,tint,true),strap:limb(0x4a2919,'leather',18,1.)};
  });
  const light=carry?lantern(f,root,{detail:false}):null;
  const toBody=new T.Matrix4();
  const bones=limbs.map(()=>({hip:V(),knee:V(),ankle:V()}));
  function move(t,phase=0,{stride=0,wind=.6,lean=0,raise=.11,look=0,nod=.0,reach=null,arms=0,glow=1}={}){
    const a=phase*TAU,step=cos(a);
    const hip=.928+.045*stride*sin(a)**2+.007*cos(t*2.72);
    body.position.set(.038*sin(a)*stride,hip,.008);
    body.rotation.set(lean+.088*stride,.14*step*stride,-.053*sin(a)*stride);
    head.rotation.set(nod+.044*cos(t*1.47),look-.12*stride*step,.026*cos(t*1.76));
    body.updateMatrix();
    toBody.copy(body.matrix).invert();
    sash?.blow(t,wind);
    for(const leg of limbs){
      const d=leg.d,stance=((phase+(d<0?.5:0))%1+1)%1, swing=(stance-.5)*2;
      const lift=stance<.5?0:sin(PI*swing);
      const h=V(.116*d,hip,0);
      const ankle=V(.124*d,.104+lift*.195*stride,(stance<.5?.323-1.292*stance:(swing-.5)*.646-.08*sin(TAU*swing))*stride);
      const knee=joint(h,ankle,.423+.029*abs(stride));
      const bone=bones[d<0?0:1];
      bone.hip.copy(h).applyMatrix4(toBody);
      bone.knee.copy(knee).applyMatrix4(toBody);
      bone.ankle.copy(ankle).applyMatrix4(toBody);
      axis(leg.thigh,h,knee,.084);axis(leg.shin,ankle,knee,.066);leg.knee.position.copy(knee);
      leg.boot.position.copy(ankle);leg.boot.rotation.set(lift*(.51-.76*swing)*stride,.094*d,0);
      const shoulder=V(.233*d+body.position.x,hip+.457,.02+lean*.34-.032*d*stride*step);
      const signal=light&&d===1;
      let wrist=signal?V(.414,hip-.052+raise,.322-.136*stride*step):
        V(d*(.319+.29*arms),hip-.082+abs(step)*.037*stride+arms*.41,.049-.39*d*step*stride);
      if(reach&&d===1)wrist=V(...reach);
      const elbow=joint(shoulder,wrist,.337,-1);
      elbow.x+=.041*d;
      leg.hand.position.copy(wrist);
      leg.shoulder.position.copy(shoulder);
      leg.elbow.position.copy(elbow);
      axis(leg.sleeve,elbow,shoulder,.086);
      const sleeveEnd=wrist.clone().lerp(elbow,.212);
      axis(leg.cuff,sleeveEnd,elbow,.067);
      axis(leg.strap,wrist,wrist.clone().lerp(elbow,.255),.064);
      if(signal){
        const roll=.136*step*stride+.035*sin(t*1.8);
        light.root.rotation.set(roll,.166*sin(t),.021*cos(t));
        light.root.position.copy(wrist).sub(V(0,.489,0).applyEuler(light.root.rotation));
        light.burn(t,glow);
      }
    }
    cape(t,step,wind,stride,bones);
  }
  move(0);
  return {root,head,body,limbs,light,move};
}
