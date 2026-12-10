/* =====================================================================
   SCENE: backdrop  (the quiet 3D world behind every view but the atlas)
   * a dotted planet rising from the lower right corner, slowly turning,
     lit from the upper left, with a soft rim
   * signal nodes on the planet joined by arcs, with a packet running
     along each arc (Medium and High only)
   * floating specks of dust at different depths
   * the camera leans a little toward the pointer (parallax)

   Low draws one still frame and stops. Reduced motion also gets a still
   frame. Medium is capped at 30 frames per second, High at 60.
   Tune everything in src/3d/config.js under "backdrop".
   ===================================================================== */
P3D.scene('backdrop', {
  build: function (st) {
    var T = st.T, C = st.cfg.backdrop, t = st.tier, pick = st.util.pick, col = C.colors;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var v3 = function (a) { return 'vec3(' + a.map(function (n) { return n.toFixed(3); }).join(',') + ')'; };

    var cam = new T.PerspectiveCamera(50, 1, 0.1, 100);
    cam.position.set(0, 0, 14); st.camera = cam;
    var U = { uFade: { value: 0 }, uDpr: { value: dpr }, uTime: { value: 0 } };

    /* ---- planet ---- */
    var planet = new T.Group(); planet.rotation.set(0.42, 0, 0.18); st.scene.add(planet);
    var spin = new T.Group(); planet.add(spin);

    // dark core that hides the far side of the dots and arcs
    var core = new T.Mesh(new T.SphereGeometry(0.985, 48, 32), new T.ShaderMaterial({
      uniforms: U,
      vertexShader: 'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform float uFade;varying vec3 vN;void main(){float rim=pow(1.-max(vN.z,0.),3.);vec3 c=vec3(.016,.02,.024)+vec3(.35,.5,.6)*rim*.35;gl_FragColor=vec4(c*uFade,1.);}'
    }));
    spin.add(core);

    var pos = [];
    st.util.fibSphere(pick(C.planetDots, t), function (x, y, z) { pos.push(x, y, z); });
    var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    var dots = new T.Points(pg, new T.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false,
      vertexShader: 'uniform float uDpr;varying float vL;varying float vF;void main(){vec3 n=normalize(normalMatrix*position);vL=smoothstep(-.3,.8,dot(n,normalize(vec3(-.6,.7,.5))));vF=n.z;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=uDpr*(1.2+1.1*vL);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uFade;varying float vL;varying float vF;void main(){vec2 q=gl_PointCoord-.5;if(dot(q,q)>.25)discard;float a=(.12+.5*vL)*smoothstep(-.05,.3,vF)*uFade;gl_FragColor=vec4(mix(' + v3(col.planetShade) + ',' + v3(col.planetDay) + ',vL),a);}'
    }));
    spin.add(dots);

    // halo ring behind the planet
    var halo = new T.Sprite(new T.SpriteMaterial({
      map: st.util.glowTexture(['rgba(120,180,220,.0)', 'rgba(110,170,215,.16)', 'rgba(60,110,160,0)'], 256, 0.62),
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0
    }));
    halo.scale.setScalar(2.9); planet.add(halo); halo.renderOrder = -1;

    // an orbit with a satellite, the uplink
    var orbit = new T.Group(); orbit.rotation.set(1.15, 0.2, 0.35); planet.add(orbit);
    var op = [], seg = 160; for (var i = 0; i <= seg; i++) { var a = i / seg * Math.PI * 2; op.push(Math.cos(a) * 1.32, Math.sin(a) * 1.32, 0); }
    var og = new T.BufferGeometry(); og.setAttribute('position', new T.Float32BufferAttribute(op, 3));
    var orbitLine = new T.Line(og, new T.LineBasicMaterial({ color: col.ink, transparent: true, opacity: 0, depthWrite: false }));
    orbit.add(orbitLine);
    var sat = new T.Mesh(new T.SphereGeometry(0.018, 8, 6), new T.MeshBasicMaterial({ color: col.signal, transparent: true, opacity: 0 }));
    orbit.add(sat);

    /* ---- signal nodes and arcs on the planet ---- */
    var arcs = [], nN = pick(C.nodes, t);
    if (nN) {
      var nodePts = [], rnd = seeded(7);
      for (var k = 0; k < nN; k++) {
        var lat = (rnd() * 0.9 - 0.15) * Math.PI / 2, lon = rnd() * Math.PI * 2;
        nodePts.push(new T.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)));
      }
      var np = []; nodePts.forEach(function (p) { np.push(p.x * 1.004, p.y * 1.004, p.z * 1.004); });
      var ng = new T.BufferGeometry(); ng.setAttribute('position', new T.Float32BufferAttribute(np, 3));
      var nodes = new T.Points(ng, new T.PointsMaterial({ color: col.signal, size: 5 * dpr, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false }));
      spin.add(nodes);
      var S = C.arcSegments;
      for (var m = 0; m < nN - 1; m++) {
        var A = nodePts[m], B = nodePts[(m + 1 + (m % 3)) % nN];
        var mid = A.clone().add(B).multiplyScalar(0.5); var lift = 1 + A.distanceTo(B) * 0.3; mid.normalize().multiplyScalar(lift);
        var curve = new T.QuadraticBezierCurve3(A.clone().multiplyScalar(1.004), mid, B.clone().multiplyScalar(1.004));
        var lg = new T.BufferGeometry().setFromPoints(curve.getPoints(S));
        var line = new T.Line(lg, new T.LineBasicMaterial({ color: m % 4 === 0 ? col.ok : col.signal, transparent: true, opacity: 0, depthWrite: false }));
        spin.add(line);
        var pk = new T.Mesh(new T.SphereGeometry(0.012, 6, 4), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
        spin.add(pk);
        arcs.push({ line: line, packet: pk, curve: curve, off: rnd(), speed: 0.08 + rnd() * 0.1 });
      }
      st.g_nodes = nodes;
    }

    /* ---- dust ---- */
    var dN = pick(C.dust, t), dp = [], rnd2 = seeded(3);
    for (var d = 0; d < dN; d++) dp.push((rnd2() - 0.5) * 44, (rnd2() - 0.5) * 26, -22 + rnd2() * 30);
    var dg = new T.BufferGeometry(); dg.setAttribute('position', new T.Float32BufferAttribute(dp, 3));
    var dust = new T.Points(dg, new T.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false,
      vertexShader: 'uniform float uDpr;uniform float uTime;varying float vA;void main(){vec3 p=position;p.y=mod(p.y+uTime*' + C.driftSpeed.toFixed(3) + '*(1.+fract(p.x*.37))+13.,26.)-13.;vec4 mv=modelViewMatrix*vec4(p,1.);float z=-mv.z;vA=clamp(1.-z/36.,0.,1.);gl_PointSize=uDpr*clamp(26./z,.6,3.2);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uFade;varying float vA;void main(){vec2 q=gl_PointCoord-.5;if(dot(q,q)>.25)discard;gl_FragColor=vec4(.84,.9,.94,.5*vA*uFade);}'
    }));
    st.scene.add(dust);

    st.g = { planet: planet, spin: spin, halo: halo, orbit: orbit, orbitLine: orbitLine, sat: sat, arcs: arcs, U: U, born: performance.now() / 1000, px: 0, py: 0, tx: 0, ty: 0 };

    // pointer parallax (only listens while this scene exists)
    st.g.onMove = function (e) { st.g.tx = (e.clientX / innerWidth - 0.5) * 2; st.g.ty = (e.clientY / innerHeight - 0.5) * 2; };
    window.addEventListener('pointermove', st.g.onMove, { passive: true });

    function seeded(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  },

  resize: function (st, w, h) {
    var C = st.cfg.backdrop, cam = st.camera; cam.aspect = w / h; cam.updateProjectionMatrix();
    var dist = cam.position.z - C.planetDepth, halfH = dist * Math.tan(cam.fov * Math.PI / 360), halfW = halfH * cam.aspect;
    var r = Math.min(halfH * C.planetSize, halfW * C.planetMaxShareOfWidth);
    st.g.planet.scale.setScalar(r);
    st.g.planet.position.set(halfW * C.planetAnchor[0], halfH * C.planetAnchor[1], C.planetDepth);
  },

  frame: function (st, time, dt) {
    var G = st.g, C = st.cfg.backdrop, still = !st.util.pick(C.animate, st.tier) || st.util.reducedMotion();
    var age = time - G.born, fade = still ? 1 : Math.min(1, age / 1.6);
    fade *= C.opacity;
    G.U.uFade.value = fade; G.U.uTime.value = time;
    G.spin.rotation.y += C.spinSpeed * (dt || 0);
    // parallax
    G.px += (G.tx - G.px) * Math.min(1, (dt || 1) * 2.5); G.py += (G.ty - G.py) * Math.min(1, (dt || 1) * 2.5);
    st.camera.position.x = G.px * C.parallax; st.camera.position.y = -G.py * C.parallax * 0.6; st.camera.lookAt(0, 0, 0);
    // halo, orbit, satellite
    G.halo.material.opacity = fade;
    G.orbitLine.material.opacity = 0.13 * fade;
    var sa = time * 0.22; G.sat.position.set(Math.cos(sa) * 1.32, Math.sin(sa) * 1.32, 0); G.sat.material.opacity = 0.9 * fade;
    if (st.g_nodes) st.g_nodes.material.opacity = 0.85 * fade;
    // arcs with packets
    for (var i = 0; i < G.arcs.length; i++) {
      var a = G.arcs[i], u = (time * a.speed + a.off) % 1;
      a.line.material.opacity = (0.16 + 0.22 * Math.sin(u * Math.PI)) * fade;
      a.packet.position.copy(a.curve.getPoint(u)); a.packet.material.opacity = Math.sin(u * Math.PI) * fade;
    }
  },

  dispose: function (st) { window.removeEventListener('pointermove', st.g.onMove); }
});
