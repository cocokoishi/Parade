/* The title print doubles as a set. Its sky and two city planes are cached
   at display resolution. Only the articulated elements repaint each frame. */
'use strict';
const Cover = (() => {
  const { PI, TAU, sin, cos, min, max, abs, mix, clamp, fract, smooth, random,
    layer, BLACK: K, PAPER: W, RED: R, floor, line, circle, poly, box, oval, arc, at,
    ticks, cross, radial, flakes } = Ink;
  let set;
  function sun(g, x, y, r, magnet = true) {
    at(g, x, y, r / 400, r / 400);
    const rng = random(410028);
    if (magnet) {
      circle(g, 0, 0, 421, K, .9);
      circle(g, 0, 0, 450, '#15161283', 1);
      for (let i = 0; i < 5; i++) {
        const a = -.96 - i * .06;
        arc(g, 0, 0, 415 + i * 7.4, a, a + .42, i === 1 ? 2.6 : 1.1, K);
      }
      for (let i = 0; i < 120; i++) {
        const a = i * TAU / 120;
        if (i % 3 === 0 || i > 68 && i < 82 || i < 12) radial(g, a, 421, i % 10 === 0 ? 446 : 430, 1.1, K);
        if (i % 15 === 0) {
          circle(g, 421 * cos(a), 421 * sin(a), 4.2, K);
          circle(g, 421 * cos(a), 421 * sin(a), 7.5, K, 1.2);
          cross(g, 450 * cos(a), 450 * sin(a), 7, K, 1.3);
        }
      }
      oval(g, -8, 55, 584, 208, -.49, K, 1.15);
      oval(g, -8, 55, 622, 220, -.49, K, .6);
      oval(g, 36, 27, 580, 295, .62, K, .75);
      line(g, 0, -486, 0, 480, 1, K);
      line(g, -475, 0, 522, 0, .82, K);
      for (let i = 0; i < 98; i++) {
        const a = rng(0, TAU), d = rng(400, 521);
        if (i % 7 === 0) cross(g, d * cos(a), d * sin(a), rng(3, 7), K, .85);
        else circle(g, d * cos(a), d * sin(a), rng(.7, 2.9), i % 4 ? K : R);
      }
    }
    circle(g, 0, 0, 400, R);
    g.save(); g.clip(); flakes(g, -401, -401, 802, 802, .77);
    for (let i = 0; i < 3200; i++) {
      const x = rng(-400, 400), y = rng(-400, 400);
      line(g, x, y, x + rng(-.7, .7), y + rng(0, 3), rng(.3, 1.1), '#79100250');
    }
    g.restore(); g.restore();
  }
  function horizon(g, w, h, mobile) {
    const low = x => {
      const k = x / w;
      if (mobile) return h * (.908 - .085 * Math.pow(abs(k - .51) * 2, 3));
      return h * (.875 - .091 * smooth(.24, .42, k) + .043 * smooth(.41, .63, k) -
        .174 * smooth(.7, 1.03, k) - .042 * smooth(.165, 0, k));
    };
    City.skyline(g, w, h, x => low(x) - 37, 351, '#b5b2a6', W, .61, false);
    City.skyline(g, w, h, x => low(x) - 14, 468, '#817f74', W, .47);
    const rng = random(842);
    for (let i = 0; i < 22; i++) {
      const x = rng(0, w);
      if (x > .47 * w && x < .78 * w) continue;
      City.stack(g, x, low(x) + 23, rng(68, 136), rng(7, 14), '#53544b', W, i % 4 === 2);
    }
    City.skyline(g, w, h, low, 491, '#45463f', W, .72);
    if (mobile) return;
    const p = w * .427, q = w * .918, d = w * .323;
    City.pylon(g, d, h * .88, h * .228, '#54534a', 1);
    City.pylon(g, p, h * .875, h * .342);
    City.pylon(g, q, h * .8, h * .479, K, 1);
    for (const a of [.63, .773, .91]) {
      City.wires(g, d, h * (.88 - a * .228), p, h * (.875 - a * .342), 44, 2, 1, K, a * 27);
      City.wires(g, p, h * (.875 - a * .342), q, h * (.8 - a * .479), h * .196, 2, .98, K, a * 82);
      City.wires(g, q, h * (.8 - a * .479), w * 1.11, h * (.67 - a * .571), 74, 3, 1.25, K, a * 39);
    }
    for (let j = 0; j < 4; j++) {
      const k = .805 + .0112 * j;
      City.stack(g, k * w, .791 * h, (j % 2 ? .207 : .166) * h, 9 + j * 1.2, K, W, false);
    }
    City.pole(g, w * .864, .76 * h, .257 * h, K, .034);
    City.wires(g, w * .866, h * .51, w * .999, h * .45, 54, 4);
    City.wires(g, w * .866, h * .51, w * .759, h * .7, 58, 3);
    City.pole(g, w * .36, .866 * h, .187 * h, K, -.032);
    City.pole(g, .209 * w, .895 * h, .151 * h);
    City.wires(g, w * .36, h * .688, w * .209, h * .749, 52, 4, .86);
    for (let i = 0; i < 7; i++) {
      const k = i * .016 + .336;
      City.stack(g, w * k, .89 * h, (i % 4 ? .136 : .195) * h, 9, K, W, i % 2 === 0);
    }
  }
  function foreground(g, w, h, mobile, angle, y) {
    const rng = random(6262);
    at(g, 0, y, 1, 1, angle);
    City.bridge(g, w * 1.1, 0, h * .5, K, '#b5b0a1', false);
    g.restore();
    const level = x => {
      const k = x / w;
      if (mobile) return h * (.931 - .096 * Math.pow(abs(k - .5) * 2, 3));
      return h * (.879 - .049 * smooth(.314, .46, k) + .116 * smooth(.46, .49, k)
        - .25 * smooth(.782, .961, k) - .054 * smooth(.174, 0, k));
    };
    City.skyline(g, w, h, level, 7281, K, '#ccc5af', .87);
    if (!mobile) {
      City.truss(g, .474 * w, .838 * h, .474 * w, .586 * h, h * .019, 4, 9, 1.7, K);
      for (let j = 0; j < 3; j++) {
        const dir = j % 2 ? 1 : -1;
        City.horn(g, .474 * w, (.59 + j * .043) * h, (j ? .054 : .066) * h, -dir * (.48 - .13 * j), dir);
      }
      City.pole(g, w * .964, h * .844, .579 * h, K, .03);
      for (const q of [.291, .339, .432]) {
        City.wires(g, w * .977, h * q, w * 1.17, h * (q - .35), 83, 4, 1.84, K, floor(q * 66));
        City.wires(g, w * .977, h * q, w * .839, h * (q + .303), 73, 3, 1.37, K, floor(q * 38));
      }
      City.pole(g, .042 * w, h * .879, .244 * h, K, -.032);
      City.wires(g, -.03 * w, .595 * h, .037 * w, .646 * h, 14, 4, 1.1);
      City.wires(g, .037 * w, .646 * h, .209 * w, .792 * h, 58, 4, 1.2);
      for (let j = 0; j < 6; j++) {
        const x = rng(.909, .998) * w;
        City.stack(g, x, h * .794, rng(.183, .302) * h, rng(14, 25), K, W, j % 3 === 0);
      }
    }
    const base = h * (mobile ? .895 : .878);
    const grad = g.createLinearGradient(0, base - h * .04, 0, base + h * .034);
    grad.addColorStop(0, '#15161200'); grad.addColorStop(1, K);
    box(g, 0, base - h * .04, w, h, grad);
    flakes(g, 0, base + h * .04, w, h, .15);
  }
  function layout(w, h) {
    const mobile = w / h < 1.02, s = h / (mobile ? 1470 : 900);
    const x = w * (mobile ? .514 : .704), y = h * (mobile ? .319 : .433);
    const r = min(w * (mobile ? .339 : .226), h * (mobile ? .188 : .35));
    return { x, y, r, mobile, s };
  }
  function build(w, h, density) {
    const { x, y, r, mobile, s } = layout(w,h);
    const road = h * (mobile ? .904 : .921);
    const angle = mobile ? -.038 : -Math.atan(.141 * h / w);
    const sky = layer(w, h, g => {
      box(g, 0, 0, w, h, W);
      sun(g, x, y, r);
    }, density);
    const city = layer(w, h, g => {
      g.scale(s, s); horizon(g, w / s, h / s, mobile);
    }, density);
    const front = layer(w, h, g => {
      g.scale(s, s); foreground(g, w / s, h / s, mobile, angle, road / s);
    }, density);
    set = { w, h, x, y, r, mobile, sky, city, front, density, angle, road };
  }
  function draw(g, w, h, t, dx = 0, dy = 0, density = 1, window3D = false) {
    if (!set || set.w !== w || set.h !== h || set.density !== density) build(w, h, density);
    const { x, y, r, mobile, sky, city, front, angle, road } = set;
    g.drawImage(sky, 0, 0, w, h);
    if (window3D) {
      g.save(); g.globalCompositeOperation='destination-out';
      circle(g, x, y, Math.max(1,r-1), K); g.restore();
    } else {
      Watcher.crown(g, x, y, r * 1.56, .046 * t);
      const blink = 1 - smooth(.016, .179, abs((t + .48) % 7.2 - 5.02));
      Watcher.draw(g, x, y, r * 1.56, dx * .25 + .055 * sin(t * .6), dy * .24, blink, 1 + .058 * sin(t * 2.1));
    }
    const rng = random(470);
    for (let j = 0; j < 14; j++) {
      const k = (j > 7 ? -1 : 1);
      const a = k * (1.05 + rng(-.22, .38)), b = j > 7 ? rng(-.86, -.42) : rng(-.92, .2);
      const f = rng(.18, .57) * r / 285;
      March.bird(g, x + a * r + sin(t * .28 + a) * 22, y + b * r + cos(t * .61 + b * 2) * 9, f, t * 2.91 + j * 1.87);
    }
    g.drawImage(city, 0, 0, w, h);
    at(g, 0, road, 1, 1, angle);
    const size = h * (mobile ? .072 : .123);
    March.procession(g, w * 1.02, 0, size, t / 3.4 + .055, size * .93, -1, w * .12, [0,1,3,4,2,0,1,0,3,4]);
    g.restore();
    g.drawImage(front, 0, 0, w, h);
  }
  const release = () => { set = undefined; };
  return { sun, draw, release, layout };
})();
