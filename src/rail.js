/* A track in camera space. Project bridge, rails, masonry, windows, wire and
   overhead frames from the same z slices. A bank rotates the entire camera. */
'use strict';
const Rail = (() => {
  const { PI, TAU, sin, cos, pow, min, max, abs, floor, mix, clamp, fract, smooth,
    random, BLACK: K, PAPER: W, RED: R, line, circle, poly, box, oval, arc, at,
    ticks, cross, radial } = Ink;
  const { cached, rays, compass, field, lettering } = Stage;
  const slice = 248;
  const kanji = ['放送', '夢', '流通', '受信', '劇場', '空想', '電気', '無限', '増幅', '出口', '行進'];
  const plans = Ink.range(137, i => {
    const r = random((i + 20) * 1137);
    return [0,1,2,3].map(k => ({
      width: r(95, 327),
      edge: k > 1 ? r(460, 891) : r(197, 332),
      height: k > 1 ? -r(317, 850) : -r(-71, 386),
      sign: r() > .53, mark: kanji[floor(r(0,kanji.length))],
      lamp: r() > .5, shutter: r() > .4, tank: r() > .61,
      lit: r(.12,.9)
    }));
  });
  function building(g, a, b, side, model, colors, detail, upside) {
    const { width, edge, height, lamp, shutter, sign, mark, tank, lit } = model;
    const [fg, shade, windows, signal, paper] = colors;
    const x = a.x + side * edge * a.s, x1 = b.x + side * edge * b.s;
    const y = a.y + height * a.s, y1 = b.y + height * b.s;
    const l = 311 - height, w = width * a.s * side;
    const depth = l * a.s, far = l * b.s;
    poly(g, [x,y,x1,y1,x1,y1+far,x,y+depth], shade);
    box(g,x,y,w,depth,fg);
    if (!detail) return;
    box(g, x, y, w, 7*a.s, windows);
    box(g,x - side*2*a.s,y-4*a.s,w+side*4*a.s,4*a.s,fg);
    const rows = min(18, floor((l - 20)/32));
    if (detail > 1) {
      g.beginPath();
      for (let j = 0; j < rows; j++) {
        const z = (j * 32 + 18), u = y + z * a.s, v = y1 + z * b.s;
        g.moveTo(x,u); g.lineTo(x1,v);
        g.lineTo(x1,v+b.s*13); g.lineTo(x,u+a.s*13);
      }
      g.fillStyle = fg; g.fill();
      for (let j = 0; j < 6; j++) {
        const k = j / 6;
        line(g,mix(x,x1,k),mix(y,y1,k),mix(x,x1,k),mix(y+depth,y1+far,k),
          max(1,mix(a.s,b.s,k)*6),shade);
      }
      if (!shutter) {
        for (let j = 0; j < rows; j++) {
          const d = (j * 32 + 19) * a.s;
          const color = ((j + floor(edge)) % 7 === 1 && lamp) ? signal : windows;
          box(g,x + w * .08,y + d,w * .83, (j % 3 ? 4 : 6) * a.s,color);
        }
      } else {
        for (let j = 0; j < 9; j++) box(g,x + w * (j + .8)/10,y+16*a.s,w*.027,depth - a.s * 18,shade);
        for (let j = 0; j < rows; j++) {
          const d = (j * 32 + 19) * a.s;
          if (j % 4 !== 3) box(g,x + w * (.1 + (j % 3) * .2),y+d, w * .16, 8 * a.s, lamp ? signal : windows);
        }
      }
    }
    if (sign && !upside && l > 180) {
      const cx = x + side * a.s * 23, h = 68 * mark.length + 24;
      box(g,cx - 35*a.s,y+7*a.s,70*a.s,h*a.s,paper);
      box(g,cx - 32*a.s,y+10*a.s,64*a.s,(h-6)*a.s,signal);
      if (detail > 1) {
        for (let j = 0; j < mark.length; j++) {
          const tile = cached('glyph'+paper+mark[j],96,96,q => lettering(q,mark[j],48,48,81,paper));
          g.drawImage(tile,cx-32*a.s,y+(16+j*66)*a.s,64*a.s,64*a.s);
        }
      }
    }
    const atop = x + w * .43;
    box(g,atop,y-21*a.s,w*.37,21*a.s,fg);
    if (tank) {
      if (detail > 1) City.tank(g,atop + w*.14,y-20*a.s,a.s*.97,fg,shade);
      else box(g,atop,y-88*a.s,w*.28,68*a.s,fg);
    } else {
      const d = (45 + lit * 154) * a.s;
      line(g, atop,y,atop,y-d,max(1,3*a.s),fg);
      line(g,atop-9*a.s,y,atop,y-d*.69,max(1,2*a.s),fg);
      circle(g,atop,y-d,max(1.8,3.6*a.s),signal);
    }
  }
  function crossing(g, a, b, dark, bright, accent, w, rise, index) {
    const v = rise, x = w, y = v - 12;
    for (const d of [-1,1]) {
      const l = a.x + x*d*a.s, u=a.y-y*a.s;
      box(g,l-6*a.s,u,12*a.s,(v+120)*a.s,dark);
      box(g,l-2*a.s,u,2*a.s,(v+120)*a.s,bright);
      line(g,l,u+a.s*61,l-47*d*a.s,u,5*a.s,dark);
      line(g,l+13*d*a.s,u,l-49*d*a.s,u,6*a.s,dark);
      line(g,l-49*d*a.s,u,l-49*d*a.s,u-16*a.s,4*a.s,dark);
      line(g,l-49*d*a.s,u-16*a.s,b.x+(x-49)*d*b.s,b.y-(y+16)*b.s,max(1.2,1.6*a.s),dark);
      box(g,l-18*a.s,u+80*a.s,36*a.s,41*a.s,dark);
      circle(g,l,u+100*a.s,11*a.s,accent);
      circle(g,l,u+100*a.s,6*a.s,bright);
    }
    const left = a.x - x * a.s, top = a.y - v * a.s;
    box(g,left,top,2*x*a.s,13*a.s,dark);
    box(g,left,top+2*a.s,2*x*a.s,1.5*a.s,bright);
    for (let j = 0; j < 3; j++) {
      const x = a.x + (j - 1) * 35 * a.s;
      box(g,x-16*a.s,top-10*a.s,32*a.s,31*a.s,dark);
      circle(g,x,top + 5*a.s,8*a.s,j === (index % 3) ? bright : accent);
    }
  }
  function road(g, a, b, i, colors, close) {
    const [ink,shadow,lamp,signal,paper] = colors;
    const band = (x,y,x1,y1,fill) => poly(g,[
      a.x+x*a.s,a.y+y*a.s, a.x+x1*a.s,a.y+y1*a.s,
      b.x+x1*b.s,b.y+y1*b.s, b.x+x*b.s,b.y+y*b.s],fill);
    const sleeper = (x,y,w,h,color) => box(g,a.x+x*a.s,a.y+y*a.s,w*a.s,h*a.s,color);
    band(-233,141,233,141,shadow);
    band(-152,125,152,125,ink);
    if (close) {
      for (let j = 0; j < 7; j++) {
        const d = j / 7, rate = a.s*b.s / (d*a.s+(1-d)*b.s);
        const yp = mix(a.y,b.y,d) + 125 * rate;
        box(g,mix(a.x,b.x,d)-79*rate,yp,158*rate,max(1,rate*2),i%3 ? shadow : lamp);
      }
    }
    for (const d of [-1,1]) {
      band(99*d,121,115*d,121,i%4 ? signal : shadow);
      band(128*d,108,141*d,108,paper);
      band(135*d,87,140*d,87,signal);
      band(38*d,121,45*d,121,lamp);
      band(38*d,121,45*d,125,shadow);
      band(58*d,124,60*d,124,paper);
      if (close) {
        sleeper(d*136-3,74,6,47,ink);
        sleeper(d*136-7,76,14,6,paper);
      }
    }
    if (i % 3) band(-2,123,2,123,signal);
  }
  function city(s) {
    const {g,w,h,t,beat,cx,cy,kick,down,u,v,still,p:[paper,ink,red,mist,shade,lamp]}=s;
    const night = v >= 2, reverse = v === 3, high = v === 1 || reverse;
    const bg = night ? '#070f1a' : paper, edge = night ? '#83b5bd' : '#d5cfb6';
    const skyline = night ? '#142334' : '#363832';
    const roof = night ? '#305775' : '#6f7066';
    const color = [night ? '#07121e' : K, roof, edge, red, night ? lamp : W];
    const fieldOfView = high ? 633 : 734;
    const focal = fieldOfView * (1 + kick * .021);
    const ahead = still ? 200 + t*54 : (reverse ? -1 : 1) * t * slice * (high ? 3.33333333 : 2.5);
    const slip = ((ahead % slice) + slice) % slice;
    const turn = still ? 0 : (high ? .31 * sin(t * .85) + PI * smooth(.18,.88,u) : .089*sin(t*1.1));
    const altitude = still ? 0 : (high ? -84 * sin(PI * u) : 15 * cos(t*1.44));
    at(g, cx, cy + (high ? 0 : 29), 1, 1, turn);
    box(g,-3100,-3100,6200,6200,night ? paper : W);
    const sunY = high ? -111 - 38 * sin(t*.35) : -186;
    at(g, 0, sunY, 1, 1);
    rays(g, 68, 115, 3200, .145, t*.022, night ? mist : '#d2cebd');
    const size = 172 + 61 * u + 3 * kick;
    circle(g,0,0,size,night ? lamp : R);
    compass(g,size + 14,t*.154,night ? ink : K,paper,red);
    Watcher.draw(g,0,0,size * 1.58,.31*sin(t*2),.1,0,1.04 + down*.51);
    g.restore();
    const far = cached('fog-city'+night, 1600, 440, q => {
      City.skyline(q,1600,440,x=>320 + sin(.006*x)*50,331,night ? mist : '#bdb9a8',edge,.86,false);
      City.skyline(q,1600,440,x=>367 + cos(.013*x)*35,52,night ? shade : '#878679',paper,.51,true);
    });
    for(let j=-1;j<2;j++)g.drawImage(far,-800+j*1600,-419,1600,440);
    box(g,-3400,16,6800,3200,skyline);
    const projected = z => {
      const d = max(39,z), k=focal/d;
      const shift = (high ? 131 : 56) * sin(d*.0015 + t*.95) * smooth(50,1940,d);
      return {s:k,x:(shift + (high ? 34 : 17)*sin(t*1.4))*k,y:(altitude+3*down)*k,z:d};
    };
    const n0 = 13700 + floor(ahead/slice);
    for(let j=19;j>=0;j--){
      const z = (j+1)*slice-slip, i=n0+j;
      const a = projected(z-slice), b = projected(z), plan = plans[i%plans.length];
      const detail = j>10 ? 0 : j>5 ? 1 : 2;
      if (j === 12 || j === 7 || j === 4) {
        g.save();g.globalAlpha = j === 12 ? .25 : .09;
        box(g,-2500,-2500,5000,5000,night ? '#0b4761' : W);g.restore();
      }
      for(const side of [-1,1]){
        const k = side === -1 ? 0 : 1;
        if(j > 1 && j < 20) building(g,a,b,side,plan[k+2],[skyline,shade,edge,red,paper],0,true);
        building(g,a,b,side,plan[k],color,detail,false);
        if (night && high) {
          g.save();g.scale(1,-1);
          building(g,a,b,-side,plan[k+2],[bg,shade,lamp,red,ink],detail>1?1:0,true);
          g.restore();
        }
      }
      road(g,a,b,i,color,detail>0);
      if (i%4===0 && j<23) {
        crossing(g,a,projected(z+slice*3),color[0],night?lamp:W,red,164,178,i);
      }
      if (j<8 && i%2===0) {
        for(const d of [-1,1]){
          const k = projected(z+slice);
          for (let j=0;j<3;j++) {
            const y = -128 + j*12;
            line(g, a.x+d*182*a.s, a.y+y*a.s, k.x+d*182*k.s,k.y+y*k.s, max(1.4,a.s*1.4),color[0]);
          }
        }
      }
    }
    g.restore();
  }
  return { city };
})();
