/* =====================================================================
   SCENE: route  (the My Journey map)
   A small dotted globe with the person's road on it:
     start (green), places already lived (ink), now (red pulse),
     planned next stops (amber), destination (red diamond).
   The part already travelled is a solid green arc, the part still to go
   is amber with a packet moving toward the destination.
   It turns gently to show the whole road; drag to turn it yourself.

   Mount options:
     stops: [{ lat, lon, kind: 'start'|'past'|'now'|'next'|'dest', n }]
     isLand(lon, lat) -> boolean
   Tune in src/3d/config.js under "route".
   ===================================================================== */
P3D.scene('route', {
  build: function (st) {
    var T = st.T, C = st.cfg.route, t = st.tier, pick = st.util.pick, col = C.colors, o = st.opts;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var stops = (o.stops || []).filter(function (s) { return isFinite(s.lat) && isFinite(s.lon); });
    var cam = new T.PerspectiveCamera(32, 1, 0.1, 50); cam.position.set(0, 0, 4.6); st.camera = cam;
    var globe = new T.Group(); st.scene.add(globe);
    var v = function (lat, lon, r) { var a = lat * Math.PI / 180, b = lon * Math.PI / 180; r = r || 1; return new T.Vector3(Math.cos(a) * Math.sin(b) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(b) * r); };

    // core with rim, hides the far side
    globe.add(new T.Mesh(new T.SphereGeometry(0.99, 48, 32), new T.ShaderMaterial({
      vertexShader: 'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 vN;void main(){float r=pow(1.-max(vN.z,0.),2.4);gl_FragColor=vec4(vec3(.018,.026,.032)+vec3(.3,.5,.65)*r*.5,1.);}'
    })));
    // dotted land
    var pos = [], isL = o.isLand || function () { return false; };
    st.util.fibSphere(pick(C.landDots, t), function (x, y, z, lat, lon) { if (isL(lon, lat)) pos.push(x * 1.002, y * 1.002, z * 1.002); });
    var lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    globe.add(new T.Points(lg, new T.PointsMaterial({ color: col.land, size: C.dotSize * dpr, sizeAttenuation: false, transparent: true, opacity: 0.55 })));

    // arcs between stops
    var nowIdx = -1; stops.forEach(function (s, i) { if (s.kind === 'now') nowIdx = i; });
    if (nowIdx < 0) { stops.forEach(function (s, i) { if (s.kind === 'start' || s.kind === 'past') nowIdx = i; }); }
    var movers = [];
    for (var i = 0; i < stops.length - 1; i++) {
      var A = v(stops[i].lat, stops[i].lon), B = v(stops[i + 1].lat, stops[i + 1].lon);
      var ang = A.angleTo(B); if (ang < 1e-4) continue;
      var pts = [], N = 64, lift = 0.04 + ang * 0.18;
      for (var k = 0; k <= N; k++) { var u = k / N, p = A.clone().lerp(B, u).normalize(); pts.push(p.multiplyScalar(1.004 + Math.sin(u * Math.PI) * lift)); }
      var done = i < nowIdx;
      var g = new T.BufferGeometry().setFromPoints(pts);
      var line = done
        ? new T.Line(g, new T.LineBasicMaterial({ color: col.done, transparent: true, opacity: 0.95 }))
        : new T.Line(g, new T.LineDashedMaterial({ color: col.todo, dashSize: 0.035, gapSize: 0.025, transparent: true, opacity: 0.9 }));
      if (!done) line.computeLineDistances();
      globe.add(line);
      if (!done) { var pk = new T.Mesh(new T.SphereGeometry(0.018, 8, 6), new T.MeshBasicMaterial({ color: col.todo })); globe.add(pk); movers.push({ pk: pk, pts: pts, off: i * 0.3 }); }
    }

    // markers and labels
    var pulses = [];
    stops.forEach(function (s, i) {
      var p = v(s.lat, s.lon, 1.006), c = col[s.kind] || col.past, m;
      if (s.kind === 'dest') m = new T.Mesh(new T.OctahedronGeometry(0.045), new T.MeshBasicMaterial({ color: c }));
      else m = new T.Mesh(new T.SphereGeometry(s.kind === 'now' ? 0.034 : 0.024, 12, 8), new T.MeshBasicMaterial({ color: c }));
      m.position.copy(p); globe.add(m);
      if (s.kind === 'now' || s.kind === 'dest') {
        var ring = new T.Mesh(new T.RingGeometry(0.05, 0.06, 32), new T.MeshBasicMaterial({ color: c, transparent: true, side: T.DoubleSide, depthWrite: false }));
        ring.position.copy(p); ring.lookAt(p.clone().multiplyScalar(2)); globe.add(ring); pulses.push(ring);
      }
      if (s.kind === 'start' || s.kind === 'now' || s.kind === 'dest' || stops.length <= 4) {
        var sp = label(s.n, c); sp.position.copy(v(s.lat, s.lon, 1.16)); globe.add(sp);
      }
    });
    function label(text, c) {
      var cv = document.createElement('canvas'), x = cv.getContext('2d'), fs = 30;
      text = String(text || '').toUpperCase().slice(0, 28);
      x.font = '600 ' + fs + 'px "IBM Plex Mono", ui-monospace, monospace';
      var w = Math.ceil(x.measureText(text).width) + 24; cv.width = w; cv.height = fs + 18;
      x.font = '600 ' + fs + 'px "IBM Plex Mono", ui-monospace, monospace';
      x.fillStyle = 'rgba(4,5,6,.78)'; x.fillRect(0, 0, w, cv.height);
      x.fillStyle = '#' + new T.Color(c).getHexString(); x.fillRect(0, 0, 4, cv.height);
      x.fillStyle = '#e4ecf1'; x.textBaseline = 'middle'; x.fillText(text, 14, cv.height / 2 + 1);
      var s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthTest: true }));
      var h = C.labelHeight; s.scale.set(h * w / cv.height, h, 1); return s;
    }

    // aim: centre of the road
    var mid = new T.Vector3(); stops.forEach(function (s) { mid.add(v(s.lat, s.lon)); });
    if (stops.length) mid.normalize(); else mid.set(0, 0.3, 1).normalize();
    var aimLat = Math.asin(mid.y) * 180 / Math.PI, aimLon = Math.atan2(mid.x, mid.z) * 180 / Math.PI;
    // zoom so the whole road fits
    var spread = 0; stops.forEach(function (s) { spread = Math.max(spread, v(s.lat, s.lon).angleTo(mid)); });
    st.g = { globe: globe, movers: movers, pulses: pulses, aimLat: aimLat, aimLon: aimLon, dragLon: 0, dragLat: 0, spread: spread };
    st.g.baseDist = 4.6 - Math.max(0, 0.9 - spread) * 1.6;

    // drag to turn
    var cvs = st.canvas, down = null;
    cvs.style.pointerEvents = 'auto'; cvs.style.touchAction = 'none'; cvs.style.cursor = 'grab';
    st.g.pd = function (e) { down = [e.clientX, e.clientY, st.g.dragLon, st.g.dragLat]; cvs.setPointerCapture(e.pointerId); cvs.style.cursor = 'grabbing'; };
    st.g.pm = function (e) { if (!down) return; st.g.dragLon = down[2] + (e.clientX - down[0]) * 0.4; st.g.dragLat = Math.max(-60, Math.min(60, down[3] + (e.clientY - down[1]) * 0.3)); if (!st.animated) { P3D.draw('route'); } };
    st.g.pu = function () { down = null; cvs.style.cursor = 'grab'; };
    cvs.addEventListener('pointerdown', st.g.pd); cvs.addEventListener('pointermove', st.g.pm); cvs.addEventListener('pointerup', st.g.pu); cvs.addEventListener('pointercancel', st.g.pu);
    st.animated = pick(C.animate, t) && !st.util.reducedMotion();
  },

  resize: function (st, w, h) { st.camera.aspect = w / h; st.camera.position.z = st.g.baseDist * (w / h < 1 ? 1.35 : 1); st.camera.updateProjectionMatrix(); },

  draw: function (st) { this.frame(st, performance.now() / 1000, 0); },

  frame: function (st, time) {
    var G = st.g, C = st.cfg.route, still = !st.animated;
    var sway = still ? 0 : Math.sin(time * 2 * Math.PI / C.swayPeriod) * C.swayDeg;
    G.globe.rotation.order = 'XYZ';
    G.globe.rotation.x = (G.aimLat + G.dragLat) * Math.PI / 180;
    G.globe.rotation.y = -(G.aimLon + sway + G.dragLon) * Math.PI / 180;
    // packets move toward the destination
    G.movers.forEach(function (m) { var u = (time * 0.35 + m.off) % 1, i = Math.floor(u * (m.pts.length - 1)); m.pk.position.copy(m.pts[i]); });
    var p = still ? 0.5 : (time * 0.7) % 1;
    G.pulses.forEach(function (r) { r.scale.setScalar(1 + p * 1.8); r.material.opacity = 1 - p; });
  },

  dispose: function (st) {
    var c = st.canvas; c.removeEventListener('pointerdown', st.g.pd); c.removeEventListener('pointermove', st.g.pm); c.removeEventListener('pointerup', st.g.pu);
  }
});
