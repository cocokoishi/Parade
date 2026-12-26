/* Street level. Each plate follows the same tracking shot at a different
   distance. The parade and the wheeled city share a two-beat stride. */
'use strict';
const Avenue = (() => {
  const { PI, TAU, sin, cos, pow, min, max, abs, floor, mix, clamp, fract, smooth,
    random, BLACK: K, PAPER: W, RED: R, line, circle, poly, box, oval, arc, at,
    ticks, cross, radial, flakes } = Ink;
  const { cached, rays, compass, field, lettering, orbit } = Stage;
  function repeat(g, image, width, height, left, base, view, flip = false) {
    const start = ((left % width) + width) % width - width;
    g.save(); g.translate(0,base); if (flip) g.scale(1,-1);
    for (let x=start;x<view;x+=width) g.drawImage(image,x,-height,width+.35,height);
    g.restore();
  }
  function blocks(color, light, type = 0) {
    return cached('street'+color+light+type, 1850, 680, (q,w,h) => {
      const rng = random(type*4888+1496);
      if (type !== 2) {
        for(let j=0;j<11;j++) {
          const x = rng(0,w);
          City.stack(q,x,630,rng(180,416),rng(11,32),color,light,j%3===0);
        }
        City.skyline(q,w,680,x=>488+54*sin(x*.012)+31*cos(x*.03),464+type,color,light,1.36);
        for(let i=0;i<3;i++) {
          const x = 235+i*632;
          City.pylon(q,x,616,481-i*47,color,i%2);
          City.wires(q,x,175+i*37,x+632,212+i*37,98,6,1.65,color,i*10);
        }
      } else {
        City.pole(q, 360, 678, 628,color,.01);
        City.pole(q, 1125, 678, 539,color,-.016);
        for (const y of [76, 114, 238]) {
          City.wires(q, -730, y + 89, 360, y, 187, 3, 2.4, color, y);
          City.wires(q, 360, y, 1125, y + 89, 147, 3, 2.4, color, y);
          City.wires(q, 1125, y + 89, w+360, y, 187, 3, 2.4, color, y);
        }
        for(let i=0;i<4;i++) {
          City.horn(q,1125,154+i*47,84-i*5,i%2 ? .47 : -.44,i%2 ? -1:1,color,light,R);
        }
        for(let i=0;i<8;i++) {
          const x=697+i*23,y=219+i*2.6;
          March.bird(q,x,y,.35,i*5,color);
        }
      }
    });
  }
  function march(s) {
    const {g,w,h,cx,cy,t,u,kick,down,beat,still,v,p:[paper,ink,red,mist,mid,gold]}=s;
    const high = v === 1, night = v === 2;
    const zoom = still ? 1 : high ? (1.14 + .23*u + .043*kick) : (1.03 + u*.12 + .018*down);
    const phase = beat*.5;
    const angle = still ? 0 : high ? .11-.21*u : -.034 + .03 * sin(.83*t);
    at(g,cx,cy,zoom,zoom,angle);
    g.translate(-cx,-cy);
    const horizon = cy + 328, x = cx + (high ? -119 + u*213 : 193 - 86*t*.39);
    const y = cy - 154;
    at(g,x,y,1,1);
    rays(g,62,107,3600,.23,t*.04,mist);
    circle(g,0,0,251+kick*9,red);
    compass(g,285,t*.13,ink,paper,red);
    if(high) {
      Watcher.crown(g,0,0,412,-.27*t);
      Watcher.draw(g,0,0,434,.35*sin(t),.16*cos(t*2),0,1+kick*.45);
    } else {
      for (let j=0;j<5;j++) orbit(g,424+j*32,.24+j*.1,j*.43-.39,.61*t+j*3,ink,5);
      const a = sin(t*.87) * .46;
      for(let j=-4;j<=4;j++) {
        const theta = .68*j+t*.3;
        March.bird(g,263*cos(theta),114*sin(theta)+68*sin(j*1.6+t),.63+.38*cos(theta),t*3+j,ink);
      }
      circle(g,0,0,102+down*9,ink);
      circle(g,0,0,27+kick*3,paper);
      line(g,-142,0,142,0,2.4,paper);
    }
    g.restore();
    const drift = t * (high ? 285 : 94);
    g.save();g.translate(-240,0);
    repeat(g,blocks(mid,paper),1680,617,-.33*drift,horizon-51,w+520);
    if (high) {
      for (let i=0;i<3;i++) {
        const bx = ((i-1)*1046+480+drift*.7+8648) % 3138 - 755;
        at(g,bx+289,cy-120,.96,.96);
        box(g,-254,-115,510,257,ink);
        box(g,-240,-102,481,231,paper);
        lettering(g,['行進','反復','同期'][i],0,-2,201,red);
        for (const d of [-1,1]) City.truss(g,d*184,horizon-cy+170,d*184,139,32,18,6,2,ink);
        g.restore();
      }
    }
    repeat(g,blocks(ink,paper,1),1540,566,drift*.65-469,horizon+158,w+500);
    if (!high) {
      const h = 148;
      March.procession(g,w+480,horizon-152,h,phase,124,-1,-drift*.37,[1,0,4,2,1,3,4,1],ink,paper,red);
      City.bridge(g,w+500,horizon-152,25,ink,paper);
      box(g,0,horizon-128,w+500,143,paper);
      for (let j=0;j<7;j++) box(g,0,horizon-124+14*j,w+500,1.7,mist);
      City.truss(g,0,horizon-65,w+500,horizon-65,61,61,26,2.5,mid,false);
    }
    repeat(g,blocks(ink,paper,2),2210,813,drift-540,horizon+11,w+500);
    const height = high ? 463 : 326;
    March.procession(g,w+500,horizon,height,phase,height*.87,high?-1:1,high ? -drift : drift-440,
      high?[3,1,0,2,4,3,2,4,1,0]:[4,0,1,3,0,2,0,3,4],night?K:ink,paper,night?gold:red);
    City.bridge(g,w+550,horizon,h+200,night?K:ink,paper,false);
    const trussY = horizon + 24;
    for(let j=0;j<3;j++) City.truss(g,0,trussY+61+j*105,w+550,trussY+61+j*105,49,49,22,7,paper,false);
    g.restore(); g.restore(); field(s, paper, 122, .85, 3.6);
  }
  function piston(g, x, y, u, v, d, ink, light, accent) {
    const h = Math.hypot(u-x,v-y);
    at(g,x,y,1,1,-Math.atan2(u-x,v-y));
    box(g,-d*.51,0,d*1.02,h,ink);
    box(g,-d*.27,0,d*.54,h,light);
    box(g,-d*.2,0,d*.16,h,ink);
    poly(g,[-d,0,d,0,.69*d,h*.58,-.69*d,h*.58],ink);
    for (let j=0;j<5;j++) box(g,-d*.71,h*.12+j*h*.078,d*1.42,h*.026,light);
    box(g,-d*.81,h*.55,1.62*d,9,accent);
    for (const p of [0,h]) {
      circle(g,0,p,d,ink);
      circle(g,0,p,d*.71,light,2.6);
      circle(g,0,p,d*.28,accent);
    }
    g.restore();
  }
  function load(g,x,y,k,phase,ink,paper,red) {
    at(g,x,y,k,k);
    const lift=cos(TAU*2*phase)*12, hips=-238+lift;
    for(let layer=0;layer<2;layer++) {
      for(let i=-1;i<=1;i++) {
        const q=fract(phase+layer*.5+i/3), weight=sin(q*PI*2);
        const a=i*145+layer*38, b=hips - (i===0 ? 32 : 0);
        const footX=a+(q<.5? .25-q:(q-.75)-.071*sin(q*4*PI))*337 + i*67;
        const footY=-17+min(0,weight)*94;
        const dx=footX-a, dy=footY-b, length=Math.hypot(dx,dy);
        const reach=Math.sqrt(max(23,156*156-length*length*.25));
        const jx=(a+footX)*.5+dy*reach/length, jy=(b+footY)*.5-dx*reach/length;
        piston(g,a,b,jx,jy,26,ink,paper,red);
        piston(g,jx,jy,footX,footY,20,ink,paper,red);
        poly(g,[footX-39,footY+18,footX-23,footY-7,footX+32,footY-7,footX+66,footY+18],ink);
        line(g,footX-29,footY+11,footX+46,footY+11,3,paper);
      }
    }
    g.translate(0,hips-8);
    const belly = cached('cradle'+ink+paper,774,640,q=>{
      q.translate(387,579);
      const rng=random(36742);
      City.pylon(q,-111,-117,432,ink);
      City.pole(q,157,-114,313,ink);
      City.wires(q,-108,-488,157,-404,125,5,1.7,ink);
      City.wires(q,-108,-433,157,-336,131,3,2,ink);
      for(let i=0;i<9;i++){
        const x = rng(-264,246);
        City.stack(q,x,-128,rng(95,299),rng(14,37),ink,paper,i%2===1);
      }
      for(let i=0;i<4;i++) City.horn(q,151,-385+i*49,133-i*13,i%2?.22:-.37,1,ink,paper,red);
      for(let j=0;j<8;j++) {
        City.facade(q,-292+70*j,-83,87,rng(57,177),ink,paper,rng,true);
      }
      poly(q,[-351,-144,315,-144,373,-73,269,0,-244,0,-337,-76],ink);
      City.truss(q,-326,-106,329,-106,26,26,14,4,paper);
      for(let i=0;i<12;i++){
        box(q,-288+i*48,-67,39,8,paper);
        box(q,-277+i*48,-50,14,13,red);
      }
      for(let i=0;i<7;i++) box(q,-240+i*69,-27,53,6,paper);
      circle(q,0,-112,134,ink);
      circle(q,0,-112,122,red);
      circle(q,0,-112,117,paper,4);
      City.horn(q,-233,-243,116,.43,-1,ink,paper,red);
      flakes(q,-241,-77,481,71,.41);
    });
    g.drawImage(belly,-387,-579,774,640);
    g.translate(0,-112);
    compass(g,112,phase*.67,ink,paper,red);
    Watcher.draw(g,0,0,192,sin(phase*2)*.4,.3*sin(phase),0,1.04 + .25*cos(phase*4*PI));
    March.banner(g,-1,-145,299,phase*1.2,ink,red,paper);
    g.restore();
  }
  function engine(s) {
    const {g,w,h,cx,cy,t,u,kick,beat,still,v,p:[paper,ink,red,mist,mid,gold]}=s;
    const phase=beat*.5;
    const x = cx + (still ? 0 : v ? (u-.5)*.65*w : 128*sin(t*.6));
    const horizon = cy+337;
    const rise = v ? 1.27 + .32 * u : .84 + .14 * u;
    const zoom=still?.83:rise;
    at(g, cx, cy, zoom, zoom, still ? 0 : v ? -.13+.19*u : .026 * sin(t*2));
    g.translate(-cx,-cy);
    g.save();
    g.translate(-w,0);
    const l = w+cx, y=cy-98;
    circle(g,l,y,381+kick*9,red);
    at(g,l,y,1,1);
    compass(g,424,t*.096,ink,paper,red);
    ticks(g,458,72,183,4.5,mid,3,t*.06);
    g.restore();
    for(let j=0;j<12;j++) {
      const d=j*.66;
      March.bird(g,l+(cos(d+t*.3)*666),y+sin(d*2+t*.4)*171-144, .75+.38*cos(d),j+3*t,ink);
    }
    repeat(g,blocks(mid,paper),1830,570,-59*t,horizon+13,w*3);
    repeat(g,blocks(ink,paper),1440,414,-109*t,horizon+89,w*3);
    g.restore();
    load(g,x,horizon,1,phase,K,paper,red);
    at(g,-w,0,1,1);
    City.bridge(g,w*3,horizon,h,K,paper,false);
    March.procession(g,w*3,horizon+69,148,phase,130,1,97*t,[3,1,0,4,4,0],K,paper,red);
    for(let j=0;j<7;j++) box(g,0,horizon+27+j*9,w*3,1.4,paper);
    g.restore();g.restore();
    field(s, v?red:ink,134,.69,4.2);
  }
  return { march, engine, load, blocks, repeat, piston };
})();
