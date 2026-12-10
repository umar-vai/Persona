/* =====================================================================
   PERSONA SOUND EFFECTS  (window.SFX)
   Sci fi film style interface sounds (think holographic HUDs): glassy FM
   blips, tiny filtered noise ticks, quick data chirps and soft holo sweeps,
   placed in a small shimmering room. Made live with the Web Audio API,
   so there are no sound files and it works offline.

   * buttons and links play "tap", tabs and menus "nav",
     opening a place or card "open", toggles "on" / "off"
   * the status bar button SFX turns sounds on or off (saved on device)

   To change a sound, edit SOUNDS below. Each layer is an object:
     tone:  {k:'tone', f:[startHz,endHz], at, d, v, w:wave, fm:ratio, fi:index, pan}
     noise: {k:'noise', f:[startHz,endHz] band centre, q, at, d, v, pan}
   at and d are seconds, v is volume (0 to 1).
   To play one yourself: SFX.play('open').
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'persona.sfx';
  var MASTER = 0.22;        // overall volume, 0 to 1
  var WET = 0.22;           // how much room shimmer
  var ctx = null, out = null, verb = null, noiseBuf = null;
  var on = true, last = 0;
  try { var v = localStorage.getItem(KEY); if (v !== null) on = JSON.parse(v) !== false; } catch (e) {}

  var SOUNDS = {
    tap: [
      {k:'noise', f:[7000, 5000], q:6, at:0, d:0.012, v:0.35},
      {k:'tone', f:[2400, 1900], at:0, d:0.05, v:0.28, w:'sine', fm:2.01, fi:180}
    ],
    nav: [
      {k:'noise', f:[600, 3200], q:1.4, at:0, d:0.11, v:0.12},
      {k:'tone', f:[1320, 1320], at:0, d:0.04, v:0.22, w:'sine', fm:3, fi:120, pan:-0.25},
      {k:'tone', f:[1760, 1980], at:0.045, d:0.06, v:0.2, w:'sine', fm:3, fi:120, pan:0.25}
    ],
    open: [
      {k:'noise', f:[300, 4200], q:1.2, at:0, d:0.22, v:0.14},
      {k:'tone', f:[1047, 1047], at:0.00, d:0.16, v:0.16, w:'sine', fm:2, fi:60, pan:-0.3},
      {k:'tone', f:[1319, 1319], at:0.035, d:0.16, v:0.14, w:'sine', fm:2, fi:60},
      {k:'tone', f:[1568, 1568], at:0.07, d:0.2, v:0.13, w:'sine', fm:2, fi:60, pan:0.3},
      {k:'tone', f:[3136, 3300], at:0.1, d:0.12, v:0.05, w:'triangle'}
    ],
    on: [
      {k:'noise', f:[5000, 8000], q:5, at:0, d:0.01, v:0.25},
      {k:'tone', f:[880, 1760], at:0, d:0.08, v:0.22, w:'sine', fm:1.5, fi:90},
      {k:'tone', f:[2637, 2637], at:0.07, d:0.07, v:0.12, w:'sine'}
    ],
    off: [
      {k:'noise', f:[5000, 3000], q:5, at:0, d:0.01, v:0.22},
      {k:'tone', f:[1760, 700], at:0, d:0.1, v:0.2, w:'sine', fm:1.5, fi:90}
    ],
    error: [
      {k:'tone', f:[330, 300], at:0, d:0.09, v:0.16, w:'sine', fm:0.5, fi:220},
      {k:'tone', f:[330, 280], at:0.11, d:0.11, v:0.14, w:'sine', fm:0.5, fi:220}
    ]
  };

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    try {
      ctx = new AC();
      out = ctx.createGain(); out.gain.value = MASTER;
      var comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 9000;
      out.connect(lp); lp.connect(comp); comp.connect(ctx.destination);
      // small bright room: decaying stereo noise as an impulse response
      var len = Math.floor(ctx.sampleRate * 0.5), ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
      verb = ctx.createConvolver(); verb.buffer = ir;
      var wet = ctx.createGain(); wet.gain.value = WET;
      var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
      verb.connect(hp); hp.connect(wet); wet.connect(out);
      // white noise for ticks and sweeps
      noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.4), ctx.sampleRate);
      var nd = noiseBuf.getChannelData(0); for (var j = 0; j < nd.length; j++) nd[j] = Math.random() * 2 - 1;
      return true;
    } catch (e) { ctx = null; return false; }
  }

  function env(g, st, en, vol) {
    g.gain.setValueAtTime(0.0001, st);
    g.gain.exponentialRampToValueAtTime(vol, st + Math.min(0.006, (en - st) / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, en);
  }
  function route(node, pan) {
    var p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (p) { p.pan.value = pan || 0; node.connect(p); node = p; }
    node.connect(out); node.connect(verb);
  }

  function layer(s, t0) {
    var st = t0 + s.at, en = st + s.d, g = ctx.createGain();
    env(g, st, en, s.v);
    if (s.k === 'noise') {
      var src = ctx.createBufferSource(), bp = ctx.createBiquadFilter();
      src.buffer = noiseBuf; bp.type = 'bandpass'; bp.Q.value = s.q || 1;
      bp.frequency.setValueAtTime(s.f[0], st); bp.frequency.exponentialRampToValueAtTime(s.f[1], en);
      src.connect(bp); bp.connect(g); route(g, s.pan);
      src.start(st); src.stop(en + 0.02);
      return;
    }
    var o = ctx.createOscillator();
    o.type = s.w || 'sine';
    o.frequency.setValueAtTime(s.f[0], st); o.frequency.exponentialRampToValueAtTime(Math.max(20, s.f[1]), en);
    if (s.fm) { // FM gives the glassy, metallic film interface colour
      var m = ctx.createOscillator(), mg = ctx.createGain();
      m.frequency.setValueAtTime(s.f[0] * s.fm, st); m.frequency.exponentialRampToValueAtTime(Math.max(20, s.f[1] * s.fm), en);
      mg.gain.setValueAtTime(s.fi || 100, st); mg.gain.exponentialRampToValueAtTime(1, en);
      m.connect(mg); mg.connect(o.frequency); m.start(st); m.stop(en + 0.02);
    }
    o.connect(g); route(g, s.pan); o.start(st); o.stop(en + 0.02);
  }

  function play(name) {
    if (!on || !SOUNDS[name] || !ensure()) return;
    var now = ctx.currentTime;
    if (now - last < 0.03) return; // no machine gun when many events fire at once
    last = now;
    var t0 = now + 0.005;
    SOUNDS[name].forEach(function (s) { layer(s, t0); });
  }

  /* pick a sound for whatever was clicked */
  function soundFor(el) {
    if (el.disabled) return 'error';
    if (el.matches('[aria-pressed]')) return el.getAttribute('aria-pressed') === 'true' ? 'off' : 'on';
    if (el.closest('.rail, .subnav, .ftabs, [role=tablist]')) return 'nav';
    if (el.matches('[data-go], [data-open], [data-mopen], [data-field], [data-hero]')) return 'open';
    return 'tap';
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.button) return;
    var el = e.target.closest && e.target.closest('button, a, [role=button], .chip, summary, select, input[type=checkbox], input[type=radio], label.opt');
    if (!el || el.hasAttribute('data-nosfx')) return;
    play(soundFor(el));
  }, true);
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('button, [role=button]')) play(soundFor(e.target));
  }, true);

  window.SFX = {
    play: play,
    get on() { return on; },
    set: function (v) { on = !!v; try { localStorage.setItem(KEY, JSON.stringify(on)); } catch (e) {} if (on) play('on'); },
    sounds: SOUNDS
  };
})();
