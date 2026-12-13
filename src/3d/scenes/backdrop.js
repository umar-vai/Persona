/* =====================================================================
   SCENE: backdrop  (your own place, behind every view but the atlas)
   A tilted 3D map of where you are, in the console colours, that drifts
   very slowly. A red marker with a soft pulse shows your spot, with the
   place name above it. Nothing random moves.

   Where the picture comes from:
   1. first an offline map is painted at once by the app (opts.paintFallback,
      land, borders and cities from the built in data), then
   2. if online, real street map tiles (CARTO dark, OpenStreetMap data) are
      drawn over it tile by tile, and opts.onCredit(text) shows the credit.

   Mount options (set by the app, see "3D (Three.js) glue"):
     lat, lon      the place to show
     zoom          map zoom (about 13 for a GPS spot, 5 or 6 for a country)
     label         text above the marker, for example "DHAKA · 23.81N 90.41E"
     acc           GPS accuracy in metres; draws a soft circle of that size
     (the map is flat, seen from straight above; only the marker pulses)
     st.g.moveTo(lat, lon, acc) slides the marker for live tracking
     paintFallback(ctx, size, project)  paints the offline map; project(lon, lat) -> [x, y]
     onCredit(text or '')               shows or hides the map credit
   Tune it in src/3d/config.js under "backdrop".
   ===================================================================== */
