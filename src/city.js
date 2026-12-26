/* Infrastructure: all structures are built from the same few steel sections.
   A skyline can be baked into a plate, or rebuilt in perspective in the film. */
'use strict';
const City = (() => {
  const { TAU, PI, sin, cos, pow, min, max, floor, mix, abs, random, layer, BLACK: K, PAPER: W,
    RED: R, at, line, circle, box, oval, poly, arc, bezier, flakes } = Ink;
  function truss(g, x, y, x1, y1, w, w1, count, stroke, color, both = true) {
    const angle = Math.atan2(y1 - y, x1 - x) + PI / 2, h = Math.hypot(x1 - x, y1 - y);
    at(g, x, y, 1, 1, angle);
    line(g, -w, 0, -w1, -h, stroke * 1.8, color);
    line(g, w, 0, w1, -h, stroke * 1.8, color);
    for (let j = 0; j < count; j++) {
      const a = j / count, b = (j + 1) / count, l = mix(w, w1, a), r = mix(w, w1, b);
      const dir = j % 2 ? 1 : -1;
      line(g, -l, -a * h, l, -a * h, stroke, color);
      line(g, l * dir, -a * h, -r * dir, -b * h, stroke, color);
      if (both) line(g, -l * dir, -a * h, r * dir, -b * h, stroke, color);
    }
    g.restore();
  }
  function pylon(g, x, y, height, color = K, kind = 0) {
    at(g, x, y, height / 360, height / 360);
    truss(g, 0, 0, 0, -196, 43, 12, 6, 1.6, color);
    truss(g, 0, -196, 0, -260, 12, 10, 4, 1.4, color);
    truss(g, 0, -260, 0, -360, 10, 1, 7, 1.5, color);
    for (let i = 0; i < 3; i++) {
      const d = 228 + i * 47, w = (i === 1 ? 70 : i ? 48 : 65) * (kind ? .74 : 1);
      for (const s of [-1, 1]) {
        truss(g, 0, -d, s * w, -d - 8, 10, 2, 5, 1.35, color, false);
        line(g, 0, -d - 31, s * w, -d - 8, 1.2, color);
        for (let j = 0; j < 2; j++) {
          const u = (w - j * 9) * s, v = j ? 6 : 0;
          line(g, u, -d - 8, u, -d + 15 + v, 1.6, color);
          for (let k = 0; k < 5; k++) box(g, u - 2.65, -d - 5 + k * 3 + v, 5.3, 1.8, color);
        }
      }
    }
    for (let i = 0; i < 10; i++) {
      const d = i * 18, w = mix(43, 12, d / 196);
      line(g, -w, -d, w, -d - 18, 1.05, color);
    }
    line(g, -36, -340, 36, -340, 2, color);
    line(g, 0, -317, 32, -340, 2, color); line(g, 0, -317, -32, -340, 2, color);
    for (const s of [-1, 1]) line(g, s * 36, -347, s * 36, -340, 2, color);
    line(g, 0, -355, 0, -372, 2, color);
    circle(g, 0, -372, 3.8, R);
    g.restore();
  }
  function wires(g, x, y, x1, y1, sag, n = 4, w = 1, color = K, seed = 4) {
    const r = random(seed + 512), dx = x1 - x;
    for (let i = 0; i < n; i++) {
      const d = (i - (n - 1) / 2) * r(3, 10), u = y + d, v = y1 + d * 1.75;
      const b = sag * r(.68, 1.27);
      bezier(g, x, u, x + dx * .3, u * .65 + v * .35 + b,
        x + dx * .68, u * .32 + v * .68 + b * .94, x1, v, r(.6, 1.4) * w, color);
    }
  }
  function pole(g, x, y, size, color = K, tilt = 0) {
    at(g, x, y, size / 420, size / 420, tilt);
    poly(g, [-9, 0, -5, -425, 6, -425, 9, 0], color);
    for (const d of [410, 381, 295]) {
      const a = d === 381 ? 47 : 57;
      box(g, -a, -d, a * 2, 5, color);
      for (let j = -2; j <= 2; j++) {
        const u = j * (a - 6) / 2;
        line(g, u, -d, u, -d - 14, 3, color);
        for (let k = 0; k < 3; k++) box(g, u - 4, -d - 5 - k * 4, 8, 3, color);
        line(g, u, -d, 0, -d + 24, 1.8, color);
      }
    }
    for (const s of [-1, 1]) {
      const q = 320 + (s > 0 ? 20 : -2);
      line(g, 0, -q + 15, s * 28, -q + 15, 5, color);
      box(g, s * 17 - 13, -q - 28, 26, 43, color);
      box(g, s * 17 - 16, -q - 25, 32, 4, color);
      for (let j = 0; j < 3; j++) line(g, s * 18 + j * 4, -q, s * 19 + j * 4, -373, 2, color);
      bezier(g, s * 24, -381, 72 * s, -336, s * 57, -278, 0, -252, 2.4, color);
      for (let j = 0; j < 6; j++) box(g, -9, -261 + 7 * j, 18, 3, color);
    }
    g.restore();
  }
  function antenna(g, x, y, s, color) {
    at(g, x, y, s, s);
    line(g, 0, 0, 0, -94, 2, color);
    line(g, -9, 0, 0, -47, 1, color);
    line(g, 9, 0, 0, -47, 1, color);
    line(g, -35, -69, 33, -79, 2, color);
    for (let j = -3; j <= 3; j++) line(g, j * 9 - 6, -79 - j, j * 9 + 6, -69 - j, 1.5, color);
    g.restore();
  }
  function tank(g, x, y, s, color, light) {
    at(g, x, y, s, s);
    truss(g, 0, 0, 0, -47, 24, 21, 2, 2, color);
    oval(g, 0, -83, 29, 10, 0, color);
    box(g, -29, -83, 58, 43, color);
    oval(g, 0, -40, 29, 6, 0, color);
    for (let k = 0; k < 5; k++) box(g, -24 + k * 3, -82, 1 + k * .14, 39, light);
    for (let j = 0; j < 3; j++) box(g, -32, -81 + j * 16, 64, 3, color);
    g.restore();
  }
  function stack(g, x, y, h, w, ink, light, red) {
    at(g, x, y, w / 20, h / 190);
    poly(g, [-14, 0, -8, -190, 8, -190, 14, 0], ink);
    for (let i = 0; i < 6; i++) {
      const d = 189 - i * 24, v = 8 + i * .76;
      if (i % 2 === 0 && red) box(g, -v, -d, v * 2, 18, R);
      box(g, -v - 2, -d, v * 2 + 4, 3.3, ink);
      box(g, -v + .8, -d + 4, 1.35, 17, light);
    }
    line(g, 7, -176, 12, 0, 1, light);
    line(g, 10, -176, 15, 0, 1.3, ink);
    for (let i = 0; i < 32; i++) {
      const v = 6 + i * .16;
      line(g, v, -175 + i * 5.5, v + 5, -175 + i * 5.5, 1.1, ink);
    }
    g.restore();
  }
  function facade(g, x, base, w, h, ink, light, r, detail) {
    const y = base - h, pitch = w / (floor(w / r(6, 10)) + 1), cap = r(.05, .45) * w;
    box(g, x, y, w + .5, h, ink);
    box(g, x - 1, y, w + 2, 2.5, ink);
    if (r() > .2) box(g, x + r(.1, .54) * w, y - r(4, 15), w * .31, 16, ink);
    if (r() > .7) {
      for (let i = 0; i < w; i += 6) box(g, x + i, y - 8, 1, 8, ink);
      box(g, x, y - 8, w, 1, ink);
    }
    if (!detail) return;
    if (r() > .27) {
      box(g, x, y + 2, cap, h - 2, light);
      for (let i = 0; i < cap; i += 2.7) box(g, x + i, y + 2, 1, h, ink);
    }
    const sheets = r() < .21;
    for (let j = y + 6; j < base - 3; j += 9) {
      if (sheets && r() > .4) box(g, x + 2, j, w - 4, 1.4, light);
      else for (let i = x + 2; i < x + w - 2; i += pitch) {
        if (r() > .74) box(g, i, j, pitch * .57, r(1, 4), light);
      }
    }
    if (r() > .38) {
      for (let j = 0; j < 3; j++) box(g, x + w - 4 - j * 2, y - 2, 1, h + 2, ink);
      box(g, x + w - 2, y + 4, 1, h - 4, light);
    }
    const cx = x + w * r(.14, .85);
    if (r() < .22) antenna(g, cx, y, r(.27, .92), ink);
    else if (r() < .17) tank(g, cx, y + 2, r(.42, .87), ink, light);
    else if (r() < .46) {
      const d = r(18, 48);
      box(g, cx, y - d, r(2, 6), d, ink);
      box(g, cx - 1, y - d, 8, 3, ink);
    }
  }
  function skyline(g, width, base, level, seed, ink, light, scale = 1, detail = true) {
    const r = random(seed);
    let x = -50;
    while (x < width + 45) {
      const w = r(13, 58) * scale, h = max(3, base - level(x) + r(-29, 36) * scale);
      facade(g, x, base, w, h, ink, light, r, detail);
      x += w - 1;
    }
  }
  // Bell with a tapered throat, rolled lip, ribs and a suspended driver.
  function horn(g, x, y, size, angle, side, ink = K, light = W, lining = R) {
    at(g, x, y, size * side / 120, size / 120, angle);
    box(g, -14, -11, 34, 22, ink);
    oval(g, -14, 0, 5, 11, 0, ink);
    for (let i = 0; i < 3; i++) box(g, i * 4, -13, 2, 26, light);
    g.beginPath(); g.moveTo(12, -8);
    g.bezierCurveTo(69, -8, 86, -19, 116, -56);
    g.lineTo(116, 56); g.bezierCurveTo(86, 19, 69, 8, 12, 8);
    g.closePath(); g.fillStyle = ink; g.fill();
    for (let j = 0; j < 6; j++) {
      const f = (j + 1) / 7;
      bezier(g, 22, -8 + f * 9, 58, -6 + f * 5, 88, -18 + f * 14, 116, -54 + f * 56, j === 2 ? 3.4 : 1.25, light);
    }
    oval(g, 116, 0, 22, 59, 0, ink);
    oval(g, 116, 0, 19, 56, 0, light);
    oval(g, 116, 0, 17, 53, 0, ink);
    oval(g, 119, 2, 13, 48, 0, lining);
    oval(g, 112, 0, 9.5, 24, 0, ink);
    line(g, 106, 0, 123, 0, 8, ink);
    oval(g, 122, 0, 4, 8, 0, light);
    g.restore();
  }
  function bridge(g, width, y, height, ink = K, light = W, fence = true) {
    box(g, 0, y, width, height, ink);
    box(g, 0, y + 4, width, 1.4, light);
    box(g, 0, y + 18, width, 2, light);
    for (let x = 0; x < width; x += 62) {
      box(g, x, y + 5, 3, 12, light);
      box(g, x + 5, y + 5, 1, 12, light);
      circle(g, x + 13, y + 11, 1.6, light);
      circle(g, x + 55, y + 11, 1.6, light);
    }
    if (!fence) return;
    for (let x = 0; x < width; x += 26) box(g, x, y - 25, 2, 26, ink);
    box(g, 0, y - 24, width, 2, ink); box(g, 0, y - 14, width, 1, ink);
  }
  return { truss, pylon, wires, pole, antenna, tank, stack, facade, skyline, horn, bridge };
})();
