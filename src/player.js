'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const all = q => Array.from(document.querySelectorAll(q));
  const body = document.body, film = $('film');
  const audio = $('soundtrack'), seek = $('seek'), screen = $('screen');
  const calm = $('calm'), repeat = $('repeat'), gain = $('gain');
  const duration = 344.067, cloud = 'https://music.163.com/outchain/player?type=2&id=28872585&auto=1&height=66';
  const clamp = (n,a=0,b=1) => Math.max(a,Math.min(b,n)), wall = () => performance.now() / 1000;
  const stamp = s => [Math.floor(s / 60), Math.floor(s % 60)].map(v => String(v).padStart(2, '0')).join(':');
  const isLocal = !audio.hasAttribute('data-online') &&
    (location.protocol === 'file:' || ['localhost', '127.0.0.1','[::1]'].includes(location.hostname));
  const bundled = audio.hasAttribute('src');
  let lang = 'ja', L = LABELS.ja;
  const screen3D = $('projection');
  let scoreReady = false, pending = null;
  const cinema = new Projection(screen3D, film, retry => {
    updateEngineLabel();
    if (retry) redraw();
  });
  function scoreInstalled() {
    if (!window.PARADE_RESPONSE || objectURL) return;
    Theatre.useResponse(window.PARADE_RESPONSE,window.PARADE_HITS);
    window.PARADE_RESPONSE = undefined;
    window.PARADE_HITS = undefined;
    scoreReady = true;
    cinema.score();
    updateSource(); redraw();
  }
  let mode = bundled || isLocal ? 'local' : 'cloud', hasFile = mode === 'local';
  let state = 'title', position = 0, origin = 0, scrubbing = false;
  let panel = '', idle, toast, cloudIntro, objectURL, launch = 0, activeControl;
  let x = 0, y = 0, gx = 0, gy = 0, firstFrame = wall(), frame = 0, lastPaint = -1;
  let width = 0, height = 0, dirty = true;
  let chapter = -1, trim = 0;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  calm.checked = motion.matches;
  body.classList.toggle('calm', calm.checked);
  audio.volume = +gain.value / 100;
  const chapters = Theatre.chapters;
  const chapterButtons = chapters.map(([time],i) => {
    if (i > 0) {
      const tick = document.createElement('i');
      tick.style.left = time / duration * 100 + '%';
      $('chapters').append(tick);
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.chapter = i;
    const number = document.createElement('span'), stampEl = document.createElement('time');
    number.textContent = String(i+1).padStart(2,'0');
    stampEl.textContent = stamp(time);
    button.append(number,document.createTextNode(''),stampEl);
    button.onclick = () => {
      showPanel('');
      jump(time);
      $('scene-open').focus({preventScroll:true});
    };
    $('scene-list').append(button);
    return button;
  });
  const chapterName = i => chapters[i][{ja:1,en:2,zh:3}[lang]];
  const chapterAt = t => chapters.findLastIndex(([start]) => start <= t);
  const qualities = all('[data-quality]');
  function updateEngineLabel() {
    const draft = !!cinema.fallback;
    if (cinema.lastWidth) body.classList.remove('priming');
    const backend = draft ? L.flat : !cinema.lastWidth ? L.waiting : 'WebGL 2'+(cinema.hdr?' HDR':'');
    const renderSize = cinema.lastWidth ? ' · ' + cinema.lastWidth + ' × ' + cinema.lastHeight : '';
    const desc = 'Three.js r' + Theatre.revision + ' · ' + backend + renderSize +
      (cinema.samples ? ' · MSAA ×' + cinema.samples : '') +
      (mode === 'local' && scoreReady ? ' · ' + L.linked : '');
    if ($('engine-info').textContent !== desc) $('engine-info').textContent = desc;
    const tip = draft ? L.draftTip : cinema.mode === 'cinema' ? L.cinemaTip : cinema.mode === 'uhd' ? L.uhdTip : L.standardTip;
    if ($('quality-tip').textContent !== tip) $('quality-tip').textContent = tip;
    for (const button of qualities) {
      const key = button.dataset.quality;
      const press = String(draft ? key === 'draft' : key === cinema.mode);
      if (button.getAttribute('aria-pressed') !== press) button.setAttribute('aria-pressed',press);
      button.hidden = key === 'draft' ? !draft : draft && key === 'cinema';
      button.disabled = draft;
    }
  }
  qualities.forEach(button => button.onclick = () => {
    cinema.select(button.dataset.quality);
    updateEngineLabel(); redraw();
  });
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
    $('local-sync').hidden = mode !== 'local' || !hasFile;
    $('recording').hidden = !hasFile;
    $('sync-file').hidden = hasFile;
    $('volume').hidden = mode !== 'local';
    const synced = mode === 'local' && scoreReady;
    $('source-tip').textContent = synced ? L.precision : L[mode + 'Tip'];
    updateEngineLabel();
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
    label($('scene-open'),L.chapters);
    label($('later'),L.later);label($('earlier'),L.earlier);label($('zero-offset'),L.zero);
    chapterButtons.forEach((button,i) => { button.childNodes[1].textContent = chapterName(i); });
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
    for (const [id, button] of [['source','audio-mode'], ['options','settings'], ['scene-panel','scene-open']]) {
      $(id).hidden = id !== name;
      $(button).setAttribute('aria-expanded', String(name === id));
      if (name === id) activeControl = $(button);
    }
    if (name && focus) {
      const control = name === 'scene-panel' ? chapterButtons[chapter] : $(name).querySelector('button');
      control?.focus({ preventScroll: true });
      if (name === 'scene-panel') control?.scrollIntoView({block:'nearest'});
    }
    reveal();
  }
  function clock() {
    if (state !== 'playing' || scrubbing) return position;
    return clamp(mode === 'local' ? audio.currentTime : wall() - origin, 0, duration);
  }
  function progress(t) {
    const i = chapterAt(t);
    if (i !== chapter) {
      chapterButtons[chapter]?.removeAttribute('aria-current');
      chapterButtons[i].setAttribute('aria-current','true');
      chapter = i;
    }
    if (!scrubbing) seek.value = t;
    $('track').style.setProperty('--progress', t / duration * 100 + '%');
    const time = stamp(t);
    if ($('elapsed').textContent !== time) {
      $('elapsed').textContent = time;
      seek.setAttribute('aria-valuetext', time + ' / ' + stamp(duration));
    }
  }
  function change(next) {
    state = next;
    cinema.reset();
    if (next === 'title') firstFrame = wall();
    controls(); reveal(); redraw();
  }
  function setTime(t) {
    cinema.reset();
    position = clamp(t, 0, duration); origin = wall() - position;
    if (mode === 'local' && audio.readyState >= 1) audio.currentTime = Math.min(position, audio.duration || duration);
    if (state === 'title' || state === 'ended') change('paused');
    progress(position); redraw();
  }
  function jump(t,resume=state==='playing') {
    const prime=resume && mode==='local' && !scrubbing;
    if(prime)pause();
    setTime(t);
    if(prime)play();
  }
  function fromDrums(){
    if(mode!=='local'||!hasFile){showPanel('source',true);return;}
    showPanel('');
    jump(chapters[3][0],true);
  }
  function adjustPicture(value) {
    trim=clamp(value,-300,300);
    $('offset').value=(trim>0?'+':'')+trim+' ms';
    $('earlier').disabled=trim===300;
    $('later').disabled=trim===-300;
    cinema.reset();redraw();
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
    if (!cinema.lastWidth) {
      await cinema.firstImage;
      if (attempt !== launch) return;
    }
    if (mode === 'local' && pending) {
      await pending;
      if (attempt !== launch) return;
    }
    if(mode==='local' && state==='paused'){
      // Don't lose the first stroke to a cold shader compile on a seek.
      for(let ready; (ready=cinema.whenPresented());){
        redraw();
        await ready;
        if(attempt!==launch)return;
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
    if(body.classList.contains('preparing')){pause();return;}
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
      scoreReady = ok; cinema.score(); message('',0);
      updateSource(); redraw();
    }).catch(() => {
      if (id === objectURL) message(L.clockOnly);
    }).finally(() => { if (id === objectURL) pending = null; });
    cinema.score();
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
    cinema.reset(); redraw();
  }
  function resize() {
    width = Math.max(1, screen.clientWidth);
    height = Math.max(1, screen.clientHeight);
    cinema.reset(); redraw();
  }
  // Read the clock at submission time. Slow frames skip ahead to the sound
  // without a backlog of stale choreography, even during the longest shot.
  function paint(now) {
    frame = 0;
    const cover = state === 'title', playing = state === 'playing' && !scrubbing;
    const t = clock();
    const naturalEnd = mode === 'local' && Math.abs(audio.duration - duration) < .7;
    if (playing && !naturalEnd && t >= duration) { finish(); return; }
    if (playing) progress(t);
    const animate = cover && !calm.checked && cinema.available && !cinema.software;
    if (dirty || playing || (animate && now-lastPaint >= 40)) {
      lastPaint = now; dirty = false;
      let poster = null;
      if (cover) {
        gx += (x - gx) * .17; gy += (y - gy) * .17;
        poster = {t: animate ? Math.max(0,now/1000-firstFrame) : 0, dx:gx, dy:gy};
      }
      const rate=audio.paused||audio.seeking||audio.readyState<3||document.hidden?0:audio.playbackRate;
      cinema.render(width,height,clock,calm.checked,mode==='local',poster,playing,rate,trim);
    }
    if ((playing || animate) && !frame) frame = requestAnimationFrame(paint);
  }
  function redraw() {
    dirty = true;
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function tip(e) {
    const r = seek.getBoundingClientRect();
    const fraction = clamp((e.clientX - r.left) / r.width);
    const out = $('seek-label');
    out.hidden = false;
    const t = fraction*duration;
    out.textContent = chapterName(chapterAt(t)) + '  ·  ' + stamp(t);
    const edge = out.offsetWidth/2;
    out.style.left = clamp(fraction * r.width, edge + 5 - r.left, innerWidth - r.left - edge - 5) + 'px';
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
    jump(+seek.value);
    reveal();
  }
  window.addEventListener('pointerup', commitSeek);
  window.addEventListener('pointercancel', commitSeek);
  $('enter').onclick = $('toggle').onclick = toggle;
  $('home').onclick = rewind;
  $('audio-mode').onclick = () => showPanel(panel === 'source' ? '' : 'source', true);
  $('scene-open').onclick = () => showPanel(panel === 'scene-panel' ? '' : 'scene-panel', true);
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
  $('drum-start').onclick = fromDrums;
  $('earlier').onclick = () => adjustPicture(trim+10);
  $('later').onclick = () => adjustPicture(trim-10);
  $('zero-offset').onclick = () => adjustPicture(0);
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
    const actual = clamp(audio.currentTime,0,duration);
    if (Math.abs(position-actual)<.000001) return;
    position = actual; cinema.reset();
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
      case 'arrowleft': jump(clock() - 5); break;
      case 'arrowright': jump(clock() + 5); break;
      case 'home': rewind(); break;
      case 'c': $('scene-open').click(); break;
      case 'd': if(!e.repeat)fromDrums(); break;
      case '[': case ']': {
        const cuts = Theatre.cuts;
        const i = Theatre.shotAt(clock()) + (e.key === '[' ? -1 : 1);
        jump(cuts[clamp(i,0,cuts.length-2)][0]);
        break;
      }
      case 'f': full(); break;
      case 'r': calm.checked = !calm.checked; changeMotion(); break;
      case 'm': mute(); break;
      default: return;
    }
    e.preventDefault();
  });
  translate('ja');
  progress(0);
  scoreInstalled();
  cinema.start();
  resize();
})();
