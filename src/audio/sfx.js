/* =====================================================================
   PERSONA SOUND EFFECTS  (window.SFX)
   Short futuristic interface sounds, made live with the Web Audio API,
   so there are no sound files to download and it works offline.

   * every button, tab, chip and link click plays a soft "tap"
   * menus and section changes play "nav", toggles play "on" / "off"
   * the status bar button SFX turns sounds on or off (saved on device)

   To change a sound, edit the recipes in SOUNDS below. Each step is
   [wave, start Hz, end Hz, start s, length s, volume].
   To play one yourself: SFX.play('nav').
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'persona.sfx';
  var MASTER = 0.18;        // overall volume, 0 to 1
  var ctx = null, out = null;
  var on = true;
  try { var v = localStorage.getItem(KEY); if (v !== null) on = JSON.parse(v) !== false; } catch (e) {}

  var SOUNDS = {
    tap:  [['sine', 2100, 1300, 0, 0.045, 0.5], ['triangle', 4200, 3800, 0, 0.012, 0.12]],
    nav:  [['sine', 880, 1320, 0, 0.06, 0.4], ['sine', 1320, 1760, 0.055, 0.07, 0.35]],
    on:   [['triangle', 700, 1400, 0, 0.07, 0.45], ['sine', 2100, 2100, 0.06, 0.05, 0.2]],
    off:  [['triangle', 1400, 650, 0, 0.08, 0.4]],
    open: [['sine', 520, 1560, 0, 0.12, 0.35], ['triangle', 3120, 2600, 0.08, 0.05, 0.1]],
    error:[['square', 240, 180, 0, 0.09, 0.18], ['square', 240, 160, 0.11, 0.09, 0.16]]
  };

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    try {
      ctx = new AC(); out = ctx.createGain(); out.gain.value = MASTER;
      // a gentle low pass keeps the sounds soft, never harsh
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6000;
      out.connect(lp); lp.connect(ctx.destination);
      return true;
    } catch (e) { ctx = null; return false; }
  }

  function play(name) {
    if (!on || !SOUNDS[name] || !ensure()) return;
    var t0 = ctx.currentTime + 0.005;
    SOUNDS[name].forEach(function (s) {
      var o = ctx.createOscillator(), g = ctx.createGain(), st = t0 + s[3], en = st + s[4];
      o.type = s[0]; o.frequency.setValueAtTime(s[1], st); o.frequency.exponentialRampToValueAtTime(Math.max(20, s[2]), en);
      g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(s[5], st + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, en);
      o.connect(g); g.connect(out); o.start(st); o.stop(en + 0.02);
    });
  }

  /* pick a sound for whatever was clicked */
  function soundFor(el) {
    if (el.matches('[aria-pressed]')) return el.getAttribute('aria-pressed') === 'true' ? 'off' : 'on';
    if (el.closest('.rail, .subnav, .ftabs, [role=tablist]')) return 'nav';
    if (el.matches('[data-go], [data-open], [data-mopen]')) return 'open';
    if (el.disabled) return 'error';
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
