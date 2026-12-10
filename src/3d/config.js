/* =====================================================================
   PERSONA 3D CONFIG
   Every number and colour of the 3D world lives here, so you can tune
   the look without touching scene code.

   Tiers: 0 Off (SVG only), 1 Low, 2 Medium, 3 High.
   Each list below is indexed by tier: [off, low, medium, high].
   Colours are plain hex numbers (0xRRGGBB) or CSS strings where noted.
   ===================================================================== */
window.P3D_CONFIG = {
  /* Renderer settings per tier */
  renderer: {
    maxPixelRatio: [1, 1, 1.5, 2],   // caps devicePixelRatio, biggest cost on 4K and phones
    antialias:     [false, false, true, true],
    power:         ['default', 'low-power', 'default', 'high-performance']
  },

  /* Automatic quality: how the device is sorted into a tier */
  detect: {
    highMemoryGB: 8, highCores: 8,     // desktop with both of these gets High
    midMemoryGB: 4,  midCores: 4,      // gets Medium, otherwise Low
    phoneWidth: 700                    // narrower screens never start on High
  },

  /* Watchdog: in Auto mode, step down one tier if motion gets slow */
  watchdog: {
    everyMs: 3500,      // how often to check
    windowMs: 3000,     // frames counted over this window
    minFrames: 10,      // need at least this many frames to judge
    minFps: 26          // below this we step down
  },

  /* Three.js script sources, tried in order (local copy first so it works offline) */
  threeSources: [
    'vendor/three.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
  ],

  /* ---------------- Atlas globe (src/3d/scenes/globe.js) ---------------- */
  globe: {
    sphereSegments: [0, 32, 48, 72],     // ocean sphere smoothness
    sphereRings:    [0, 24, 32, 48],
    landDots:       [0, 9000, 20000, 36000],
    dotSize:        [0, 1.5, 1.8, 2.1],  // pixels, multiplied by pixel ratio
    stars:          [0, 0, 800, 1600],
    starSize:       [0, 0, 1.1, 1.4],
    colors: {
      oceanNight: [0.012, 0.016, 0.022], // rgb 0..1
      oceanDay:   [0.02, 0.05, 0.07],
      rim:        [0.25, 0.55, 0.75],
      rimStrength: 0.55,
      landDay:    [0.82, 0.9, 0.95],
      landNight:  [1.0, 0.55, 0.25],      // city glow on the night side
      halo: ['rgba(90,170,230,.38)', 'rgba(70,140,210,.14)', 'rgba(40,90,160,0)'],
      star: 0xcfe3ee
    }
  },

  /* ------------- Ambient backdrop (src/3d/scenes/backdrop.js) ------------- */
  /* Shown behind every view except the atlas. Low draws one still frame. */
  backdrop: {
    animate:   [false, false, true, true],
    maxFps:    [0, 0, 30, 60],
    planetDots:[0, 2600, 6000, 12000],     // dotted planet rising in the corner
    dust:      [0, 300, 900, 2200],        // floating specks with depth
    nodes:     [0, 0, 9, 16],              // signal nodes joined by arcs
    arcSegments: 48,
    /* the planet is placed relative to the visible screen so it works on
       wide monitors and tall phones alike: 1 = screen edge, 0 = centre */
    planetAnchor: [0.6, -0.92],            // right, bottom
    planetDepth: -6,
    planetSize: 0.88,                      // radius as a share of half the screen height
    planetMaxShareOfWidth: 1.25,           // keeps it modest on tall phones
    spinSpeed: 0.018,                      // radians per second
    driftSpeed: 0.12,
    parallax: 0.6,                         // how far the camera follows the pointer
    opacity: 0.8,                          // master fade for the whole backdrop
    colors: {
      ink: 0xd6e4ec,
      signal: 0xff3344,
      ok: 0x8ff0bf,
      planetDay: [0.84, 0.91, 0.95],
      planetShade: [0.25, 0.32, 0.38]
    }
  }
};
