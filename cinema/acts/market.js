import {T,C,V,U,PI,TAU,max,min,sqrt,abs,floor,sin,cos,mix,pow,seq,group,pose,rng,skin,reshape,curve,profile,mat,smooth,axis,lens} from '../craft.js';
import {finishMaterial,surface} from '../surface.js';
import {mood,lamp} from '../atmosphere.js';
import {mist,weather,streamer,flags,halo} from '../weather.js';
import {sign,spotlight,skyline,district,cable,handrail,aerial,house,pagoda} from '../architecture.js';
import {traveller} from '../traveller.js';
import {sea} from '../tides.js';
import {birds,chain} from '../props.js';

function lanternShape(f,close=false){
  return f.geo('market-lantern'+close,()=>skin(close?58:12,close?73:9,(u,v)=>{
    const a=u*TAU;
    const radius=(.47+.53*pow(max(0,sin(PI*v)),.46))*(1+.036*cos(v*PI*57));
    return [radius*cos(a),2.39*v-1.19,radius*sin(a)];
  },true));
}
function paperLight(f,root,b,x,y,z,r,finish='lit',colour=0xe23d12){
  b.put(lanternShape(f),colour,finish,x,y,z,r);
  for(const d of [-1,1])b.put(f.cylinder(11),0x251a17,'wood',x,y+d*r*1.232,z,r*.565,r*.25,r*.565);
  b.rod([x,y-r,z],[x,y-r*2.1,z],r*.059,0xc23509,'cloth',5);
}
export function arcade(f,root){
  const tide=sea(f,root,{y:-.11,wave:.03,ripple:.43,rain:.37,color:0x1a3238});
  const r=rng(9678),frame=f.batch(root);
  const flash=finishMaterial(f.u,'lit',C(0xffffff),{
    fragmentShader:surface.replace('// HOOK_SURFACE',`
      float lit=smoothstep(-2.,.4,vRest.z+3.65*(clockTime-39.93));
      glow*=lit*1.27;
      base*=mix(.32,1.,lit)*(.89+.11*sin(vUV.y*173.));
    `)
  });
  for(let side of [-1,1]){
    for(let j=0;j<9;j++){
      const x=side*5.83,z=7.81-j*5.43,ink=r.pick([0x544034,0x544131,0x574a3d]);
      house(frame,x,.0,z,4.7,r(5.17,8),5.24,ink);
      frame.box(side*3.16,1.61,z,.098,3.21,5.39,0x53321c,'wood');
      frame.box(side*3.05,1.76,z,.064,2.32,4.71,side===1?0xe97727:0xff4324,'ember');
      for(let k=0;k<11;k++)frame.box(side*2.961,1.76,z-2.44+k*.492,.086,2.65,.052,0x402a19,'wood');
      for(let k=0;k<4;k++)frame.box(side*2.954,.63+.667*k,z,.091,.053,5.39,0x27211e,'wood');
      const col=r.pick([0x1c4147,0x7d1413,0x672e2f,0xad331e,0x213248]);
      frame.box(side*2.617,2.954,z,1.854,.113,5.49,col,'cloth',0,0,side*.31);
      for(let k=0;k<9;k++){
        frame.box(side*1.796,2.459,z-2.39+.607*k,.029,r(.422,.623),.54,col,'cloth',r(-.096,.096),0,side*.027);
        frame.box(side*1.8,2.36,z-2.39+.607*k,.047,.041,.54,0xe8d39f,'paper');
      }
      frame.box(side*2.39,.038,z,1.85,.186,5.61,0x613724,'wet');
      for(let k=0;k<4;k++){
        const q=z-2.04+k*1.296;
        frame.rod([side*1.78,-.71,q],[side*1.78,.929,q],.061,0x2e221c,'wood');
        paperLight(f,root,frame,side*1.966,1.99,q,.162,flash);
        const box=r(.34,.69);
        frame.box(side*2.59,.14+box/2,q,.62,box,.58,0x78533d,'wood');
      }
      if(j%2){
        const letters=r.pick(['潮見通り','夜市','御燈','薬','大旅館','航路']);
        sign(f,root,letters,side*2.28,4.97,z,.89,3.71,{vertical:true,ink:'#ffe8ab',ground:j===5?'#142a39':'#711607',rotation:-side*.58,light:1.41});
      }
    }
  }
  for(let i=0;i<14;i++){
    const z=3.294-i*3.13,y=r(3.39,4.918);
    cable(f,root,[-4,y,z],[4,y+.363,z],1.087,.019);
    for(let j=-2;j<=2;j++){
      const x=1.34*j+.125;
      const height=y-.98+pow(j/2,2)*.44-.21;
      paperLight(f,root,frame,x,height,z,r(.189,.264),flash,r.pick([0xff330c,0xfc7221,0xffb953]));
    }
  }
  frame.seal();
  const skiff=boat(f,root,{hero:true});
  const single=group(root,1.028,1.64,-20.36);
  f.mesh(single,lanternShape(f,true),0xff6724,'lit',0,0,0,.341);
  for(const d of [-1,1])f.drum(single,0,d*.421,0,.187,.075,0x2c2124,'glaze');
  f.rod(single,[0,.46,0],[0,2.54,0],.013,0x211f1a);
  f.cord(single,[[0,-.41,0],[.04,-.52,0],[.093,-.59,.015]],.013,mat.red);
  const emblem=sign(f,single,'灯',0,.006,.0,1,1,{ink:'#240e08',ground:'#fa7011',trim:false,light:1.55});
  emblem.geometry=skin(33,24,(u,v)=>{
    const t=(u-.5)*1.56,k=(v-.5)*.53;
    const radius=.349-.033*k*k/.066+.009*cos((k/.815+.5)*PI*57);
    return [sin(t)*radius,k,cos(t)*radius+.009];
  });
  for(let j=0;j<23;j++){
    const p=j/22,h=.399*(2*p-1);
    f.rim(single,0,h,0,.35*(.47+.53*(max(.0,sin(PI*p)))**.46),.008,0x602510,'metal',32,PI/2);
  }
  weather(f,root,'embers',{range:10,count:197,opacity:.43,speed:.44});
  return s=>{
    const {t,u,shot}=s,z=-3.37*t+3;
    mood(s,'night',{density:.045,ev:.78,sun:[-.8,1,-.24],veil:.87,shadow:[0,1,z,5.51],bloom:.32,rays:.09});
    tide(s);
    skiff.root.position.set(0,.024,z);skiff.root.rotation.y=PI;skiff.move(t,s.beat);
    skiff.hero.light.illuminate(s,0,1,.186);
    single.rotation.z=.137*sin(t*2.71);
    lamp(s,1,[1.07,1.66,-19.9],0xff7218,1.86,.36);
    lamp(s,2,[-1.94,2.27,z-2.56],0xff5e18,5,.6);
    lamp(s,3,[.23,3.49,z-.453],0xffc279,4.9,.61);
    if(shot==='awnings')lens(s,53,[[-.11,.31,z+2.51,0,1.37,z-.63,0],
       [-.8,.91,z+3.76,.36,1.449,z-.34,.078],[.04,2.26,z+3.44,-.12,1.79,z-3.01,-.11]],.004);
    else lens(s,34,[[.23,1.34,-18.77,1.26,1.56,-20.18,-.13],
      [1.17,1.619,-19.14,.986,1.57,-20.333,.054],[1.53,1.79,-19.534,.787,1.71,-20.919,.027]],
      .026,mix(1.29,4.17,smooth(.34,.93,u)));
  };
}

