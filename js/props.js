// All static set dressing, rooms and interactable anchor placement.
export function buildProps(ctx) {
  const { THREE, root, M, colliders, box, cyl, sphere, torus, decal, glow, colliderRect, anchors, dynamic, lights, std, glowTex } = ctx;
  const T = ctx.tex;
  const PI = Math.PI;
  for (const k of ['intake', 'chapel', 'hydro', 'morgue', 'surgery']) lights[k].userData.base = lights[k].intensity;
  const rnd = (() => { let a = 1234567; return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; })();

  // ============ shared builders ============
  function frameCeil(x, z, ry = 0, w = 1.5, d = 0.34) {
    const g = new THREE.Group(); g.position.set(x, 3.52, z); g.rotation.y = ry; root.add(g);
    box(w + 0.14, 0.1, d + 0.12, M.metalDark, 0, 0, 0, { p: g });
    return g;
  }
  function tubeFixture(x, z, ry, color, mode, { light = null, base = 2.4, glowSize = 1.5, glowOpacity = 0.38, w = 1.5 } = {}) {
    const g = frameCeil(x, z, ry, w, 0.34);
    const mat = new THREE.MeshStandardMaterial({ color: 0x353a36, emissive: color, emissiveIntensity: base, roughness: 0.5 });
    box(w, 0.06, 0.26, mat, 0, -0.07, 0, { p: g });
    const gl = glow(color, x, 3.36, z, glowSize, glowOpacity);
    dynamic.push((t) => {
      let v = 1;
      if (mode === 'flicker') {
        const n = Math.sin(t * 12.7 + x * 3.1) * Math.sin(t * 5.9 + z);
        v = n > 0.42 ? 0.08 + Math.random() * 0.1 : n > 0.15 ? 0.55 + 0.25 * Math.sin(t * 43) : 0.92 + 0.08 * Math.sin(t * 3.3);
        if (Math.random() < 0.012) v = 0.04;
      } else if (mode === 'dying') {
        v = Math.sin(t * 19 + x) > 0.55 ? 0.06 : (Math.random() > 0.16 ? 0.8 + 0.2 * Math.sin(t * 31) : 0.1);
      } else if (mode === 'buzz') {
        v = 0.75 + 0.25 * Math.sin(t * 30 + x) + (Math.sin(t * 2.2 + z) > 0.86 ? -0.7 : 0);
      } else if (mode === 'pulse') {
        v = 0.55 + 0.45 * Math.sin(t * 1.7 + x * 0.4);
      }
      mat.emissiveIntensity = base * Math.max(0.02, v);
      gl.material.opacity = glowOpacity * Math.max(0.02, v);
      if (light) light.intensity = light.userData.base * Math.max(0.03, v);
    });
    return { g, mat, gl };
  }

  function candle(x, y, z, h = 0.3, r = 0.035) {
    cyl(r * 0.9, r, h, 7, M.candle, x, y + h / 2, z);
    const fm = new THREE.MeshBasicMaterial({ color: 0xffb347 });
    const f = sphere(r * 0.75, fm, x, y + h + r * 0.9, z, { sx: 1, sy: 1.9, sz: 1, seg: 6, seg2: 5 });
    f.userData.flame = true;
    return f;
  }

  function gurney(x, z, ry = 0, o = {}) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    box(0.8, 0.12, 1.92, o.stained ? M.sheetStained : M.mattress, 0, 0.72, 0, { p: g });
    if (o.pillow !== false) box(0.56, 0.09, 0.38, o.sheet ? M.sheetStained : M.sheet, 0, 0.825, 0.68, { p: g, ry: 0.05 });
    if (o.stain) sphere(0.2, M.blood, 0.1, 0.785, 0.15, { sx: 1.5, sy: 0.08, sz: 0.9, p: g });
    box(0.88, 0.07, 2.0, M.metalDark, 0, 0.6, 0, { p: g });
    box(0.86, 0.05, 0.05, M.metalRust, 0, 0.86, 0.94, { p: g });
    box(0.86, 0.05, 0.05, M.metalRust, 0, 0.86, -0.94, { p: g });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      cyl(0.025, 0.025, 0.5, 6, M.metalGray, sx * 0.37, 0.35, sz * 0.82, { p: g });
      torus(0.08, 0.03, M.rubber, sx * 0.37, 0.08, sz * 0.82, { ry: PI / 2, p: g });
    }
    if (o.sheet) box(0.7, 0.06, 1.75, M.sheet, 0, 0.795, -0.03, { p: g, ry: 0.02 });
    if (o.bodyBag) {
      box(0.56, 0.18, 1.65, std(0x15191a, 0.7), 0, 0.86, -0.05, { p: g });
      sphere(0.2, std(0x15191a, 0.7), 0, 0.9, 0.66, { sx: 1.15, sy: 0.72, sz: 1.2, p: g });
      box(0.03, 0.015, 1.55, M.metalGray, 0, 0.955, -0.05, { p: g });
      box(0.14, 0.012, 0.2, M.paper, 0.2, 0.965, 0.7, { p: g, ry: 0.2 });
    }
    if (o.block !== false) colliderRect(x, z, 0.92, 2.05, ry);
    return g;
  }

  function wheelchair(x, z, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    box(0.5, 0.07, 0.48, M.fabricDark, 0, 0.52, 0, { p: g });
    box(0.5, 0.56, 0.07, M.fabricDark, 0, 0.84, 0.24, { p: g });
    for (const sx of [-1, 1]) {
      box(0.06, 0.05, 0.5, M.woodDark, sx * 0.29, 0.72, 0.0, { p: g });
      cyl(0.018, 0.018, 0.55, 6, M.metalGray, sx * 0.31, 0.48, 0.2, { p: g });
      cyl(0.018, 0.018, 0.55, 6, M.metalGray, sx * 0.31, 0.48, -0.25, { p: g });
      torus(0.33, 0.03, M.rubber, sx * 0.35, 0.34, 0.03, { ry: PI / 2, p: g });
      torus(0.13, 0.025, M.rubber, sx * 0.23, 0.13, -0.36, { ry: PI / 2, p: g });
      cyl(0.015, 0.015, 0.35, 5, M.metalGray, sx * 0.23, 0.26, -0.36, { p: g });
      for (let k = 0; k < 4; k++) cyl(0.01, 0.01, 0.62, 4, M.metalGray, sx * 0.35, 0.34, 0.03, { rx: k * PI / 4, p: g });
    }
    box(0.48, 0.04, 0.08, M.metalGray, 0, 0.12, -0.46, { p: g });
    colliderRect(x, z, 0.82, 0.98, ry);
    return g;
  }

  function chair(x, z, ry = 0, mat = M.fabricGreen, y = 0, rx = 0, parent = null) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rx, ry, 0); (parent || root).add(g);
    box(0.46, 0.06, 0.46, mat, 0, 0.46, 0, { p: g });
    box(0.46, 0.5, 0.06, mat, 0, 0.76, 0.22, { p: g, rx: -0.06 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.035, 0.46, 0.035, M.metalDark, sx * 0.2, 0.23, sz * 0.2, { p: g });
    if (!parent) colliderRect(x, z, 0.56, 0.56, ry);
    return g;
  }

  function desk(x, z, w, d, ry, bodyMat = M.woodDark) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    box(w + 0.1, 0.07, d + 0.08, M.woodMid, 0, 0.79, 0, { p: g });
    box(w - 0.05, 0.05, d - 0.02, bodyMat, 0, 0.73, 0, { p: g });
    for (const sx of [-1, 1]) {
      box(0.42, 0.72, d - 0.12, bodyMat, sx * (w / 2 - 0.25), 0.36, 0, { p: g });
      for (let k = 0; k < 3; k++) {
        box(0.36, 0.18, 0.03, M.woodMid, sx * (w / 2 - 0.25), 0.18 + k * 0.22, d / 2 - 0.055, { p: g });
        box(0.12, 0.025, 0.035, M.brass, sx * (w / 2 - 0.25), 0.18 + k * 0.22, d / 2 - 0.03, { p: g });
      }
    }
    box(w - 0.9, 0.42, 0.04, bodyMat, 0, 0.52, -d / 2 + 0.1, { p: g });
    colliderRect(x, z, w + 0.1, d + 0.1, ry);
    return g;
  }

  function filingCabinet(x, z, ry = 0) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    box(0.52, 1.34, 0.58, M.metalGray, 0, 0.67, 0, { p: g });
    for (let k = 0; k < 4; k++) {
      const y = 0.2 + k * 0.3;
      box(0.44, 0.24, 0.03, std(0x4d5759, 0.6, 0.5), 0, y + 0.08, 0.3, { p: g });
      box(0.16, 0.03, 0.04, M.metalDark, 0, y + 0.1, 0.33, { p: g });
      box(0.12, 0.055, 0.012, M.paper, 0, y + 0.19, 0.318, { p: g });
    }
    colliderRect(x, z, 0.56, 0.62, ry);
    return g;
  }

  function shelfUnit(x, z, len, ry, h = 2.25, d = 0.5, seed = 1) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    const frame = M.woodDark, board = M.woodPale;
    for (const sx of [-1, 1]) box(0.07, h, d, frame, sx * (len / 2 - 0.035), h / 2, 0, { p: g });
    box(len, h, 0.04, M.woodDark, 0, h / 2, -d / 2, { p: g });
    const levels = 4;
    const cols = [M.paper, M.card, std(0x4d5a4e, 0.9), std(0x5d4030, 0.9), std(0x6d6752, 0.9), std(0x39434d, 0.9)];
    let s = seed;
    const rr = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (let l = 0; l < levels; l++) {
      const y = 0.12 + l * (h - 0.25) / (levels - 1);
      box(len - 0.08, 0.05, d, board, 0, y, 0, { p: g });
      if (l === levels - 1) continue;
      const gap = (h - 0.25) / (levels - 1) - 0.12;
      let cx = -len / 2 + 0.12;
      while (cx < len / 2 - 0.18) {
        const bw = 0.08 + rr() * 0.2, bh = gap * (0.55 + rr() * 0.4), bd = d * (0.55 + rr() * 0.25);
        if (rr() < 0.78) {
          box(bw, bh, bd, cols[(rr() * cols.length) | 0], cx + bw / 2, y + 0.03 + bh / 2, (rr() - 0.5) * 0.08, { p: g, rz: rr() < 0.16 ? (rr() - 0.5) * 0.35 : 0 });
          if (rr() < 0.35) box(bw * 0.55, 0.05, 0.012, M.paper, cx + bw / 2, y + 0.03 + bh * 0.7, bd / 2 + 0.035, { p: g });
        }
        cx += bw + 0.02 + rr() * 0.1;
      }
    }
    colliderRect(x, z, len, d + 0.04, ry);
    return g;
  }

  function officeLamp(x, y, z, ry = 0, color = 0x1d4a3a, glowColor = 0x6fe0a8) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; root.add(g);
    cyl(0.09, 0.11, 0.03, 10, M.brass, 0, 0.015, 0, { p: g });
    cyl(0.015, 0.015, 0.35, 6, M.brass, 0, 0.19, -0.05, { p: g, rx: 0.25 });
    box(0.26, 0.1, 0.15, std(color, 0.5, 0.1, { emissive: color, emissiveIntensity: 0.7 }), 0, 0.37, 0.02, { p: g, rz: 0.05 });
    const bulb = box(0.2, 0.03, 0.1, new THREE.MeshBasicMaterial({ color: 0xffdca0 }), 0, 0.315, 0.02, { p: g });
    const gl = glow(glowColor, 0, 0.25, 0.02, 0.9, 0.3, g); gl.material.opacity = 0.18;
    return g;
  }

  function crate(x, y, z, s = 0.75, ry = 0.1) {
    box(s, s, s, M.woodMid, x, y + s / 2, z, { ry });
    box(s + 0.02, 0.07, s + 0.02, M.woodDark, x, y + s - 0.05, z, { ry });
    box(s + 0.02, 0.07, s + 0.02, M.woodDark, x, y + 0.05, z, { ry });
  }

  function scatteredPapers(cx, cz, count, spread, seed = 1) {
    let s = seed;
    const rr = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < count; i++) {
      const x = cx + (rr() - 0.5) * spread, z = cz + (rr() - 0.5) * spread;
      box(0.22 + rr() * 0.1, 0.006, 0.3 + rr() * 0.06, rr() < 0.5 ? M.paper : std(0xa79f86, 0.95), x, 0.025 + i * 0.001, z, { ry: rr() * PI });
    }
  }

  function gurneyLightOff(x, z) { box(1.3, 0.1, 0.3, M.metalDark, x, 3.5, z, { ry: 0.3, rz: 0.2 }); }

  function candleCluster(x, y, z, mat, flames) {
    const heights = [0.26, 0.36, 0.2, 0.3, 0.42];
    heights.forEach((h, i) => {
      const cx = x + (i - 2) * 0.13 + (rnd() - 0.5) * 0.04, cz = z + (i % 2 ? 0.08 : -0.05);
      cyl(0.028, 0.038, h, 7, M.candle, cx, y + h / 2, cz);
      const f = sphere(0.026, mat, cx, y + h + 0.045, cz, { sx: 1, sy: 2, sz: 1, seg: 6, seg2: 5 });
      flames.push({ f, baseY: y + h + 0.045, phase: i * 1.7 });
    });
  }

  // ============ doors, signs, corridor ============
  const doors = [
    { g0: -16.1, g1: -13.9, z: -2.4, dir: -1, hinge: 'left' },
    { g0: -1.9, g1: 0.3, z: -2.4, dir: -1, hinge: 'right' },
    { g0: 12.2, g1: 14.6, z: -2.4, dir: -1, hinge: 'left' },
    { g0: -17.4, g1: -15.2, z: 2.4, dir: 1, hinge: 'left' },
    { g0: -6.4, g1: -4.2, z: 2.4, dir: 1, hinge: 'right' },
    { g0: 4.3, g1: 6.5, z: 2.4, dir: 1, hinge: 'left' },
    { g0: 15.3, g1: 17.5, z: 2.4, dir: 1, hinge: 'left' },
  ];
  for (const d of doors) {
    const w = d.g1 - d.g0, cx = (d.g0 + d.g1) / 2;
    box(0.13, 2.64, 0.42, M.woodDark, d.g0 - 0.01, 1.32, d.z);
    box(0.13, 2.64, 0.42, M.woodDark, d.g1 + 0.01, 1.32, d.z);
    box(w + 0.26, 0.18, 0.42, M.woodDark, cx, 2.63, d.z);
    // swung-open door leaf
    const hingeX = d.hinge === 'left' ? d.g0 + 0.03 : d.g1 - 0.03;
    const g = new THREE.Group(); g.position.set(hingeX, 0, d.z + d.dir * 0.07);
    g.rotation.y = (d.hinge === 'left' ? -d.dir : d.dir) * (96 * PI / 180);
    root.add(g);
    const lx = d.hinge === 'left' ? 0.48 : -0.48;
    box(0.96, 2.06, 0.055, M.woodMid, lx, 1.04, 0, { p: g });
    box(0.64, 0.7, 0.075, M.woodDark, lx, 1.56, 0, { p: g });
    box(0.64, 0.66, 0.075, M.woodDark, lx, 0.55, 0, { p: g });
    sphere(0.045, M.brass, d.hinge === 'left' ? 0.87 : -0.87, 1.03, 0.055, { p: g });
  }
  const signs = [
    ['INTAKE', 'ADMISSIONS & RECORDS', -15.0, -2.24, 0, 101],
    ['CHAPEL', "ST. MARY'S WING", -0.8, -2.24, 0, 102],
    ['HYDROTHERAPY', 'BATH WARD C', 13.4, -2.24, 0, 103],
    ['RECORDS', 'PATIENT ARCHIVE', -16.3, 2.24, PI, 104],
    ['MORGUE', 'COLD STORAGE', -5.3, 2.24, PI, 105],
    ['SURGERY', 'THEATRE 2', 5.4, 2.24, PI, 106],
    ['SECLUSION', 'NO UNAUTHORIZED ENTRY', 16.4, 2.24, PI, 107],
  ];
  for (const [t, s, x, z, ry, seed] of signs) {
    const tex = T.makeSignTexture(t, s, { seed });
    decal(tex, x, 3.1, z, 1.82, 0.68, ry, { emissive: 0.22, alphaTest: 0.02 });
  }

  // corridor pipes
  for (const z of [-2.13, 2.13]) {
    cyl(0.075, 0.075, 43.6, 8, M.metalRust, 0, 3.08, z, { rz: PI / 2 });
    cyl(0.04, 0.04, 43.6, 6, M.metalGray, 0, 2.94, z + (z > 0 ? 0.05 : -0.05), { rz: PI / 2 });
    for (let x = -20; x <= 20; x += 4) box(0.1, 0.34, 0.12, M.metalDark, x, 3.0, z + (z > 0 ? -0.05 : 0.05));
  }
  // emergency beacons + corridor light controller
  const beacons = [];
  for (const x of [-17.5, -8.5, 0, 8.5, 17.5]) {
    const bm = new THREE.MeshStandardMaterial({ color: 0x3a0c08, emissive: 0xff2c1c, emissiveIntensity: 2.6, roughness: 0.4 });
    cyl(0.11, 0.13, 0.07, 8, M.metalDark, x, 3.5, 0);
    sphere(0.085, bm, x, 3.4, 0, { seg: 10, seg2: 8 });
    const gl = glow(0xff2d1e, x, 3.38, 0, 1.9, 0.42);
    beacons.push({ bm, gl, x });
  }
  dynamic.push((t) => {
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.1);
    const spike = Math.sin(t * 11.3) * Math.sin(t * 3.7) > 0.72 ? 0.25 : 1;
    lights.corridor.intensity = lights.corridor.userData.base * (0.5 + 0.5 * pulse) * spike;
    for (const b of beacons) {
      const p = 0.55 + 0.45 * Math.sin(t * 2.1 + b.x * 0.15);
      b.bm.emissiveIntensity = 1.2 + 2.6 * p;
      b.gl.material.opacity = 0.2 + 0.38 * p;
    }
  });
  // corridor dressing
  gurney(-18.9, 1.62, PI / 2 + 0.03, { stained: true, sheet: true, stain: true });
  gurney(10.8, 1.64, PI / 2 + 0.08, { stain: true });
  wheelchair(5.2, -1.42, 0.55);
  crate(-4.6, 0, 1.82, 0.62, 0.2); crate(-3.9, 0, 1.86, 0.5, -0.15); crate(-4.3, 0.62, 1.82, 0.48, 0.34);
  colliderRect(-4.2, 1.82, 1.4, 0.75, 0);
  box(0.5, 0.05, 0.36, M.paper, 19.2, 0.03, -1.6, { ry: 0.4 });
  // corridor scrawls
  decal(T.makeScrawlTexture('NO EXIT', { seed: 201, color: '#82130e' }), -10.2, 2.05, 2.24, 3.2, 1.85, PI, { emissive: 0.06 });
  decal(T.makeScrawlTexture('THEY HEAR YOU', { seed: 202, color: '#6e120f', size: 120 }), 10.4, 2.05, 2.24, 3.0, 1.75, PI, { emissive: 0.06 });
  decal(T.makeScrawlTexture("DON'T RUN", { seed: 203, color: '#7a130f' }), 9.2, 1.95, -2.24, 2.9, 1.7, 0, { emissive: 0.08 });
  decal(T.makeScrawlTexture('WARD C', { seed: 204, color: '#5a2c1d', size: 150, font: "'Barlow Condensed', sans-serif" }), -11.2, 2.15, -2.24, 2.7, 1.5, 0, { emissive: 0.08 });
  decal(T.makeScrawlTexture('ABANDON HOPE', { seed: 205, color: '#6b1410', size: 118 }), -20.2, 2.0, 2.24, 2.7, 1.6, PI, { emissive: 0.05 });
  const bt = T.makeBloodTexture(301);
  decal(bt, -12.4, 0.03, 0.4, 2.4, 2.0, 0, { rx: -PI / 2, emissive: 0 });
  decal(T.makeBloodTexture(302), 5.4, 0.03, 2.9, 2.2, 1.9, 0.4, { rx: -PI / 2, emissive: 0 });
  decal(T.makeBloodTexture(303), 12.0, 0.03, 11.8, 2.6, 2.2, 1.2, { rx: -PI / 2, emissive: 0 });

  // corridor ceiling fixtures
  lights.corridor.userData.base = lights.corridor.intensity;
  tubeFixture(-6.5, 0.6, 0, 0xffe2b0, 'dying');
  frameCeil(3.8, -0.5, PI / 2, 1.2, 0.3);
  tubeFixture(13.5, -0.6, 0, 0xffe2b0, 'flicker');
  tubeFixture(-14.5, 0.5, 0, 0xffe2b0, 'off');

  // ============ INTAKE ============
  {
    const d = desk(-12.1, -11.4, 2.6, 0.86, -PI / 2, M.woodDark);
    // radio on desk
    const rg = new THREE.Group(); rg.position.set(-12.0, 0.835, -11.75); rg.rotation.y = -PI / 2; root.add(rg);
    box(0.44, 0.14, 0.24, M.metalGray, 0, 0.07, 0, { p: rg });
    box(0.36, 0.1, 0.03, M.metalDark, 0, 0.08, 0.125, { p: rg });
    box(0.2, 0.035, 0.03, M.paper, -0.05, 0.11, 0.142, { p: rg });
    cyl(0.012, 0.012, 0.45, 5, M.metalDark, 0.17, 0.34, -0.06, { p: rg, rz: -0.15 });
    box(0.16, 0.055, 0.07, M.black, -0.02, 0.185, 0.02, { p: rg, rz: 0.05 });
    sphere(0.02, new THREE.MeshBasicMaterial({ color: 0xff3b2a }), 0.14, 0.11, 0.142, { p: rg });
    anchors.radio = new THREE.Vector3(-12.0, 1.0, -11.75);
    // desk clutter
    box(0.24, 0.02, 0.32, M.paper, -12.1, 0.84, -10.85, { ry: 0.25 });
    box(0.24, 0.015, 0.3, M.paper, -12.14, 0.855, -10.9, { ry: -0.1 });
    cyl(0.1, 0.11, 0.012, 12, M.metalDark, -11.95, 0.842, -12.35);
    officeLamp(-11.8, 0.83, -11.05, -PI / 2 - 0.5, 0x1d4a3a, 0x7be3ae);
    // desk lamp glow
    const dl = glow(0xffb765, -12.25, 1.35, -11.3, 1.7, 0.32);
    dynamic.push((t) => {
      const v = 0.86 + 0.1 * Math.sin(t * 2.3) + (Math.sin(t * 17) * Math.sin(t * 7.1) > 0.82 ? -0.3 : 0);
      lights.intake.intensity = lights.intake.userData.base * Math.max(0.25, v);
      dl.material.opacity = 0.3 * Math.max(0.3, v);
    });
    chair(-10.9, -11.6, PI / 2, M.leather);
    filingCabinet(-8.45, -13.6, -PI / 2);
    filingCabinet(-8.45, -12.95, -PI / 2);
    // waiting chairs + side table
    chair(-20.1, -17.2, PI, M.fabricGreen); chair(-19.25, -17.2, PI, M.fabricGreen); chair(-18.4, -17.2, PI, M.fabricGreen);
    chair(-20.1, -17.55, 0.12, M.fabricGreen, 0.22, -PI / 2);
    box(0.95, 0.07, 0.62, M.woodPale, -20.3, 0.77, -15.2);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.06, 0.74, 0.06, M.woodDark, -20.3 + sx * 0.38, 0.38, -15.2 + sz * 0.23);
    colliderRect(-20.3, -15.2, 1.0, 0.68, 0);
    box(0.28, 0.02, 0.2, M.paper, -20.42, 0.815, -15.25, { ry: 0.3 });
    box(0.24, 0.03, 0.2, std(0x6a2f28, 0.8), -20.15, 0.82, -15.08, { ry: -0.2 });
    anchors.supplies.push({ type: 'medkit', pos: new THREE.Vector3(-20.34, 0.84, -15.16) });
    // posters, clock
    decal(T.makePosterTexture({ title: 'NOTICE', sub: 'VISITING HOURS', body: ['Visitors must report to Intake before entering Ward C.', 'No patient may leave the ward without a signed release from the attending physician.', 'If you see a patient in the corridor after lights-out, do not speak to them. Return to the nurses\u2019 station immediately.'], seed: 401 }), -8.13, 2.2, -9.4, 1.0, 1.33, -PI / 2, { emissive: 0.04 });
    decal(T.makePosterTexture({ title: 'PATIENT RIGHTS', sub: '1948 CODE', body: ['Every patient has the right to dignity, privacy and humane care.', 'Restraint shall be used only when necessary to prevent injury.', 'Corporal punishment is forbidden.'], dark: true, accent: '#b43a2d', seed: 402 }), -21.83, 2.25, -9.0, 0.95, 1.27, PI / 2, { emissive: 0.03 });
    decal(T.makeClockTexture(), -8.12, 2.78, -12.1, 0.66, 0.66, -PI / 2, { emissive: 0.15 });
    decal(T.makeScrawlTexture('NO ONE CAME', { seed: 403, color: '#6e110d', size: 110 }), -13.4, 2.05, -17.82, 2.8, 1.5, 0, { emissive: 0.04 });
    tubeFixture(-15.2, -9.6, 0, 0xffe2b0, 'flicker');
    tubeFixture(-12.4, -14.6, PI / 2, 0xffe2b0, 'dying');
    // overfilled cabinet + crates near west door
    crate(-21.3, 0, -4.2, 0.7, 0.1); crate(-21.25, 0.7, -4.15, 0.5, -0.3);
    anchors.playerSpawn = { x: -17.2, z: -13.6, yaw: -2.25 };
    decal(T.makeBloodTexture(404), -14.0, 0.03, -6.4, 1.8, 1.5, 0.3, { rx: -PI / 2, emissive: 0 });
  }

  // ============ CHAPEL ============
  {
    // stained glass and altar
    decal(T.makeStainedGlassTexture(51), -1.0, 2.3, -17.82, 1.78, 2.67, 0, { basic: true, opacity: 1, toneMapped: true, emissive: 0 });
    decal(T.makeWindowTexture(52), -7.84, 2.25, -11.4, 1.12, 1.85, PI / 2, { basic: true, opacity: 0.95, toneMapped: true });
    // altar
    box(2.95, 0.98, 1.05, M.woodDark, -1.0, 0.49, -16.45);
    box(3.12, 0.08, 1.18, M.woodMid, -1.0, 1.01, -16.45);
    box(3.0, 0.025, 1.1, M.sheet, -1.0, 1.06, -16.45);
    box(1.5, 0.64, 0.04, M.woodDark, -1.0, 0.67, -15.91);
    colliderRect(-1.0, -16.45, 2.6, 1.15, 0, 0.0);
    anchors.files.push({ id: 'chapel', room: 'CHAPEL', title: 'CASE FILE 03', name: 'E. VANE', pos: new THREE.Vector3(-1.0, 1.09, -16.1), blurb: 'Patient 03 slept in the walls. The intake notes stop the night the hydrotherapy wing flooded.' });
    // tall candlesticks
    for (const sx of [-1, 1]) {
      cyl(0.045, 0.09, 0.92, 8, M.brass, -1.0 + sx * 1.62, 0.46, -16.4);
      cyl(0.11, 0.12, 0.04, 10, M.brass, -1.0 + sx * 1.62, 0.92, -16.4);
      candle(-1.0 + sx * 1.62, 0.94, -16.4, 0.42, 0.045);
    }
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xffb24a });
    const flames = [];
    for (const [cx, h] of [[-2.05, 0.3], [-2.0, 0.2], [0.25, 0.34], [0.36, 0.22], [0.62, 0.27]]) {
      cyl(0.032, 0.04, h, 7, M.candle, cx, 1.07 + h / 2, -16.42 + (rnd() - 0.5) * 0.12);
      const f = sphere(0.027, flameMat, cx, 1.07 + h + 0.045, -16.42, { sx: 1, sy: 2, sz: 1, seg: 6, seg2: 5 });
      flames.push({ f, baseY: 1.07 + h + 0.045, phase: rnd() * 6 });
    }
    glow(0xffa64d, -1.0, 1.45, -16.2, 3.0, 0.32);
    dynamic.push((t) => {
      const base = lights.chapel.userData.base;
      const fl = 0.82 + 0.16 * Math.sin(t * 3.1) + 0.05 * Math.sin(t * 11.3);
      lights.chapel.intensity = base * fl;
      flameMat.color.setRGB(1, 0.62 + 0.1 * Math.sin(t * 9), 0.22 + 0.08 * Math.sin(t * 13));
      for (const c of flames) c.f.position.y = c.baseY + Math.sin(t * 8 + c.phase) * 0.008;
    });
    // pews
    const pewList = [[-4.7, -13.0, 0, 2.6], [-4.7, -10.5, 0.015, 2.6], [-4.7, -8.0, -0.02, 2.6], [-4.65, -5.5, 0.04, 2.6],
      [2.75, -13.0, 0, 2.6], [2.75, -10.5, -0.025, 2.6], [2.75, -8.0, 0.03, 2.6], [2.7, -5.5, -0.05, 2.6]];
    for (const [x, z, ry, len] of pewList) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
      box(len, 0.08, 0.48, M.woodDark, 0, 0.5, 0, { p: g });
      box(len, 0.82, 0.08, M.woodDark, 0, 0.92, 0.22, { p: g, rx: -0.06 });
      box(len, 0.24, 0.07, M.woodMid, 0, 1.3, 0.27, { p: g });
      for (const sx of [-1, 1]) {
        box(0.09, 0.92, 0.55, M.woodMid, sx * (len / 2 - 0.045), 0.46, 0.02, { p: g });
        box(0.09, 0.5, 0.12, M.woodDark, sx * (len / 2 - 0.045), 1.0, 0.22, { p: g });
      }
      box(len - 0.3, 0.07, 0.11, M.woodPale, 0, 0.21, -0.31, { p: g });
      colliderRect(x, z, len + 0.05, 0.84, ry);
      if (rnd() < 0.6) box(0.15, 0.035, 0.2, std(0x2a1d17, 0.85), x + (rnd() - 0.5) * 1.2, 0.56, z - 0.05, { ry: ry + 0.3 });
    }
    // overturned pew in back right
    const op = new THREE.Group(); op.position.set(3.6, 0.34, -5.4); op.rotation.set(PI / 2, 0.55, 0); root.add(op);
    box(1.9, 0.08, 0.46, M.woodDark, 0, 0.5, 0, { p: op }); box(1.9, 0.8, 0.08, M.woodDark, 0, 0.9, 0.22, { p: op });
    colliderRect(3.3, -5.4, 1.2, 1.7, 0.4);
    // decay and atmosphere
    scatteredPapers(-1.2, -7.2, 9, 2.6, 7);
    box(0.32, 0.06, 0.3, M.woodDark, 1.2, 0.03, -14.6, { ry: 0.7 });
    // lectern
    box(0.45, 1.05, 0.4, M.woodDark, -3.7, 0.52, -14.7);
    box(0.62, 0.07, 0.5, M.woodMid, -3.7, 1.12, -14.7, { rz: 0.28 });
    colliderRect(-3.7, -14.7, 0.65, 0.55, 0);
    // posters & scrawls
    decal(T.makePosterTexture({ title: 'ORDER OF SERVICE', sub: 'SUNDAY 7 A.M.', body: ['Hymn 113 \u2014 Abide With Me', 'Reading \u2014 Psalm 23', 'Sermon \u2014 The Shepherd Knows His Flock', 'All patients of Ward C are expected to attend. Sedated patients will be brought by orderly.'], seed: 411, accent: '#5d3521', footer: 'CHAPEL OF ST. MARY' }), -7.84, 2.2, -4.2, 0.95, 1.27, PI / 2, { emissive: 0.04 });
    decal(T.makeScrawlTexture('FORGIVE US', { seed: 412, color: '#7d120d' }), 5.82, 2.0, -7.0, 3.1, 1.85, -PI / 2, { emissive: 0.05 });
    decal(T.makeScrawlTexture('HE IS LISTENING', { seed: 413, color: '#5c0f0c', size: 100 }), -4.6, 2.2, -17.82, 2.8, 1.4, 0, { emissive: 0.05 });
    decal(T.makeBloodTexture(414), 0.2, 0.03, -14.9, 1.9, 1.6, 2.1, { rx: -PI / 2, emissive: 0 });
    tubeFixture(-1.0, -10.5, 0, 0xffe0b0, 'dying');
    anchors.spawnPoints.push({ x: 4.2, z: -15.8 });
  }
  // ============ HYDROTHERAPY ============
  {
    // tubs
    function tub(x, z, covered) {
      const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        cyl(0.07, 0.1, 0.26, 6, M.metalRust, sx * 1.08, 0.13, sz * 0.39, { p: g });
      }
      box(2.7, 0.6, 1.02, M.porcelainDirty, 0, 0.55, 0, { p: g });
      box(2.78, 0.07, 0.11, M.porcelain, 0, 0.88, 0.5, { p: g });
      box(2.78, 0.07, 0.11, M.porcelain, 0, 0.88, -0.5, { p: g });
      box(0.11, 0.07, 1.1, M.porcelain, 1.36, 0.88, 0, { p: g });
      box(0.11, 0.07, 1.1, M.porcelain, -1.36, 0.88, 0, { p: g });
      box(2.55, 0.03, 0.86, M.water, 0, 0.855, 0, { p: g });
      // rust streaks
      box(0.5, 0.35, 0.02, std(0x5a3722, 0.8), -0.6, 0.58, 0.525, { p: g });
      // faucet
      cyl(0.045, 0.05, 0.55, 7, M.metalRust, -1.25, 1.18, 0.1, { p: g });
      cyl(0.035, 0.035, 0.45, 6, M.metalRust, -1.03, 1.43, 0.1, { p: g, rz: PI / 2 });
      cyl(0.03, 0.03, 0.22, 6, M.metalRust, -0.82, 1.33, 0.1, { p: g });
      torus(0.09, 0.025, M.brass, -1.25, 1.36, 0.1, { rx: PI / 2, p: g });
      if (covered) {
        sphere(0.5, M.sheetStained, 0.15, 0.89, 0.05, { sx: 2.0, sy: 0.32, sz: 0.8, p: g });
        sphere(0.2, M.blood, 0.25, 1.05, 0.12, { sx: 1.5, sy: 0.12, sz: 0.9, p: g });
      }
      colliderRect(x, z, 2.82, 1.12, 0);
    }
    tub(9.6, -16.35, false);
    tub(13.7, -16.35, true);
    tub(17.8, -16.35, false);
    // curtain rail + hanging privacy curtains
    cyl(0.035, 0.035, 12.8, 8, M.metalRust, 14.2, 3.2, -16.35, { rz: PI / 2 });
    for (const [cx, tilt] of [[11.65, 0.03], [15.75, -0.05]]) {
      const cg = new THREE.Group(); cg.position.set(cx, 3.16, -16.35); cg.rotation.z = tilt; root.add(cg);
      for (let k = 0; k < 4; k++) box(0.05, 2.05, 0.3, k % 2 ? M.fabricCream : M.sheetStained, 0, -1.04, -0.48 + k * 0.31, { p: cg });
      for (let k = 0; k < 6; k++) torus(0.04, 0.014, M.metalGray, 0, 0.03, -0.55 + k * 0.2, { rz: PI / 2, p: cg });
    }
    // wall pipes
    for (const px of [7.15, 11.95, 16.25, 21.25]) {
      cyl(0.075, 0.075, 3.6, 8, M.metalRust, px, 1.8, -17.6);
      for (const yy of [0.7, 2.0, 3.0]) torus(0.095, 0.025, M.metalDark, px, yy, -17.6, { rx: PI / 2 });
    }
    cyl(0.085, 0.085, 14.3, 8, M.metalRust, 14.2, 3.3, -17.6, { rz: PI / 2 });
    // desk with case file
    desk(21.0, -5.1, 1.9, 0.75, -PI / 2, M.metalGray);
    anchors.files.push({ id: 'hydro', room: 'HYDROTHERAPY', title: 'CASE FILE 07', name: 'M. HOLLOWAY', pos: new THREE.Vector3(20.95, 0.9, -4.85), blurb: 'Subject 07 was submerged for six hours during "cold hydrotherapy". Orderly note: the water was warm when we pulled her out.' });
    box(0.26, 0.02, 0.34, M.paper, 21.05, 0.84, -5.55, { ry: 0.3 });
    box(0.22, 0.015, 0.3, M.paper, 21.08, 0.86, -5.52, { ry: -0.2 });
    cyl(0.06, 0.07, 0.11, 10, M.metalGray, 21.05, 0.88, -4.5);
    // sink counter on west wall
    box(0.62, 0.8, 2.7, M.metalGray, 6.48, 0.4, -7.4);
    box(0.68, 0.07, 2.8, M.porcelainDirty, 6.48, 0.835, -7.4);
    colliderRect(6.5, -7.4, 0.72, 2.82, 0);
    for (const z of [-8.3, -7.4, -6.5]) {
      box(0.38, 0.025, 0.56, M.water, 6.48, 0.877, z);
      cyl(0.025, 0.025, 0.2, 6, M.metalRust, 6.25, 0.98, z);
      cyl(0.022, 0.022, 0.24, 6, M.metalRust, 6.35, 1.07, z, { rz: PI / 2 });
      cyl(0.015, 0.015, 0.06, 5, M.brass, 6.25, 1.11, z, { rz: PI / 2 });
    }
    box(0.04, 1.55, 2.15, M.mirror, 6.2, 2.16, -7.4);
    // gurney, wheelchair, supply cart
    gurney(15.3, -8.6, PI / 2 + 0.12, { stained: true, sheet: true });
    wheelchair(9.1, -7.4, -0.65);
    box(0.64, 0.06, 0.95, M.metalGray, 7.2, 0.82, -12.8); box(0.64, 0.05, 0.95, M.metalGray, 7.2, 0.35, -12.8);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { cyl(0.022, 0.022, 0.8, 6, M.metalDark, 7.2 + sx * 0.27, 0.41, -12.8 + sz * 0.42); torus(0.06, 0.025, M.rubber, 7.2 + sx * 0.27, 0.07, -12.8 + sz * 0.42, { ry: PI / 2 }); }
    colliderRect(7.2, -12.8, 0.72, 1.02, 0);
    anchors.supplies.push({ type: 'ammo', pos: new THREE.Vector3(7.2, 0.9, -12.8) });
    // mop bucket near door
    cyl(0.19, 0.15, 0.34, 10, std(0x4d5a55, 0.7, 0.3), 15.9, 0.17, -3.5);
    cyl(0.018, 0.018, 1.25, 6, M.woodPale, 16.02, 0.72, -3.42, { rz: 0.25 });
    colliderRect(15.9, -3.5, 0.42, 0.42, 0);
    // decals
    decal(T.makeScrawlTexture('THE WATER REMEMBERS', { seed: 421, color: '#7a110d', size: 128 }), 14.2, 2.48, -17.82, 5.4, 2.0, 0, { emissive: 0.05 });
    decal(T.makeWindowTexture(53), 21.82, 2.55, -11.4, 1.15, 1.72, -PI / 2, { basic: true, opacity: 0.95, toneMapped: true });
    decal(T.makePosterTexture({ title: 'HYDROTHERAPY', sub: 'WARD RULES', body: ['Patients shall be immersed no longer than twenty minutes.', 'Water temperature must not exceed 98\u00b0F.', 'A patient who stops struggling is not necessarily calm.', 'Report unusual silence to the attending physician at once.'], seed: 422, accent: '#1e5148', footer: 'DEPARTMENT OF HYDROTHERAPY' }), 6.17, 2.15, -14.0, 0.97, 1.3, PI / 2, { emissive: 0.04 });
    decal(T.makeBloodTexture(423), 13.7, 0.03, -14.6, 2.3, 1.9, 1.0, { rx: -PI / 2, emissive: 0 });
    // lights
    tubeFixture(14.0, -11.8, 0, 0x6ef0c8, 'flicker', { light: lights.hydro, base: 1.6, glowSize: 3.6, glowOpacity: 0.3, w: 1.8 });
    tubeFixture(9.6, -16.2, 0, 0x9fffe0, 'off');
    tubeFixture(18.4, -6.0, PI / 2, 0x9fffe0, 'dying', { glowSize: 1.4, glowOpacity: 0.22 });
    anchors.spawnPoints.push({ x: 20.6, z: -14.0 });
  }

  // ============ RECORDS ============
  {
    shelfUnit(-21.45, 6.0, 3.0, PI / 2, 2.3, 0.5, 11);
    shelfUnit(-21.45, 9.65, 3.0, PI / 2, 2.3, 0.5, 12);
    shelfUnit(-21.45, 13.15, 2.55, PI / 2, 2.3, 0.5, 13);
    shelfUnit(-18.45, 8.9, 2.9, PI / 2, 2.3, 0.54, 14);
    shelfUnit(-14.5, 11.8, 2.6, PI / 2, 2.3, 0.54, 15);
    shelfUnit(-15.0, 17.43, 2.8, PI, 2.3, 0.5, 16);
    // desk & typewriter
    desk(-12.25, 15.25, 2.0, 0.8, PI, M.woodDark);
    officeLamp(-13.0, 0.83, 15.55, 0.4 + PI, 0x1d4a3a, 0x7be3ae);
    const tg = new THREE.Group(); tg.position.set(-12.0, 0.83, 15.4); tg.rotation.y = PI + 0.06; root.add(tg);
    box(0.44, 0.12, 0.32, M.metalDark, 0, 0.06, 0, { p: tg }); box(0.36, 0.14, 0.2, M.black, 0, 0.16, 0.02, { p: tg });
    cyl(0.045, 0.045, 0.44, 8, M.rubber, 0, 0.27, -0.06, { rz: PI / 2, p: tg });
    box(0.36, 0.02, 0.14, M.metalGray, 0, 0.09, 0.19, { p: tg, rx: 0.35 });
    box(0.22, 0.015, 0.28, M.paper, 0.15, 0.05, -0.25, { p: tg, ry: 0.3 });
    anchors.supplies.push({ type: 'ammo', pos: new THREE.Vector3(-12.55, 0.89, 15.02) });
    box(0.25, 0.02, 0.33, M.paper, -12.95, 0.84, 15.05, { ry: -0.15 });
    box(0.23, 0.013, 0.31, M.paper, -12.92, 0.857, 15.08, { ry: 0.1 });
    // crates + medkit
    crate(-20.7, 0, 16.42, 0.85, 0.08); crate(-20.35, 0, 15.62, 0.56, -0.2); crate(-20.66, 0.85, 16.42, 0.42, 0.35);
    colliderRect(-20.68, 16.42, 1.05, 1.05, 0); colliderRect(-20.35, 15.62, 0.62, 0.62, -0.2);
    anchors.supplies.push({ type: 'medkit', pos: new THREE.Vector3(-20.68, 0.9, 16.38) });
    // clutter
    chair(-15.25, 5.2, 0.7, M.fabricGreen, 0.32, -PI / 2);
    colliderRect(-15.25, 5.2, 0.75, 0.65, 0.7);
    scatteredPapers(-16.3, 10.2, 12, 3.6, 33);
    scatteredPapers(-13.5, 14.2, 8, 2.2, 34);
    for (let i = 0; i < 3; i++) box(0.5, 0.32, 0.4, std(0x6a5d45, 0.95), -12.4 + i * 0.55, 0.16, 13.6 + (i % 2) * 0.2, { ry: 0.2 * i });
    colliderRect(-11.85, 13.7, 1.65, 0.55, 0);
    // decals
    decal(T.makePosterTexture({ title: 'EVIDENCE PROTOCOL', sub: 'PATIENT ARCHIVE', body: ['Every file removed from this room must be signed out in the ledger.', 'Do not alter physician notes, even where they contradict one another.', 'Files marked UNRESOLVED remain the property of the County Court.', 'The archive is locked after 9 P.M. No exceptions.'], seed: 431, accent: '#5f4b25', footer: 'RECORDS OFFICE \u2014 WARD C' }), -11.17, 2.15, 6.3, 0.96, 1.28, -PI / 2, { emissive: 0.04 });
    decal(T.makeScrawlTexture('EVIDENCE NEVER LIES', { seed: 432, color: '#68120e', size: 110 }), -19.75, 2.15, 2.56, 2.7, 1.25, 0, { emissive: 0.04 });
    decal(T.makeScrawlTexture('BURN IT ALL', { seed: 433, color: '#5c110d' }), -13.0, 2.1, 17.82, 2.6, 1.5, PI, { emissive: 0.04 });
    decal(T.makeBloodTexture(434), -17.2, 0.03, 6.4, 1.8, 1.6, 0.8, { rx: -PI / 2, emissive: 0 });
    gurneyLightOff(-16.5, 8.4);
    frameCeil(-13.4, 6.4, PI / 2, 1.3, 0.3);
    anchors.spawnPoints.push({ x: -20.3, z: 14.0 });
  }

  // ============ MORGUE ============
  {
    function morgueBank(x, z, len, cols, rows, ry, openSlot = -1) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
      const H = 2.55, D = 0.74;
      box(len, H, D, M.metalGray, 0, H / 2, 0, { p: g });
      box(len + 0.08, 0.1, D + 0.06, M.metalDark, 0, H + 0.05, 0, { p: g });
      const cw = len / cols, rh = (H - 0.14) / rows;
      let idx = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++, idx++) {
        const lx = -len / 2 + cw * (c + 0.5), ly = 0.09 + rh * (r + 0.5);
        const dw = cw - 0.09, dh = rh - 0.09;
        if (idx === openSlot) {
          box(dw, dh, 0.03, M.black, lx, ly, D / 2 + 0.01, { p: g });
          // door swinging open
          const og = new THREE.Group(); og.position.set(lx - dw / 2, 0, D / 2 + 0.04); og.rotation.y = -1.05; g.add(og);
          box(dw, dh, 0.045, std(0x4a5457, 0.65, 0.55), dw / 2, ly, 0, { p: og });
          box(0.26, 0.035, 0.05, M.metalDark, dw / 2, ly, 0.055, { p: og });
        } else {
          box(dw, dh, 0.04, std(0x454f52, 0.62, 0.55), lx, ly, D / 2 + 0.015, { p: g });
          box(0.24, 0.035, 0.055, M.metalDark, lx, ly + 0.03, D / 2 + 0.055, { p: g });
          box(0.12, 0.055, 0.015, M.paper, lx, ly - 0.12, D / 2 + 0.045, { p: g });
          box(0.09, 0.09, 0.012, M.brass, lx - dw / 2 + 0.1, ly + dh / 2 - 0.11, D / 2 + 0.04, { p: g });
        }
      }
      colliderRect(x, z, len + 0.05, D + 0.08, ry);
      return g;
    }
    morgueBank(-5.8, 17.42, 7.0, 5, 3, PI, 7);
    morgueBank(-10.5, 9.2, 4.6, 4, 3, PI / 2, -1);

    function slabTable(x, z, ry, withBody) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
      box(0.72, 0.12, 1.75, M.metalDark, 0, 0.16, 0, { p: g });
      box(0.4, 0.58, 0.5, M.metalGray, 0, 0.5, 0, { p: g });
      box(0.94, 0.08, 2.1, M.metalGray, 0, 0.83, 0, { p: g });
      box(0.86, 0.05, 2.0, M.porcelainDirty, 0, 0.895, 0, { p: g });
      if (withBody) {
        sphere(0.42, M.sheetStained, 0, 0.99, 0.38, { sx: 0.84, sy: 0.4, sz: 1.2, p: g });
        sphere(0.34, M.sheetStained, 0, 1.0, -0.36, { sx: 0.9, sy: 0.42, sz: 1.5, p: g });
        sphere(0.17, M.sheetStained, 0, 1.06, -0.82, { sx: 1.0, sy: 0.78, sz: 1.15, p: g });
        sphere(0.14, M.blood, 0.1, 1.16, 0.05, { sx: 1.3, sy: 0.14, sz: 1.7, p: g });
        box(0.11, 0.012, 0.17, M.paper, 0.25, 1.09, -0.98, { p: g, ry: 0.4 });
        box(0.02, 0.05, 0.02, M.metalGray, -0.1, 1.0, 0.84, { p: g });
      }
      colliderRect(x, z, 1.0, 2.15, ry);
      return g;
    }
    slabTable(-6.35, 9.8, 0, true);
    slabTable(-2.35, 10.7, 0, false);
    // file on table B
    anchors.files.push({ id: 'morgue', room: 'MORGUE', title: 'CASE FILE 11', name: 'J. PRYCE', pos: new THREE.Vector3(-2.3, 1.0, 10.9), blurb: 'Subject 11 was declared dead at 02:15. Three orderlies swear they heard him singing from inside drawer 9 until morning.' });
    // specimen shelf + jars
    shelfUnit(-0.52, 6.3, 2.5, -PI / 2, 2.25, 0.5, 21);
    const jarMat = new THREE.MeshStandardMaterial({ color: 0x7ea58d, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.72, emissive: 0x1e3a2c, emissiveIntensity: 0.55 });
    for (let i = 0; i < 4; i++) {
      const z = 5.35 + i * 0.6, x = -0.56;
      cyl(0.1, 0.1, 0.27, 10, jarMat, x, 2.42, z);
      cyl(0.105, 0.105, 0.035, 10, M.metalDark, x, 2.575, z);
      sphere(0.06, std(0x6b3a2e, 0.6, 0.1), x, 2.4, z, { sx: 0.9, sy: 1.1, sz: 1.4 });
    }
    // gurney with body bag
    gurney(-8.3, 5.55, 0.22, { bodyBag: true, stained: true });
    // instrument cart with ammo
    box(0.68, 0.06, 0.95, M.metalGray, -0.9, 0.8, 13.9); box(0.68, 0.05, 0.95, M.metalGray, -0.9, 0.36, 13.9);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { cyl(0.022, 0.022, 0.78, 6, M.metalDark, -0.9 + sx * 0.28, 0.4, 13.9 + sz * 0.42); torus(0.06, 0.025, M.rubber, -0.9 + sx * 0.28, 0.07, 13.9 + sz * 0.42, { ry: PI / 2 }); }
    colliderRect(-0.9, 13.9, 0.76, 1.04, 0);
    anchors.supplies.push({ type: 'ammo', pos: new THREE.Vector3(-0.9, 0.88, 13.9) });
    box(0.5, 0.025, 0.2, M.metalGray, -1.0, 0.85, 13.55, { ry: 0.1 });
    cyl(0.015, 0.015, 0.22, 5, M.metalGray, -0.85, 0.86, 13.55, { rz: PI / 2 });
    // oxygen tank + buckets
    cyl(0.13, 0.13, 1.15, 10, std(0x3f6372, 0.5, 0.6), -9.6, 0.58, 13.3);
    cyl(0.045, 0.06, 0.18, 8, M.brass, -9.6, 1.24, 13.3);
    colliderRect(-9.6, 13.3, 0.32, 0.32, 0);
    // decals
    decal(T.makePosterTexture({ title: 'POST-MORTEM', sub: 'PROTOCOL 12-B', body: ['Positive identification must be made before examination.', 'Personal effects are to be logged and sealed.', 'Drawers are to remain closed and latched at all times.', 'Any drawer found open must be reported to the night physician immediately.'], seed: 441, accent: '#293f4a', footer: 'DEPARTMENT OF PATHOLOGY' }), -8.95, 2.2, 2.57, 0.95, 1.27, 0, { emissive: 0.04 });
    decal(T.makeScrawlTexture('WE ARE STILL WAITING', { seed: 442, color: '#73120d', size: 108 }), -0.17, 2.15, 10.3, 2.65, 1.65, -PI / 2, { emissive: 0.05 });
    decal(T.makeScrawlTexture("DON'T OPEN 9", { seed: 443, color: '#65100c', size: 126 }), -5.8, 2.95, 17.03, 2.7, 1.0, PI, { emissive: 0.04 });
    decal(T.makeBloodTexture(444), -5.6, 0.03, 13.4, 2.6, 2.2, 0.5, { rx: -PI / 2, emissive: 0 });
    tubeFixture(-5.4, 12.2, PI / 2, 0x8ec4ff, 'pulse', { light: lights.morgue, base: 1.4, glowSize: 3.2, glowOpacity: 0.24, w: 1.6 });
    tubeFixture(-5.5, 6.5, 0, 0x8ec4ff, 'off');
    anchors.spawnPoints.push({ x: -9.85, z: 15.2 });
  }
  // ============ SURGERY ============
  {
    function beam(p1, p2, radius, mat) {
      const a = new THREE.Vector3(...p1), b = new THREE.Vector3(...p2), dir = b.clone().sub(a), len = dir.length();
      const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 8), mat);
      m.position.copy(a).addScaledVector(dir, 0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      root.add(m); return m;
    }
    // operating table
    box(0.92, 0.13, 1.45, M.metalDark, 5.4, 0.12, 10.8);
    box(0.44, 0.62, 0.7, M.metalGray, 5.4, 0.46, 10.8);
    box(0.98, 0.09, 2.2, M.metalGray, 5.4, 0.83, 10.8);
    box(0.84, 0.1, 1.98, M.leather, 5.4, 0.92, 10.8);
    for (const sx of [-1, 1]) box(0.55, 0.07, 0.22, M.metalGray, 5.4 + sx * 0.76, 0.86, 10.52);
    for (const z of [10.2, 11.35]) box(0.98, 0.035, 0.1, M.leatherStrap, 5.4, 0.985, z);
    sphere(0.13, M.blood, 5.2, 0.975, 10.55, { sx: 1.5, sy: 0.1, sz: 1.0 });
    colliderRect(5.4, 10.8, 2.05, 2.35, 0);
    // overhead surgical lamp
    beam([5.4, 3.58, 10.8], [5.4, 3.42, 10.8], 0.055, M.metalGray);
    beam([5.4, 3.42, 10.8], [6.9, 3.28, 11.25], 0.05, M.metalGray);
    beam([6.9, 3.28, 11.25], [5.55, 3.0, 10.88], 0.045, M.metalGray);
    cyl(0.13, 0.16, 0.16, 10, M.metalDark, 5.4, 3.03, 10.8);
    cyl(0.48, 0.52, 0.15, 18, M.metalGray, 5.4, 2.92, 10.8);
    const bulbMat = new THREE.MeshStandardMaterial({ color: 0x66706c, emissive: 0xcfe9ff, emissiveIntensity: 2.3, roughness: 0.4 });
    cyl(0.4, 0.4, 0.03, 18, bulbMat, 5.4, 2.835, 10.8);
    const lampGlow = glow(0xbfe4ff, 5.4, 2.7, 10.8, 2.9, 0.34);
    for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; cyl(0.055, 0.055, 0.03, 10, bulbMat, 5.4 + Math.cos(a) * 0.27, 2.815, 10.8 + Math.sin(a) * 0.27); }
    dynamic.push((t) => {
      const n = Math.sin(t * 9.7) * Math.sin(t * 3.1 + 1.2);
      let v = 0.86 + 0.12 * Math.sin(t * 4.2);
      if (n > 0.62) v = 0.25 + Math.random() * 0.2;
      if (Math.random() < 0.008) v = 0.1;
      bulbMat.emissiveIntensity = 2.3 * v; lampGlow.material.opacity = 0.34 * v;
    });
    // scrub sinks along east wall
    box(0.66, 0.82, 3.15, M.metalGray, 10.52, 0.41, 6.4);
    box(0.72, 0.07, 3.25, M.porcelainDirty, 10.5, 0.855, 6.4);
    colliderRect(10.52, 6.4, 0.78, 3.27, 0);
    for (const z of [5.35, 6.4, 7.45]) {
      box(0.42, 0.025, 0.64, M.water, 10.5, 0.897, z);
      cyl(0.025, 0.025, 0.22, 6, M.metalRust, 10.75, 1.0, z);
      cyl(0.022, 0.022, 0.26, 6, M.metalRust, 10.65, 1.1, z, { rz: PI / 2 });
      cyl(0.05, 0.06, 0.03, 6, M.porcelain, 10.75, 0.91, z + 0.24);
    }
    box(0.035, 1.4, 2.7, M.mirror, 10.84, 2.12, 6.4);
    // supply cart + medkit
    box(0.72, 0.06, 0.85, M.metalGray, 2.25, 0.82, 15.65); box(0.72, 0.05, 0.85, M.metalGray, 2.25, 0.36, 15.65);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { cyl(0.022, 0.022, 0.8, 6, M.metalDark, 2.25 + sx * 0.3, 0.41, 15.65 + sz * 0.36); torus(0.06, 0.025, M.rubber, 2.25 + sx * 0.3, 0.07, 15.65 + sz * 0.36, { ry: PI / 2 }); }
    colliderRect(2.25, 15.65, 0.8, 0.92, 0);
    anchors.supplies.push({ type: 'medkit', pos: new THREE.Vector3(2.25, 0.89, 15.65) });
    // instrument table with case file
    box(0.95, 0.06, 0.62, M.metalGray, 8.7, 0.8, 12.4);
    box(0.08, 0.78, 0.08, M.metalDark, 8.3, 0.39, 12.18); box(0.08, 0.78, 0.08, M.metalDark, 9.1, 0.39, 12.18);
    box(0.08, 0.78, 0.08, M.metalDark, 8.3, 0.39, 12.62); box(0.08, 0.78, 0.08, M.metalDark, 9.1, 0.39, 12.62);
    colliderRect(8.7, 12.4, 1.0, 0.66, 0);
    anchors.files.push({ id: 'surgery', room: 'SURGERY', title: 'CASE FILE 13', name: 'THE WARDEN', pos: new THREE.Vector3(8.7, 0.88, 12.4), blurb: 'Subject 13 was never admitted. He signed the admission papers himself. Last entry: "The procedure is almost complete."' });
    box(0.42, 0.025, 0.16, M.metalGray, 8.75, 0.85, 12.25, { ry: 0.12 });
    for (const dx of [-0.13, 0, 0.13]) cyl(0.012, 0.012, 0.22, 5, M.metalGray, 8.75 + dx, 0.86, 12.2, { rz: PI / 2 });
    cyl(0.02, 0.02, 0.3, 6, M.brass, 8.5, 0.86, 12.55, { rz: PI / 2 });
    // anaesthesia machine
    box(0.72, 1.2, 0.56, M.metalGray, 5.4, 0.62, 8.25);
    box(0.74, 0.28, 0.06, M.metalDark, 5.4, 0.95, 8.55);
    for (const dx of [-0.2, 0.05]) { cyl(0.085, 0.085, 0.035, 12, M.paper, 5.4 + dx, 1.0, 8.59, { rx: PI / 2 }); cyl(0.012, 0.012, 0.03, 5, M.redPaint, 5.4 + dx, 1.0, 8.61, { rx: PI / 2, rz: 0.4 }); }
    cyl(0.06, 0.06, 0.28, 8, std(0x3d5c6b, 0.5, 0.5), 5.85, 1.36, 8.25);
    torus(0.17, 0.028, M.rubber, 5.72, 1.05, 8.0, { rx: 0.3, ry: 0.5 });
    colliderRect(5.4, 8.25, 0.8, 0.66, 0);
    // IV stand
    cyl(0.018, 0.018, 1.85, 6, M.metalGray, 6.75, 0.95, 9.2);
    for (let k = 0; k < 4; k++) { const a = k / 4 * PI * 2; cyl(0.014, 0.014, 0.36, 5, M.metalGray, 6.75 + Math.cos(a) * 0.16, 0.1, 9.2 + Math.sin(a) * 0.16, { rz: 1.2, ry: -a }); }
    box(0.2, 0.32, 0.07, std(0xa9c3bf, 0.4, 0, { transparent: true, opacity: 0.75 }), 6.92, 1.72, 9.2);
    cyl(0.012, 0.012, 0.9, 5, M.rubber, 6.82, 1.45, 9.15, { rz: 0.25 });
    colliderRect(6.75, 9.2, 0.45, 0.45, 0);
    // gurney
    gurney(2.0, 6.15, 0.08, { stained: true, sheet: true, stain: true });
    // observation window
    box(0.07, 1.52, 2.82, M.woodDark, 0.19, 2.12, 14.0);
    box(0.04, 1.28, 2.55, M.glassDark, 0.24, 2.12, 14.0);
    for (const dz of [-0.85, 0, 0.85]) box(0.06, 1.3, 0.055, M.woodDark, 0.27, 2.12, 14.0 + dz);
    // red emergency light
    const rb = new THREE.MeshStandardMaterial({ color: 0x3d0c08, emissive: 0xff2d1d, emissiveIntensity: 2 });
    cyl(0.1, 0.12, 0.08, 8, M.metalDark, 1.6, 3.48, 16.8);
    sphere(0.095, rb, 1.6, 3.36, 16.8, { seg: 10, seg2: 8 });
    const rg = glow(0xff2e1f, 1.6, 3.3, 16.8, 2.1, 0.4);
    dynamic.push((t) => {
      const p = 0.5 + 0.5 * Math.sin(t * 2.6);
      lights.surgery.intensity = lights.surgery.userData.base * (0.35 + 0.65 * p);
      rb.emissiveIntensity = 1.2 + 2.4 * p; rg.material.opacity = 0.2 + 0.32 * p;
    });
    // decals
    decal(T.makePosterTexture({ title: 'THEATRE 2', sub: 'STERILE FIELD', body: ['Only scrubbed personnel may enter during a procedure.', 'All instruments must be counted before and after surgery.', 'Observation is permitted from the gallery only.', 'Do not speak to the patient while the procedure is in progress.'], seed: 451, accent: '#74302a', footer: 'SURGICAL SERVICES' }), 8.7, 2.15, 2.57, 0.95, 1.27, 0, { emissive: 0.04 });
    decal(T.makeScrawlTexture('PROCEDURE 13 FAILED', { seed: 452, color: '#78110d', size: 112 }), 6.1, 2.2, 17.82, 3.6, 1.6, PI, { emissive: 0.05 });
    decal(T.makeBloodTexture(453), 5.8, 0.03, 13.9, 3.0, 2.4, 0.2, { rx: -PI / 2, emissive: 0 });
    decal(T.makeBloodTexture(454), 9.6, 0.03, 10.6, 1.8, 1.7, 1.6, { rx: -PI / 2, emissive: 0 });
    tubeFixture(5.4, 5.0, PI / 2, 0xdfeeff, 'dying', { glowSize: 1.4, glowOpacity: 0.22 });
    anchors.spawnPoints.push({ x: 9.9, z: 16.0 });
  }

  // ============ SECLUSION ============
  {
    // restraint bed
    const bx = 16.5, bz = 11.7;
    for (const sx of [-1, 1]) {
      box(0.08, 0.7, 2.15, M.metalDark, bx + sx * 0.5, 0.35, bz);
      for (const sz of [-1, 1]) box(0.08, 0.95, 0.08, M.metalDark, bx + sx * 0.5, 0.72, bz + sz * 1.04);
      box(0.07, 0.07, 2.15, M.metalDark, bx + sx * 0.5, 0.92, bz);
    }
    box(0.92, 0.12, 2.0, M.leather, bx, 0.62, bz);
    box(0.78, 0.08, 0.46, M.sheetStained, bx, 0.72, bz + 0.72);
    for (const [z, w] of [[-0.55, 0.95], [0.1, 0.95], [0.62, 0.8]]) {
      box(w, 0.035, 0.11, M.leatherStrap, bx, 0.7, bz + z);
      for (const sx of [-1, 1]) torus(0.075, 0.022, M.metalGray, bx + sx * 0.33, 0.705, bz + z, { rx: PI / 2, p: root });
    }
    sphere(0.16, M.blood, bx - 0.12, 0.685, bz - 0.2, { sx: 1.6, sy: 0.08, sz: 1.2 });
    colliderRect(bx, bz, 1.12, 2.22, 0);
    // ECT cart
    box(0.72, 0.06, 0.86, M.metalGray, 13.2, 0.82, 15.0); box(0.72, 0.05, 0.86, M.metalGray, 13.2, 0.36, 15.0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { cyl(0.024, 0.024, 0.8, 6, M.metalDark, 13.2 + sx * 0.3, 0.41, 15.0 + sz * 0.36); torus(0.06, 0.025, M.rubber, 13.2 + sx * 0.3, 0.07, 15.0 + sz * 0.36, { ry: PI / 2 }); }
    box(0.62, 0.48, 0.42, std(0x3d4b46, 0.55, 0.4), 13.2, 1.1, 15.0);
    for (const dx of [-0.18, 0.02]) { cyl(0.07, 0.07, 0.03, 12, M.paper, 13.2 + dx, 1.17, 15.215, { rx: PI / 2 }); cyl(0.01, 0.01, 0.025, 5, M.redPaint, 13.2 + dx, 1.17, 15.235, { rx: PI / 2, rz: 0.6 }); }
    box(0.2, 0.24, 0.03, M.black, 13.38, 0.95, 15.22);
    cylinderShape: {
      const p1 = new THREE.Vector3(13.0, 1.02, 15.22), p2 = new THREE.Vector3(12.72, 0.86, 15.36);
      const dir = p2.clone().sub(p1), len = dir.length(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, len, 5), M.rubber); c.position.copy(p1).addScaledVector(dir, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()); root.add(c);
    }
    cyl(0.035, 0.035, 0.18, 7, M.metalGray, 12.72, 0.86, 15.36, { rx: PI / 2 });
    colliderRect(13.2, 15.0, 0.82, 0.95, 0);
    // supply cabinet
    box(1.0, 1.18, 0.58, M.metalGray, 20.95, 0.59, 16.6);
    for (const dx of [-0.24, 0.24]) { box(0.44, 0.46, 0.03, std(0x4a5557, 0.6, 0.5), 20.95 + dx, 0.88, 16.3); box(0.16, 0.03, 0.04, M.metalDark, 20.95 + dx, 0.88, 16.27); }
    for (const dx of [-0.24, 0.24]) { box(0.44, 0.46, 0.03, std(0x4a5557, 0.6, 0.5), 20.95 + dx, 0.36, 16.3); box(0.16, 0.03, 0.04, M.metalDark, 20.95 + dx, 0.36, 16.27); }
    colliderRect(20.95, 16.6, 1.05, 0.64, 0);
    anchors.supplies.push({ type: 'medkit', pos: new THREE.Vector3(20.95, 0.86, 16.58) });
    // hanging caged bulb (unlit)
    const hg = new THREE.Group(); hg.position.set(16.5, 3.58, 11.7); root.add(hg);
    cyl(0.012, 0.012, 0.62, 5, M.black, 0, -0.31, 0, { p: hg });
    cyl(0.08, 0.17, 0.14, 10, M.metalDark, 0, -0.68, 0, { p: hg });
    sphere(0.06, std(0x2b2f2c, 0.3, 0.1), 0, -0.77, 0, { p: hg });
    for (let k = 0; k < 4; k++) torus(0.1, 0.012, M.metalDark, 0, -0.78, 0, { ry: k * PI / 4, rx: PI / 2, p: hg });
    dynamic.push((t) => {
      hg.rotation.z = Math.sin(t * 0.85) * 0.075; hg.rotation.x = Math.sin(t * 0.63 + 1) * 0.04;
      if (Math.random() < 0.004) hg.rotation.z += 0.16;
    });
    // torn padding, tray
    box(0.9, 0.1, 0.7, ctx.std(0x8a7f66, 0.9), 12.2, 0.06, 3.2, { ry: 0.4, rz: 0.08 });
    box(0.7, 0.08, 0.5, ctx.std(0x9a8f75, 0.9), 12.9, 0.18, 3.3, { ry: -0.2, rz: -0.2 });
    cylinderShape: {
      const tray = cyl(0.28, 0.24, 0.06, 12, M.metalGray, 18.7, 0.04, 8.0, { rz: 1.1, ry: 0.4 });
    }
    // west wall restraint straps on hooks
    for (let k = 0; k < 3; k++) {
      const z = 7.6 + k * 0.55;
      box(0.05, 0.82, 0.11, M.leatherStrap, 11.18, 2.05, z);
      box(0.06, 0.05, 0.15, M.brass, 11.17, 2.48, z);
      torus(0.07, 0.018, M.metalGray, 11.16, 1.62, z, { ry: PI / 2 });
    }
    // barred window + scrawls
    decal(T.makeWindowTexture(54), 19.3, 2.85, 17.81, 1.08, 1.28, PI, { basic: true, opacity: 0.95, toneMapped: true });
    for (const dx of [-0.4, 0, 0.4]) box(0.05, 1.42, 0.06, M.metalDark, 19.3 + dx, 2.82, 17.76);
    for (const dy of [-0.35, 0.35]) box(1.22, 0.05, 0.06, M.metalDark, 19.3, 2.82 + dy, 17.76);
    decal(T.makeScrawlTexture('LET ME OUT', { seed: 461, color: '#6c100d', size: 158 }), 15.25, 2.1, 17.82, 3.35, 1.9, PI, { emissive: 0.05 });
    decal(T.makeTallyTexture(462), 21.8, 2.0, 8.6, 1.5, 1.85, -PI / 2, { emissive: 0.03 });
    decal(T.makeScrawlTexture('13', { seed: 463, color: '#5d0e0b', size: 260 }), 21.8, 1.55, 12.4, 1.4, 1.35, -PI / 2, { emissive: 0.04 });
    decal(T.makeScrawlTexture('IT HEARS YOU', { seed: 464, color: '#5b0e0b', size: 120 }), 16.5, 2.35, 2.57, 2.6, 1.35, 0, { emissive: 0.04 });
    decal(T.makeBloodTexture(465), 17.6, 0.03, 12.3, 2.2, 1.9, 0.8, { rx: -PI / 2, emissive: 0 });
    frameCeil(16.5, 5.2, 0, 0.6, 0.3);
    frameCeil(16.5, 12.0, PI / 2, 1.2, 0.3);
    anchors.spawnPoints.push({ x: 18.7, z: 14.2 });
  }

  // extra corridor / room spawn points
  anchors.spawnPoints.push(
    { x: -19.5, z: 0.1 }, { x: 19.4, z: 0.1 }, { x: 0.0, z: 0.0 }, { x: -10.8, z: 0.0 },
    { x: 9.0, z: -2.9 }, { x: -13.8, z: -3.4 }, { x: 16.3, z: 3.4 }, { x: -8.0, z: 3.3 }
  );
}
