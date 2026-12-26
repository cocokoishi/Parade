/* An engraved eye. Lids, sclera, iris fibres, pupil and glints live on
   different plates so that the gaze, blink and dilation can be independent. */
'use strict';
const Watcher = (() => {
  const { TAU, PI, sin, cos, pow, abs, min, max, mix, random, layer, BLACK: K, PAPER: W,
    RED: R, at, line, circle, oval, poly, arc, ticks, radial, bezier, flakes } = Ink;
  let iris, lids, white, halo;
  const sweep = t => pow(max(0, sin(t * PI)), .91);
  const rim = (t, side, d = 0) => {
    const m = sweep(t), x = t * 994 - 497;
    const slope = 25 - 43 * t - 10 * sin(3 * PI * t);
    const upper = -202 * (1 + .27 * (.5 - t)) * m;
    const lower = (141 + 74 * (t - .5)) * m + 13 * Math.exp(-((t - .06) ** 2) * 600);
    return [x, slope + (side < 0 ? upper : lower) + side * d * (.14 + .86 * m)];
  };
  function path(g, blink) {
    g.beginPath();
    for (let i = 0; i <= 64; i++) {
      const t = i / 64, lo = rim(t, 1), hi = rim(t, -1);
      g.lineTo(hi[0], mix(hi[1], lo[1], blink));
    }
    for (let i = 64; i >= 0; i--) g.lineTo(...rim(i / 64, 1));
    g.closePath();
  }
  function engraveIris(g) {
    g.translate(214, 214);
    const r = random(9289);
    circle(g, 0, 0, 202, K);
    circle(g, 0, 0, 194, '#d6cab0');
    // The zigzag collarette divides the long ciliary strokes from the pupil.
    const fold = a => 109 + 5 * sin(14 * a) + 9 * cos(27 * a) + 4 * sin(79 * a) + 3 * cos(132 * a);
    for (let i = 0; i < 1840; i++) {
      const a = i * TAU / 1840;
      const f = fold(a), a1 = a + .022 * sin(a * 39), a2 = a + .014 * sin(22 * a);
      const d = r(164, 209), h = r(88, 119), l = r(127, 177);
      poly(g, [cos(a) * d, sin(a) * d, cos(a1) * l, sin(a1) * l,
        cos(a2) * h, sin(a2) * h, cos(a1 + r(0, .021)) * l, sin(a1 + .008) * l],
      i % 7 ? K : W);
      const s = r(64, 90);
      poly(g, [cos(a) * s, sin(a) * s, cos(a2) * f, sin(a2) * f,
        cos(a + .023) * s, sin(a + .023) * s], K);
      if (r() < .7) radial(g, a, f - r(1, 8), f + r(1, 15), r(.3, 1.6), W);
      if (r() < .9) radial(g, a, r(148, 190), 195, r(.4, 2.4), K);
      if (r() < .55) radial(g, a, r(74, 98), f + r(0, 10), .66, W);
      if (i % 3 === 0) arc(g, 0, 0, r(126, 192), a, a + r(0, .12), .7, '#151612ad');
    }
    circle(g, 0, 0, 194, K, 6);
    circle(g, 0, 0, 186, '#151612b3', 1.5);
    circle(g, 0, 0, 83, K);
    ticks(g, 82, 157, 12, 1.1, K);
    for (let j = 0; j < 300; j++) {
      const a = r(0, TAU), d = r(77, 191);
      oval(g, cos(a) * d, sin(a) * d, r(.3, 1.6), r(.6, 3.8), a + PI / 2, j % 3 ? W : K);
    }
  }
  function engraveWhite(g) {
    g.translate(520, 236);
    path(g, 0); g.clip(); g.fillStyle = W; g.fillRect(-520, -236, 1040, 430);
    const r = random(424);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 620; i++) {
        const t = (i + .3) / 621, d = abs(2 * t - 1);
        const [x, y] = rim(t, s), l = r(.7, 1.1) * (16 + 128 * d * d + (s < 0 ? 54 : 0)) * sweep(t);
        const w = (t - .5) * l * .72;
        poly(g, [x - 2, y, x + w - 1, y - s * l * .52, x + w * 1.55, y - s * l, x + w + .8, y - s * l * .52, x + 1.6, y], K);
      }
      for (let j = 0; j < 41; j++) {
        let start = r(.01, .25), end = start + r(.02, .23);
        if (j % 2) [start, end] = [1 - end, 1 - start];
        const a = j * 5;
        g.beginPath();
        for (let i = 0; i < 16; i++) {
          const t = mix(start, end, i / 15), [x, y] = rim(t, s, -a);
          g.lineTo(x, y + r(-.7, .7));
        }
        g.lineWidth = r(.6, 1.6); g.strokeStyle = K; g.stroke();
      }
    }
  }
  function engraveLids(g) {
    g.translate(628, 440);
    const r = random(96231);
    for (const s of [-1, 1]) {
      const upper = s < 0;
      const contour = (t, d) => {
        const [x, y] = rim(t, s, d);
        return [x + (t - .49) * d * .98, y + sin(PI * t * 2.6) * d * .065];
      };
      const band = (start, end, d, w, color, taper = 1) => {
        const p = [];
        for (let j = 0; j < 2; j++) {
          for (let i = 0; i <= 80; i++) {
            const q = j ? 1 - i / 80 : i / 80, t = mix(start, end, q);
            const a = d + r(-.65, .65) + (j ? w * (1 - taper * (1 - sweep(q))) : 0);
            p.push(...contour(t, a));
          }
        }
        poly(g, p, color);
      };
      band(.001, .999, -4, upper ? 37 : 18, K, .2);
      band(.007, .98, upper ? 25 : 21, upper ? 42 : 17, W, .5);
      band(.014, .986, upper ? 38 : 19, upper ? 15 : 5, K);
      band(.075, .971, upper ? 73 : 53, upper ? 9 : 4, K);
      for (let i = 0; i < (upper ? 30 : 23); i++) {
        const d = (upper ? 44 : 27) + i * 4.82;
        const t = r(.02, .35), end = r(.7, .992);
        band(t * i / 28, end, d, r(.5, 4.8) * (1 - i / 46), K, .8);
        if (r() < .71) band(r(.012, .2), r(.46, .96), d + 2.2, 1.4, W);
      }
      for (let i = 0; i < 350; i++) {
        const t = (i + .5) / 350, base = r(11, 53);
        const d = r(.45, 1.12) * (upper ? 175 : 128) * (.68 + .32 * sin(PI * t));
        const [x, y] = contour(t, base), [u, v] = contour(t + r(.02, .047) * (t < .5 ? -1 : 1), d);
        poly(g, [x - 1.5, y, u, v, x + r(.2, 2.6), y], (i % 5 === 0) ? W : K);
      }
      // Splayed ends are cut like a line engraving rather than a soft shadow.
      for (let i = 0; i < (upper ? 102 : 54); i++) {
        const t = r(.082, .986), [x, y] = contour(t, r(1, 16));
        const l = r(.2, 1) * (upper ? 102 : 69), lean = (t - .37) * 1.73;
        g.beginPath(); g.moveTo(x - 4, y);
        g.quadraticCurveTo(x + l * lean, y + s * l * .27, x + l * (lean + .14), y + s * l);
        g.quadraticCurveTo(x + l * lean + 1, y + s * l * .27, x + r(2, 9), y);
        g.fillStyle = K; g.fill();
      }
    }
    for (let i = 0; i < 35; i++) {
      const k = i % 2 ? 1 : -1, y = k * -18;
      const x = k * r(480, 506), d = r(-1, 1);
      bezier(g, x, y, x + k * 26, y + d * 11, x + k * 65, y + d * 33,
        x + k * r(65, 125), y + d * r(20, 89), r(.4, 3), K);
    }
  }
  function engraveHalo(g) {
    g.translate(802, 802);
    const r = random(449);
    for (let i = 0; i < 432; i++) {
      const a = i * TAU / 432, s = abs(sin(a));
      const inner = 480 - 153 * s + 64 * abs(cos(a * 2)) + r(-46, 34);
      const outer = (i % 18 === 0 ? 668 : r(483, 608)) + 52 * (1 - s);
      if (outer <= inner + 4) continue;
      const b = a + (i % 6 ? .0016 : .0045);
      poly(g, [cos(a) * inner, sin(a) * inner, cos(a) * outer, sin(a) * outer,
        cos(b) * inner, sin(b) * inner], i % 3 ? K : W);
    }
    circle(g, 0, 0, 456, K, 1.5);
    circle(g, 0, 0, 475, K, 3);
    circle(g, 0, 0, 483, K, 1.6);
    circle(g, 0, 0, 503, W, 1);
    ticks(g, 479, 192, 17, 2.2, K, 8);
    ticks(g, 457, 60, -22, 4, K, 5);
    for (let i = 0; i < 24; i++) {
      const a = i * TAU / 24;
      arc(g, 0, 0, 448, a + .02, a + .23, i % 4 ? 2.3 : 9, K);
      circle(g, cos(a) * 519, sin(a) * 519, i % 3 ? 3 : 6, K);
    }
  }
  function init() {
    if (iris) return;
    iris = layer(428, 428, engraveIris, 1.5);
    white = layer(1040, 430, engraveWhite, Ink.compact ? .76 : 1.25);
    lids = layer(1256, 880, engraveLids, Ink.compact ? .77 : 1);
    halo = layer(1604, 1604, engraveHalo, Ink.compact ? .61 : 1);
  }
  function draw(g, x, y, width, gazeX = 0, gazeY = 0, blink = 0, dilation = 1, angle = 0) {
    init();
    at(g, x, y, width / 1000, width / 1000, angle);
    const b = min(.998, max(0, blink));
    g.save(); path(g, b); g.clip();
    g.drawImage(white, -520, -236, 1040, 430);
    const u = gazeX * 146, v = gazeY * 74 - 15;
    at(g, u, v, 1, 1);
    g.drawImage(iris, -214, -214, 428, 428);
    circle(g, 0, 0, max(81, 91 * dilation), '#0c0e0c');
    circle(g, -58 - u * .19, -48 - v * .15, 19, W);
    circle(g, -83 - u * .19, -21 - v * .15, 6.2, W);
    arc(g, 0, 0, 163, 3.68, 4.14, 6, W);
    arc(g, 0, 0, 155, 3.96, 4.35, 2.4, W);
    oval(g, 96, 84, 30, 6, -.69, '#fffde08a');
    g.restore(); g.restore();
    if (b < .012) g.drawImage(lids, -628, -440, 1256, 880);
    else {
      g.save(); g.beginPath(); g.rect(-650, -460, 1300, 918);
      g.moveTo(-620, 449); g.lineTo(-620, 22);
      for (let j = 0; j <= 52; j++) g.lineTo(...rim(j / 52, 1));
      g.lineTo(620, -18); g.lineTo(620, 449); g.clip('evenodd');
      g.translate(0, b * 152); g.scale(1, 1 - .91 * b);
      g.drawImage(lids, -628, -440, 1256, 880); g.restore();
      g.save(); g.beginPath(); g.moveTo(-620, 449); g.lineTo(-620, 26);
      for (let j = 0; j <= 52; j++) g.lineTo(...rim(j / 52, 1, -4));
      g.lineTo(620, -16); g.lineTo(620, 449); g.clip();
      g.drawImage(lids, -628, -440, 1256, 880); g.restore();
    }
    g.restore();
  }
  function crown(g, x, y, width, angle = 0) {
    init(); at(g, x, y, width / 1000, width / 1000, angle);
    g.drawImage(halo, -802, -802, 1604, 1604); g.restore();
  }
  return { draw, crown, init };
})();