export function boat(f,parent,{hero=false,sail=false,cloth=0xbe3527}={}){
  const g=group(parent);
  const hull=f.geo('ark',()=>skin(36,24,(u,v)=>{
    const k=sqrt(max(0,sin(u*PI))),a=(v-.5)*PI;
    const h=.19*abs(2*u-1)**4;
    return [.697*sin(a)*k,.32-.637*cos(a)*k+h,5.482*(u-.5)];
  }));
  f.mesh(g,hull,0x473125,'wood');
  const b=f.batch(g);
  for(let i=0;i<26;i++){
    const u=(i+.5)/26,k=sqrt(max(.004,sin(PI*u)));
    b.box(0,.247+.16*abs(2*u-1)**6,5.31*(u-.5),1.28*k,.043,.177,0x604536,'wood');
  }
  for(const d of [-1,1]){
    const pts=seq(22,i=>{const u=i/21;return [d*.693*sqrt(max(0,sin(PI*u))),.341+.19*abs(2*u-1)**4,(u-.5)*5.482];});
    f.cord(g,pts,.048,0x724732,'wood',6,27);
    b.box(d*.653,.234,0,.048,.19,2,0x1e1512,'wood');
  }
  const oars=[];
  for(const d of [-1,1]){
    const o=group(g,.489*d,.442,.02);
    f.rod(o,[-.451*d,0,0],[1.326*d,0,.018],.036,0x956b44,'wood');
    f.block(o,1.499*d,0,.019,.673,.172,.043,0x522514,'wood',true);
    oars.push({o,d});
  }
  b.rod([0,.304,2.046],[0,1.691,2.046],.026,mat.brass);
  b.rod([0,1.689,2.046],[0,1.702,2.366],.033,0x66432a);
  paperLight(f,g,b,0,1.453,2.357,.141,'lit',0xff7c2a);
  b.seal();
  const foam=f.geo('wake',()=>skin(37,6,(u,v)=>[.34+.372*sin(PI*u)+1.09*u*u+.29*v,.0,2.32-u*7.46]));
  if(!f.tools.has('wake')){
    const trail=new T.ShaderMaterial({
      uniforms:f.u,transparent:true,depthWrite:false,side:T.DoubleSide,
      vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 v;uniform sampler2D grit;uniform float clockTime;
      void main(){float n=texture2D(grit,vec2(v.x*2.73-clockTime*.45,v.y*.35)).r;
        gl_FragColor=vec4(.76,.91,.91,sin(v.y*3.14159)*sin(v.x*3.14159)*smoothstep(.18,.75,n)*.83);
      }`
    });
    trail.forceSinglePass=true;f.tools.set('wake',trail);
  }
  for(const d of [-1,1])f.mesh(g,foam,0xffffff,f.tools.get('wake'),0,.109,0,d,1,1);
  const actor=hero?traveller(f,g):null;
  if(actor)actor.root.position.set(0,.279,-.724);
  if(sail){
    f.rod(g,[0,0,-.642],[0,4.679,-.642],.043,0x453529);
    const clothShape=f.geo('boat-sail',()=>skin(12,14,(u,v)=>[(u-.5)*(2.-v*1.52),1.017+v*3.567,-.615+.56*sin(v*PI)+u*.541]));
    f.mesh(g,clothShape,cloth,'cloth');
    cable(f,g,[0,4.3,-.64],[0,.54,2.48],.18,.014);
  }
  function move(t,beat){
    g.rotation.z=.064*sin(t*1.533+.63);
    g.rotation.x=.04*sin(t*1.69);
    if(actor)actor.move(t,0,{raise:.367,wind:.624});
    for(const {o,d} of oars){
      o.rotation.y=d*.568*sin(beat*PI);
      o.rotation.z=d*(-.199-.191*cos(beat*PI));
    }
  }
  return {root:g,move,hero:actor};
}
export function flotilla(f,root){
  const water=sea(f,root,{wave:.076,color:0x145764,ripple:.85,speed:.86});
  const r=rng(227);
  const fleet=seq(31,i=>{
    const d=i%2?1:-1,lead=i===0;
    const ship=boat(f,root,{hero:lead,sail:!lead&&i%4!==0,cloth:r.pick([0x841516,0xe29f3f,0x134a4f,0xe1c9ab])});
    return {...ship,x:lead?0:d*(3.91+floor(i/8)*5.63),z:lead?0:18-i%8*7+r(-2.4,2.4),phase:r(0,6)};
  });
  const harbour=f.batch(root);
  for(let i=0;i<48;i++){
    const a=i*TAU/48,R=r(35,48),x=R*cos(a),z=R*sin(a);
    house(harbour,x,0,z,5.4,r(2.96,10),5.11);
    if(i%8===0)pagoda(f,root,x,2,z,.74);
  }
  harbour.seal();
  skyline(f,root,{z:-84,h:32,rows:1,light:.39,w:246});
  mist(f,root,seq(16,()=>[r(-48,47),r(.1,.76),r(-33,0),r(11,31),r(1.6,3.31)]),0x9ca686,.46);
  return s=>{
    const z=-3.16+s.t*1.672;
    mood(s,'jade',{density:.019,ev:.94,shadow:[0,1,z,9.56],sun:[-.52,.22,-1],bloom:.21});
    water(s);
    for(const [i,p] of fleet.entries()){
      const shift=i?.181*p.x*sin(s.t*.274):0;
      p.root.position.set(p.x+shift,.074*sin(s.t*1.32+p.phase),p.z+z);
      p.root.rotation.y=-.027*shift;
      p.move(s.t+p.phase*.092,s.beat+.13*p.phase);
    }
    fleet[0].hero.light.illuminate(s,0,1,.22);
    lamp(s,1,[0,1.37,z+2.38],0xff7733,.91,.14);
    if(s.shot==='oars')lens(s,39,[[2.824,.211,z+1.981,1.102,.221,z+.042,.06],
      [2.443,.526,z-.645,.34,.48,z+.31,-.04],[3.282,1.26,z-2.14,.091,1.13,z+.25,0]],.008);
    else lens(s,49,[[6,6,z+8.7,-3,1.78,z-1.25,.074],[5,16,z+6.1,.1,0,z-.9,-.54],
      [1.217,34,z-6.71,0,0,z-3,-1.41]],.0004);
  };
}

export function spire(f,root){
  const b=f.batch(root),r=rng(734);
  const tide=sea(f,root,{y:-26,wave:.231,color:0x0c5562});
  skyline(f,root,{z:-103,h:47,y:-30,w:412,count:45,rows:1});
  skyline(f,root,{z:82,h:39,y:-30,w:412,count:31,rows:1});
  const track=(i,radius)=>[radius*sin(.146*i),i*.199,radius*cos(.146*i)];
  f.drum(root,0,-6.2,0,2.36,42,0x654b3b,'rust',65,.85);
  f.drum(root,0,15.25,0,2.78,.63,0x433322,'metal',49);
  for(let i=-7;i<5;i++)b.ring(0,i*3.11,0,2.289,.041,mat.rust,'metal',52,PI/2);
  for(let i=-130;i<75;i++){
    b.box(...track(i,3.023),.49,.074,1.72,i%5?0x513f34:0x825432,'paint',0,.146*i,0);
    if(i%2===0) {
      const a=track(i,3.884),up=a.slice();up[1]+=1.078;
      const to=track(i+2,3.884);to[1]+=1.078;
      b.rod(a,up,.036,mat.iron);
      b.rod(up,to,.031,mat.iron);
      if(i%6===0)b.dot(...up,.079,0xff701b,'neon');
    }
  }
  for(let j=0;j<22;j++){
    const x=r(-59,51),z=r(-69,65),h=r(8,56);
    if(abs(x)+abs(z)<21)continue;
    b.put(f.cylinder(18,.67),0x564e46,'stone',x,-27+h*.5,z,2.46,h,2.46);
    b.ring(x,h-26.67,z,1.79,.085,0x64523a,'metal',34,PI/2);
    if(h>19){
      cable(f,root,[0,12.5,0],[x,h-26.7,z],6.31,.048);
      b.dot(x,h-26.4,z,.146,mat.amber,'neon');
    }
  }
  b.seal();
  const keeper=traveller(f,root);
  const gulls=birds(f,root,69,0xeee7cb);
  mist(f,root,seq(28,()=>[r(-58,48),r(-19,-4),r(-38,42),r(14,42),r(4,11)]),0x829da8,.46);
  return s=>{
    const j=s.t*1.68,a=.146*j;
    const p=track(j,3.083);
    keeper.root.position.set(...p);keeper.root.rotation.y=PI/2+a;
    keeper.move(s.t,s.beat*.5,{stride:.83,wind:1.29,lean:.24,nod:-.169,raise:.19});
    keeper.light.illuminate(s,0,1,.34);
    gulls(s.t,0,1,0,9,5.3,12,.91,.42);
    mood(s,'salt',{density:.014,ev:.912,shadow:[...p,6.34],sun:[-.241,.281,.624],rays:.11});
    tide(s);
    const point=(angle,y,r,tx,dy,roll)=>[r*sin(angle+a),p[1]+y,r*cos(angle+a),p[0]+tx,p[1]+dy,p[2],roll];
    lens(s,46,[point(.763,1.84,5.1,0,1.19,-.116),point(.291,3.63,7.31,0,.68,.33),
      point(-.396,8.83,6.28,-.49,-.78,.91),point(-1.42,12.46,4.21,-1,-4,1.81)],.0031);
  };
}
export function beacons(f,root){
  const b=f.batch(root),r=rng(6796);
  const lamps=[];
  for(let i=0;i<21;i++){
    const x=-5.71+3.42*i,z=-3-.87*i-4.3*sin(i*.46),h=sin(i*.57)*2;
    const stand=group(root,x,h,z);
    b.put(f.cylinder(12),mat.iron,'paint',x,h-5.86,z,.077,11.73,.077);
    b.box(x,h-.45,z,.34,.72,.19,0x4c4342,'paint');
    const lever=group(stand,0,0,.11);
    f.block(lever,.794,0,0,2.1,.36,.082,0xc92e0b,'paint');
    f.block(lever,1.43,.016,.048,.31,.319,.013,0xf4e9bb,'paint');
    f.drum(lever,0,0,.086,.17,.19,mat.iron,'metal',18).rotation.x=PI/2;
    f.drum(stand,0,-.58,.165,.269,.17,0x1b2226,'metal').rotation.x=PI/2;
    const light=spotlight(f,stand,0,-.58,.251,.188,0xff7129);
    const bulb=stand.children.at(-2);
    lamps.push({stand,lever,light,bulb});
    if(i<20)cable(f,root,[x,h-.82,z],[x+3.42,sin((i+1)*.57)*2-.82,-3-.87*(i+1)-4.3*sin((i+1)*.46)],.417,.019);
  }
  b.seal();
  f.block(root,21,-8.361,0,410,1.07,410,0x334351,'wet');
  mist(f,root,seq(16,()=>[r(-23,65),r(-7.47,-5.03),r(-51,-4),r(9,30),r(4,7)]),0xcc9065,.53,.081);
  skyline(f,root,{w:340,count:48,h:22,z:-65,y:-9,light:.367,rows:1});
  weather(f,root,'dust',{range:17});
  return s=>{
    mood(s,'dusk',{ev:.767,density:.024,sun:[-.624,.033,-1],veil:.61,rays:.077,bloom:.46});
    lamps.forEach(({lever,light,bulb},i)=>{
      const k=smooth(-.19,.032,s.t-i*.197);
      lever.rotation.z=-1.23+k*(1.23+.13*s.kick);
      light.visible=bulb.visible=k>.5;
      light.material.uniforms.intensity.value=.23+.12*s.hit;
    });
    lens(s,31,[[-5.42,-.126,1.39,-4.46,-.15,-3.13,0],[2.32,1.081,-.08,4.61,1.37,-8,.018],
      [8.7,2.891,-.697,18,.36,-11.34,.153],[16.3,5,-6.51,33,-.41,-13,.286]],.011);
  };
}
export function gates(f,root){
  const water=sea(f,root,{color:0x1f3c4b,wave:.286,speed:1.32});
  const lock=f.batch(root),doors=[],r=rng(541);
  for(const d of [-1,1]){
    const tower=group(root,12*d,-1,0);
    const wall=group(tower);
    const b=f.batch(wall);
    b.box(-5.94*d,12,-.03,11.86,34,1.16,0x855238,'rust');
    for(let i=0;i<10;i++){
      const y=i*2.66;
      b.box(-5.93*d,y,.68,11.807,.238,.471,0x38393a,'iron');
      for(let j=1;j<=11;j++)b.dot(-j*d,y,.953,.106,mat.brass);
      b.rod([d*-11.79,y,.67],[d*-.26,y+2.71,.67],.132,mat.rust);
    }
    for(let j=0;j<4;j++)b.box((-11.69+j*3.739)*d,12,.688,.318,34,.363,0x323637,'paint');
    b.box(-11.86*d,12,.894,.098,28,.12,0xffa13b,'lit');
    b.seal();doors.push({wall,d});
    lock.box(d*20.5,9,0,17.04,45,8.71,0x515054,'stone');
    lock.box(d*18.74,30,0,14,7.21,6.53,0x393535,'metal');
    aerial(lock,d*16,31.46,.615,9.657,r);
    for(let k=0;k<6;k++)lock.box(d*(12.8+k*2.094),9.55,4.7,.62,43.12,.812,0x302b2d,'paint');
    for(let k=0;k<9;k++)lock.box(d*11.892,k*3.46,1.46,.491,1.37,1.97,mat.rust,'paint');
    for(let j=0;j<5;j++)lock.box(d*12.79,j*6+1,4.41,1.47,1.109,.258,0xff8122,'neon');
    sign(f,root,d===1?'水門':'第七',d*17.061,15,5.16,3.84,10.44,{vertical:true,light:.45,ground:'#7d2417'});
  }
  lock.seal();
  const ship=boat(f,root,{hero:true});
  const foam=mist(f,root,seq(28,()=>[r(-11,11),r(.1,2.1),r(-4,2),r(3,11),r(1.6,6.1)]),0xa4bdbe,.46,.37);
  weather(f,root,'rain',{wind:-7.76,range:21,opacity:.19});
  return s=>{
    const z=19.2-2.57*s.t;
    const open=smooth(.02,5.6,s.t);
    mood(s,'storm',{sun:[.09,.41,-1],density:.02,ev:.88,shadow:[.1,2,z,14],rays:.31,cloud:.86,bloom:.211});
    doors.forEach(({d,wall})=>{wall.rotation.y=-1.256*open*d;});
    foam.material.uniforms.opacity.value=.08+.43*open;
    ship.root.position.set(0,.12,z);ship.root.rotation.y=PI;
    ship.move(s.t,s.beat);
    ship.hero.light.illuminate(s,0,1,.283);
    water(s);
    if(s.shot==='part')lens(s,59,[[.71,.621,z+5,0,4.86,-1,.036],[-2.061,2.51,z+5.3,0,6.42,-1,0],
      [-3.31,2.074,z+2.36,0,3.74,-2,-.096]],.0016);
    else lens(s,61,[[.16,1.97,z-.74,0,1.28,-3,0],[-.71,1.424,-1.014,0,.079,-4.11,.29],
      [.33,.12,-6,0,-.284,-6.48,.92]],.001);
  };
}
