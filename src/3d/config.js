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
    animate:   [false, false, true, true],   // only the marker pulse moves; the map itself is flat and still
    maxFps:    [0, 0, 30, 45],
    tileGrid:  [0, 5, 5, 7],               // map tiles per side (256 px each)
    tileZoom:  [0, 18, 19, 19],            // street level zoom for a GPS spot (19 is the highest OpenStreetMap has: single buildings)
    ipZoom: 13,                            // zoom when the spot comes from the internet address (about a city)
    countryZoom: 5,                        // zoom when we only know the country
    /* OpenStreetMap standard tiles (free, credit required, light use only).
       They are light coloured, so tileInvert turns them into the dark look. */
    tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    subdomains: '',
    tileInvert: true,
    credit: 'Map data © OpenStreetMap contributors',
    planeSize: 16,                         // world units of the map plane
    distance: 7.5,                         // camera distance from the spot
    tiltDeg: 0.5,                          // 0 = straight down (kept a hair above 0 so north stays up)
    lookAhead: 0,                          // look a bit beyond the spot
    fov: 45,
    driftDeg: 0,                           // how far it sways left and right
    driftPeriod: 80,                       // seconds for one slow sway
    parallaxDeg: 0,                        // lean toward the pointer
    beamHeight: 0,                         // 0 = no vertical beam (flat map)
    wobbleDeg: 0,
    fadeStart: 0.44,                       // map starts to fade into the dark this far from the centre (0.5 = plane edge)
    labelOffset: [0, 0.03, -0.42],         // label position beside the marker, in world units
    labelHeight: 0.15,
    gridLines: 24,
    gridOpacity: 0,                        // faint HUD grid over the map (0 = off)
    contrast: 1.0,
    opacity: 0.9,                          // master fade for the whole backdrop
    colors: {
      base:  [0.018, 0.026, 0.032],        // the dark ground
      ink:   [0.62, 0.76, 0.86],           // roads, coasts and borders
      warm:  [1.0, 0.45, 0.38],            // a touch of signal red on the brightest lines
      glow:  [1.0, 0.3, 0.32],             // halo around your spot
      marker: 0xff3344
    },
    accuracyOpacity: 0.16,                 // fill of the GPS accuracy circle
    accuracyMin: 0.12, accuracyMax: 2.6    // circle radius limits, in world units
  },

  /* --------- Street address and live tracking (used by the app glue) --------- */
  place: {
    nominatim: 'https://nominatim.openstreetmap.org/reverse',     // free, 1 request a second at most
    google: 'https://maps.googleapis.com/maps/api/geocode/json',  // only if the person adds a key
    minGapMs: 20000,         // least time between two address lookups
    lookupMeters: 40,        // look up a new address after moving this far
    remountMeters: 25,       // redraw the map after moving this far
    remountGapMs: 12000,     // but not more often than this
    watchTimeoutMs: 20000,
    ipApi: 'https://ipwho.is/',   // approximate place from the internet address (city level, free, no key)
    ipAccuracyM: 3000
  }
};
