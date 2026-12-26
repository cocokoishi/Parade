/* A four-winged machine. Veins are projected from the same folded surface
   as the enamel cells. The trailing edge lags the hinge through the stroke. */
'use strict';
const Moth = (() => {
  const { PI, TAU, sin, cos, sqrt, pow, min, max, abs, floor, mix, clamp, fract, smooth,
    random, BLACK: K, PAPER: W, RED: R, line, circle, poly, box, oval, arc, at,
    ticks, cross, radial, aperture, bezier } = Ink;
  const { cached, rays, compass, field, lettering, orbit } = Stage;
  function wing(g, side, fore, phase, folded, yaw, colors, detail) {
    const [night, light, scarlet, marine, cyan, gold]=colors;
    const n=fore ? 17 : 14, d=1940;
    const ribs=Ink.range(n+1,j=>{
      const k=j/n, bump=fore?(k-.263)*12:(k-.67)*23;
      const length = fore ? 168 + 397 * pow(max(0,sin(PI*pow(k,.56))),.74) + 142*Math.exp(-bump*bump)
        : 108 + 308*pow(max(0,sin(k*PI)),.63) + 168*Math.exp(-bump*bump);
      const angle = fore ? -1.09 + k*1.34 : .07 + k*1.39;
      const a = (fore ? -.65 : .69) * .14 * sin(phase+k) + angle;
      return [cos(a)*length,sin(a)*length,k];
    });
    function point(j,r) {
      const [x,y,k]=ribs[j];
      const theta=folded + (.14 + r*.12) * sin(phase-2.2*k-.57*r) - side*yaw;
      const bend=theta+.14*r*r*cos(phase-k*PI);
      const u=39+x*r*cos(bend);
      const v=(fore?-54:34)+r*y+12*sin(phase+2*k)*r;
      const z=x*r*sin(bend)-side*yaw*32;
      return Space.lens(d,side*u,v,z);
    }
    const bands=[.045,.18,.43,.64,.71,.798,.828,.928,.968,1];
    const grid=bands.map((r,i)=>Ink.range(n+1,j=>point(j,r)));
    for(let j=0;j<n;j++) {
      const k=j/n, glow=sin(phase+j*.44)>.68, flip=(j+Number(fore))%3;
      const pigment=fore ?
        [gold,flip?redOrBlue(k,scarlet,marine):cyan,scarlet,night,flip?gold:light,night,glow?cyan:marine,gold,night] :
        [scarlet,gold,marine,night,cyan,night,j%2?scarlet:gold,light,night];
      for(let i=0;i<bands.length-1;i++){
        const a=grid[i][j],b=grid[i+1][j],c=grid[i+1][j+1],d=grid[i][j+1];
        Space.ribbon(g,a,b,c,d,pigment[i]);
        Space.cable(g,a,b,2.85,night);
        if(i===3||i===6||i===8)Space.cable(g,a,d,1.9,gold);
      }
      const a=grid[7][j],b=grid[7][j+1];
      const tx=(a[0]+b[0])*.5,ty=(a[1]+b[1])*.5;
      circle(g,tx,ty,7.6*a[3],night);circle(g,tx,ty,4.6*a[3],light);
      if(detail && j%3!==1) {
        const A=grid[1][j],B=grid[1][j+1],C=grid[3][j],D=grid[3][j+1];
        for(let m=1;m<6;m++){
          const v=m*.16;
          line(g,mix(A[0],B[0],v),mix(A[1],B[1],v),
            mix(C[0],D[0],v),mix(C[1],D[1],v),m===3?2.7:.94,m===3?light:night);
        }
      }
    }
    for(const i of [0,5,9])Space.ring(g,grid[i],i===9?4.4:1.7,i===9?gold:night,false);
    for(const j of [0,n]) Space.ring(g,grid.map(row=>row[j]),4,gold,false);
    // Optical markings are eccentric rather than concentric with the body.
    const e=point(fore?7:6,.615), r=(fore?85:64)*e[3];
    at(g,e[0],e[1],side*r*.01*max(.33,cos(folded-side*yaw)),r*.01,0);
    circle(g,0,0,109,night);circle(g,0,0,102,light,4);
    ticks(g,98,49,-19,2.2,gold,7);
    circle(g,0,0,79,scarlet);circle(g,0,0,64,gold);
    circle(g,0,0,62,night,2.7);circle(g,7,-2,41,night);
    circle(g,18,-14,14,light);circle(g,2,1,4,cyan);
    arc(g,6,-3,51,1.7,4.49,6,light);
    g.restore();
  }
  function redOrBlue(k,a,b) { return k<.56 ? a : b; }
  function body(g,phase,colors,t) {
    const [paper,ink,red,mist,mid,gold]=colors;
    for (const side of [-1,1]) {
      at(g,0,0,side,1);
      for (let i=0;i<3;i++) {
        const x=117+39*i, y=98+i*17;
        const a=sin(phase+i)*17;
        line(g,0,3,x,y,8-i*1.4,gold);
        line(g,x,y,x-6+a,y+63,6-i,gold);
        line(g,x-6+a,y+63,x+12+a,y+103,3.6,ink);
        circle(g,x,y,7.7,paper);circle(g,x,y,6,red);
      }
      const a = 29 * sin(phase*.4);
      bezier(g,16,-121,39,-198,155+a,-334,199+a,-329,5,ink);
      for (let j=0;j<28;j++) {
        const k=j/28, h=1-k;
        const x=h*h*h*16+3*h*h*k*39+3*h*k*k*(155+a)+k*k*k*(199+a);
        const y=-h*h*h*121-3*h*h*k*198-3*h*k*k*334-k*k*k*329;
        line(g,x,y,x+8+sin(k*PI)*19,y-13,2.6,gold);
      }
      circle(g,200+a,-329,13,red);
      circle(g,200+a,-329,6,ink);
      g.restore();
    }
    for(let j=11;j>=0;j--) {
      const r=46-j*2.61, x=sin(phase-.5*j)*j*.79, y=32+j*22;
      oval(g,x,y,r,r*.82,0,paper);
      oval(g,x,y,r-2,r*.82-2,0,gold,2.7);
      oval(g,x,y,r*.31,r*.67,0,j%2?mid:red);
      box(g,x-1.75,y-r*.37,3.5,r*.74,ink);
    }
    oval(g,0,-98,53,61,0,paper);
    oval(g,0,-98,48,55,0,gold,3);
    for(const d of [-1,1]){
      oval(g,d*36,-122,19,27,-d*.61,red);
      circle(g,d*36,-125,13,gold);
      circle(g,d*36,-126,8,paper); circle(g,d*36+3,-130,3,ink);
    }
    circle(g,0,-13,103,paper);
    circle(g,0,-13,99,gold,3);
    compassAt(g,0,-13,79,t,gold,paper,red);
    circle(g,0,-13,68,red);
    Watcher.draw(g,0,-13,132,.36*sin(2*t),.1,0,1.25+.11*sin(phase));
  }
  function compassAt(g,x,y,...args) {
    g.save();g.translate(x,y);compass(g,...args);g.restore();
  }
  function insect(g,x,y,scale,angle,phase,openness,yaw,colors,detail=true) {
    at(g,x,y,scale,scale,angle);
    for (const fore of [false,true]) for (const side of [-1,1]) {
      const lift=.17+.58*cos(phase+(fore?0:-.63));
      const folded=mix(1.325,lift,openness);
      wing(g,side,fore,phase,folded,yaw,colors,detail);
    }
    body(g,phase,colors,phase*.38);
    g.restore();
  }
  function awakening(s) {
    const {g,w,h,cx,cy,t,beat,u,kick,down,still,v,p:[paper,ink,red,mist,mid,gold]}=s;
    const spread=still?1:smooth(.02,1.61,t);
    const focus=still?1:smooth(0,.98,t);
    const size=(still?.77:.45+.22*focus+.079*sin(t*1.22)+.25*u+.026*kick)*min(w/1480,1.17);
    const phase=(still?.36*t:beat*PI*.5+.24*sin(t*2.26)) + PI;
    const roll=still?0:(v?.24:.13)*sin(t*.92);
    const y=cy+14+19*cos(phase*.77)+(1-focus)*84;
    const x=cx+(v?108:59)*sin(t*.72);
    const p=v ? ['#190f21','#ffeace','#ff5136','#7d182e','#23beaf','#ffc14d'] :
      ['#091936','#ffefc9','#ff4a2e','#1a568f','#55d3c6','#ffbf49'];
    at(g,x,y,1,1);
    rays(g,64,103,3500,.23,t*.094,mist);
    rays(g,23,94,3500,.025,-t*.144,mid);
    for(let i=0;i<5;i++) {
      const k=fract(t*.35+i*.2);
      g.globalAlpha=.91*(1-k);
      circle(g,0,0,172+659*k,ink,1.2+3.3*(1-k));
    }
    g.globalAlpha=1;
    circle(g,0,0,322 + down * 12,v?red:gold);
    compass(g,356,t*.16,ink,paper,red);
    for(let j=0;j<7;j++) {
      const a=t*.21+j*.89;
      orbit(g,559+j*54,.51+.2*sin(t*.62),a,t*.87+j,ink,6,2);
    }
    g.restore();
    field(s,ink,272,.72,3);
    if(v) {
      const strip=Avenue.blocks(mist,mid);
      Avenue.repeat(g,strip,1695,610,-t*138,h+273,w);
      Avenue.repeat(g,strip,1695,610,t*138,-278,w,true);
    }
    insect(g,x,y,size,roll,phase,spread,(still?.07:.273*sin(t*.843))*spread,p);
    const rng=random(2394);
    for(let i=0;i<90;i++) {
      const side=i%2 ? 1:-1, d=fract(rng()+t*(.21+rng()*.19));
      const u=cos(d*1.3+side)*352;
      const px=x+side*(288+d*667)+u, py=y+rng(-175,175)+sin(i+4*d)*378;
      const r=2+d*d*12;
      if (px<0 || px>w || py<0 || py>h)continue;
      at(g,px,py,r,r,d*3+i+t);
      poly(g,[-1.21,0,0,-.42,1.21,0,0,.42],i%5===0?red:gold);
      g.restore();
    }
    if(focus<1){
      g.save();g.globalAlpha=1-focus;box(g,0,0,w,h,K);g.restore();
    }
  }
  return { insect, awakening };
})();
