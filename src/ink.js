/* The common drawing desk. All coordinates in the illustration routines are
   local. A seeded stream keeps the print identical when jumping to a frame. */
'use strict';
const Ink = (() => {
  const TAU = Math.PI * 2, PI = Math.PI;
  const { sin, cos, sqrt, abs, floor, min, max, pow, atan2, hypot } = Math;
  const BLACK = '#151612', PAPER = '#f1ecdc', RED = '#e7351c';
  const compact = navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 2;
  const clamp = (x, a = 0, b = 1) => min(max(x, a), b);
  const mix = (a, b, t) => a + (b - a) * t;
  const fract = x => x - floor(x);
  const ease = t => (t = clamp(t), t * t * (3 - 2 * t));
  const smooth = (a, b, t) => ease((t - a) / (b - a));
  const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  function random(seed) {
    let s = seed >>> 0 || 1;
    return (a = 0, b = 1) => {
      s ^= s << 13; s ^= s >>> 17; s ^= s << 5;
      return mix(a, b, (s >>> 0) / 4294967296);
    };
  }
  function layer(w, h, fn, scale = 1) {
    const el = document.createElement('canvas');
    el.width = Math.max(1, Math.ceil(w * scale));
    el.height = Math.max(1, Math.ceil(h * scale));
    // These print plates contain thousands of pen strokes. Keep them on the
    // CPU even when the 3D canvas is backed by a software WebGL driver.
    const g = el.getContext('2d', {willReadFrequently:true});
    g.scale(scale, scale);
    if (fn) fn(g, w, h);
    return el;
  }
  function box(g, x, y, width, height, color) {
    if (color) g.fillStyle = color;
    g.fillRect(x, y, width, height);
  }
  function line(g, x, y, u, v, width, color) {
    if (color) g.strokeStyle = color;
    g.lineWidth = width;
    g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke();
  }
  function poly(g, points, color, width = 0, closed = true) {
    g.beginPath();
    for (let j = 0; j < points.length; j += 2) {
      if (j) g.lineTo(points[j], points[j + 1]); else g.moveTo(points[0], points[1]);
    }
    if (closed) g.closePath();
    if (width) { g.lineWidth = width; g.strokeStyle = color; g.stroke(); }
    else { g.fillStyle = color; g.fill(); }
  }
  function arc(g, x, y, r, start, end, width, color) {
    g.strokeStyle = color; g.lineWidth = width;
    g.beginPath(); g.arc(x, y, r, start, end); g.stroke();
  }
  function circle(g, x, y, r, color, width = 0) {
    if (width) { arc(g, x, y, r, 0, TAU, width, color); return; }
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = color; g.fill();
  }
  function oval(g, x, y, a, b, angle, color, width = 0) {
    g.beginPath(); g.ellipse(x, y, a, b, angle, 0, TAU);
    if (width) { g.strokeStyle = color; g.lineWidth = width; g.stroke(); }
    else { g.fillStyle = color; g.fill(); }
  }
  function bezier(g, x0, y0, a, b, c, d, x, y, width, color) {
    g.lineWidth = width; g.strokeStyle = color;
    g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(a, b, c, d, x, y); g.stroke();
  }
  function at(g, x, y, sx, sy, angle = 0) {
    g.save(); g.translate(x, y); if (angle) g.rotate(angle); g.scale(sx, sy);
  }
  function radial(g, a, from, to, width, color) {
    line(g, cos(a) * from, sin(a) * from, cos(a) * to, sin(a) * to, width, color);
  }
  function ticks(g, r, n, length, width, color, major = 5, offset = 0) {
    g.strokeStyle = color; g.lineWidth = width; g.beginPath();
    for (let i = 0; i < n; i++) {
      const a = TAU * i / n + offset, end = r + length * (i % major ? 0.35 : 1);
      g.moveTo(cos(a) * r, sin(a) * r); g.lineTo(cos(a) * end, sin(a) * end);
    }
    g.stroke();
  }
  let grain, inkFlakes;
  // A translucent two-scale print grain, including fibres, plate scuffs and pinholes.
  function substrate() {
    if (grain) return grain;
    const r = random(56938), n = 640;
    grain = layer(n, n, g => {
      const image = g.createImageData(n, n), a = image.data;
      let coarse = range(81 * 81, () => r(-1, 1));
      for (let i = 0; i < n * n; i++) {
        const x = i % n, y = floor(i / n), c = floor(y / 8) * 81 + floor(x / 8);
        const b = mix(mix(coarse[c], coarse[c + 1], x % 8 / 8),
          mix(coarse[c + 81], coarse[c + 82], x % 8 / 8), y % 8 / 8);
        const d = (r() + r() - 1) * 36 + b * 8;
        a[i * 4] = d < 0 ? 27 : 255;
        a[i * 4 + 1] = d < 0 ? 20 : 252;
        a[i * 4 + 2] = d < 0 ? 13 : 236;
        a[i * 4 + 3] = abs(d);
      }
      g.putImageData(image, 0, 0);
      for (let i = 0; i < 2800; i++) {
        const x = r(0, n), y = r(0, n), a = r(-PI, PI), l = pow(r(), 5) * 11 + 1;
        line(g, x, y, x + l * cos(a), y + l * sin(a), r(.3, 1.4),
          r() > .53 ? '#130f0925' : '#fffae84b');
      }
      for (let i = 0; i < 510; i++) {
        const x = r(0, n), y = r(0, n), d = r(.2, 1.35);
        circle(g, x, y, d, r() > .48 ? '#12130d50' : '#fffcdf72');
      }
    });
    return grain;
  }
  function flakes(g, x, y, w, h, opacity = 1) {
    if (!inkFlakes) {
      const r = random(91843);
      inkFlakes = layer(512, 512, q => {
        for (let i = 0; i < 6000; i++) {
          const x = r(0, 512), y = r(0, 512);
          q.globalAlpha = r(.24, .92);
          oval(q, x, y, r(.2, .9), i % 18 ? r(.15, .65) : r(1, 2.3), r(-2, 2), PAPER);
        }
      });
    }
    g.save(); g.globalAlpha *= opacity;
    box(g, x, y, w, h, g.createPattern(inkFlakes, 'repeat'));
    g.restore();
  }
  // Registration cross and articulated camera iris, shared by the reels.
  function cross(g, x, y, size, color, width = 1) {
    line(g, x - size, y, x + size, y, width, color);
    line(g, x, y - size, x, y + size, width, color);
  }
  function aperture(g, r, open, offset, n, fill, trim) {
    const d = TAU / n;
    for (let i = 0; i < n; i++) {
      at(g, 0, 0, r, r, offset + d * i);
      const u = open * cos(d), v = open * sin(d), k = 1.6 - open;
      g.beginPath(); g.moveTo(open, 0); g.lineTo(u, v);
      g.lineTo(cos(k + d), sin(k + d)); g.arc(0, 0, 1, k + d, k, true);
      g.closePath(); g.fillStyle = fill; g.fill();
      line(g, open, 0, cos(k), sin(k), .007, trim);
      g.restore();
    }
  }
  return { TAU, PI, sin, cos, sqrt, abs, floor, min, max, pow, atan2, hypot, BLACK, PAPER,
    RED, compact, clamp, mix, fract, ease, smooth, range, random, layer, box, line, poly, arc,
    circle, oval, bezier, at, radial, ticks, substrate, flakes, cross, aperture };
})();
