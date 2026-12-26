/* The moving city falls into a twelve-sided mirror. The last drum pattern
   leaves a single walker and the opening transmission collapsing to a dot. */
'use strict';
const Finale = (() => {
  const { TAU, PI, cos, sin, min, max, floor, pow, abs, fract, smooth, mix, clamp,
    random, layer, BLACK: K, PAPER: W, RED: R, at, box, circle, oval, arc,
    line, poly, cross, ticks, radial, bezier, aperture }=Ink;
  const { field, rays, cached, compass, orbit, lettering }=Stage;
  let mirror;
  function bloom(s) {
    const {g,w,h,cx,cy,t,u,beat,kick,down,still,p:[paper,ink,red,mist,mid,gold]}=s;
    const n=12, a=TAU/n;
    const extent=1300, height=753;
    mirror ??= layer(extent,height,null,Ink.compact ? .39 : .78);
    const q=mirror.getContext('2d');
    q.clearRect(0,0,extent,height); q.save(); q.beginPath(); q.moveTo(0,0);q.lineTo(extent,0);q.lineTo(extent,height);
    q.closePath();q.clip();box(q,0,0,extent,height,paper);
    const shift=still?12:122*cos(t*.74);
    for(const k of [-1,1]) {
      const px=673+k*389+shift;
      at(q,px,214+76*sin(.86*t),1,1,t*.087*k);
      rays(q,33,63,1173,.29,.05*t,mist);
      circle(q,0,0,214,red);
      compass(q,223,t*.24,ink,paper,gold);
      Machinery.wheel(q,0,0,182,32,t*.38,mid,paper,gold,true);
      q.restore();
    }
    at(q,614+shift*.43,134+119*sin(.75*t),1,1,-t*.24);
    const spires=Machinery.worldPlate(ink,paper,red,mid);
    q.drawImage(spires,-518,-518,1036,1036);
    circle(q,0,0,170,red);
    Watcher.draw(q,0,0,273,sin(t)*.52,.16,0,1.24);
    q.restore();
    const p=279+sin(.76*t)*89;
    const rX=773+p*.34,rY=361+94*cos(t*.8);
    if (Ink.compact) {
      const carp=cached('glass-fish',648,286,q=>Tide.fish(q,330,125,562,2.74,0,1,3));
      at(q,rX,rY,1,1,-.56+.08*sin(t));q.drawImage(carp,-324,-143,648,286);q.restore();
    } else Tide.fish(q,rX,rY,574,t,-.56,1,3);
    orbit(q,590,.67,.55,t,ink,12);
    q.restore();
    const zoom=still?1.13:max(1.02,.97+.18*sin(t*.6)+.16*down,Math.hypot(cx,cy)/1271);
    at(g,cx,cy,zoom,zoom,-t*.094);
    for(let j=0;j<n;j++){
      const even=j%2===0;
      at(g,0,0,1,even?1:-1,(even?j:j+1)*a);
      g.drawImage(mirror,0,-.75,extent,height+1.5);
      line(g,0,0,extent,0,1.6,gold);
      g.restore();
    }
    const r=129+38*cos(t*.76)+19*down;
    circle(g,0,0,r,red);
    compass(g,r,t*.63,ink,paper,gold);
    Watcher.draw(g,0,0,1.67*r,.47*cos(t*2.7),0,0,1.04+kick*.46);
    g.restore();
    field(s,gold,126,.89,1.7);
  }
  function recede(s) {
    const {g,w,h,cx,cy,t,u,beat,kick,down,still,p:[paper,ink,red,mist,mid,gold]}=s;
    const grow=still?1:pow(smooth(.56,1,u),3);
    const zoom=still?.92:.72+u*.32+6.67*grow+.044*kick;
    const a=still?0:.54*sin(t*.61)+.93*u;
    at(g,cx,cy,zoom,zoom,a);
    const skyline=Machinery.worldPlate(ink,paper,red,mid);
    rays(g,75,180,3900,.146,t*.079,mist);
    for(let j=0;j<3;j++){
      const k=fract(t*.217+j/3), z=.79+k*k*1.94;
      g.save();g.globalAlpha=sin(k*PI)*.89;
      at(g,0,0,z,z,(j%2?1:-1)*k*.53);
      g.drawImage(skyline,-728,-728,1456,1456);
      g.restore();g.restore();
    }
    circle(g,0,0,339,red);
    compass(g,341,t*.37,ink,paper,red);
    if (grow<.28) {
      for(let i=0;i<18;i++){
        const a=TAU*i/18-t*.414;
        at(g,411*cos(a),411*sin(a),1,1,a);
        City.horn(g,0,0,118,.39,1,ink,paper,gold);
        g.restore();
      }
    }
    at(g,0,0,1,1,-a);
    Watcher.crown(g,0,0,514,t*.23);
    Watcher.draw(g,0,0,513,(1-grow)*.37*cos(t),.12,0,1.16+kick*.33+grow*1.32);
    if(!still && grow>.03) {
      g.save();g.globalAlpha=smooth(.03,.54,grow);
      at(g,0,0,.16,.16,t*.72);g.drawImage(skyline,-728,-728,1456,1456);
      circle(g,0,0,298,red);
      Watcher.draw(g,0,0,436);g.restore();g.restore();
    }
    g.restore();g.restore();
    field(s,ink,180,.67,1+t*.5);
  }
  function solitary(s) {
    const {g,w,h,cx,cy,t,u,beat,kick,down,still,v,p:[paper,ink,red,mist,mid,gold]}=s;
    const horizon=cy+232;
    const x=still?cx:cx+(u-.5)*.52*w;
    const drift=t*182;
    if(!v) {
      const diameter=245+23*down;
      circle(g,cx,cy-102,diameter,red);
      circle(g,cx,cy-102,diameter+28,ink,1.4);
      circle(g,cx,cy-102,diameter+35,ink,1.7);
      for(let j=0;j<6;j++) {
        const k=j%2?1:-1, r=diameter+56+j*14, a=k*t*.41-j*1.664;
        arc(g,cx,cy-102,r,a,a+1.45,j%2?1.4:3,ink);
      }
      for(let i=0;i<21;i++){
        const k=1-i/21, sprite=sin(t*.41+i*4.9);
        March.bird(g,cx+sin(i*2.52+t*.22)*w*.61,cy-87-229*k+79*sprite,
          .29+.48*k,i*2+t*3.4,ink);
      }
      Avenue.repeat(g,Avenue.blocks(mid,paper),1323,489,-drift*.32,horizon+184,w);
      Avenue.repeat(g,Avenue.blocks(ink,paper,2),1690,655,-drift*.78,horizon+21,w);
    } else {
      const screens=5, size=402;
      for(let j=-1;j<screens;j++){
        const dx=cx+(j-1.52)*(size+77)-t*41;
        Signal.station(g,s,dx,cy-134,size,-.04,j+2,2);
        line(g,dx-64,cy+7,dx-85,horizon,9,ink);
        line(g,dx+64,cy+7,dx+85,horizon,9,ink);
      }
      City.wires(g,-45,cy-357,w+45,cy-374,162,6,1.7,ink);
      circle(g,x,cy+52,154+down*11,red);
    }
    if(!v) {
      g.save();
      for(let i=0;i<4;i++) {
        g.globalAlpha=(4-i)*.13*(1-smooth(.48,.94,u));
        March.walker(g,x-(i+1)*181,horizon,408,beat*.5-i*.073,i+1,1,ink,paper,red);
      }
      g.restore();
    }
    March.walker(g,x,horizon,v?289:408,beat*.5,v?4:0,1,ink,paper,red);
    City.bridge(g,w,horizon,h,ink,paper,false);
    for(let j=0;j<3;j++) {
      const y=horizon+39+j*12;
      line(g,0,y,w,y,1.2,paper);
    }
    for(let j=-2;j<=w/76+2;j++) {
      const k=(drift%76);
      poly(g,[j*76-k,horizon+58,j*76+49-k,horizon+58,j*76+42-k,horizon+68,j*76-7-k,horizon+68],red);
    }
    field(s,paper,101,.58,2.75);
  }
  function signOff(s) {
    const {g,w,h,cx,cy,t,u,beat,kick,down,still,p:[paper,ink,red,mist,mid,gold]}=s;
    const close=smooth(.22,.67,u);
    const r=still?147:179+down*12-149*close;
    const a = (1-close)*.19*t;
    const n = 1-close;
    g.save();g.globalAlpha=n;
    at(g,cx,cy,1,1,a);
    circle(g,0,0,r,red);
    compass(g,r*1.21, t*.079,ink,paper,red);
    Watcher.draw(g,0,0,r*1.65,0,0,close,1);
    g.restore();g.restore();
    const flash=smooth(.24,.65,u)*(1-smooth(.66,.79,u));
    if(flash>0) {
      g.save(); g.globalAlpha=flash;
      box(g,cx-r*2.3,cy-2,r*4.6,4,ink); circle(g,cx,cy,11,red);g.restore();
    }
    const mark=smooth(.65,.84,u);
    if(mark>0) {
      g.save();g.globalAlpha=mark;
      at(g,cx,cy-59,.51,.51);
      circle(g,0,0,105,red);Watcher.draw(g,0,0,190);
      g.restore();
      at(g,cx,cy+50,1,1);
      const text='PARADE';
      for(let i=0;i<6;i++) lettering(g,text[i],(i-2.5)*64,0,41,ink);
      g.restore();
      g.restore();
    }
  }
  return { bloom, recede, solitary, signOff };
})();
