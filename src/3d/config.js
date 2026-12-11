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
    maxDotGrow:     3.2,                 // dots grow up to this many times when zoomed in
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

  /* ------------- My Journey map (src/3d/scenes/route.js) ------------- */
  route: {
    animate:  [false, false, true, true],
    maxFps:   [0, 0, 30, 60],
    landDots: [0, 4000, 9000, 16000],
    dotSize: 1.6,
    swayDeg: 14,             // gentle turn left and right
    swayPeriod: 26,          // seconds for one turn
    labelHeight: 0.085,
    colors: {
      land: 0xb8cfdc,
      done: 0x8ff0bf,        // road already travelled
      todo: 0xffc861,        // road still to go
      start: 0x8ff0bf, past: 0xd6e4ec, now: 0xff3344, next: 0xffc861, dest: 0xff3344
    }
  },

  /* --------- Your place backdrop (src/3d/scenes/backdrop.js) --------- */
  /* A tilted map of where you are, behind every view except the atlas.
     It drifts gently; Low and reduced motion get one still frame. */
  backdrop: {
    animate:   [false, false, true, true],
    maxFps:    [0, 0, 30, 45],
    tileGrid:  [0, 3, 5, 7],               // map tiles per side (256 px each)
    tileZoom:  [0, 13, 13, 14],            // street level zoom for a GPS spot
    countryZoom: 5,                        // zoom when we only know the country
    /* OpenStreetMap standard tiles (free, credit required, light use only).
       They are light coloured, so tileInvert turns them into the dark look. */
    tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    subdomains: '',
    tileInvert: true,
    credit: 'Map data © OpenStreetMap contributors',
    planeSize: 16,                         // world units of the map plane
    distance: 7.5,                         // camera distance from the spot
    tiltDeg: 52,                           // 0 = straight down, 90 = flat horizon
    lookAhead: 1.2,                        // look a bit beyond the spot
    fov: 45,
    driftDeg: 7,                           // how far it sways left and right
    driftPeriod: 80,                       // seconds for one slow sway
    parallaxDeg: 3,                        // lean toward the pointer
    beamHeight: 0.9,
    labelHeight: 0.15,
    gridLines: 24,
    contrast: 1.0,
    opacity: 0.9,                          // master fade for the whole backdrop
    colors: {
      base:  [0.018, 0.026, 0.032],        // the dark ground
      ink:   [0.62, 0.76, 0.86],           // roads, coasts and borders
      warm:  [1.0, 0.45, 0.38],            // a touch of signal red on the brightest lines
      glow:  [1.0, 0.3, 0.32],             // halo around your spot
      marker: 0xff3344
    }
  }
};

/* =====================================================================
   THEME OVERRIDES (picked in Settings). The base numbers above are the dark
   console look. Each theme below replaces only the colours it lists, for
   globe, route and backdrop. The app merges the chosen theme over the base
   and remounts the scenes. Add a theme here, then in THEMES in the app.
   ===================================================================== */
