/* Signal I. An optical instrument turns into a broadcast network. */
'use strict';
const Signal = (() => {
  const { PI, TAU, sin, cos, sqrt, pow, min, max, abs, floor, mix, clamp, fract, smooth,
    random, BLACK: K, PAPER: W, RED: R, line, circle, poly, box, oval, arc, at,
    ticks, cross, radial, aperture, flakes } = Ink;
  const { cached, rays, compass, field, lettering, orbit } = Stage;
  function focus(s) {
    const {g, w, h, cx, cy, kick, beat, t, u, still, p:[paper, ink, red, gray]} = s;
    const open = still ? .98 : smooth(.08, 1.63, t);
    const zoom = still ? 1 : 1.42 - .67 * smooth(.16, 3.65, t) + .22 * u + .05 * kick;
    at(g, cx, cy, zoom, zoom, still ? 0 : -.16 * (1 - open));
    rays(g, 120, 341, 3600, .24 + .04 * sin(beat), .041 * t, gray);
    rays(g, 24, 350, 3600, .083, -.092 * t, ink);
    circle(g, 0, 0, 417, red);
    compass(g, 425, -.122 * t, ink, paper, red);
    Watcher.crown(g, 0, 0, 741, t * .16);
    const shift = [0, -.66, .22, .22, -.41, .73, .73, 0];
    const gaze = still ? .13 : mix(shift[floor(beat + 7) & 7], shift[floor(beat + 8) & 7], smooth(0, .16, fract(beat)));
    const blink = still ? 0 : 1 - smooth(.01, .27, abs(beat - 3.83));
    Watcher.draw(g, 0, 0, 799, gaze, .13 * sin(2.7 * t), blink, 1.1 + .47 * kick);
    for (let i = 0; i < 3; i++) orbit(g, 824 + i * 36, .42 + i * .08, .33 * t + i * 1.92, i * 3 + t, K, 10);
    if (open < .999) {
      g.save();
      g.beginPath(); g.rect(-5000, -5000, 10000, 10000);
      g.arc(0, 0, 552 + 41 * open + 1210 * smooth(.72,1,open), 0, TAU); g.clip('evenodd');
      box(g,-5000,-5000,10000,10000,K);g.restore();
      aperture(g, 613 + 1210 * smooth(.72,1,open), open * .986, .91 * open, 11, K, '#817966');
      compass(g, 595, open, W, K, R);
      circle(g, 0, 0, 14 * (1 - open), R);
      ticks(g, 546, 144, -30, 3.1, R, 6, -open);
      ticks(g, 683, 96, 72, 3, W, 8, open * .5);
    }
    g.restore();
    field(s, K, 88, .7);
  }
  function station(g, s, x, y, size, angle, pos, variant = 0) {
    const { t, beat, kick, still, p:[paper, ink, red, gray, mid, glow] } = s;
    const shell = cached('receiver', 592, 422, q => {
      q.fillStyle = '#10120f'; q.beginPath(); q.roundRect(5, 5, 582, 412, 32); q.fill();
      q.strokeStyle = '#988d72'; q.lineWidth = 3.5;
      q.beginPath(); q.roundRect(16, 16, 560, 385, 20); q.stroke();
      q.strokeStyle = '#423e33'; q.lineWidth = 7;
      q.beginPath(); q.roundRect(35, 39, 427, 337, 40); q.stroke();
      const cx = 514;
      for (let i = 0; i < 2; i++) {
        const cy = 90 + 100 * i;
        circle(q, cx, cy, 41, '#605d52');
        circle(q, cx, cy, 36, K);
        circle(q, cx, cy, 29, '#b5ae99');
        ticksAt(q, cx, cy, 25, 28, -5, 2, K);
        circle(q, cx, cy, 16, K);
      }
      for (let i = 0; i < 14; i++) box(q, 481, 242 + i * 7, 66, 3, '#706c59');
      box(q, 481, 356, 49, 8, W); circle(q, 545, 361, 5, R);
      flakes(q, 15, 13, 560, 386, .37);
    });
    at(g, x, y, size / 592, size / 592, angle);
    g.drawImage(shell, -296, -211, 592, 422);
    for (let j = 0; j < 2; j++) {
      const a = t * (j ? 1 : -.4) + j + pos;
      line(g, 218, -121 + 100 * j, 218 + 19 * cos(a), -121 + 100 * j + 19 * sin(a), 4, red);
    }
    g.translate(-48, -4); g.save();
    g.beginPath(); g.roundRect(-201, -154, 402, 308, [46,42]); g.clip();
    const shown = variant === 2 ? 0 : ((floor(beat * .5) + 91 + pos) % 4);
    box(g,-206,-160,412,320,shown === 1 ? ink : shown === 0 ? red : paper);
    if (variant === 1 && pos % 3 === 0) {
      at(g, 0, 0, 1, 1, t * .36);
      rays(g, 19, 33, 340, .48, 0, ink); circle(g, 0, 0, 96, red);
      March.walker(g, 0, 108, 211, beat / 2, 4, -1, ink, paper, red);
      g.restore();
    } else if (shown === 1 && variant !== 2) {
      const words = ['行進','反復','信号','同期','増殖','受信'];
      lettering(g, words[(pos + 96) % words.length], 0, -7, 170, paper);
      box(g, -159, 99, 318 * fract(beat * .5), 8, red);
    } else if (shown === 3) {
      at(g,0,0,3.95,3.95); March.clock(g, ink, red, paper, t); g.restore();
      ticksAt(g, 0, 0, 123, 60, -18, 2.25, ink);
    } else {
      circle(g, 0, 0, 148 + kick * 4, shown === 0 ? paper : red);
      Watcher.draw(g, 0, 0, 339, .44 * sin(t * 2.4 + pos), .21 * cos(t + pos),
        still ? 0 : 1 - smooth(.02, .18, abs(fract(beat * .25 + pos * .2) - .5)), 1 + kick * .27);
    }
    for (let i = -154; i < 155; i += 6) box(g, -201, i, 403, 2, '#14140e4a');
    box(g, -201, ((t * 117 + 1800 + pos * 18) % 332) - 159, 403, 19, '#f8f8dd38');
    g.restore(); g.restore();
  }
  function ticksAt(g, x, y, ...values) { g.save(); g.translate(x, y); ticks(g, ...values); g.restore(); }
  function monitors(s) {
    const {g,w,h,cx,cy,t,u,kick,beat,still,v,p:[paper,ink,red]} = s;
    box(g,0,0,w,h,K);
    const a = still ? 0 : v ? sin(t * .74) * .12 : -.24 + .39 * u;
    const size = still ? 517 : v ? 572 + sin(u * PI * 2) * 131 : 2040 - 1650 * smooth(0, .81, u);
    const cell = size * .717;
    const nx = Math.ceil((cx + abs(sin(a)) * cy) / size + .5), ny = Math.ceil((cy + abs(sin(a)) * cx) / cell + .5);
    at(g, cx, cy, 1, 1, a);
    for (let i = -nx; i <= nx; i++) for (let j = -ny; j <= ny; j++) {
      const x = i * size, y = j * cell;
      if (abs(x) > cx + size + cy * abs(a) || abs(y) > cy + cell + cx * abs(a)) continue;
      const pos = i + j * 7, here = !i && !j;
      station(g, s, x, y, size * (.983 + (here ? kick * .06 : 0)), 0, pos, here ? 2 : v);
    }
    g.restore();
  }
  function speakers(s) {
    const {g, cx, cy, t, u, kick, beat, still, v, p:[paper, ink, red, gray, mid, glow]} = s;
    const warp = still ? 1 : 1 + (v ? .4 : .04) * sin(PI * u) + pow(u, 7) * 2.8 + kick * .05;
    at(g,cx,cy,warp,warp,t * -.09);
    rays(g, 42, 110, 3000, .39, t * .24, gray);
    rays(g, 78, 250, 3000, .032, t * .19, ink);
    for (let j = 0; j < 3; j++) {
      const sign = j % 2 ? -1 : 1, count = 18 - 4 * j;
      const r = (j === 0 ? 547 : j === 1 ? 271 : 133) + kick * 11;
      at(g,0,0,1,1,(.35 + j * .16) * t * sign);
      circle(g,0,0,r,ink,10); circle(g,0,0,r + 16,ink,2);
      for (let i = 0; i < count; i++) {
        const a = TAU * i / count;
        const l = r * (.33 + j * .104) + 14 * sin(a * 4 + t * 3);
        City.horn(g, r * cos(a), r * sin(a), l, a + .47 + .21 * sin(t * 2.6), 1, ink, paper, red);
        radial(g,a + .5, r * .72, r + 25,3.2,ink);
      }
      g.restore();
    }
    circle(g, 0, 0, 132, red); compass(g, 131, t, ink, paper, red);
    Watcher.draw(g,0,0,206,0,.46 * sin(t*3),0,1+kick*.8);
    g.restore(); field(s, paper, 88, .95);
  }
  function chorusLine(s) {
    const {g,w,h,cx,cy,t,u,kick,beat,still,p:[paper,ink,red,gray]} = s;
    const scale = still ? 1 : 1 + u * .29;
    at(g,cx,cy,scale,scale,still ? 0 : sin(t * .7) * .067);
    const n = Math.ceil(h / 657);
    const eye = cached('stare', 450, 302, q => Watcher.draw(q, 225, 166, 373));
    for (let i = -n; i <= n; i++) {
      const y = 324 * i, dir = i % 2 ? -1 : 1;
      box(g, -cx-500, y - 152, w + 1000, 304, dir < 0 ? red : ink);
      const dx = (t * 219 % 486) * dir;
      for (let j = -Math.ceil(w / 900) - 1; j <= Math.ceil(w / 900) + 1; j++) {
        const x = j * 486 + dx;
        if (abs(x) > cx + 440) continue;
        circle(g, x, y, 132 + kick * 7, paper);
        if (i !== 0) g.drawImage(eye, x - 225, y - 166, 450, 302);
        else Watcher.draw(g, x, y, 388, -.68 * cos(t + j), .18, 0, 1.2 + kick * .5);
        cross(g, x + 243, y, 20, paper, 3.6);
      }
      line(g,-cx-500,y+159,cx+500,y+159,3,ink);
    }
    g.restore();
  }
  return { focus, station, monitors, speakers, chorusLine };
})();
