/* The tracks end in a sea suspended above the city. The carp is rigged on a
   travelling spine: each pair of ribs, fin and scale is attached to a joint. */
'use strict';
const Tide = (() => {
  const { PI, TAU, sin, cos, pow, sqrt, min, max, abs, floor, mix, clamp, fract, smooth,
    random, BLACK: K, PAPER: W, RED: R, line, circle, poly, box, oval, arc, at,
    ticks, cross, radial, bezier } = Ink;
  const { cached, rays, compass, field, lettering, orbit } = Stage;
  function fin(g, x, y, l, w, dir, angle, wave, ink, light, accent, n) {
    at(g, x, y, l/145, dir*w/83, angle);
    const bend = cos(wave)*19;
    g.beginPath(); g.moveTo(0,0);
    g.bezierCurveTo(-40,29,-52,69+bend,-164,83+bend);
    g.bezierCurveTo(-97,38+bend,-87,5,-27,-16); g.closePath();
    g.fillStyle = accent; g.fill();
    g.lineWidth=4;g.strokeStyle=ink;g.stroke();
    for(let i=0;i<n;i++) {
      const a=i/n;
      bezier(g, -22*a, -15*a, -32-a*42, 21-21*a,
        -56-39*a, 61+bend-26*a, -159+38*a, 83+bend-37*a, 1.6, ink);
      if (i%3===0) bezier(g,-23*a, -14*a, -37-39*a,22-21*a,-55-39*a,56+bend-26*a,-145+35*a,78+bend-35*a,2.3,light);
    }
    g.restore();
  }
  function fish(g,x,y,size,time,angle=0,dir=1,style=0) {
    const small = size < 335, t = time * 2.67;
    const [black, cream, red, brass] = [
      [K,W,R,'#efb348'], ['#0c262b','#ffe6a2','#f24b28','#efa734'],
      [K,'#fee4ad','#1c8077','#fb6340'], ['#121930','#eff0e0','#fab743','#f24932']
    ][style%4];
    at(g,x,y,size*dir/870,size/870,angle);
    const joint = k => {
      const a = t - 6.47*k, wave=sin(a);
      const sweep = k*k;
      const x = 354-613*k+27*wave*wave*sweep;
      const y = -16 + 22*k + 70*sweep*wave + 4*sin(t+k*4.9);
      const tilt = -.035 + .22*sweep*cos(a) - .192*k*wave;
      const z = 1 + .13*k*cos(a-.7);
      const r = z*(9 + 146*pow(max(0,sin(PI*k)),.59)*(1-.72*k) + 19*sweep*sweep);
      return {x,y,r,tilt};
    };
    const tail = joint(1);
    const ss = sin(t-5.8);
    fin(g, tail.x+11,tail.y+3,194,113,-1,tail.tilt+ss*.34,t,black,cream,red,small?7:18);
    fin(g, tail.x+22,tail.y-4,177,105,1,tail.tilt+ss*.34,-t,black,cream,red,small?7:18);
    const dorsal = joint(.37), pelvic = joint(.62);
    fin(g,dorsal.x+91,dorsal.y-dorsal.r+26,257,101,-1,dorsal.tilt-.16,t*.76,black,cream,red,small?8:22);
    fin(g,pelvic.x,pelvic.y+pelvic.r-17,127,65,1,pelvic.tilt+.02,t+.42,black,cream,red,small?6:14);
    const body = [];
    for(const d of [-1,1]) for(let j=0;j<=45;j++){
      const q=joint(d<0 ? j/45 : 1-j/45);
      body.push(q.x-d*q.r*sin(q.tilt), q.y+d*q.r*cos(q.tilt));
    }
    poly(g,body,cream); g.save(); g.clip();
    // Discontinuous vermilion plates run from the gill cover to the tail.
    for(let i=0;i<7;i++) {
      const q=joint(.033+i*.165);
      const d = i%2===0 ? -.45 : .4;
      oval(g,q.x,q.y+d*q.r,95-i*4,q.r*(i%3===0?1.25:.69),q.tilt-.12,red);
      if(i%2!==0) oval(g,q.x-21,q.y-.6*q.r,33,32,q.tilt,black);
    }
    g.strokeStyle=black; g.lineWidth=small?2.6:1.7;
    g.beginPath();
    const cols = small ? (Ink.compact ? 10 : 15) : 27;
    for(let j=0;j<cols;j++) {
      const k=.304+j*.68/cols, q=joint(k), r=q.r;
      const count=small?4:8;
      for(let i=-count;i<=count;i++) {
        const z=(i+.5*(j%2))/count;
        const d=min(1,abs(z));
        const yy=(z<0?-1:1)*r*sin(d*PI*.49);
        const xx=q.x-yy*q.tilt, dy=r*(1-.44*d)/count;
        const l=492/cols;
        g.moveTo(xx,q.y+yy-dy);
        g.bezierCurveTo(xx-l,q.y+yy-dy*.62,xx-l,q.y+yy+dy*.62,xx,q.y+yy+dy);
        if(!small && (i+j)%3!==0) {
          g.moveTo(xx+1,q.y+yy-dy*.74);
          g.bezierCurveTo(xx-l*.73,q.y+yy-dy*.5,xx-l*.73,q.y+yy+dy*.5,xx+1,q.y+yy+dy*.74);
        }
      }
    }
    g.stroke();
    if (!small) {
      for (let j=0;j<9;j++) {
        g.beginPath();
        for(let i=0;i<50;i++) {
          const q=joint(i/50), k=.84+j*.018;
          g.lineTo(q.x-q.r*q.tilt*k,q.y+q.r*k);
        }
        g.lineWidth=j%3===0?2:1;g.strokeStyle=black;g.stroke();
      }
    }
    g.restore(); poly(g,body,black,4.5);
    const gill=joint(.275), eye=joint(.098);
    for(let i=0;i<3;i++) {
      const x=gill.x+14*i;
      bezier(g,x,gill.y-78,x+51,gill.y+16,x-79,gill.y-2,x+15,gill.y+94,i?2:5.4,black);
    }
    at(g,eye.x,eye.y-15,1,1,-.24);
    circle(g,0,0,29,black); circle(g,0,0,24,brass);
    ticks(g,22,24,-6,1.7,black,4,t*.33);
    circle(g,0,0,14,black);circle(g,4,-4,4.8,cream);
    g.restore();
    const jaw=joint(0);
    bezier(g,jaw.x+1,jaw.y+5,325,jaw.y+2,320,jaw.y+28,306,jaw.y+25,5,black);
    for(let j=0;j<2;j++) {
      const v=t*.89+j;
      bezier(g,jaw.x-3,jaw.y+9,436,86,286,188+31*sin(v),141+22*cos(t),130+j*17+33*sin(v),4-j,black);
      bezier(g,141+22*cos(t),130+j*17+33*sin(v),57,116+34*sin(v),86,191+26*sin(v),-15,174+46*sin(v-.59),2.6-j,black);
    }
    fin(g,gill.x-9,gill.y+29,161,91,1,-.145+.25*sin(t+.35),t,black,cream,red,small?8:21);
    if (!small) {
      at(g,gill.x-4,gill.y+32,1,1,t*.32);
      circle(g,0,0,28,black);circle(g,0,0,23,brass);ticks(g,21,22,-8,2.4,black);
      circle(g,0,0,11,black);cross(g,0,0,6,cream,2);g.restore();
    }
    g.restore();
  }
  function ridge(seed, ink, paper) {
    return cached('range'+seed+ink+paper,2048,511,(g,w,h)=>{
      const rng=random(seed), wave=phase=>sin(phase*TAU);
      const y = x => {
        const f=x/w;
        return 250 + 91*wave(f*3+.02) + 61*wave(f*6-.27) + 23*wave(f*17)
          + 18*wave(f*24+.32) + 12*wave(f*57) + 8*wave(f*125);
      };
      const p = [0,h];
      for(let j=0;j<=w;j+=4) p.push(j,y(j)+rng(-9,9));
      p.push(w,h);poly(g,p,ink);
      g.save();g.clip();
      for(let j=0;j<(Ink.compact?434:990);j++) {
        const x=rng(0,w), u=y(x);
        let l=rng(0,119) * (y(x+43)>u?2:.54);
        if (j%3===0) l+=67;
        poly(g,[x-2,u-4,x+6,u+18,x+l*.3,u+l*.64,x+l*.83,u+l,x+l*.28,u+l*.65,x+1,u+17],paper);
      }
      for(let j=0;j<148;j++) {
        const x=rng(0,w), v=rng(330,506), l=rng(23,245);
        box(g,x,v,l,rng(.3,2.3),paper);
      }
      g.restore();
    });
  }
  function clouds(s, ink, speed, opacity=1) {
    const {g,w,h,t,cy}=s;
    const mist = cached('cloud'+ink,1600,706,(q,width,height)=>{
      const rng=random(6490);
      for (let i=0;i<12;i++) {
        const x=rng(0,1600),y=rng(12,height),u=rng(124,461);
        for (let j=0;j<6;j++) {
          const d=u*rng(.23,.66);
          const xo=x+rng(-.32,.32)*u, yo=y+rng(-18,18), ht=rng(2,23);
          q.beginPath();q.roundRect(xo-d,yo-ht*.5,d*2,ht,ht/2);
          q.fillStyle=ink;q.fill();
        }
        line(q,x-u,y+7,x+u,y+7,1.84,ink);
      }
    });
    g.save();g.globalAlpha*=opacity;
    Avenue.repeat(g,mist,1715,751,-t*speed,cy+231,w);
    g.restore();
  }
  function water(s, y, x, wSun) {
    const {g,w,h,t,p:[paper,ink,red,mist,mid,gold]} = s;
    const rng=random(8228);
    box(g,0,y,w,h-y,paper);
    for(let j=0;j<(Ink.compact?205:345);j++) {
      const z=pow(rng(),1.6), d=y+z*(h-y), b=rng(-1,1);
      const u = x+wSun*b*(.91-.72*z) + 35*sin(t*2+z*63)*z;
      const len=rng(2,151)*(1-.46*z);
      box(g,u-len*.5,d,len,1+z*3,j%3===0?gold:red);
      const a=(rng(0,w)+t*(8+37*z))%w;
      box(g,a,d,len*rng(.16,1.03),rng(.7,3),abs(x-a)<wSun*.61 ? paper : j%4===1?ink:mid);
    }
    line(g,0,y,w,y,2,ink);
  }
  function surf(g, x, y, k, a, ink, light, foam) {
    at(g,x,y,k,k,a);
    g.beginPath();g.moveTo(-630,288);
    g.bezierCurveTo(-332,200,-320,-124,-89,-119);
    g.bezierCurveTo(36,-124,61,-27,1,34);
    g.bezierCurveTo(-22,-23,-67,-37,-122,17);
    g.bezierCurveTo(-279,158,79,258,408,278);
    g.lineTo(410,556);g.lineTo(-629,569);g.closePath();
    g.fillStyle=ink;g.fill();
    for(let j=0;j<23;j++) {
      const d=j*6;
      bezier(g,-542+d*1.7,327,-323+d,129,-300+d*.43,-105+d*.38,-67,-113+d*.54,j%3?1.8:4,j%3?light:foam);
    }
    for(let j=0;j<14;j++){
      const d=j*4;
      bezier(g,-91,-116+d*1.3,-234-d,22,-258-d,212+d,302-d,302+d,2,light);
    }
    const rng=random(37);
    for(let j=0;j<107;j++) {
      const a=rng(-2.93,.28),r=rng(.81,1.1);
      const x=-70+cos(a)*96*r,y=sin(a)*117*r;
      const length=rng(3,42);
      circle(g,x,y,rng(2,11),foam);
      if(j%4===0) bezier(g,x,y,x+length*.7,y-17,x+length,y+9,x+length,y+22,3.9,foam);
      circle(g,x+rng(-35,56),y+rng(-46,42),rng(1,4.7),foam);
    }
    g.restore();
  }
  function ocean(s) {
    const {g,w,h,cx,cy,t,u,beat,kick,still,v,p:[paper,ink,red,mist,mid,gold]}=s;
    const rising=v===1 || v===3, dusk=v>=2, d= rising?-1:1;
    const sunX=cx+d*(still?33:137-262*u), sunY=cy-84+48*sin(t*.46);
    const base=cy+228;
    at(g,sunX,sunY,1,1);
    rays(g,83,213,3100,.024,t*.045,mid);
    circle(g,0,0,298+kick*5,dusk?gold:red);
    for(let i=0;i<4;i++) {
      const a=PI*(1+i*.5)+t*.07;
      arc(g,0,0,322+7*i,a,a+1.41,2.2,ink);
    }
    if(dusk) {
      circle(g,73+sin(t*.36)*61,-42,247,paper);
      orbit(g,484,.37,.39,t*.51,ink,8);
      orbit(g,550,.45,-.29,t*.64,red,4);
    } else {
      ticks(g,308,137,15,1.25,ink,5,t*.033);
      for (const d of [-1,1]) cross(g,396*d,0,12,ink,2);
    }
    g.restore();
    clouds(s,dusk?mid:ink,18,.56);
    if (rising) {
      Avenue.repeat(g,Avenue.blocks(mid,paper,1),1973,725,62*t,cy-467,w,true);
      Avenue.repeat(g,Avenue.blocks(ink,paper),1573,578,103*t,cy-512,w,true);
      if(cy>480)box(g,0,0,w,cy-475,ink);
    } else Avenue.repeat(g,ridge(782,mid,mist),2064,468,-19*t,base+86,w);
    Avenue.repeat(g,ridge(278,mist,paper),1960,396,-39*t,base+103,w);
    const rng=random(605);
    for (let i=0;i<13;i++){
      const x=((rng()*w+ t*(25+2*i))%(w+123))-48;
      March.bird(g,x,cy-203+87*sin(i+t*.57),rng(.23,.86),2.5*t+i,ink);
    }
    water(s,base,sunX,223);
    field(s,ink,164,.74,.7);
    for(let i=0;i<3;i++){
      const a=t*.67+i*2.09;
      const x=cx+d*(408*cos(a)-278), y=cy-53+172*sin(a);
      fish(g,x,y,214+i*24,t*1.13+2*i,.24*cos(a),d,i%2+2);
    }
    const px=cx+d*(still?25:mix(-.56,.56,u)*min(w,1550));
    const py=cy+(rising?112-224*u:34)+47*sin(.8*t);
    const size= min(1110,w*.84) * (still ? .95 : .787+.31*sin(u*PI));
    fish(g,px,py,size,t*.78,rising? .31-.13*cos(t):.095*sin(t*.98),d,dusk?1:0);
    if(!rising) {
      for(const side of [-1,1]) {
        const y=base+134+sin(.87*t+side)*33;
        surf(g,cx+side*min(cx*.58,511),y,side===1?.71:.88,side*.04,mist,mid,ink);
        surf(g,cx+side*min(cx*.87,664),y+55,.91,.03,mid,paper,ink);
      }
    } else {
      const high=base+132+sin(t*1.24)*14;
      March.procession(g,w,high,145,beat*.5,129,1,0,[4,2,3,1,0,4,1,0],dusk?ink:K,paper,red);
      City.bridge(g,w,high,h,ink,paper,false);
    }
  }
  function paperBird(g,x,y,size,time,angle,ink,light,red) {
    at(g,x,y,size/178,size/178,angle);
    const wave=sin(time*2.27+.36), a=wave*93, b=26*cos(time*2.27);
    poly(g,[-61,7,-52,-9,67,-13,112,-2,68,-1,47,13,-25,16],light);
    poly(g,[-16,0,-34,-a-19,-110,-a-29,8,18],red);
    poly(g,[-106,-a-27,-12,-1,3,4,-59,-a-8],light);
    poly(g,[-67,13,-127,1,-5,-7,54,-6,71,-24,91,-20,119,-8,76,-12,53,9,-26,23],ink);
    poly(g,[-17,4,47,6,68,-13,79,-16,53,10,-23,20],red);
    poly(g,[-26,8,-70,b-a,-56,b-a-31,-48,b-a-38,7,5],ink);
    poly(g,[-58,b-a-25,-28,0,-11,4,-47,b-a-34],light);
    circle(g,81,-18,2.5,light);g.restore();
  }
  function stillwater(s) {
    const {g,w,h,cx,cy,u,t,kick,still,p:[paper,ink,red,mist,mid,gold]}=s;
    const y=cy+109, x=cx+79*sin(.28*t);
    circle(g,x,cy-94,238,gold);
    circle(g,x,cy-94,261,ink,1.4);
    circle(g,x,cy-94,273,ink,1);
    clouds(s,mid,13,.77);
    Avenue.repeat(g,ridge(78,mid,mist),1850,418,-15*t,y+39,w);
    Avenue.repeat(g,ridge(539,mist,paper),2060,247,24*t,y+16,w);
    water(s,y,x,188);
    const rng=random(203);
    for(let i=0;i<24;i++) {
      const d=rng(.15,1), u=i/24;
      const bx=(u*(w+600)+t*d*166)%(w+600)-281;
      const by=cy-132-57*d+112*sin(d*2.4+u*7+t*.36);
      paperBird(g,bx,by,88*d,t*1.43+i,-.17*cos(u*TAU+t),ink,paper,red);
    }
    paperBird(g,cx+(still?0:(u-.5)*w*1.34),cy+33+67*sin(t*.63),276,t,-.12,ink,paper,red);
    field(s,ink,109,.56,.73);
    for (let i=0;i<9;i++){
      const dx=(i-4)*299+sin(t*.13)*85-199;
      const y0=y+92+abs(dx)*.16;
      line(g,cx+dx,y0,cx+dx,y0-115,4.3,ink);
      line(g,cx+dx-21,y0-106,cx+dx+21,y0-106,4.5,ink);
      if(i<8) City.wires(g,cx+dx,y0-110,cx+dx+299,y+92+abs(dx+299)*.16-110,57,3,1,ink);
      line(g,cx+dx,y0+2,cx+dx-7,y0+98,2.1,mid);
    }
  }
  return { fish, ridge, clouds, water, surf, ocean, paperBird, stillwater };
})();
