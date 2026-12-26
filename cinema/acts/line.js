import {T,mat,V,U,C,PI,TAU,sin,cos,mix,smooth,group,pose,rng,seq,profile,axis,skin,lens} from '../craft.js';
import {mood,lamp} from '../atmosphere.js';
import {halo,weather,mist} from '../weather.js';
import {traveller} from '../traveller.js';
import {cable,highrise,district,skyline,sign,handrail,spotlight,aerial} from '../architecture.js';
import {sea} from '../tides.js';
import {railtrack,birds} from '../props.js';
const wine=0x8e1511,black=0x211d1e,milk=0xd9be8f;
export function train(f,parent,cars=3){
  const root=group(parent),b=f.batch(root),r=rng(9356);
  for(let i=0;i<cars;i++){
    const z=-i*12.79-6.06;
    b.put(f.soft,wine,'paint',0,1.98,z,2.84,3.11,12.12);
    b.put(f.soft,0x292d33,'metal',0,3.54,z,2.811,.27,12.16);
    b.box(0,1.17,z,2.91,.26,11.87,milk,'paint');
    b.box(0,1.91,z,2.91,.042,11.91,mat.brass,'metal');
    b.box(0,2.48,z,2.91,1.18,11.93,milk,'paint');
    b.box(0,3.28,z,2.91,.078,11.98,0xf9ba72,'lit');
    b.box(0,.588,z,2.33,.42,12.54,0x151b22,'metal');
    if(i)b.box(0,1.87,z+6.38,2.197,2.618,.927,0x212329,'iron');
    for(let k=0;k<6;k++){
      b.box(0,3.726,z-4.8+k*1.97,.82,.192,.474,mat.iron,'metal');
      for(const d of [-1,1])b.box(.533*d,3.745,z-4.8+k*1.97,.089,.13,.379,mat.silver,'metal');
    }
    for(const d of [-1,1]){
      for(let k=0;k<12;k++){
        const at=z-5.378+k*.979,door=k===1||k===2||k===9||k===10;
        if(door)b.box(1.467*d,1.833,at,.064,2.456,.971,wine,'paint');
        b.box(1.513*d,2.48,at,.04,1.01,.89,0x242029,'iron');
        b.box(1.544*d,2.48,at,.033,.909,.79,r.pick([0xff802c,0xffbd79,0xfca13f]),'lit');
        b.box(1.566*d,2.734,at,.024,.036,.814,mat.dark,'metal');
        if(r()>.24) {
          const h=r(.17,.46);
          b.dot(1.584*d,2.073+h,at+.09,.134,black,'cloth',1.17);
          b.box(1.586*d,2.04+h*.39,at+.09,.039,h*.92,.361,0x322325,'cloth');
        }
        if(k%3===0)b.box(1.597*d,1.43,at,.027,.074,.199,mat.cream,'paint');
      }
      for(let j=0;j<2;j++){
        for(let k=0;k<2;k++){
          const dz=z+(j*2-1)*4.29+(k*2-1)*.57;
          b.put(f.cylinder(20),mat.dark,'metal',1.17*d,.442,dz,.408,.18,.408,0,0,PI/2);
          b.put(f.cylinder(14),mat.rust,'metal',1.29*d,.442,dz,.186,.18,.186,0,0,PI/2);
        }
      }
      for(const e of [-1,1]){
        const a=[d*.66,3.73,z+2],mid=[d*.63,4.407,z+3.16*e+2],top=[d*.44,5.21,z+2];
        b.rod(a,mid,.043,mat.iron);b.rod(mid,top,.041,mat.iron);
      }
    }
    b.box(0,5.23,z+2,1.922,.084,.203,mat.iron,'metal');
  }
  b.put(f.soft,wine,'paint',0,1.79,-.136,2.95,2.83,.38);
  b.box(0,2.357,.073,2.77,1.64,.113,milk,'paint');
  for(const d of [-1,1]){
    b.box(.69*d,2.298,.162,1.236,1.136,.059,0x181e29,'metal');
    b.box(.69*d,2.298,.197,1.172,1.01,.044,0x274254,'glaze');
    b.rod([d*.149,1.821,.239],[d*.919,2.319,.239],.019,mat.dark);
    b.rod([d*.716,1.908,.244],[d*.746,2.663,.244],.028,mat.dark);
    b.put(f.cylinder(26),0x141710,'iron',d*.986,1.268,.128,.271,.127,.271,PI/2);
    b.ring(d*.986,1.268,.216,.216,.16,mat.brass);
    spotlight(f,root,.986*d,1.267,.26,.19,0xffe19e);
    b.box(d*1.38,2.11,.126,.052,1.736,.096,mat.brass,'metal');
    b.box(d*.95,.69,.18,.382,.126,.076,mat.iron,'paint');
  }
  b.box(0,.421,.07,3.073,.211,.384,black,'metal');
  b.box(0,.61,.364,.287,.428,.877,mat.iron,'rust');
  b.seal();
  sign(f,root,'水没線',0,3.126,.176,1.568,.411,{ground:'#21160e',ink:'#ffcb73',light:4});
  sign(f,root,'０７',0,1.226,.201,.697,.316,{ink:'#efe3c4',ground:'#6a1007',light:.48});
  return root;
}
export function tram(f,root){
  const car=train(f,root);
  const tide=sea(f,root,{y:-8.41,color:0x113941,wave:.14,rain:.7});
  const r=rng(723);
  railtrack(f,root,{length:198,z:0});
  const truss=f.batch(root);
  for(let i=-4;i<=4;i++){
    const z=-1+19*i;
    for(const d of [-1,1]) {
      truss.box(d*2.62,3.008,z,.164,7.46,.227,mat.iron,'rust');
      truss.rod([d*2.62,4.74,z],[d*.83,6.48,z],.072,mat.rust);
    }
    truss.box(0,6.53,z,5.68,.279,.244,mat.iron,'paint');
    truss.rod([0,6.62,z],[0,5.25,z],.057,mat.iron);
    if(i<4) {
      for(const d of [-1,1])cable(f,root,[2.62*d,6.216,z],[2.62*d,6.216,z+19],.786,.029);
      truss.rod([0,5.3,z],[0,5.3,z+19],.026,mat.iron);
    }
  }
  truss.seal();
  const neighbourhood=[];
  for(const d of [-1,1])for(let j=0;j<2;j++)for(let i=0;i<21;i++){
    const x=(d>0?42:14)+j*13+r(-4,6);
    const h=r(7,48);
    neighbourhood.push([d*x,h,-146+i*11,r(7,16),r(7,14),j?0:2]);
  }
  district(f,root,neighbourhood,{floor:-12,light:.39});
  for(let i=0;i<5;i++){
    sign(f,root,['灯','海','旅館','水','市場'][i],-5.59,6+i,16-i*18,2.7,7.1,
      {vertical:true,rotation:PI/2+.66,ink:i%2?'#8adeee':'#ff6218',light:3.8});
  }
  mist(f,root,seq(24,()=>[r(-16,20),r(-7,3),r(-54,51),r(9,21),r(2,7)]),0x448da0,.29);
  weather(f,root,'rain',{range:19,wind:5.6,opacity:.34});
  return s=>{
    const {u,t,shot,kick}=s,z=-17.8+8.72*(shot==='headlights'?3.6*u:t+1.2);
    car.position.set(.023*sin(t*7.9),.008+.028*kick,z);
    car.rotation.z=.017*sin(t*4.11)+.014*s.rhythm.mid.hit*(s.still?.14:1);
    tide(s);
    mood(s,'night',{sun:[-.61,.47,-.67],density:.036,shadow:[0,1,z-7,12.63],ev:1.08,veil:.58,bloom:.38,rays:.21});
    for(let i=0;i<2;i++)lamp(s,i,[i?1:-1,1.22,z+.67],0xffda85,7+5.21*kick,.21);
    lamp(s,2,[1.71,4.19,z-3],0x7fc8ff,12,.63);
    s.fx.light=[0,1.34,z+.42];s.fx.contrast=1.086;
    if(shot==='headlights')lens(s,42,[[.57,.14,1.45,.032,1.321,-16.31,-.03],
      [2.16,.416,4.55,.078,1.716,-2.14,-.042],[5.39,2.29,6.41,.054,2.16,11.3,.079]],.003);
    else lens(s,44,[[9.61,3.17,z+5.8,0,1.81,z-4,.026],
      [24,17.24,z-3,0,1,z-8,-.19],[10,23,z-19,0,-.15,z-15,-.94]],.0006);
  };
}
export function carriage(f,root){
  const b=f.batch(root),r=rng(801);
  b.box(0,-.075,0,3.53,.15,16,0x57412a,'wet');
  b.box(0,2.59,0,3.43,.14,16,0xb5946b,'paint');
  for(let j=-2;j<=2;j++)b.box(j*.51,-.007,0,.019,.014,16,mat.brass,'metal');
  const loops=[];
  for(const d of [-1,1]){
    b.box(1.638*d,.523,0,.18,1.07,16,0x664535,'wood');
    b.box(1.638*d,2.316,0,.18,.41,16,0x674326,'paint');
    b.box(.71*d,2.343,0,.037,.037,16,mat.silver,'metal');
    b.box(.421*d,2.439,0,.151,.048,15,0xffbc6d,'neon');
    b.box(1.328*d,.39,0,.62,.14,16,0x15463e,'cloth');
    b.put(f.soft,0x193b34,'cloth',1.487*d,.712,0,.16,.66,16,.0,0,-.031*d);
    for(let j=0;j<12;j++){
      const z=-7.27+j*1.316;
      b.box(1.656*d,1.54,z,.189,1.47,.19,0x814d2b,'wood');
      b.rod([1.065*d,.47,z],[1.065*d,2.33,z],.024,0xb4966b,'metal');
      b.box(1.593*d,1.758,z+.71,.036,.044,1.417,mat.brass,'metal');
      const joint=group(root,.71*d,2.343,z+.41);
      f.block(joint,0,-.12,0,.05,.24,.013,0x582f19,'leather');
      f.rim(joint,0,-.309,0,.09,.134,0xefdfaf,'bone',26);
      loops.push(joint);
      if(!j||j===11)continue;
      b.put(f.quad,0x28323a,'glass',d*1.637,1.554,z+.66,1.313,1.207,1,0,PI/2,0);
    }
    for(let j=0;j<14;j++)b.box(d*1.535,.86,-7.53+1.08*j,.068,.044,.817,mat.brass,'metal');
  }
  b.box(0,1.26,-7.98,3.38,2.6,.19,0x473228,'wood');
  b.box(0,1.326,-7.81,1.31,2.42,.11,0x382820,'paint');
  b.box(0,1.586,-7.74,.91,.814,.06,0x637789,'lit');
  for(let i=0;i<15;i++)b.box(0,2.51,-7+i,3.33,.086,.083,0x452316,'wood');
  b.seal();
  sign(f,root,'終点　灯台前',0,2.24,-7.747,1.08,.25);
  const town=group(root),blocks=[];
  for(const d of [-1,1])for(let i=0;i<28;i++)blocks.push([d*r(6,16),r(3,14),-70+i*3.87,r(4,6),r(3,4),0]);
  district(f,town,blocks,{light:.48,windowSize:.62});
  const passenger=traveller(f,root,{ceramic:false});
  const glass=traveller(f,root,{tint:0x81201c,ceramic:false,scarf:false});
  const drops=f.batch(root);
  for(let i=0;i<213;i++)drops.dot(1.605,r(1.12,2.087),r(-3,-.08),r(.002,.006),0xdce8ec,'glass',r(1.,3.7));
  drops.seal();
  weather(f,root,'dust',{range:7,opacity:.23});
  return s=>{
    const {shot,t,u}=s;
    mood(s,'night',{density:.039,ev:.948,shadow:[0,1.3,-2,3.95],bloom:.217,veil:.24,rays:0});
    town.position.z=7.3*t;
    const roll=.065*sin(t*2.37);
    loops.forEach((p,i)=>{
      const {low,mid}=s.eventsAt(s.seconds-i*.017);
      const swing=e=>e.age<1.2?e.strength*sin(9.47*e.age)*Math.exp(-2.86*e.age)*(s.still?.21:1):0;
      p.rotation.x=.13*sin(t*4.31+i*.28)+.58*swing(low);
      p.rotation.z=roll*2.1-.34*swing(mid);
    });
    for(const actor of [passenger,glass]){
      const reflected=actor===glass;
      actor.root.position.set(reflected?2.75:.49,.01,-1.551);
      actor.root.rotation.y=(reflected?-1:1)*(1.421+.083*sin(t*1.58));
      actor.move(t,0,{wind:.21,raise:.29,look:.19,nod:roll,glow:reflected?.06:1});
    }
    passenger.light.illuminate(s,0,1,.51);
    for(let i=0;i<3;i++)lamp(s,i+1,[.1,2.28,2.39-i*4.1],0xffce84,1.15+.29*s.audio.voice,.51);
    if(shot==='straps'){
      lens(s,47,[[.512,2.171,4.1,.701,1.982,.04,-.14],
        [.16,1.56,2.95,-.12,1.472,-1.39,.21],[-.12,.873,1.635,.521,1.34,-2.29,-.07]],.022,mix(.92,4.62,smooth(.15,.79,u)));
    }else{
      lamp(s,3,[2.26,1.56,-.94],0xff8432,1.61,.21);
      // Track on the window side of the vertical handrail. The reflection
      // remains readable throughout the sway of the carriage.
      lens(s,42,[[.041,1.488,-.809,1.42,1.39,-1.714,-.072],
        [.49,1.52,-.631,2.37,1.4,-1.64,0],[.884,1.421,-.764,2.61,1.373,-1.55,.039]],.011,1.13+1.08*u);
    }
  };
}
