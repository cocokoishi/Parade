/* One edit list, one master clock. A frame is a pure function of recording
   time. No simulation needs to catch up after seeking or backgrounding. */
'use strict';
const Reel = (() => {
  const { min, max, abs, sin, cos, PI, TAU, floor, fract, pow, clamp, smooth, box, at, poly } = Ink;
  const { focus, monitors, chorusLine, speakers } = Signal;
  const cues = [
    [0,      focus,      'print'],
    [6.33,   chorusLine, 'print'],
    [11.13,  monitors,   'alarm'],
    [15.93,  speakers,   'print'],
    [20.73,  Rail.city,  'print'],
    [30.33,  Rail.city,  'print', 1],
    [39.93,  Avenue.march, 'print'],
    [49.53,  Avenue.march, 'gold', 1],
    [59.13,  Tide.ocean, 'mint'],
    [68.73,  Tide.ocean, 'print', 1],
    [78.33,  Machinery.gears, 'print'],
    [83.13,  Space.conduit, 'jade'],
    [92.73,  Space.conduit, 'eclipse', 1],
    [102.33, Machinery.gears, 'eclipse', 1],
    [111.93, Machinery.world, 'gold', 1],
    [121.53, Space.armillary, 'jade'],
    [131.13, Space.conduit, 'dark', 2],
    [138.33, Machinery.shutter, 'dark'],
    [147.93, Moth.awakening, 'blue'],
    [157.53, Carousel.carnival, 'jade'],
    [167.13, Space.armillary, 'blue', 1],
    [176.73, Carousel.convoy, 'dusk'],
    [187.53, Tide.stillwater, 'dusk'],
    [198.33, monitors, 'eclipse', 1],
    [207.93, Rail.city,  'dusk', 2],
    [217.53, Rail.city,  'dusk', 3],
    [227.13, Avenue.engine, 'mint'],
    [236.73, Avenue.engine, 'gold', 1],
    [246.33, Tide.ocean, 'dusk', 2],
    [255.93, Tide.ocean, 'eclipse', 3],
    [265.53, Machinery.shutter, 'eclipse', 1],
    [275.13, Moth.awakening, 'eclipse', 1],
    [284.73, Carousel.carnival, 'eclipse', 1],
    [294.33, Finale.bloom, 'eclipse'],
    [303.93, Finale.recede, 'gold'],
    [313.53, Finale.solitary, 'print'],
    [323.13, Finale.solitary, 'print', 1],
    [332.73, Finale.signOff, 'dark'],
    [344.067]
  ];
  function draw(g, width, height, clock, still = false, audio = null) {
    const scale = min(width, height) / 900, w = width / scale, h = height / scale;
    const cx = w * .5, cy = h * .5;
    let index = 0;
    while (index < cues.length - 2 && cues[index + 1][0] <= clock) index++;
    const [start, render, palette, v = 0] = cues[index];
    const elapsed = max(0, clock - start), span = cues[index + 1][0] - start;
    const u = clamp(elapsed / span), p = Stage.palettes[palette];
    const t = still ? elapsed * .145 + 1.1 : elapsed;
    const beat = still ? t / .6 : (clock - 1.5324) / .6;
    const accent = still || beat < 0 ? 0 : pow(1 - fract(beat), 5);
    const kick = audio && !still ? min(1, .48 * accent * audio.low + .7 * audio.kick) : accent;
    const down = still || beat < 0 ? 0 : pow(1 - fract(beat / 2), 7) *
      (audio ? .45 + .55 * audio.energy : 1);
    g.save();
    g.scale(scale, scale);
    box(g, 0, 0, w, h, p[0]);
    const s = {g,w,h,cx,cy,t,u,clock,beat,kick,down,v,p,still,span};
    render(s);
    if (still && index < cues.length - 2) {
      // A short dip at a cut. There is no rapid alternating shutter.
      const k = 1 - smooth(.01, .58, min(elapsed, span - elapsed));
      if (k > 0) { g.globalAlpha = k * .82; box(g,0,0,w,h,Ink.BLACK); }
    }
    g.restore();
  }
  return { draw, cues };
})();
