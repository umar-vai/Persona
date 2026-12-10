/* =====================================================================
   PERSONA 3D CORE  (window.P3D)
   One small engine that every 3D piece of Persona goes through.

   What it does
   * picks a quality tier for this device (0 Off, 1 Low, 2 Medium, 3 High)
   * loads Three.js once (local vendor copy first, then the CDN)
   * gives each scene its own canvas, renderer and clean dispose
   * runs ONE animation loop for all animated scenes, paused when the tab
     is hidden or the scene is not on screen, with a frame rate cap
   * watches the frame rate and asks the app to step down if it is slow
   * falls back to the plain SVG and CSS look if WebGL is missing or lost

   How to add a scene: see src/3d/README.md. In short:
     P3D.scene('name', { build(stage){...}, frame(stage, t, dt){...},
                         draw(stage, params){...}, resize(stage, w, h){...},
                         dispose(stage){...} });
   then in the app: P3D.mount('name', hostElement, options).
   ===================================================================== */
(function () {
  'use strict';
  var CFG = window.P3D_CONFIG;
  var defs = {};          // registered scene definitions
  var stages = {};        // mounted stages by name
  var tier = 0;           // tier currently in use
  var failed = false;     // true when WebGL or Three.js could not start
  var frames = [];        // timestamps of recent renders, for the watchdog
  var rafId = 0, lastT = 0;
  var reduce = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  function pick(list, t) { return Array.isArray(list) ? list[Math.max(0, Math.min(list.length - 1, t))] : list; }

  /* ---------- device tier ---------- */
  function hasWebGL() {
    try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); }
    catch (e) { return false; }
  }
  var detected = null;
  function detectTier() { if (detected === null) detected = detectOnce(); return detected; }
  function detectOnce() {
    if (!hasWebGL()) return 0;
    var d = CFG.detect, mem = navigator.deviceMemory || 4, cores = navigator.hardwareConcurrency || 4;
    var phone = (matchMedia && matchMedia('(pointer:coarse)').matches) || innerWidth < d.phoneWidth;
    var save = navigator.connection && navigator.connection.saveData;
    if (save) return 1;
    if (!phone && mem >= d.highMemoryGB && cores >= d.highCores) return 3;
    if (mem >= d.midMemoryGB && cores >= d.midCores) return 2;
    return 1;
  }

  /* ---------- loading Three.js ---------- */
  var loading = null;
  function load(cb) {
    if (window.THREE) return cb(true);
    if (loading) { loading.push(cb); return; }
    loading = [cb];
    var srcs = CFG.threeSources.slice();
    var done = function (ok) { if (!ok) failed = true; var l = loading; loading = null; l.forEach(function (f) { f(ok); }); };
    (function next() {
      if (!srcs.length) return done(false);
      var s = document.createElement('script');
      s.src = srcs.shift();
      s.onload = function () { window.THREE ? done(true) : next(); };
      s.onerror = next;
      document.head.appendChild(s);
    })();
  }

  /* ---------- helpers scenes can use ---------- */
  var util = {
    pick: pick,
    /* even points on a unit sphere (golden spiral); calls fn(x, y, z, lat, lon) */
    fibSphere: function (n, fn) {
      var ga = Math.PI * (3 - Math.sqrt(5));
      for (var i = 0; i < n; i++) {
        var y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), th = ga * i;
        var x = Math.cos(th) * r, z = Math.sin(th) * r;
        fn(x, y, z, Math.asin(y) * 180 / Math.PI, Math.atan2(x, z) * 180 / Math.PI);
      }
    },
    /* soft round glow texture from CSS colour stops */
    glowTexture: function (stops, size, inner) {
      var T = window.THREE, c = document.createElement('canvas'); size = size || 256; c.width = c.height = size;
      var x = c.getContext('2d'), h = size / 2, g = x.createRadialGradient(h, h, inner == null ? 0 : inner * h, h, h, h);
      stops.forEach(function (s, i) { g.addColorStop(i / (stops.length - 1), s); });
      x.fillStyle = g; x.fillRect(0, 0, size, size);
      return new T.CanvasTexture(c);
    },
    /* frees every geometry, material and texture under an object */
    disposeTree: function (root) {
      root.traverse(function (o) {
        if (o.geometry) o.geometry.dispose();
        var m = o.material; if (!m) return;
        (Array.isArray(m) ? m : [m]).forEach(function (mm) {
          for (var k in mm) { if (mm[k] && mm[k].isTexture) mm[k].dispose(); }
          if (mm.uniforms) for (var u in mm.uniforms) { var v = mm.uniforms[u].value; if (v && v.isTexture) v.dispose(); }
          mm.dispose();
        });
      });
    },
    reducedMotion: function () { return reduce.matches; }
  };

  /* ---------- stages ---------- */
  function makeStage(name, host, opts) {
    var T = window.THREE, def = defs[name];
    var cv = document.createElement('canvas');
    if (opts.id) cv.id = opts.id;
    if (opts.className) cv.className = opts.className;
    cv.setAttribute('aria-hidden', 'true');
    if (opts.prepend) host.insertBefore(cv, host.firstChild); else host.appendChild(cv);
    var R;
    try {
      R = new T.WebGLRenderer({ canvas: cv, antialias: pick(CFG.renderer.antialias, tier), alpha: true, powerPreference: pick(CFG.renderer.power, tier) });
    } catch (e) { cv.remove(); failed = true; return null; }
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, pick(CFG.renderer.maxPixelRatio, tier)));
    R.setClearColor(0, 0);
    var st = {
      name: name, def: def, host: host, opts: opts, canvas: cv, renderer: R,
      scene: new T.Scene(), camera: null, tier: tier, cfg: CFG, util: util, T: T,
      visible: opts.visible !== false, w: 0, h: 0, fpsCap: 0, lastDraw: 0,
      render: function () { if (st.camera) { R.render(st.scene, st.camera); frames.push(performance.now()); } }
    };
    cv.addEventListener('webglcontextlost', function (e) {
      e.preventDefault(); failed = true; unmountAll();
      if (P3D.onLost) P3D.onLost();
    });
    try { def.build(st); }
    catch (e) { console.warn('[P3D] scene ' + name + ' failed to build', e); R.dispose(); cv.remove(); return null; }
    cv.style.display = st.visible ? '' : 'none';
    return st;
  }

  function mount(name, host, opts) {
    opts = opts || {};
    unmount(name);
    if (!defs[name] || !tier || !window.THREE || failed || !host) return null;
    var st = makeStage(name, host, opts);
    if (!st) return null;
    stages[name] = st;
    if (opts.autoSize !== false) sizeStage(st);
    if (opts.fitTo && window.ResizeObserver) { st.ro = new ResizeObserver(function () { sizeStage(st); }); st.ro.observe(opts.fitTo); }
    if (st.def.frame && st.visible) { st.def.frame(st, performance.now() / 1000, 0); st.render(); }
    kick();
    return st;
  }
  function unmount(name) {
    var st = stages[name]; if (!st) return;
    try { if (st.def.dispose) st.def.dispose(st); } catch (e) {}
    if (st.ro) st.ro.disconnect();
    util.disposeTree(st.scene); st.renderer.dispose(); st.canvas.remove();
    delete stages[name];
  }
  function unmountAll() { Object.keys(stages).forEach(unmount); }

  /* opts.fitTo: an element whose box the canvas covers (canvas is position:fixed) */
  function sizeStage(st) {
    var w, h, f = st.opts.fitTo;
    if (f) {
      var r = f.getBoundingClientRect(); w = Math.round(r.width); h = Math.round(r.height);
      st.canvas.style.left = Math.round(r.left) + 'px'; st.canvas.style.top = Math.round(r.top) + 'px';
    } else { w = st.opts.fullscreen ? innerWidth : st.host.clientWidth; h = st.opts.fullscreen ? innerHeight : st.host.clientHeight; }
    if (!w || !h || (w === st.w && h === st.h)) return;
    st.w = w; st.h = h; st.renderer.setSize(w, h, false);
    st.canvas.style.width = w + 'px'; st.canvas.style.height = h + 'px';
    if (st.def.resize) st.def.resize(st, w, h);
    if (!st.def.frame || !animOn(st)) { if (st.visible) { if (st.def.frame) st.def.frame(st, performance.now() / 1000, 0); st.render(); } }
  }

  /* draw an on demand scene (the globe is drawn by the atlas whenever it moves) */
  function draw(name, params) {
    var st = stages[name]; if (!st || !st.visible) return;
    if (st.def.draw) st.def.draw(st, params || {});
    st.render();
  }
  function show(name, on) {
    var st = stages[name]; if (!st) return;
    on = !!on; if (st.visible === on) return;
    st.visible = on; st.canvas.style.display = on ? '' : 'none';
    if (on) { if (st.opts.autoSize !== false) sizeStage(st); if (st.def.frame) { st.def.frame(st, performance.now() / 1000, 0); st.render(); } kick(); }
  }

  /* ---------- the one loop ---------- */
  function animOn(st) { return st.visible && !!st.def.frame && pick(CFG[st.name] && CFG[st.name].animate, st.tier) !== false && !reduce.matches; }
  function loop(now) {
    rafId = 0;
    if (document.hidden) return;
    var t = now / 1000, dt = lastT ? Math.min(0.1, t - lastT) : 0, any = false;
    lastT = t;
    for (var k in stages) {
      var st = stages[k]; if (!animOn(st)) continue;
      any = true;
      var cap = pick(CFG[st.name] && CFG[st.name].maxFps, st.tier) || 60;
      if (now - st.lastDraw < 1000 / cap - 2) continue;
      var sdt = st.lastDraw ? Math.min(0.1, (now - st.lastDraw) / 1000) : dt;
      st.lastDraw = now;
      st.def.frame(st, t, sdt); st.render();
    }
    if (any) rafId = requestAnimationFrame(loop); else lastT = 0;
  }
  function kick() { if (!rafId && !document.hidden) rafId = requestAnimationFrame(loop); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { lastT = 0; kick(); } });
  window.addEventListener('resize', function () { for (var k in stages) if (stages[k].opts.autoSize !== false) sizeStage(stages[k]); });
  if (reduce.addEventListener) reduce.addEventListener('change', kick);

  /* ---------- watchdog ---------- */
  setInterval(function () {
    var w = CFG.watchdog, now = performance.now();
    while (frames.length && now - frames[0] > w.windowMs) frames.shift();
    if (!P3D.auto || tier <= 1 || !P3D.isBusy()) return;
    if (frames.length < w.minFrames) return;
    var fps = (frames.length - 1) / ((frames[frames.length - 1] - frames[0]) / 1000);
    if (fps < w.minFps && P3D.onSlow) { frames.length = 0; P3D.onSlow(tier - 1, fps); }
  }, CFG.watchdog.everyMs);

  /* ---------- public API ---------- */
  var P3D = window.P3D = {
    TIER_NAMES: ['Off', 'Low', 'Medium', 'High'],
    config: CFG, util: util,
    scene: function (name, def) { defs[name] = def; },
    detectTier: detectTier, hasWebGL: hasWebGL, load: load,
    /* set the tier; existing stages must be mounted again by the app */
    setTier: function (t) { unmountAll(); tier = t | 0; },
    get tier() { return tier; },
    get failed() { return failed; },
    resetFailed: function () { failed = false; },
    mount: mount, unmount: unmount, unmountAll: unmountAll,
    draw: draw, show: show, stage: function (n) { return stages[n] || null; },
    resize: function (n) { if (stages[n]) sizeStage(stages[n]); },
    /* set by the app */
    auto: true,
    isBusy: function () { return false; },
    onSlow: null,
    onLost: null
  };
})();
