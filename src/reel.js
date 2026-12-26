'use strict';
const Reel = (() => {
  function draw(g, w, h, t, calm) {
    Cover.draw(g, w, h, calm ? .1 : t * 3.4 / 1.2);
  }
  return { draw };
})();
