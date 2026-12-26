'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const all = q => Array.from(document.querySelectorAll(q));
  const body = document.body, film = $('film'), g = film.getContext('2d', { alpha: true, willReadFrequently:true });
  const audio = $('soundtrack'), seek = $('seek'), screen = $('screen');
  const calm = $('calm'), repeat = $('repeat'), gain = $('gain');
  const duration = 344.067, cloud = 'https://music.163.com/outchain/player?type=2&id=28872585&auto=1&height=66';
  const clamp = Ink.clamp, wall = () => performance.now() / 1000;
  const stamp = s => [Math.floor(s / 60), Math.floor(s % 60)].map(v => String(v).padStart(2, '0')).join(':');
  const isLocal = !audio.hasAttribute('data-online') &&
    (location.protocol === 'file:' || ['localhost', '127.0.0.1','[::1]'].includes(location.hostname));
  const bundled = audio.hasAttribute('src');
  let lang = 'ja', L = LABELS.ja;
  const screen3D = $('projection');
  let cinema = null, use3D = false, scoreReady = false, pending = null, mounted = false;
  function scoreInstalled() {
    if (!window.PARADE_RESPONSE || objectURL) return;
    Theatre.useResponse(window.PARADE_RESPONSE);
    window.PARADE_RESPONSE = undefined;
    scoreReady = true;
    updateSource(); redraw();
  }
  function startProjection() {
    if (mounted) return;
    mounted = true;
    try {
      cinema = Theatre.mount(screen3D);
      use3D = !!cinema;
    } catch (error) {
      console.warn('WebGL 2 unavailable', error);
      use3D = false;
    }
    body.classList.toggle('webgl',use3D);
    updateSource(); resize();
  }
  screen3D.addEventListener('webglcontextlost', () => {
    use3D = false; body.classList.remove('webgl'); updateSource();resize();
  });
  screen3D.addEventListener('webglcontextrestored', () => {
    use3D = true; body.classList.add('webgl'); updateSource();resize();
  });
  let mode = bundled || isLocal ? 'local' : 'cloud', hasFile = mode === 'local';
  let state = 'title', position = 0, origin = 0, scrubbing = false;
  let panel = '', idle, toast, cloudIntro, objectURL, launch = 0, activeControl;
  let x = 0, y = 0, gx = 0, gy = 0, firstFrame = wall(), frame = 0, lastPaint = -1;
  let width = 0, height = 0, dpi = 1, dirty = true;
  let quality = Ink.compact ? 1 : 0, slowFrames = 0, stableFrames = 0;
  let lastSample = 0, resizing = false;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  calm.checked = motion.matches;
  body.classList.toggle('calm', calm.checked);
  audio.volume = +gain.value / 100;
  const chapterTimes = [20.73,39.93,78.33,102.33,138.33,147.93,167.13,198.33,227.13,265.53,275.13,313.53];
  for (const s of chapterTimes) {
    const tick = document.createElement('i'); tick.style.left = s / duration * 100 + '%'; $('chapters').append(tick);
  }
  function message(s, time = 3200) {
    clearTimeout(toast); $('notice').textContent = s;
    toast = setTimeout(() => { $('notice').textContent = ''; }, time);
  }
  function label(el, text) {
    el.setAttribute('aria-label', text); el.title = text;
  }
  function setIcon(id, name, text) {
    const b = $(id); b.querySelector('use').setAttribute('href', '#i-' + name); label(b, text);
  }
  function cloudActive() { return mode === 'cloud' && !!$('widget').firstChild; }
  function updateSource() {
    $('provider').hidden = !cloudActive();
    $('recording').hidden = !hasFile;
    $('sync-file').hidden = hasFile;
    $('volume').hidden = mode !== 'local';
    const synced = mode === 'local' && scoreReady;
    $('source-tip').textContent = synced ? L.precision : L[mode + 'Tip'];
    $('engine-info').textContent = (use3D ? 'Three.js r' + Theatre.revision + ' · WebGL 2' : L.flat)
      + (synced ? '  /  ' + L.linked : '');
    screen.dataset.sync = mode === 'local' ? (scoreReady ? 'recording' : 'media') : mode;
    $('source').setAttribute('data-mode', mode);
    for (const [id, key] of [['online','cloud'],['recording','local'],['silent','silent']]) {
      $(id).setAttribute('aria-pressed', String(mode === key));
    }
    $('audio-mode').title = L.source + ' · ' + (mode === 'local' ? L.recording : L[mode]);
    $('repeat').parentElement.hidden = mode === 'cloud';
  }
  function controls() {
    const playing = state === 'playing';
    body.classList.toggle('title-mode', state === 'title');
    body.classList.toggle('playing', playing);
    $('enter').tabIndex = state === 'title' ? 0 : -1;
    const verb = playing ? 'Pause' : 'Play';
    const action = cloudActive() ? L['visual' + verb] : L[verb.toLowerCase()];
    setIcon('toggle', state === 'ended' ? 'replay' : playing ? 'pause' : 'play', state === 'ended' ? L.replay : action);
    setIcon('full', fullScreen() ? 'exit' : 'full', fullScreen() ? L.exit : L.full);
    const muted = audio.muted || audio.volume === 0;
    setIcon('mute', muted ? 'mute' : 'sound', muted ? L.unmute : L.mute);
    $('mute').setAttribute('aria-pressed', String(muted));
    $('quiet').checked = muted;
    $('quiet').parentElement.hidden = mode !== 'local';
    updateSource();
  }
  function translate(key) {
    lang = key; L = LABELS[key];
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : key;
    document.title = L.name + ' ｜ ' + L.artist;
    all('[data-string]').forEach(el => el.textContent = L[el.dataset.string]);
    all('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === key)));
    all('[data-close]').forEach(el => label(el, L.close));
    film.setAttribute('aria-label', L.alt);
    $('film-name').setAttribute('aria-label', L.name);
    $('languages').setAttribute('aria-label', L.language);
    label($('home'), L.home); label($('settings'), L.settings); label($('audio-mode'), L.source);
    label(gain, L.volume); seek.setAttribute('aria-label', L.position);
    if ($('widget').firstChild) $('widget').firstChild.title = L.cloud;
    message('', 0);
    controls();
  }
  function reveal() {
    body.classList.remove('immersive');
    clearTimeout(idle);
    if (state === 'playing' && !panel && !scrubbing) {
      idle = setTimeout(() => {
        if (panel || scrubbing || state !== 'playing' || document.activeElement.matches(':focus-visible') && document.activeElement.closest('.chrome')) return;
        body.classList.add('immersive');
      }, 2650);
    }
  }
  function showPanel(name, focus = false) {
    clearTimeout(cloudIntro);
    $('source').classList.remove('intro');
    if (panel && panel !== name && focus) activeControl?.focus({ preventScroll: true });
    panel = name;
    for (const [id, button] of [['source','audio-mode'], ['options','settings']]) {
      $(id).hidden = id !== name;
      $(button).setAttribute('aria-expanded', String(name === id));
      if (name === id) activeControl = $(button);
    }
    if (name && focus) $(name).querySelector('button').focus({ preventScroll: true });
    reveal();
  }
  function clock() {
    if (state !== 'playing' || scrubbing) return position;
    return clamp(mode === 'local' ? audio.currentTime : wall() - origin, 0, duration);
  }
  function progress(t) {
    if (!scrubbing) seek.value = t;
    $('track').style.setProperty('--progress', t / duration * 100 + '%');
    const time = stamp(t);
    if ($('elapsed').textContent !== time) {
      $('elapsed').textContent = time;
      seek.setAttribute('aria-valuetext', time + ' / ' + stamp(duration));
    }
  }
  function change(next) {
    const wasTitle = state === 'title';
    state = next;
    resize();
    if (wasTitle && state !== 'title') Cover.release();
    if (next === 'title') firstFrame = wall();
    controls(); reveal(); redraw();
  }
  function setTime(t) {
    position = clamp(t, 0, duration); origin = wall() - position;
    if (mode === 'local' && audio.readyState >= 1) audio.currentTime = Math.min(position, audio.duration || duration);
    if (state === 'title' || state === 'ended') change('paused');
    progress(position); redraw();
  }
  function pause() {
    launch++; audio.pause(); position = clock();
    preparing(false);
    if (state === 'playing') change('paused');
  }
  function unloadWidget() {
    $('widget').replaceChildren(); updateSource();
  }
  function widget() {
    // Only the user-activated official iframe receives the NetEase track ID.
    // It controls its own media. The film cannot inspect its playback clock.
    const iframe = document.createElement('iframe');
    iframe.title = L.cloud; iframe.allow = 'autoplay'; iframe.src = cloud;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    $('widget').replaceChildren(iframe);
    updateSource();
    showPanel('source');
    $('source').classList.add('intro');
    cloudIntro = setTimeout(() => {
      if (panel === 'source' && !$('source').matches(':focus-within, :hover')) {
        showPanel('');
        message(L.onlineNotice, 2400);
      }
    }, 6400);
  }
  function preparing(on) {
    body.classList.toggle('preparing',on);
    $('enter').setAttribute('aria-busy',String(on));
  }
  async function play() {
    if (state === 'ended' || position >= duration - .01) setTime(0);
    const attempt = ++launch;
    showPanel('');
    preparing(true);
    if (!mounted) startProjection();
    if (mode === 'local' && pending) {
      await pending;
      if (attempt !== launch) return;
    }
    // The cover uses the opening shot's meshes and shader programs. Finish
    // this first render before starting the track, including on a quick tap.
    if (state === 'title' && use3D) {
      if (cinema.current?.root.name !== 'observatory') {
        raster();
        cinema.draw(3.3,true,false,{t:0,dx:0,dy:0});
      }
      while (use3D && !cinema.ready()) {
        await new Promise(requestAnimationFrame);
        if (attempt !== launch) return;
      }
    }
    preparing(false);
    if (mode === 'local') {
      if (Math.abs(audio.currentTime - position) > .04) audio.currentTime = position;
      try {
        await audio.play();
      } catch (e) {
        if (attempt !== launch) return;
        if (e.name === 'NotSupportedError') failed();
        else if (e.name !== 'AbortError') message(L.interrupted);
        return;
      }
      if (attempt !== launch) return;
    } else if (mode === 'cloud' && !cloudActive()) {
      widget();
    }
    origin = wall() - position;
    change('playing');
  }
  function toggle() {
    if (state !== 'playing') { play(); return; }
    pause();
    if (cloudActive()) showPanel('source');
  }
  function rewind() {
    pause(); unloadWidget(); showPanel('');
    position = 0;
    if (hasFile && audio.readyState >= 1) audio.currentTime = 0;
    change('title'); progress(0);
  }
  function finish() {
    if (state !== 'playing') return;
    launch++; audio.pause(); unloadWidget(); showPanel('');
    if (repeat.checked && mode !== 'cloud') {
      setTime(0); play(); return;
    }
    position = duration; progress(position); change('ended');
  }
  function switchTo(next) {
    const resume = state === 'playing';
    pause(); unloadWidget(); mode = next;
    showPanel(''); controls();
    if (resume || next === 'cloud') {
      if (next === 'cloud') setTime(0);
      play();
    } else if (next === 'local' && audio.readyState >= 1) audio.currentTime = position;
  }
  function failed() {
    const explicit = !!objectURL || bundled;
    hasFile = false;
    if (mode !== 'local') { updateSource(); return; }
    const pending = state !== 'title' || explicit;
    pause(); mode = 'cloud'; controls();
    if (pending) { message(L.badAudio); showPanel('source'); }
  }
  function choose(file) {
    if (!file) return;
    pause();
    unloadWidget();
    scoreReady = false;
    pending = null;
    if (objectURL) URL.revokeObjectURL(objectURL);
    objectURL = URL.createObjectURL(file);
    hasFile = true; mode = 'local'; audio.src = objectURL;
    const id = objectURL;
    message(L.analyzing,30000);
    pending = Theatre.analyzeFile(file).then(ok => {
      if (id !== objectURL) return;
      scoreReady = ok; message('',0);
      updateSource(); redraw();
    }).catch(() => {
      if (id === objectURL) message(L.clockOnly);
    }).finally(() => { if (id === objectURL) pending = null; });
    showPanel(''); controls(); play();
  }
  function mute() {
    if (mode !== 'local') { showPanel('source'); return; }
    if (audio.volume === 0) { audio.volume = .85; gain.value = 85; audio.muted = false; }
    else audio.muted = !audio.muted;
    controls();
  }
  function fullScreen() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  async function full() {
    try {
      if (fullScreen()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else await (screen.requestFullscreen || screen.webkitRequestFullscreen).call(screen);
    } catch { message(L.noFull); }
  }
  function changeMotion() {
    body.classList.toggle('calm', calm.checked);
    gx = gy = x = y = 0;
    message(calm.checked ? L.calming : L.normal, 1500);
    redraw();
  }
  // Lower raster cost when several frames miss their deadlines. Use
  // hysteresis, so one expensive cut cannot start a resize loop. The score
  // and poses are never resampled. Paused frames get the full resolution.
  function raster() {
    const playing = state === 'playing' && !scrubbing;
    const base = Math.min(width * height * Math.min(devicePixelRatio || 1, 2)**2,
      state === 'title' ? 2600000 : 1920000);
    const pixels = playing ? Math.min(base, Math.max(370000, base * [1,.72,.49,.32,.22][quality])) : base;
    dpi = Math.sqrt(pixels / (width * height));
    const x = Math.max(1, Math.round(width * dpi)), y = Math.max(1, Math.round(height * dpi));
    if (x !== film.width || y !== film.height) {
      film.width = x; film.height = y;
    }
    g.setTransform(x / width, 0, 0, y / height, 0, 0);
    if (use3D) {
      if (state === 'title') {
        const { x, y, r } = Cover.layout(width,height);
        Object.assign(screen3D.style,{left:(x-r)+'px',top:(y-r)+'px',width:(2*r)+'px',height:(2*r)+'px'});
        const resolution = Math.ceil(Math.min(2*r*dpi, cinema.software ? 570 : 1200));
        cinema.resize(resolution,resolution);
      } else {
        screen3D.removeAttribute('style');
        const sw = playing && cinema.software;
        const k = sw ? Math.min(1,Math.sqrt(340000 / (x*y))) : 1;
        cinema.resize(x*k,y*k);
      }
    }
  }
  function resize() {
    width = Math.max(1, screen.clientWidth); height = Math.max(1, screen.clientHeight);
    lastSample = slowFrames = stableFrames = 0;
    resizing = true;
    redraw();
  }
  function sample(now) {
    const dt = now - lastSample;
    lastSample = now;
    if (dt < 16 || dt > 360 || document.hidden) return;
    if (dt > 49) {
      stableFrames = 0;
      if (++slowFrames >= 10 && quality < 4) {
        quality++; slowFrames = 0; raster();
      }
    } else {
      slowFrames = Math.max(0, slowFrames - 1);
      if (++stableFrames >= 106 && quality > 0) {
        quality--; stableFrames = 0; raster();
      }
    }
  }
  // The sound element is the timebase even when frames are skipped. No
  // accumulated frame delta is used for camera position, poses or edits.
  function paint(now) {
    frame = 0;
    const cover = state === 'title', playing = state === 'playing';
    if (cover && body.classList.contains('preparing') && !dirty) return;
    const t = clock();
    const naturalEnd = mode === 'local' && Math.abs(audio.duration - duration) < .7;
    if (playing && !naturalEnd && t >= duration && !scrubbing) { finish(); return; }
    const interval = cover ? (use3D && cinema.software ? 94 : 49) : 16;
    if (dirty || (now - lastPaint >= interval - 1 && (!use3D || cinema.ready()))) {
      if (resizing) { raster(); resizing = false; }
      else if (playing && !dirty && !scrubbing) sample(now);
      lastPaint = now; dirty = false;
      g.save();
      if (cover) {
        gx += (x - gx) * .17; gy += (y - gy) * .17;
        const age = calm.checked ? .1 : Math.max(0,now/1000-firstFrame);
        if (use3D) {
          cinema.draw(3.3,true,false,{t:age,dx:gx,dy:gy});
          cinema.prepareNext();
        }
        Cover.draw(g,width,height,age,gx,gy,dpi,use3D);
      } else {
        // Read PTS again after resize. The frame, choreography and meters
        // all share this one value, even when a software renderer drops frames.
        const pts=clock();
        if (use3D) {
          const data = cinema.draw(pts,calm.checked,mode==='local');
          if (data) {
            screen3D.dataset.shot = data.shot;
            screen3D.dataset.pts = pts;
            screen3D.dataset.triangles = data.triangles;
            if (playing && !scrubbing) cinema.prepareNext();
          }
        } else {
          const pulse = mode === 'local' && scoreReady ? Theatre.readPulse(pts) : null;
          Reel.draw(g,width,height,pts,calm.checked,pulse);
        }
        progress(pts);
      }
      g.restore();
    }
    if ((playing && !scrubbing) || (cover && !calm.checked)) frame = requestAnimationFrame(paint);
  }
  function redraw() {
    dirty = true;
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function tip(e) {
    const r = seek.getBoundingClientRect();
    const fraction = clamp((e.clientX - r.left) / r.width);
    const out = $('seek-label');
    out.hidden = false; out.textContent = stamp(fraction * duration);
    out.style.left = fraction * 100 + '%';
  }
  seek.addEventListener('pointermove', tip);
  seek.addEventListener('pointerleave', () => { $('seek-label').hidden = true; });
  seek.addEventListener('pointerdown', e => {
    position = clock(); scrubbing = true; audio.pause(); tip(e);
  });
  seek.addEventListener('input', () => setTime(Number(seek.value)));
  function commitSeek() {
    if (!scrubbing) return;
    scrubbing = false; $('seek-label').hidden = true;
    setTime(+seek.value);
    if (state === 'playing') play();
    reveal();
  }
  window.addEventListener('pointerup', commitSeek);
  window.addEventListener('pointercancel', commitSeek);
  $('enter').onclick = $('toggle').onclick = toggle;
  $('home').onclick = rewind;
  $('audio-mode').onclick = () => showPanel(panel === 'source' ? '' : 'source', true);
  $('settings').onclick = () => showPanel(panel === 'options' ? '' : 'options', true);
  all('[data-lang]').forEach(el => el.onclick = () => translate(el.dataset.lang));
  all('[data-close]').forEach(el => el.onclick = () => showPanel('', true));
  all('button[data-sync]').forEach(el => el.onclick = () => setTime(clock() + Number(el.dataset.sync)));
  $('resync').onclick = () => {
    setTime(0);
    if (state !== 'playing') play();
    showPanel('');
  };
  $('sync-file').onclick = $('browse').onclick = () => $('file').click();
  $('file').onchange = e => { choose(e.target.files[0]); e.target.value = ''; };
  $('silent').onclick = () => switchTo('silent');
  $('online').onclick = () => cloudActive() ? showPanel('source') : switchTo('cloud');
  $('recording').onclick = () => switchTo('local');
  gain.oninput = () => {
    audio.volume = +gain.value / 100; audio.muted = false; controls();
  };
  $('mute').onclick = mute;
  $('quiet').onchange = mute;
  $('full').onclick = full;
  calm.onchange = changeMotion;
  motion.addEventListener?.('change', () => { calm.checked = motion.matches; changeMotion(); });
  audio.addEventListener('ended', () => { if (mode === 'local') finish(); });
  audio.addEventListener('seeked', () => {
    if (mode !== 'local' || state !== 'paused' || scrubbing) return;
    position = clamp(audio.currentTime,0,duration);
    progress(position); redraw();
  });
  audio.addEventListener('pause', () => {
    if (state === 'playing' && mode === 'local' && audio.paused && !audio.ended && !scrubbing) pause();
  });
  audio.addEventListener('error', failed);
  audio.addEventListener('loadedmetadata', () => {
    if (objectURL && Math.abs(audio.duration - duration) > .7) message(L.wrongLength, 4800);
    if (mode === 'local' && position > .01) audio.currentTime = Math.min(position, audio.duration);
  });
  if (!bundled && isLocal) {
    audio.src = 'local/parade.mp3';
    audio.addEventListener('loadedmetadata', () => {
      if (objectURL) return;
      const score = document.createElement('script');
      score.src = 'local/response.js';
      score.onload = scoreInstalled;
      document.head.append(score);
    },{ once:true });
  }
  for (const event of ['fullscreenchange','webkitfullscreenchange']) document.addEventListener(event, controls);
  addEventListener('resize', resize);
  addEventListener('dragover', e => e.preventDefault());
  addEventListener('drop', e => {
    e.preventDefault();
    const file = e.dataTransfer.files[0]; if (file) choose(file);
  });
  let hiddenBeforeTap = false;
  film.addEventListener('pointerdown', e => {
    hiddenBeforeTap = body.classList.contains('immersive') && e.pointerType === 'touch';
    reveal();
  });
  film.addEventListener('click', () => {
    if (panel) { showPanel(''); return; }
    if (!hiddenBeforeTap) toggle();
  });
  addEventListener('pointermove', e => {
    reveal();
    if (!calm.checked) {
      x = clamp(e.clientX / width * 2 - 1, -1, 1);
      y = clamp(e.clientY / height * 2 - 1, -1, 1);
    }
  }, { passive: true });
  document.addEventListener('focusin', reveal);
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    reveal();
    if (e.key === 'Escape') { showPanel('', true); return; }
    if (e.target.matches('input[type=checkbox],button,a') && ['Enter',' '].includes(e.key) && e.target.matches(':focus-visible')) return;
    if (e.target.matches('input[type=range]') && e.key.startsWith('Arrow')) {
      if (e.target === gain) return;
    }
    switch (e.key.toLowerCase()) {
      case ' ': toggle(); break;
      case 'arrowleft': setTime(clock() - 5); break;
      case 'arrowright': setTime(clock() + 5); break;
      case 'home': rewind(); break;
      case 'f': full(); break;
      case 'r': calm.checked = !calm.checked; changeMotion(); break;
      case 'm': mute(); break;
      default: return;
    }
    e.preventDefault();
  });
  translate('ja');
  scoreInstalled();
  resize();
  requestAnimationFrame(() => {
    $('grain').style.backgroundImage = 'url(' + Ink.substrate().toDataURL() + ')';
    requestAnimationFrame(startProjection);
  });
})();
