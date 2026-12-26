import {T,C,U,V,PI,TAU,sin,cos,mix,smooth,group,seq,skin,profile,rng,mat,pose} from './craft.js';
import {halo} from './weather.js';
import {lamp} from './atmosphere.js';
import {surface,finishMaterial} from './surface.js';

// The insect is built around a ribbed abdomen. The transparent gold veins and
// their wings are separate objects, hinged at the thorax.
export function moth(f,parent,luminous=true) {
  const root=group(parent);
  const enamel=luminous?'lit':'glaze';
  f.orb(root,0,0,.095,.056,0x5c2d0d,'metal',1.1,2.1);
  f.orb(root,0,.011,.195,.052,0xe7ae4e,enamel);
  for(let i=0;i<10;i++)f.orb(root,0,0,.04-i*.033,.04-i*.0023,i%2?0x713712:0xf2bb5a,enamel,1,1.38);
  const wings=[];
  for(const d of [-1,1]){
    f.cord(root,[[.024*d,0,.192],[.084*d,.049,.277],[.141*d,.097,.283],[.15*d,.104,.267]],.0037,0xe3b661,'metal');
    for(const upper of [true,false]){
      const g=group(root,.018*d,0,upper?.053:.011);
      const fn=(u,v)=>{
        const a=(upper?-.08:-1.28)+v*(upper?.982:1.41);
        const l=upper?.71+.27*sin(v*PI*.79)+.024*sin(14*v):.43+.203*sin(v*PI)-.056*cos(6*v);
        const r=l*(.45+.56*Math.pow(Math.max(0,sin(v*PI)),.33)+.018*cos(v*39));
        const y=.06*sin(PI*u)+.015*cos(v*54)*u;
        return [d*u*r*cos(a),y,(upper?.129:-.046)+u*r*sin(a)];
      };
      f.mesh(g,skin(27,37,fn),upper?0xffb32a:0xf77e12,enamel);
      const vein=f.batch(g);
      for(let i=0;i<=11;i++){
        let v=i/11;
        for(let j=0;j<6;j++){
          vein.rod(fn(j/6,v),fn((j+1)/6,v),.0048-j*.00052,0x6a3516,'metal',5);
        }
      }
      for(const u of [.71,.946,1]){
        const n=42;
        for(let i=0;i<n;i++)vein.rod(fn(u,i/n),fn(u,(i+1)/n),.006,u===1?mat.cream:0x9a4411,u===1?'neon':'paint',5);
      }
      for(let i=1;i<14;i++)vein.dot(...fn(.88,i/14),.014,0xffde6c,'neon');
      vein.seal();wings.push({g,d,upper});
    }
  }
  return {root,fly(t,open=1){
    for(const {g,d,upper} of wings){
      g.rotation.z=(.37+.82*sin(t*14+(upper?0:-.66)))*d*open+d*(1-open)*1.3;
      g.rotation.y=d*(upper?.01:-.102+.093*cos(t*14));
    }
  }};
}
// A pressure lantern. The origin is its foot. The handle reaches y=.488 m.
export function lantern(f,parent,{detail=true,inhabitant=false,drops=false}={}){
  const root=group(parent),lampBody=group(root),handle=group(root);
  const bronze=0xb78041,black=0x29201c,bright=0xe3b96d,red=0x8f200b;
  const base=f.geo('lamp-foot',()=>profile([[.001,.004],[.086,.004],[.091,.009],[.091,.016],[.085,.02],
    [.083,.031],[.075,.042],[.057,.049],[.05,.057],[.071,.063],[.073,.072],[.067,.077],[.001,.077]],64));
  f.mesh(lampBody,base,bronze,'metal');
  const dome=f.geo('lamp-top',()=>profile([[.068,.226],[.086,.231],[.087,.239],[.071,.243],[.069,.257],
    [.043,.272],[.034,.278],[.037,.302],[.051,.31],[.048,.319],[.032,.327],[.001,.329]],64));
  const roof=group(lampBody);
  f.mesh(roof,dome,bronze,'metal');
  const glass=f.geo('lamp-glass',()=>profile([[.054,.071],[.063,.077],[.073,.098],[.075,.125],[.073,.149],
    [.061,.19],[.058,.218],[.061,.233]],64));
  const glassMesh=f.mesh(lampBody,glass,0x876d4b,'glass');
  glassMesh.renderOrder=20;
  const ties=f.batch(lampBody);
  for(const [y,r,k,c] of [[.007,.089,.032,black],[.018,.087,.03,bright],[.049,.052,.062,black],
    [.059,.067,.036,bright],[.073,.072,.037,red],[.228,.076,.042,black],[.235,.087,.021,bright],
    [.242,.07,.037,red],[.279,.036,.038,black],[.302,.039,.045,bright],[.32,.045,.052,black]])
      ties.ring(0,y,0,r,k,c,'metal',44,PI/2);
  for(const d of [-1,1]) {
    f.cord(lampBody,[[.057*d,.03,0],[.096*d,.039,0],[.105*d,.106,0],[.104*d,.208,0],
       [.097*d,.246,0],[.067*d,.262,0],[.033*d,.277,0]],.0095,bronze,'metal',12,32);
    f.drum(lampBody,.101*d,.227,0,.014,.03,black,'metal',24).rotation.z=PI/2;
    f.drum(lampBody,.118*d,.227,0,.009,.006,bright,'metal',6).rotation.z=PI/2;
    for(const j of [-1,1]) {
      f.cord(lampBody,[[.069*d,.063,0],[.066*d,.098,j*.048],[.045*d,.15,j*.062],
        [.054*d,.199,j*.041],[.076*d,.232,0]],.00108,black,'metal',6,19);
    }
  }
  for(let i=0;i<28;i++){
    const a=TAU*i/28;
    ties.box(.037*sin(a),.291,.037*cos(a),.0042,.017,.003,black,'paint',0,a,0);
    ties.dot(.074*sin(a),.068,.074*cos(a),.0017,bright);
  }
  if(detail) {
    const dial=group(lampBody,.043,.035,.052,.7);
    f.drum(dial,0,0,.009,.015,.018,black,'metal').rotation.x=PI/2;
    f.drum(dial,0,0,.019,.012,.002,0xe5bf84,'bone').rotation.x=PI/2;
    f.rim(dial,0,0,.021,.013,.12,bright);
    f.block(dial,.002,.002,.021,.0019,.012,.001,red,'paint').rotation.z=-.68;
    for(let i=0;i<14;i++){
      const a=TAU*i/14;
      f.block(dial,.009*cos(a),.009*sin(a),.021,.003,.0007,.0008,black,'paint').rotation.z=a;
    }
    const valve=group(lampBody,-.044,.044,.056,-.59);
    f.drum(valve,0,0,.014,.0075,.026,bright,'metal').rotation.x=PI/2;
    f.rim(valve,0,0,.031,.021,.119,red,'paint');
    for(let i=0;i<3;i++)f.block(valve,0,0,.031,.044,.003,.004,bronze,'metal').rotation.z=i*PI/3;
    f.orb(valve,0,0,.031,.0065,black);
  }
  if(drops){
    const r=rng(937);
    for(let i=0;i<117;i++){
      const a=r(-1.56,1.56),y=r(.081,.223),k=r(.00024,.0016);
      const radius=.0745-.015*smooth(.135,.2,y)-.012*smooth(.106,.077,y);
      ties.dot(radius*sin(a),y,radius*cos(a),k,0xb6b4a6,'glass',r(1.26,2.4),.85);
    }
  }
  ties.seal();
  handle.position.y=.226;
  f.cord(handle,[[.115,0,0],[.119,.083,0],[.097,.191,0],[.051,.248,0],[0,.259,0],
    [-.051,.248,0],[-.097,.191,0],[-.119,.083,0],[-.115,0,0]],.0026,bright,'metal',8,44);
  f.drum(handle,0,.26,0,.007,.076,black,'wood',16).rotation.z=PI/2;
  f.drum(lampBody,0,.081,0,.026,.027,black,'metal');
  f.drum(lampBody,0,.095,0,.028,.009,bright);
  const flame=f.geo('taper',()=>skin(20,16,(u,v)=>{
    const r=Math.pow(Math.max(0,sin(PI*v)),.48)*(1.3-v);
    return [r*sin(u*TAU)+v**3*.37,v*2-1,r*cos(u*TAU)];
  }));
  const wick=f.mesh(root,flame,0xff7914,'fire',0,.108,0,.0096);
  const light=halo(f,root,0,.139,0,.45,0xff8119,.35,.07);
  const critter=inhabitant?moth(f,root):null;
  if(critter){critter.root.scale.setScalar(.041);critter.root.rotation.x=-1.09;}
  function burn(t,intensity=1){
    const k=intensity*(.93+.061*sin(t*18)+.049*cos(t*31.2));
    wick.scale.set(.011*k,.024*k,.01*k);
    wick.position.y=.098+.024*k;wick.rotation.z=.16*sin(11*t);
    light.material.uniforms.intensity.value=.23*k;
    if(critter){
      critter.root.position.set(.013*sin(t*4.2),.159+.014*sin(t*2.5),.019*cos(t*3.1));
      critter.root.rotation.y=.29*sin(t*2);
      critter.fly(t*.69,.24+.59*smooth(0,1,k));
    }
  }
  function illuminate(s,channel=0,scale=1,power=.065) {
    lamp(s,channel,light,0xff8726,power*scale*scale,.052*scale);
  }
  return {root,handle,lampBody,roof,glassMesh,light,critter,wick,burn,illuminate};
}
