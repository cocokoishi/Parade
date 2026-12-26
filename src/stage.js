/* Camera, pigment and a small print cache shared by the individual shots.
   The short side of the virtual film gate always measures 900 units. */
'use strict';
const Stage = (() => {
  const { PI, TAU, sin, cos, min, max, abs, floor, pow, smooth, random, layer, BLACK: K,
    PAPER: W, RED: R, line, circle, poly, box, oval, arc, at, ticks, cross, radial } = Ink;
  const palettes = {
    print: [W,K,R,'#aaa698','#716f66','#f8ca6b'],
    alarm: [R,K,W,'#bc2d1c','#882518','#f3b255'],
    dark: ['#131415',W,'#fa4325','#3a3832','#858071','#fece60'],
    dusk: ['#141c2e','#fce9b5','#f15536','#213f52','#35978f','#eec468'],
    jade: ['#073938','#f9eabd','#f54a2b','#115854','#5cb4a2','#ffca50'],
    mint: ['#95ddc4','#132a2a','#d63928','#61bca6','#30716a','#ffdc6f'],
    blue: ['#0f3769','#f8edce','#ff5030','#195488','#488dbc','#ffc04e'],
    gold: ['#f7bc55','#221e1a','#df3024','#eda350','#9d5135','#fff6cc'],
    eclipse: ['#160f21','#f7d285','#ee3731','#431e38','#9a2a40','#73d5c8']
  };
  const plates = new Map();
  let memory = 0;
  function cached(key, w, h, paint, ratio = 1) {
    // Long strips are minified heavily by the camera. Keep those plates
    // close to their projected size on machines with limited parallelism.
    if (Ink.compact && w*h > 260000) ratio *= .61;
    const id = key + ' ' + w + ' ' + h + ' ' + ratio;
    let img = plates.get(id);
    if (img) plates.delete(id);
    else {
      while (memory + w * h * ratio * ratio > 12800000 && plates.size > 0) {
        const first = plates.keys().next().value, el = plates.get(first);
        memory -= el.width * el.height;
        el.width = el.height = 1; plates.delete(first);
      }
      img = layer(w, h, paint, ratio);
      memory += img.width * img.height;
    }
    plates.set(id, img);
    return img;
  }
  // Registered rays are drawn in a single path to keep the centre clean.
  function rays(g, n, r0, r1, spread, phase, color) {
    const a = TAU / n;
    g.beginPath();
    for (let i = 0; i < n; i++) {
      const b = a * i + phase, c = b + a * spread;
      g.moveTo(r0 * cos(b), r0 * sin(b));
      g.lineTo(r1 * cos(b), r1 * sin(b));
      g.lineTo(r1 * cos(c), r1 * sin(c));
      g.lineTo(r0 * cos(c), r0 * sin(c));
      g.closePath();
    }
    g.fillStyle = color; g.fill();
  }
  function orbit(g, radius, incline, tilt, time, color, bead = 6, n = 3) {
    at(g, 0, 0, 1, 1, tilt);
    oval(g, 0, 0, radius, radius * incline, 0, color, 1.3);
    for (let i = 0; i < n; i++) {
      const a = time + i * TAU / n, s = bead * (1 + .57 * sin(a));
      circle(g, radius * cos(a), radius * sin(a) * incline, s, color);
    }
    g.restore();
  }
  function compass(g, radius, time, ink, light, secondary, amount = 1) {
    at(g, 0, 0, radius / 400, radius / 400, time);
    circle(g, 0, 0, 396, ink, 2.4);
    circle(g, 0, 0, 403, ink, 1.1);
    ticks(g, 392, 180, -25, 2.4, ink, 5);
    for (let i = 0; i < 12; i++) {
      const a = TAU * i / 12;
      arc(g, 0, 0, 412, a, a + .42, i % 3 ? 1.4 : 6.5, ink);
      circle(g, cos(a) * 428, sin(a) * 428, 4.6, i % 3 ? ink : secondary);
      if (i % 3) continue;
      radial(g, a, 348, 479, 2.3, ink);
      circle(g, cos(a) * 415, sin(a) * 415, 10, light);
      circle(g, cos(a) * 415, sin(a) * 415, 10, ink, 2.2);
      cross(g, cos(a) * 415, sin(a) * 415, 6, ink, 1.6);
    }
    if (amount) {
      ticks(g, 344, 72, 18, 2, ink, 4, -time * 1.8);
      circle(g, 0, 0, 343, ink, 1.4);
    }
    g.restore();
  }
  function lettering(g, text, x, y, height, ink, align = 'center', width = 99999) {
    g.save();
    g.font = '900 ' + height + 'px "Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Microsoft YaHei",sans-serif';
    g.textBaseline = 'middle'; g.textAlign = align;
    g.fillStyle = ink; g.fillText(text, x, y, width);
    g.restore();
  }
  function field(s, color, count, depth = 1, speed = 1) {
    const {g, w, h, t} = s, rng = random(1922);
    g.save(); g.fillStyle = color;
    for (let i = 0; i < (Ink.compact ? count * .61 : count); i++) {
      const k = rng(.2, 1), x = (rng() * w + w + (t * k * speed * 22) % w) % w;
      const y = (rng() * h + h - t * k * speed * 16 % h) % h;
      const d = (1 + k * k * 3.3) * depth;
      g.globalAlpha = .15 + .67 * k;
      if (!(i % 24)) cross(g, x, y, d * 2, color, 1.6);
      else g.fillRect(x, y, d, d);
    }
    g.restore();
  }
  return { palettes, cached, rays, orbit, compass, lettering, field };
})();