window.P3D_THEMES = {
  dark: {},
  light: {
    globe: { colors: {
      oceanNight: [0.80, 0.86, 0.93], oceanDay: [0.86, 0.92, 0.97],
      rim: [0.35, 0.55, 0.85], rimStrength: 0.22,
      landDay: [0.10, 0.20, 0.32], landNight: [0.35, 0.40, 0.55],
      halo: ['rgba(60,120,200,.20)', 'rgba(60,120,200,.07)', 'rgba(60,120,200,0)'],
      star: 0x8c9bb0 } },
    route: { colors: { land: 0x3d556b, done: 0x10805c, todo: 0xa86a00, start: 0x10805c, past: 0x2a3f55, now: 0xd92638, next: 0xa86a00, dest: 0xd92638 } },
    backdrop: { opacity: 0.8, colors: { base: [0.95, 0.96, 0.98], ink: [0.20, 0.32, 0.46], warm: [0, 0, 0], glow: [0, 0, 0], marker: 0xd92638 } }
  },
  blue: {
    globe: { colors: {
      oceanNight: [0.02, 0.05, 0.13], oceanDay: [0.04, 0.11, 0.25],
      rim: [0.30, 0.62, 1.0], rimStrength: 0.65,
      landDay: [0.72, 0.86, 1.0], landNight: [0.55, 0.8, 1.0],
      halo: ['rgba(70,150,255,.42)', 'rgba(60,120,230,.16)', 'rgba(40,90,200,0)'],
      star: 0xbcd6ff } },
    route: { colors: { land: 0xa9c8f2, done: 0x6ff0c4, todo: 0xffd27a, start: 0x6ff0c4, past: 0xe2eeff, now: 0x3ea0ff, next: 0xffd27a, dest: 0x3ea0ff } },
    backdrop: { colors: { base: [0.02, 0.06, 0.15], ink: [0.55, 0.76, 1.0], warm: [0.4, 0.7, 1.0], glow: [0.2, 0.5, 1.0], marker: 0x3ea0ff } }
  },
  emerald: {
    globe: { colors: {
      oceanNight: [0.01, 0.045, 0.035], oceanDay: [0.02, 0.10, 0.08],
      rim: [0.30, 0.85, 0.62], rimStrength: 0.6,
      landDay: [0.80, 0.97, 0.90], landNight: [0.95, 0.80, 0.35],
      halo: ['rgba(70,220,160,.36)', 'rgba(50,190,130,.14)', 'rgba(30,140,100,0)'],
      star: 0xcdeee0 } },
    route: { colors: { land: 0xb4e0cf, done: 0x78f0b4, todo: 0xf0c85a, start: 0x78f0b4, past: 0xe2f6ee, now: 0xf0c85a, next: 0xf0c85a, dest: 0xf0c85a } },
    backdrop: { colors: { base: [0.015, 0.05, 0.04], ink: [0.58, 0.90, 0.76], warm: [0.9, 0.78, 0.3], glow: [0.9, 0.75, 0.3], marker: 0xf0c85a } }
  },
  aurora: {
    globe: { colors: {
      oceanNight: [0.02, 0.03, 0.10], oceanDay: [0.05, 0.09, 0.22],
      rim: [0.45, 0.95, 0.80], rimStrength: 0.7,
      landDay: [0.78, 0.95, 0.92], landNight: [0.75, 0.6, 1.0],
      halo: ['rgba(120,240,200,.36)', 'rgba(150,120,255,.16)', 'rgba(100,80,220,0)'],
      star: 0xd6e8ff } },
    route: { colors: { land: 0xb6d8f0, done: 0x78f0c8, todo: 0xffd68c, start: 0x78f0c8, past: 0xe6f0ff, now: 0x78f0c8, next: 0xffd68c, dest: 0xc8a8ff } },
    backdrop: { colors: { base: [0.025, 0.035, 0.11], ink: [0.55, 0.92, 0.82], warm: [0.7, 0.5, 1.0], glow: [0.5, 0.9, 0.8], marker: 0x78f0c8 } }
  },
  atlas: {
    globe: { colors: {
      oceanNight: [0.80, 0.84, 0.82], oceanDay: [0.84, 0.89, 0.86],
      rim: [0.55, 0.45, 0.30], rimStrength: 0.2,
      landDay: [0.36, 0.26, 0.15], landNight: [0.5, 0.36, 0.2],
      halo: ['rgba(120,90,40,.18)', 'rgba(120,90,40,.06)', 'rgba(120,90,40,0)'],
      star: 0x9a8a70 } },
    route: { colors: { land: 0x6a5238, done: 0x2e6e46, todo: 0x96600f, start: 0x2e6e46, past: 0x4a3a28, now: 0xa63424, next: 0x96600f, dest: 0xa63424 } },
    backdrop: { opacity: 0.75, colors: { base: [0.94, 0.90, 0.80], ink: [0.30, 0.22, 0.13], warm: [0, 0, 0], glow: [0, 0, 0], marker: 0xa63424 } }
  },
  obsidian: {
    globe: { colors: {
      oceanNight: [0.008, 0.008, 0.01], oceanDay: [0.025, 0.022, 0.02],
      rim: [0.85, 0.70, 0.42], rimStrength: 0.5,
      landDay: [0.95, 0.88, 0.72], landNight: [1.0, 0.75, 0.35],
      halo: ['rgba(216,180,106,.30)', 'rgba(216,180,106,.10)', 'rgba(216,180,106,0)'],
      star: 0xe8d8b0 } },
    route: { colors: { land: 0xd8c8a0, done: 0x96dcaa, todo: 0xd8b46a, start: 0x96dcaa, past: 0xf0e8d6, now: 0xd8b46a, next: 0xd8b46a, dest: 0xd8b46a } },
    backdrop: { colors: { base: [0.012, 0.011, 0.01], ink: [0.85, 0.72, 0.45], warm: [1.0, 0.85, 0.5], glow: [0.85, 0.7, 0.4], marker: 0xd8b46a } }
  },
  invert: {
    /* light page with black cards: the globe and route sit on black cards, so only the page backdrop turns light */
    backdrop: { opacity: 0.8, colors: { base: [0.95, 0.94, 0.91], ink: [0.12, 0.12, 0.14], warm: [0, 0, 0], glow: [0, 0, 0], marker: 0xd62230 } }
  }
};
