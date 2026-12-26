/* One gait cycle spans two beats. The supporting shoe travels backwards
   at the precise rate the body moves forwards. The knee is the intersection
   of the two leg bones' reach circles. */
'use strict';
const March = (() => {
  const { sin, cos, PI, TAU, abs, max, min, mix, floor, clamp, smooth, sqrt, fract, atan2,
    BLACK: K, PAPER: W, RED: R, circle, line, arc, box, poly, oval, ticks, at } = Ink;
  const STRIDE = 139;
  function leg(g, phase, hip, ink, light, near) {
    const p = fract(phase), a = (p - .5) * 2, air = p > .5 ? sin(a * PI) : 0;
    const x = p < .5 ? STRIDE * (.25 - p) : STRIDE * (a - .5) / 2 - 13 * sin(TAU * a);
    const y = -8 - air * (18 + 5 * sin(TAU * a));
    const d = Math.hypot(x, y - hip), k = sqrt(max(1, 48 * 48 - d * d * .25));
    const u = x / 2 + k * (y - hip) / d, v = (y + hip) / 2 - k * x / d;
    at(g, 0, hip, 1, 1, -atan2(u, v - hip));
    poly(g, [-12,-4, 12,-3, 10,27, 11,44, 7,54, -8,53, -7,47, -10,39], ink);
    if (near) poly(g, [-10,16, -6,38, -6,51, -4,33], light);
    g.restore();
    at(g, u, v, 1, 1, -atan2(x - u, y - v));
    poly(g, [-8,-5, 9,-3, 7,3, 8,8, 5,9, 7,11, 6,38, 10,47, -9,47, -7,40, -9,12, -6,3], ink);
    if (near) {
      poly(g, [-6,5, -4,32, -8,45, -3,35], light);
      line(g, -6, 0, 5, 4, 1.2, light);
    }
    g.restore();
    at(g, x, y, 1, 1, air * (.58 - .96 * a));
    poly(g, [-7,-3, 6,-5, 7,1, 18,4, 19,7, 16,8, 4,8, 0,6, -1,8, -7,8], ink);
    if (near) line(g, -7, -1, 7, -1, 1.1, light);
    g.restore();
  }
  function arm(g, a, b, ink, light, near) {
    at(g, 0, 0, 1, 1, a);
    circle(g, 0, 0, 8.7, ink);
    poly(g, [-8,-3, 8,-3, 8,15, 6,28, 8,34, -7,34, -9,31, -7,25], ink);
    if (near) poly(g, [6,-2, 7,29, 4,22], light);
    at(g, 0, 31, 1, 1, b);
    poly(g, [-7,-4, 6,-3, 7,5, 6,28, 4,30, 5,33, -6,33, -8,6], ink);
    if (near) line(g, -5, 5, -6, 28, 1.1, light);
    oval(g, 0, 36, 4.7, 8, -.18, ink);
    box(g, -6, 31, 11, 2, light);
    g.restore(); g.restore();
  }
  function banner(g, x, y, h, t, ink = K, cloth = R, light = W) {
    at(g, x, y, h / 220, h / 220, .112 + sin(t * PI * 1.5) * .021);
    line(g, 0, 0, 0, -220, 3.5, ink);
    circle(g, 0, -221, 4.3, ink);
    const edge = (q, upper) => {
      const phi = t * 5.4 - q * 7.2;
      return [-q * 123 + q * 6 * cos(phi), -214 + (upper ? 0 : 72) +
        q * (12 * sin(phi) + (upper ? 3 : 6) * sin(2 * phi) + 10)];
    };
    const fabric = [];
    for (let i = 0; i <= 40; i++) fabric.push(...edge(i / 40, true));
    for (let i = 40; i >= 0; i--) fabric.push(...edge(i / 40, false));
    poly(g, fabric, cloth);
    g.save(); g.clip();
    g.globalAlpha *= .16;
    for (let i = 0; i < 42; i++) {
      const f = i / 42, [x, y] = edge(f, true);
      const k = cos(t * 5.4 - f * 7.2);
      if (k > .3) line(g, x, y, x - k * 5, y + 90, 2.9, ink);
    }
    g.restore();
    line(g, -4, -211, -4, -144, 1.25, light);
    g.restore();
  }
  function television(g, ink, light, red, t) {
    poly(g, [-22,-16, 12,-19, 26,-13, 24,18, -9,21, -24,14], ink);
    poly(g, [-10,-14, 23,-13, 22,15, -11,17], light, 1.5);
    g.beginPath(); g.roundRect(-8, -11, 23, 24, 4); g.fillStyle = light; g.fill();
    for (let i = 0; i < 6; i++) box(g, -21, i * 3.2 - 7, 7, 1.2, light);
    circle(g, 19, -6, 1.9, light); circle(g, 18.5, .5, 1.9, red);
    circle(g, 5 + sin(t) * 3, .5, 6.2, red);
    for (let i = 0; i < 4; i++) box(g, 17, 5 + i * 2, 3, .8, light);
    line(g, -3, -17, -19, -34, 1.45, ink); line(g, -4, -16, 4, -28, 1.3, ink);
    circle(g, -19, -34, 1.7, ink);
  }
  function clock(g, ink, light, red, t) {
    circle(g, -4, 0, 23, ink);
    circle(g, 0, 0, 21, ink);
    circle(g, 0, 0, 18.2, light);
    ticks(g, 16, 12, -4, 1.7, ink, 3, .04);
    line(g, 0, 0, sin(2 * t) * 15, -cos(2 * t) * 15, 1.8, ink);
    line(g, 0, 0, sin(t / 3) * 10, -cos(t / 3) * 10, 2, red);
    circle(g, 0, 0, 2.2, red);
  }
  function walker(g, x, y, height, phase, kind = 0, direction = 1, ink = K, light = W, red = R, bannerScale = 1) {
    at(g, x, y, direction * height / 195, height / 195);
    const q = phase * TAU, pulse = sin(q), hip = -94 + cos(2 * q) * 3, bearing = kind === 3;
    leg(g, phase + .5, hip, ink, light, false);
    at(g, 5, hip - 48, 1, 1);
    if (!bearing) arm(g, .68 * cos(q), -.29, ink, light, false);
    else {
      line(g, 0, 0, 19, 23, 12, ink);
      line(g, 19, 23, 41, -5, 11, ink);
      banner(g, 22, 8 - hip - 50, 258 * bannerScale, phase * 1.2, ink, red, light);
    }
    g.restore();
    leg(g, phase, hip, ink, light, true);
    at(g, 0, hip, 1, 1, .066 + pulse * .045);
    poly(g, [-17,11, -12,-21, -14,-47, -8,-56, 8,-61, 17,-52, 19,-31, 14,-18,
      20,7, 11,6, 8,2, 6,8], ink);
    box(g, -4, -71, 13, 17, ink);
    poly(g, [1,-60, 12,-57, 16,-32], light);
    poly(g, [-3,-55, 6,-48, 2,-48, 14,-23, -4,-49, 2,-49], light);
    poly(g, [8,-55, 12,-55, 11,-50, 16,-40, 16,-32, 10,-49], red);
    line(g, -14, 5, 5, 7, 1.1, light);
    if (bearing) {
      line(g, -2, -50, 8, -23, 14, ink);
      line(g, 8, -23, 34, -25, 11, ink);
      line(g, 6, -16, 30, -18, 1.4, light);
      line(g, 25, -31, 26, -19, 3, light);
    } else {
      at(g, -3, -49, 1, 1);
      arm(g, -.69 * cos(q), -.37 - .13 * cos(q), ink, light, true);
      g.restore();
    }
    at(g, 4, -78, 1, 1, -.105 + .061 * cos(q * 2));
    switch (kind) {
      case 1: City.horn(g, -6, 4, 44, -.38, 1, ink, light, red); break;
      case 2: clock(g, ink, light, red, phase); break;
      case 4:
        // A bowler hat with an empty face.
        oval(g, 0, 1, 12, 17, -.08, ink); box(g, -14, -16, 29, 13, ink);
        oval(g, 0, -17, 14, 8, 0, ink); oval(g, 0, -7, 22, 3, 0, ink);
        box(g, -14, -11, 28, 1.4, light); oval(g, 9, 0, 5, 2.3, 0, red);
        break;
      default: television(g, ink, light, red, phase);
    }
    g.restore(); g.restore(); g.restore();
  }
  function procession(g, w, y, h, phase, gap, dir, offset, kinds, ink = K, light = W, red = R) {
    const step = STRIDE * h / 195;
    const travel = offset + phase * step, start = floor(-travel / gap) - 1;
    const last = start + Math.ceil(w / gap) + 4;
    for (let i = start; i < last; i++) {
      const d = i * gap + travel, kind = kinds[(i % kinds.length + kinds.length) % kinds.length];
      walker(g, dir > 0 ? d : w - d, y, h, phase + .04 * sin(i * 17.3), kind, dir, ink, light, red);
    }
  }
  function bird(g, x, y, scale, t, ink = K) {
    at(g, x, y, scale, scale, -.12);
    const h = -10 - 13 * sin(t);
    g.beginPath(); g.moveTo(-23, h);
    g.quadraticCurveTo(-12, h - 3, 0, -3);
    g.quadraticCurveTo(13, h - 6, 26, h - 2);
    g.quadraticCurveTo(13, h - 3, 1, 4);
    g.lineTo(-1, 4); g.quadraticCurveTo(-15, h - 1, -23, h);
    g.fillStyle = ink; g.fill();
    g.restore();
  }
  return { STRIDE, walker, procession, banner, television, clock, bird };
})();