P3D.scene('backdrop', {
  build: function (st) {
    var T = st.T, C = st.cfg.backdrop, t = st.tier, pick = st.util.pick, col = C.colors, o = st.opts;
    var N = pick(C.tileGrid, t), z = Math.round(o.zoom || pick(C.tileZoom, t)), size = N * 256;
    var v3 = function (a) { return 'vec3(' + a.map(function (n) { return n.toFixed(3); }).join(',') + ')'; };

    /* ---- web mercator tile maths ---- */
    var n = Math.pow(2, z);
    var tx = (o.lon + 180) / 360 * n;
    var latR = o.lat * Math.PI / 180, ty = (1 - Math.log(Math.tan(latR) + 1 / Math.cos(latR)) / Math.PI) / 2 * n;
    var x0 = Math.floor(tx) - Math.floor(N / 2), y0 = Math.floor(ty) - Math.floor(N / 2);
    var px = (tx - x0) * 256, py = (ty - y0) * 256;          // our spot in canvas pixels
    function project(lon, lat) {
      var r = Math.max(-85, Math.min(85, lat)) * Math.PI / 180;
      return [((lon + 180) / 360 * n - x0) * 256, ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n - y0) * 256];
    }

    /* ---- the map picture ---- */
    var cv = document.createElement('canvas'); cv.width = cv.height = size;
    var cx = cv.getContext('2d');
    cx.fillStyle = '#05080a'; cx.fillRect(0, 0, size, size);
    if (o.paintFallback) { try { o.paintFallback(cx, size, project, z); } catch (e) { console.warn('[P3D] fallback map', e); } }
    var tex = new T.CanvasTexture(cv);
    tex.anisotropy = Math.min(t > 2 ? 8 : 2, st.renderer.capabilities.getMaxAnisotropy());

    /* ---- ground plane: the map, recoloured and faded at the edges ---- */
    var S = C.planeSize;
    var U = { uMap: { value: tex }, uFade: { value: 0 }, uSpot: { value: new T.Vector2(px / size, 1 - py / size) }, uTime: { value: 0 } };
    var plane = new T.Mesh(new T.PlaneGeometry(S, S, 1, 1), new T.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'uniform sampler2D uMap;uniform float uFade;uniform vec2 uSpot;uniform float uTime;varying vec2 vUv;' +
        'void main(){vec3 m=texture2D(uMap,vUv).rgb;float l=dot(m,vec3(.299,.587,.114));' +
        // dark base, map lines in cool ink, brightest lines get a little signal warmth
        'vec3 c=mix(' + v3(col.base) + ',' + v3(col.ink) + ',smoothstep(.03,.55,l)*' + C.contrast.toFixed(2) + ');' +
        'c+= ' + v3(col.warm) + '*smoothstep(.55,.95,l)*.35;' +
        // faint HUD grid
        'vec2 g=abs(fract(vUv*' + C.gridLines.toFixed(1) + ')-.5);float gl=1.-smoothstep(.0,.012,min(g.x,g.y));c+=vec3(.5,.6,.65)*gl*' + C.gridOpacity.toFixed(3) + ';' +
        // soft glow around our spot
        'float d=distance(vUv,uSpot);c+=' + v3(col.glow) + '*exp(-d*d*180.)*.25;' +
        // fade toward the plane edges so it melts into the dark
        'float e=distance(vUv,vec2(.5));float a=(1.-smoothstep(' + C.fadeStart.toFixed(2) + ',.5,e))*uFade;' +
        'gl_FragColor=vec4(c,a);}'
    }));
    plane.rotation.x = -Math.PI / 2;
    st.scene.add(plane);
    // place of our spot on the plane
    var sx = (px / size - 0.5) * S, sz = (py / size - 0.5) * S;

    /* ---- marker: dot, pulse ring, thin beam, label ---- */
    var mk = new T.Group(); mk.position.set(sx, 0.01, sz); st.scene.add(mk);
    var dot = new T.Mesh(new T.CircleGeometry(0.07, 24), new T.MeshBasicMaterial({ color: col.marker, transparent: true }));
    dot.rotation.x = -Math.PI / 2; mk.add(dot);
    var ring = new T.Mesh(new T.RingGeometry(0.16, 0.19, 48), new T.MeshBasicMaterial({ color: col.marker, transparent: true, side: T.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; mk.add(ring);
    var beam = null;
    if (C.beamHeight > 0) {
      var beamG = new T.BufferGeometry().setFromPoints([new T.Vector3(0, 0, 0), new T.Vector3(0, C.beamHeight, 0)]);
      beam = new T.Line(beamG, new T.LineBasicMaterial({ color: col.marker, transparent: true, opacity: 0.5 }));
      mk.add(beam);
    }
    /* accuracy circle: how sure the GPS is, drawn to the map scale */
    var accCircle = null;
    function accRadius(acc, lat) {
      var mpp = 156543.03392 * Math.cos(lat * Math.PI / 180) / n;            // metres per pixel
      return Math.max(C.accuracyMin, Math.min(C.accuracyMax, acc / mpp * (S / size)));
    }
    var ar = 0;
    if (o.acc > 0) {
      ar = accRadius(o.acc, o.lat);
      accCircle = new T.Group();
      var af = new T.Mesh(new T.CircleGeometry(ar, 64), new T.MeshBasicMaterial({ color: col.marker, transparent: true, opacity: 0, depthWrite: false }));
      var ae = new T.Mesh(new T.RingGeometry(ar * 0.985, ar, 64), new T.MeshBasicMaterial({ color: col.marker, transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }));
      af.rotation.x = ae.rotation.x = -Math.PI / 2; accCircle.add(af); accCircle.add(ae); mk.add(accCircle);
    }
    var label = null;
    if (o.label) {
      var lc = document.createElement('canvas'), lx = lc.getContext('2d'), fs = 44;
      lx.font = '600 ' + fs + 'px "IBM Plex Mono", ui-monospace, monospace';
      var w = Math.ceil(lx.measureText(o.label).width) + 40; lc.width = w; lc.height = fs + 30;
      lx.font = '600 ' + fs + 'px "IBM Plex Mono", ui-monospace, monospace';
      lx.fillStyle = 'rgba(4,5,6,.72)'; lx.fillRect(0, 0, w, lc.height);
      lx.strokeStyle = 'rgba(255,51,68,.8)'; lx.lineWidth = 3; lx.strokeRect(1.5, 1.5, w - 3, lc.height - 3);
      lx.fillStyle = '#e4ecf1'; lx.textBaseline = 'middle'; lx.fillText(o.label, 20, lc.height / 2 + 2);
      var lt = new T.CanvasTexture(lc);
      label = new T.Sprite(new T.SpriteMaterial({ map: lt, transparent: true, depthTest: false }));
      var lh = C.labelHeight; label.scale.set(lh * w / lc.height, lh, 1); label.position.set(C.labelOffset[0], C.labelOffset[1], C.labelOffset[2]);
      mk.add(label);
    }

    /* ---- camera ---- */
    var cam = new T.PerspectiveCamera(C.fov, 1, 0.1, 200); st.camera = cam;

    st.g = { cx: sx, cz: sz, accR: ar, acc: accCircle, U: U, tex: tex, ring: ring, dot: dot, beam: beam, label: label, mk: mk, sx: sx, sz: sz, born: performance.now() / 1000, tx: 0, ty: 0, px: 0, py: 0, alive: true };

    /* ---- real map tiles, drawn over the offline map as they arrive ---- */
    if (C.tileUrl && navigator.onLine !== false) {
      var subs = C.subdomains || 'a', got = 0;
      for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) (function (i, j) {
        var X = ((x0 + i) % n + n) % n, Y = y0 + j; if (Y < 0 || Y >= n) return;
        var img = new Image(); img.crossOrigin = 'anonymous';
        img.onload = function () {
          if (!st.g.alive) return;
          cx.drawImage(img, i * 256, j * 256);
          if (C.tileInvert) {   // light map tiles become dark (works in every browser)
            cx.globalCompositeOperation = 'difference'; cx.fillStyle = '#fff'; cx.fillRect(i * 256, j * 256, 256, 256);
            cx.globalCompositeOperation = 'source-over';
          }
          tex.needsUpdate = true;
          if (!got++ && o.onCredit) o.onCredit(C.credit);
          if (!st.animated) st.render();
        };
        img.src = C.tileUrl.replace('{s}', subs[(i + j) % subs.length]).replace('{z}', z).replace('{x}', X).replace('{y}', Y);
      })(i, j);
    }

    /* live tracking: slide the marker to a new spot without redrawing the map.
       Returns false when the spot is near the edge of the drawn map (the app then redraws it). */
    st.g.moveTo = function (lat, lon, acc) {
      var G = st.g, p = project(lon, lat);
      if (p[0] < size * 0.22 || p[0] > size * 0.78 || p[1] < size * 0.22 || p[1] > size * 0.78) return false;
      G.sx = (p[0] / size - 0.5) * S; G.sz = (p[1] / size - 0.5) * S;
      mk.position.set(G.sx, 0.01, G.sz); U.uSpot.value.set(p[0] / size, 1 - p[1] / size);
      if (G.acc && acc > 0) G.acc.scale.setScalar(accRadius(acc, lat) / G.accR);
      if (!st.animated) { G.cx = G.sx; G.cz = G.sz; st.render(); }
      return true;
    };
    st.g.onMove = function (e) { st.g.tx = (e.clientX / innerWidth - 0.5) * 2; st.g.ty = (e.clientY / innerHeight - 0.5) * 2; };
    window.addEventListener('pointermove', st.g.onMove, { passive: true });
    st.animated = pick(C.animate, t) && !st.util.reducedMotion();
  },

  resize: function (st, w, h) {
    var cam = st.camera; cam.aspect = w / h;
    // tall screens: step back a little so the place still fits
    st.g.dist = st.cfg.backdrop.distance * (cam.aspect < 1 ? 1 + (1 - cam.aspect) * 0.9 : 1);
    cam.updateProjectionMatrix();
  },

  frame: function (st, time, dt) {
    var G = st.g, C = st.cfg.backdrop, still = !st.animated;
    var fade = still ? 1 : Math.min(1, (time - G.born) / 1.8);
    G.U.uFade.value = fade * C.opacity; G.U.uTime.value = time;
    // gentle drift: a slow sway around the spot, a little lean toward the pointer
    var k = Math.min(1, (dt || 1) * 1.5);
    G.px += (G.tx - G.px) * k; G.py += (G.ty - G.py) * k;
    var sway = still ? 0.35 : Math.sin(time * 2 * Math.PI / C.driftPeriod);
    var yaw = (C.driftDeg * sway + G.px * C.parallaxDeg) * Math.PI / 180;
    var tilt = (C.tiltDeg + G.py * C.parallaxDeg * 0.5 + (still ? 0 : Math.sin(time * 2 * Math.PI / (C.driftPeriod * 1.7)) * C.wobbleDeg)) * Math.PI / 180;
    var d = G.dist || C.distance, cam = st.camera;
    var ek = still ? 1 : Math.min(1, (dt || 0.016) * 3);
    G.cx += (G.sx - G.cx) * ek; G.cz += (G.sz - G.cz) * ek;      // the view glides after the marker
    cam.position.set(G.cx + Math.sin(yaw) * Math.sin(tilt) * d, Math.cos(tilt) * d, G.cz + Math.cos(yaw) * Math.sin(tilt) * d);
    cam.lookAt(G.cx, 0, G.cz - C.lookAhead);
    // marker pulse
    var p = still ? 0.4 : (time * 0.6) % 1;
    G.ring.scale.setScalar(1 + p * 2.2); G.ring.material.opacity = (1 - p) * 0.8 * fade;
    G.dot.material.opacity = fade; if (G.beam) G.beam.material.opacity = 0.45 * fade;
    if (G.label) G.label.material.opacity = fade;
    if (G.acc) { G.acc.children[0].material.opacity = C.accuracyOpacity * fade; G.acc.children[1].material.opacity = 0.5 * fade; }
  },

  dispose: function (st) {
    st.g.alive = false;
    window.removeEventListener('pointermove', st.g.onMove);
    if (st.opts.onCredit) st.opts.onCredit('');
  }
});
