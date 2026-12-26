/* Escapements and the rotating city. Teeth share a pitch and adjacent
   wheels counter-rotate by the ratio of their tooth counts. */
'use strict';
const Machinery = (() => {
  const { PI, TAU, sin, cos, sqrt, pow, min, max, abs, floor, mix, clamp, fract, smooth,
    random, BLACK: K, PAPER: W, RED: R, line, circle, poly, box, oval, arc, at,
    ticks, cross, radial, aperture, flakes } = Ink;
  const { cached, rays, compass, field, lettering, orbit } = Stage;

  function wheel(g,x,y,r,n,angle,ink,light,accent,heavy=false) {
    const d=n>34?644:382;
    const plate=cached('cog'+n+ink+light+accent+heavy,d,d,q=>{
      q.translate(d/2,d/2);q.scale(d/680,d/680);
      const points=[], depth=764/n;
      for(let j=0;j<n;j++) {
        for(const [a,m] of [[0,0],[.274,0],[.335,1],[.71,1],[.798,0]]) {
          const theta=TAU*(a+j)/n, radius=329-depth*(1-m);
          points.push(radius*cos(theta),radius*sin(theta));
        }
      }
      poly(q,points,ink);
      poly(q,points,light,2.3);
      circle(q,0,0,324-depth,light,3);
      circle(q,0,0,303-depth,light,1.4);
      circle(q,0,0,274-depth,light,7);
      ticks(q,306-depth,n*3,-16,2,light,3);
      const spokes=heavy?12:8;
      for(let j=0;j<spokes;j++){
        const a=j*TAU/spokes, b=(j+1)*TAU/spokes-.17;
        q.beginPath();q.arc(0,0,258-depth,a+.12,b);
        q.arc(0,0,102,b-.071,a+.191,true);
        q.closePath();q.fillStyle=light;q.fill();

        arc(q,0,0,239-depth,a+.13,b-.02,4,ink);
        radial(q,a,121,224-depth,3,light);
        const x=cos(a)*(266-depth), y=sin(a)*(266-depth);
        circle(q,x,y,13,ink);circle(q,x,y,8,accent);circle(q,x,y,4,ink);
      }
      circle(q,0,0,94,ink);circle(q,0,0,81,light,5);
      circle(q,0,0,67,light,1.7);circle(q,0,0,38,accent);
      circle(q,0,0,17,ink);
      ticks(q,59,24,-8,2,light,3);
      for (const a of [0,PI]) radial(q,a,6,17,4,light);
    });
    at(g,x,y,r/330,r/330,angle);
    g.drawImage(plate,-340,-340,680,680);
    g.restore();
  }
  function gears(s) {
    const { g,w,h,cx,cy,t,beat,down,kick,u,v,still,p:[paper,ink,red,mist,mid,gold] }=s;
    const l = still ? 1 : (v ? .96+.71*u : 1.32-.48*u) + kick*.053;
    at(g,cx,cy,l,l,still ? 0 : (v?-.28*u:.17*sin(t*.92)));
    rays(g,33,120,4000,.56,t*.13,mist);
    const a = (floor(beat)+smooth(.05,.61,fract(beat)))*TAU/36;
    for(let i=0;i<8;i++) {
      const q = TAU*i/8;
      wheel(g,592*cos(q),592*sin(q),296,42,a,mid,paper,red,true);
    }
    for(let j=-2;j<=2;j++) {
      const x=j*557;
      wheel(g,x,-505,278,40,-a,paper,ink,red);
      wheel(g,x,505,278,40,-a,paper,ink,red);
    }
    wheel(g,0,0,351,48,a,ink,paper,red,true);
    for(const side of [-1,1]) {
      wheel(g,side*537,0,206,28,-a*48/28+.067,ink,paper,red);
      wheel(g,side*865,0,137,19,a*48/19,ink,paper,red);
      for(const e of [-1,1]){
        wheel(g,side*357,e*319,144,20,-a*48/20,red,ink,paper);
        const k=beat*PI+side*e*PI/2, x=537*side+117*cos(k), y=117*sin(k);
        Avenue.piston(g,x,y,x+side*439,e*252,26,ink,paper,red);
      }
    }
    circle(g,0,0,232,paper);
    circle(g,0,0,222,ink,5);
    ticks(g,209,60,-34,3.2,ink,5);
    for(let j=0;j<12;j++) {
      const angle=(j+1)*TAU/12-PI*.5;
      at(g,140*cos(angle),140*sin(angle),.68,1);
      lettering(g,['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ','Ⅵ','Ⅶ','Ⅷ','Ⅸ','Ⅹ','Ⅺ','Ⅻ'][j],0,-5,38,ink);
      g.restore();
    }
    for(const side of [-1,1]){
      const k=side>0?1.08+t*.24:a*3-PI*.5;
      at(g,0,0,1,1,k);
      poly(g,[-50,-5,113,-6,113,-13,side>0?143:186,0,113,13,113,6,-50,5],side>0?ink:red);
      g.restore();
    }
    circle(g,0,0,86,red);
    circle(g,0,0,88,ink,4);
    Watcher.draw(g,0,0,152,sin(t*1.7)*.42,0,0,1+down*.34);
    for(const d of [-1,1]) {
      const a=t*1.8;
      at(g,0,0,1,1,d*a);
      arc(g,0,0,364,d,d+1.36,4,ink);
      arc(g,0,0,371,d,d+1.46,2,ink);
      g.restore();
    }
    g.restore();
    field(s,paper,101,.8,-2);
  }
  function worldPlate(ink,paper,red,light) {
    return cached('round'+ink+paper+red+light,1456,1456,q=>{
      const rng=random(52834);
      q.translate(728,728);
      for(let j=0;j<80;j++) {
        const a=TAU*j/80;
        at(q,0,0,1,1,a);
        const d=rng(89,199);
        City.facade(q,-20,-283,rng(36,58),d,light,paper,rng,false);
        if(j%9===1) {
          City.pylon(q,0,-297,341,ink,1);
          Ink.bezier(q,0,-591,112,-514,166,-470,320,-480,2.1,ink);
          Ink.bezier(q,0,-554,112,-466,166,-437,320,-431,1.5,ink);
        } else if(j%4===0) City.stack(q,0,-287,rng(190,305),rng(13,25),ink,paper,j%8===0);
        q.restore();
      }
      for(let j=0;j<41;j++) {
        const a=TAU*j/41;
        at(q,0,0,1,1,a);
        City.facade(q,-29,-271,rng(54,83),rng(69,182),ink,paper,rng,true);
        if(j%7===0) City.horn(q,27,-412,93,-.77,1,ink,paper,red);
        q.restore();
      }
      circle(q,0,0,298,ink);
      circle(q,0,0,288,paper,5); circle(q,0,0,292,red,2);
      ticks(q,267,144,15,3.6,paper,4);
      circle(q,0,0,262,red,3);
    });
  }
  function world(s) {
    const {g,w,h,cx,cy,t,u,beat,still,kick,v,p:[paper,ink,red,mist,mid,gold]}=s;
    const size = still ? .76 : v===1 ? 1.36 - .63*smooth(0,.73,u) : .84 + .17*sin(u*PI) + kick*.013;
    const pos = still?0:v===1 ? 377*(1-smooth(0,.73,u)) : sin(u*TAU)*121;
    at(g,cx,cy+pos,size,size);
    rays(g,92,151,3600,.166,t*-.041,mist);
    for(let j=0;j<7;j++) {
      const a=j*1.3+t*.34;
      circle(g,693*cos(a),697*sin(a),8+j*4,red);
      arc(g,0,0,660+j*11,a,a+.71,2,mid);
    }
    const city=worldPlate(ink,paper,red,mid);
    at(g,0,0,1,1,t*.27);
    g.drawImage(city,-728,-728,1456,1456);
    g.restore();
    circle(g,0,0,244,paper);
    circle(g,0,0,215,red);
    if (v) {
      compass(g,195,-t*.39,ink,paper,red);
      Watcher.crown(g,0,0,331,t*.32);
      Watcher.draw(g,0,0,332,-.4*sin(t*2.17),0,0,1.26+kick*.11);
    } else {
      wheel(g,0,0,223,48,t*.34,ink,paper,red,true);
      for(let j=0;j<6;j++){
        const a=TAU*j/6+.28*t;
        wheel(g,92*cos(a),92*sin(a),48,16,-t*.65,red,ink,paper);
      }
    }
    // A second railway hangs entirely outside the city's gravity.
    const radius = 634;
    circle(g,0,0,radius,ink,13); circle(g,0,0,radius,paper,2.4);
    ticks(g,radius-8,168,-13,3.1,ink);
    for(let j=0;j<24;j++) {
      const a=TAU*j/24+beat*.5*March.STRIDE/195*146/(radius+7);
      const x=sin(a)*(radius+7), y=-cos(a)*(radius+7);
      if(abs(y*size+pos)>cy+210 || abs(x*size)>cx+210)continue;
      at(g,x,y,1,1,a);
      March.walker(g,0,0,146,beat*.5,j%5,1,ink,paper,red,.8);
      g.restore();
    }
    for(let i=0;i<4;i++) orbit(g,1054,(i+2)*.132, -.58+i*1.14 +t*.067,i*PI+.74*t,ink,8,2);
    g.restore(); field(s,ink,86,.75,1.66);
  }
  function shutter(s) {
    const { g,cx,cy,t,beat,kick,u,down,v,still,p:[paper,ink,red,mist,mid,gold] }=s;
    const end = still ? 0 : smooth(.82,.93,u);
    const spin = t*.43 + (still ? 0 : u*u*3.1);
    const zoom = still ? 1 : .86 + .31*u + down*.07;
    at(g,cx,cy,zoom,zoom,spin*.15);
    rays(g,64,200,3400,.19,spin*.17,mist);
    const radius=301 + kick*21;
    for(let i=0;i<4;i++) {
      const d=1-i%2*2;
      const r=813-i*141;
      at(g,0,0,1,1,spin*d*.21);
      rays(g,24,r-82,r+26,.42,0,i%2?mid:mist);
      circle(g,0,0,r+32,ink,3.3); circle(g,0,0,r-87,ink,7.8);
      ticks(g,r+34,180,34,3,red,5);
      g.restore();
    }
    for (let i=0;i<12;i++) {
      at(g,0,0,1,1,i*TAU/12);
      const q=radius+44*sin(beat*PI+i*PI)+90, travel=q-41*kick;
      box(g,-45,travel,90,608,paper);box(g,-40,travel,80,568,mid);
      box(g,-28,travel,56,408,ink);
      for (let j=0;j<8;j++) box(g,-42,q+j*13,84,5,paper);
      box(g,-42,q-25,84,23,red);
      circle(g,0,travel+191,28,paper);circle(g,0,travel+191,14,red);
      g.restore();
    }
    circle(g,0,0,317,red);
    wheel(g,0,0,335,57,-spin,ink,paper,red,true);
    circle(g,0,0,226,red);
    circle(g,0,0,221,ink,5);
    Watcher.crown(g,0,0,341,spin*.63);
    Watcher.draw(g,0,0,355,.37*cos(beat),.32*sin(beat),end,1.13+down*.42);
    compass(g,291,spin,ink,paper,red);
    const open=still?.61:.43+.16*sin(PI*u)+kick*.027;
    aperture(g,369,open,-spin*.46,14,paper,ink);
    compass(g,363,spin*.41,ink,paper,red);
    if(end>0) {
      g.save();g.beginPath();g.rect(-3700,-3700,7400,7400);
      g.arc(0,0,224*(1-end),0,TAU);g.clip('evenodd');
      g.globalAlpha=end;box(g,-3600,-3600,7200,7200,K);g.restore();
      const r=(11+1.81*cos(t*10)) * end;
      circle(g,0,0,r,red);
      circle(g,0,0,r+12+(1-end)*390,red,1.5);
    }
    g.restore();
    if(!end)field(s,red,147,.68,3.6);
  }
  return {wheel, gears, world, shutter, worldPlate};
})();
