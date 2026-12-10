/* =====================================================================
   SCENE: globe  (the Field Atlas Earth)
   A dotted Earth with live day and night, an ocean with a glowing rim,
   an atmosphere halo and stars. It sits UNDER the d3 SVG layer, which
   still draws countries, markers and handles clicks and dragging.

   The atlas tells it where to be on every frame:
     P3D.draw('globe', { w, h, scale, tx, ty, rot: [lambda, phi] })
   (the same numbers as the d3 orthographic projection), so the two
   layers always line up.

   Options when mounting:
     isLand(lon, lat) -> boolean   used to place the land dots
   Tune sizes and colours in src/3d/config.js under "globe".
   ===================================================================== */
P3D.scene('globe', {
  build: function (st) {
    var T = st.T, C = st.cfg.globe, t = st.tier, pick = st.util.pick, col = C.colors;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var v3 = function (a) { return 'vec3(' + a.map(function (n) { return n.toFixed(3); }).join(',') + ')'; };

    var cam = new T.OrthographicCamera(-1, 1, 1, -1, -5000, 5000);
    cam.position.z = 1000; st.camera = cam;

    var earth = new T.Group(); earth.rotation.order = 'XYZ'; st.scene.add(earth);
    var U = {
      uSun: { value: new T.Vector3().fromArray(sunVec()) },
      uSize: { value: pick(C.dotSize, t) * dpr }
    };

    /* ocean sphere: dark, lit on the day side, fresnel rim */
    var ocean = new T.Mesh(
      new T.SphereGeometry(0.996, pick(C.sphereSegments, t), pick(C.sphereRings, t)),
      new T.ShaderMaterial({
        uniforms: U,
        vertexShader: 'varying vec3 vN;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'uniform vec3 uSun;varying vec3 vN;varying vec3 vP;void main(){float rim=pow(1.-max(vN.z,0.),2.6);float day=smoothstep(-.15,.35,dot(normalize(vP),uSun));vec3 c=mix(' + v3(col.oceanNight) + ',' + v3(col.oceanDay) + ',day);c+=' + v3(col.rim) + '*rim*' + col.rimStrength.toFixed(3) + ';gl_FragColor=vec4(c,1.);}'
      }));
    earth.add(ocean);

    /* land made of dots, brighter where the sun is up, warm on the night side */
    var isLand = st.opts.isLand || function () { return false; }, pos = [];
    st.util.fibSphere(pick(C.landDots, t), function (x, y, z, lat, lon) { if (isLand(lon, lat)) pos.push(x * 1.001, y * 1.001, z * 1.001); });
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    var land = new T.Points(g, new T.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false,
      vertexShader: 'uniform float uSize;uniform vec3 uSun;varying float vD;varying float vF;void main(){vD=smoothstep(-.12,.3,dot(normalize(position),uSun));vec4 mv=modelViewMatrix*vec4(position,1.);vF=normalize(normalMatrix*position).z;gl_PointSize=uSize;gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'varying float vD;varying float vF;void main(){vec2 q=gl_PointCoord-.5;if(dot(q,q)>.25)discard;float a=mix(.42,.95,vD)*smoothstep(0.,.25,vF);gl_FragColor=vec4(mix(' + v3(col.landNight) + '*.55,' + v3(col.landDay) + ',vD),a);}'
    }));
    earth.add(land);

    /* atmosphere halo behind the globe */
    var halo = new T.Mesh(new T.PlaneGeometry(2.78, 2.78), new T.MeshBasicMaterial({
      map: st.util.glowTexture(col.halo, 256, 92 / 128), transparent: true, depthWrite: false, blending: T.AdditiveBlending
    }));
    halo.position.z = -900; st.scene.add(halo);

    /* stars */
    var stars = null, n = pick(C.stars, t);
    if (n) {
      var sp = []; for (var i = 0; i < n; i++) sp.push((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 2.4, -950);
      var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
      stars = new T.Points(sg, new T.PointsMaterial({ color: col.star, size: pick(C.starSize, t), sizeAttenuation: false, transparent: true, opacity: 0.55, depthWrite: false }));
      st.scene.add(stars);
    }
    st.g = { earth: earth, halo: halo, stars: stars, U: U, sunAt: Date.now(), baseSize: U.uSize.value };

    function sunVec() {
      var d = new Date(), doy = (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5;
      var h = d.getUTCHours() + d.getUTCMinutes() / 60, lon = (12 - h) * 15 * Math.PI / 180, lat = 23.44 * Math.sin(2 * Math.PI * (doy - 81) / 365) * Math.PI / 180;
      return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
    }
    st.g.sunVec = sunVec;
  },

  /* p: { w, h, scale, tx, ty, rot:[lambda, phi] } from the d3 projection */
  draw: function (st, p) {
    var G = st.g, w = p.w, h = p.h; if (!w || !h) return;
    if (w !== st.w || h !== st.h) {
      st.w = w; st.h = h; st.renderer.setSize(w, h, false);
      st.canvas.style.width = w + 'px'; st.canvas.style.height = h + 'px';
      var c = st.camera; c.left = -w / 2; c.right = w / 2; c.top = h / 2; c.bottom = -h / 2; c.updateProjectionMatrix();
    }
    // land dots grow a little as you zoom in, so the land stays solid
    G.U.uSize.value = G.baseSize * Math.min(st.cfg.globe.maxDotGrow, Math.pow(Math.max(1, p.zoom || 1), 0.5));
    if (Date.now() - G.sunAt > 60000) { G.U.uSun.value.fromArray(G.sunVec()); G.sunAt = Date.now(); }
    var s = p.scale, ox = p.tx - w / 2, oy = -(p.ty - h / 2);
    G.earth.scale.setScalar(s); G.earth.position.set(ox, oy, 0);
    G.earth.rotation.y = p.rot[0] * Math.PI / 180; G.earth.rotation.x = -p.rot[1] * Math.PI / 180;
    G.halo.scale.setScalar(s); G.halo.position.set(ox, oy, -900);
    if (G.stars) { G.stars.scale.set(w / 2, h / 2, 1); G.stars.position.set((p.rot[0] * 0.4) % 40, 0, 0); }
  }
});
