/* A suspended zoetrope with a different figure on each moving hanger. */
'use strict';
const Carousel = (() => {
  const { PI, TAU, sin, cos, abs, pow, min, max, floor, fract, mix, clamp, smooth, random,
    BLACK: K, PAPER: W, RED: R, at, arc, box, oval, poly, circle, line, bezier, ticks } = Ink;
  const { rays, cached, field, compass, orbit, lettering } = Stage;
  const { lens, spin, cable, ribbon, ring } = Space;
  function lantern(g,x,y,r,t,ink,paper,red,gold) {
    at(g,x,y,r/60,r/60,.135*sin(t));
    box(g,-22,-93,44,38,ink);
    oval(g,0,0,62,83,0,ink);
    oval(g,0,0,58,79,0,red);
    for(let j=0;j<15;j++){
      const y=(j-7)*9, dx=57*Math.sqrt(1-y*y/(79*79));
      line(g,-dx,y,dx,y,1.7,ink);
    }
    oval(g,0,0,32,79,0,ink,1.8);
    box(g,-27,70,54,14,ink);box(g,-27,-86,54,14,ink);
    box(g,-19,73,38,4,gold);box(g,-19,-81,38,4,gold);
    line(g,0,85,0,128,3.3,ink); circle(g,0,108,6.5,gold);
    poly(g,[0,121,-15,176,12,176],red);line(g,0,121,0,171,2.4,ink);
    circle(g,0,0,31,paper);circle(g,0,0,19,ink);
    circle(g,6,-5,6,gold);
    g.restore();
  }
  function carnival(s) {
    const {g,w,h,cx,cy,v,u,t,beat,kick,down,still,p:[paper,ink,red,mist,mid,gold]}=s;
    const n=22, a0=(still?.2:.5)*t, fieldOfView=1370;
    const lift=(still?.25:.38*cos(t*.71));
    const rot=spin(0,lift,still?.035: (.16+.19*v)*sin(t*.84));
    const radius=514;
    const scale=still?.73:v===0 ? .72+.19*sin(u*PI)+.043*down : 1.34-.85*smooth(.24,.86,u)+kick*.025;
    const shifted=v ? (1-u)*sin(u*PI)*224 : 39*sin(.72*t);
    at(g,cx+shifted,cy+23,scale,scale);
    rays(g,34,182,3800,.224,t*.11,mist);
    circle(g,0,0,361,red);
    compass(g,396,t*.13,gold,paper,red);
    for(let j=0;j<4;j++)orbit(g,886+j*86,.39,.27*t+j*.71,t*.76+j*3,mid,8);
    const project=(angle,r,y) => lens(fieldOfView,...rot(cos(angle)*r,y,sin(angle)*r));
    const nodes=Ink.range(n,j=>{
      const a=a0+j*TAU/n;
      return {
        a,j,top:project(a,radius,-220),bottom:project(a,radius,198),
        tip:project(a,radius*1.096,-234),base:project(a,radius*1.082,230)
      };
    });
    const star=project(0,0,-418), centre=project(0,0,9);
    const faces = nodes.map((A,j)=>{
      const B=nodes[(j+1)%n];
      return {A,B,z:(A.top[2]+B.top[2]+A.base[2]+B.base[2])*.25};
    }).sort((a,b)=>a.z-b.z);
    function through(front) {
      for(const {A,B,z} of faces) {
        if((z>=0)!==front)continue;
        const d=(A.top[3]+A.base[3])*.5, c=A.j%2===0, sign=c?1:-1;
        const roof=c?gold:red, iron=front?ink:mid;
        const a=A.a+PI/n;
        const back=project(a,radius,-237);
        const end=project(a,radius,196);
        const y=52+sin(beat*PI*.5+A.j)*29;
        if(front) {
          poly(g,[star[0],star[1],A.tip[0],A.tip[1],B.tip[0],B.tip[1]],roof);
          const p=project(A.a,radius*.61,-309), q=project(B.a,radius*.61,-309);
          ribbon(g,p,q,B.top,A.top,c?mid:paper);
          cable(g,star,A.tip,2.7*d,ink);cable(g,p,q,3.7*d,gold);
        } else {
          cable(g,star,A.tip,3.7*d,mid);
          cable(g,A.top,centre,2.1*d,mist);
        }
        cable(g,A.top,A.bottom,5*d,iron);
        const lamp=project(a,radius,-118+24*sin(t*2+A.j));
        cable(g,back,lamp,2.4*d,gold);
        if(d>.49)lantern(g,lamp[0],lamp[1],d*24,t*2+A.j,paper,ink,red,gold);
        const pl=project(a,radius,198);
        const theta=Math.atan2(A.top[0]-A.bottom[0],A.bottom[1]-A.top[1]);
        at(g,pl[0],pl[1],pl[3],pl[3],theta);
        if(front||d>1.02) {
          if(v && A.j%3===0) {
            const k=cos(t*1.9+A.j);
            City.horn(g,-32,-122+27*k,117,-.62,1,gold,paper,red);
            line(g,-32,-122+27*k,-32,0,6,ink);
          } else March.walker(g,0,0,176,beat*.5+A.j*.057,A.j%5,-1,iron,paper,red,.8);
        } else {
          line(g,-23,-63,27,-246,4,mid);
          circle(g,0,-129,41,mid,3);
        }
        g.restore();
        ribbon(g,A.top,B.top,B.tip,A.tip,c?red:gold);
        ribbon(g,A.bottom,B.bottom,B.base,A.base,c?mid:red);
        for(const [a,b] of [[A.top,B.top],[A.tip,B.tip],[A.bottom,B.bottom],[A.base,B.base]])cable(g,a,b,3.6*d,iron);
        for(const p of [A.bottom,A.tip]) {
          circle(g,p[0],p[1],10.5*d,paper);circle(g,p[0],p[1],6.7*d,gold);
        }
        circle(g,back[0],back[1],8*d,iron);
      }
    }
    through(false);
    const foot=project(0,0,333);
    cable(g,star,foot,48,mid);cable(g,star,foot,29,paper);cable(g,star,foot,7,gold);
    circle(g,centre[0],centre[1],171,paper);
    Machinery.wheel(g,centre[0],centre[1],159,42,t*.28,gold,paper,red);
    through(true);
    circle(g,star[0],star[1],31,ink);circle(g,star[0],star[1],21,red);
    for (const p of [foot,star]) circle(g,p[0],p[1],7,gold);
    g.restore(); field(s,ink,163,.71,2);
  }
  function convoy(s) {
    const {g,w,h,cx,cy,t,u,beat,kick,still,p:[paper,ink,red,mist,mid,gold]}=s;
    const z = still?0:.051*sin(t*.88);
    const planetX=cx+sin(t*.35)*179, planetY=cy-76;
    at(g,planetX,planetY,1,1);
    rays(g,86,190,3120,.09,t*.015,mist);
    circle(g,0,0,252,red);
    circle(g,0,0,259,gold,2);
    circle(g,0,0,269,gold,1);
    for (let i=0;i<24;i++) {
      const k=PI*i/23, y=232*cos(k);
      const m=sin(k)*210, b=sin(t*.61+k)*56;
      box(g,-m+b,y,2*m,i%7?1.5:4.2,gold);
    }
    g.restore();
    Tide.clouds(s,mid,29,.64);
    Avenue.repeat(g,Tide.ridge(465,mid,mist),1976,482,-47*t,h+136,w);
    Avenue.repeat(g,Tide.ridge(667,mist,paper),1830,420,-83*t,h+172,w);
    field(s,gold,203,.61,1.7);
    at(g,cx,cy,1,1,z);
    // Two trains pass on opposite sides of the same inclined figure eight.
    const segments=64, a0=TAU*t*.095, rot=spin(0,.12*cos(t*.6),.16);
    const position=(a,h)=>lens(1516,...rot(784*sin(a),244*sin(a*2)+h,764*cos(a)));
    const pts=Ink.range(segments,i=>{
      const a=i*TAU/segments+a0;
      const p=position(a,-65),q=position(a,36);
      return {a,p,q,i};
    });
    const byDepth=[...pts].sort((a,b)=>a.p[2]-b.p[2]);
    for(const {i,p,q,a} of byDepth) {
      const next=pts[(i+1)%segments], k=p[3];
      const b=next.p;
      cable(g,p,b,3.4*k,gold);
      cable(g,position(a,-73),position(next.a,-73),1.7*k,ink);
      if(i%2) continue;
      cable(g,p,q,2*k,ink);
      lantern(g,q[0],q[1],(i%8?25:44)*k,t*1.67+i,paper,ink,i%8?red:gold,mid);
      if(i%8===0) {
        const d=cos(a)>0?1:-1;
        const tilt=Math.atan2((b[1]-p[1])*d,(b[0]-p[0])*d);
        at(g,p[0],p[1],k,k,tilt);
        March.walker(g,0,-2,103,beat*.5,i%5,d,ink,paper,red);
        g.restore();
      }
    }
    g.restore();
    for(let i=0;i<13;i++){
      const k=i/13, a=t*(.44+k*.16)+k*4.9;
      const l=(i%4+1)*.25;
      Tide.paperBird(g,cx+sin(a)*cx*1.3,cy+266*cos(a*.7+k*2),
        l*(92+29*cos(a)),i+t*2,-.19*sin(k*8+t),ink,red,gold);
    }
  }
  return { lantern, carnival, convoy };
})();
