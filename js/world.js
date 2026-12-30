import * as THREE from '../vendor/three.module.min.js';
import * as T from './textures.js';
import { buildProps } from './props.js';

export const WALL_H = 3.6;

export function buildWorld(scene) {
  scene.background = new THREE.Color(0x030506);
  scene.fog = new THREE.FogExp2(0x060b0d, 0.026);

  const root = new THREE.Group();
  root.name = 'world';
  scene.add(root);

  const colliders = [];
  const shootBlockers = [];
  const wallSegments = [];
  const dynamic = [];
  const anchors = { files: [], supplies: [], spawnPoints: [] };

  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const std = (color, rough = 0.85, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const M = {
    metalDark: std(0x2a2f31, 0.55, 0.75),
    metalGray: std(0x596265, 0.6, 0.6),
    metalRust: std(0x6a4f3c, 0.85, 0.35),
    brass: std(0xb18a48, 0.38, 0.8),
    woodDark: std(0x33231a, 0.86, 0),
    woodMid: std(0x573b28, 0.82, 0),
    woodPale: std(0x8c7052, 0.86, 0),
    black: std(0x080a0a, 0.9, 0),
    rubber: std(0x111313, 0.95, 0),
    porcelain: std(0xc9c6b6, 0.38, 0.05),
    porcelainDirty: std(0x959781, 0.55, 0.05),
    mattress: std(0x8f9388, 0.95, 0),
    sheet: std(0xa9a698, 0.96, 0),
    sheetStained: std(0x7e7c6d, 0.96, 0),
    fabricDark: std(0x1d2422, 0.95, 0),
    fabricGreen: std(0x39493e, 0.95, 0),
    fabricCream: std(0xa39c86, 0.95, 0),
    leather: std(0x241813, 0.66, 0.05),
    leatherStrap: std(0x17100d, 0.72, 0.05),
    water: std(0x0e3034, 0.12, 0.55),
    glassDark: new THREE.MeshStandardMaterial({ color: 0x0b181c, roughness: 0.15, metalness: 0.25, transparent: true, opacity: 0.78 }),
    mirror: std(0x46565a, 0.12, 0.9),
    navy: std(0x182633, 0.82, 0),
    skin: std(0xb9a58f, 0.85, 0),
    paper: std(0xc3bca3, 0.9, 0),
    card: std(0x7b6b4d, 0.9, 0),
    redPaint: std(0x7d1a16, 0.75, 0.1),
    blood: new THREE.MeshStandardMaterial({ color: 0x350808, roughness: 0.45, metalness: 0.05, transparent: true, opacity: 0.88 }),
    candle: std(0xc5bca0, 0.8, 0),
    greenShade: std(0x1d4a3a, 0.45, 0.1, { emissive: 0x0e3a26, emissiveIntensity: 0.5 }),
  };

  const wallTex = {
    intake: T.makeWallTexture({ plaster: '#8d8a72', plasterDark: '#5e5b4b', tile: '#3d584f', tileAlt: '#48665b', seed: 11 }),
    chapel: T.makeWallTexture({ plaster: '#6d5b4d', plasterDark: '#40342c', tile: '#3b2b22', tileAlt: '#47342a', rail: '#241a15', wainscot: 0.36, tileSize: 72, seed: 12 }),
    hydro: T.makeWallTexture({ plaster: '#66847a', plasterDark: '#3f5952', tile: '#486f66', tileAlt: '#557e73', grout: '#20342f', rail: '#1d2b28', wainscot: 1, tileSize: 52, seed: 13 }),
    records: T.makeWallTexture({ plaster: '#8e8167', plasterDark: '#5a503d', tile: '#4d4635', tileAlt: '#5a523e', rail: '#2b2419', wainscot: 0.36, seed: 14 }),
    morgue: T.makeWallTexture({ plaster: '#6f7b78', plasterDark: '#414b49', tile: '#5e6e6c', tileAlt: '#6c7e7b', grout: '#233030', rail: '#1d2828', wainscot: 1, tileSize: 58, seed: 15 }),
    surgery: T.makeWallTexture({ plaster: '#86958f', plasterDark: '#52615c', tile: '#7a8d86', tileAlt: '#8a9c94', grout: '#33433f', rail: '#243330', wainscot: 1, tileSize: 56, seed: 16 }),
    seclusion: T.makeWallTexture({ padded: true, seed: 17 }),
    corridor: T.makeWallTexture({ plaster: '#93876d', plasterDark: '#5c5442', tile: '#415a4d', tileAlt: '#4c6859', seed: 18 }),
  };
  const wallMat = (key) => new THREE.MeshStandardMaterial({ map: wallTex[key], roughness: 0.94, metalness: 0.02 });

  const floorTex = {
    intake: T.makeFloorTexture({ a: '#79806a', b: '#3c4b43', grout: '#1a211d', tiles: 4, seed: 21 }),
    chapel: T.makeFloorTexture({ planks: true, seed: 22, grime: 0.6 }),
    hydro: T.makeFloorTexture({ a: '#93a89d', b: '#5e8379', grout: '#2a3d38', tiles: 8, seed: 23 }),
    records: T.makeFloorTexture({ planks: true, seed: 24, grime: 0.7 }),
    morgue: T.makeFloorTexture({ a: '#98a29b', b: '#687a74', grout: '#2a3835', tiles: 8, seed: 25 }),
    surgery: T.makeFloorTexture({ a: '#8c9e93', b: '#4d7167', grout: '#243430', tiles: 4, seed: 26 }),
    seclusion: T.makeFloorTexture({ concrete: true, a: '#5f5b50', seed: 27, grime: 0.8 }),
    corridor: T.makeFloorTexture({ a: '#7b7c68', b: '#364840', grout: '#181f1c', tiles: 4, seed: 28 }),
  };
  const ceilTexKeys = [31, 32, 33, 34, 35, 36, 37, 38];
  const ceilTex = {};
  ['intake', 'chapel', 'hydro', 'records', 'morgue', 'surgery', 'seclusion', 'corridor'].forEach((k, i) => {
    ceilTex[k] = T.makeCeilingTexture(ceilTexKeys[i], k === 'chapel' ? '#302c28' : k === 'seclusion' ? '#38352e' : '#353e3b');
  });

  // ---------- helpers ----------
  function matTex(tex, rx, ry, opts = {}) {
    const t = tex.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, metalness: 0, ...opts });
  }

  function addColliderAABB(x0, x1, z0, z1) {
    if (x0 > x1) [x0, x1] = [x1, x0];
    if (z0 > z1) [z0, z1] = [z1, z0];
    colliders.push({ x0, x1, z0, z1 });
  }
  function colliderRect(x, z, w, d, ry = 0, pad = 0) {
    const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
    const hx = (w * c + d * s) / 2 + pad, hz = (w * s + d * c) / 2 + pad;
    addColliderAABB(x - hx, x + hx, z - hz, z + hz);
  }

  function box(w, h, d, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(o.geo || unitBox, mat);
    m.scale.set(w, h, d); m.position.set(x, y, z);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    (o.p || root).add(m);
    if (o.block) shootBlockers.push(m);
    return m;
  }
  function cyl(rt, rb, h, seg, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!o.open), mat);
    m.position.set(x, y, z);
    if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
    (o.p || root).add(m); if (o.block) shootBlockers.push(m);
    return m;
  }
  function sphere(r, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, o.seg || 10, o.seg2 || 8), mat);
    m.position.set(x, y, z); if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
    if (o.ry) m.rotation.y = o.ry; (o.p || root).add(m); return m;
  }
  function torus(r, tube, mat, x, y, z, o = {}) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, o.rs || 6, o.ts || 14, o.arc || Math.PI * 2), mat);
    m.position.set(x, y, z); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); (o.p || root).add(m); return m;
  }
  function decal(tex, x, y, z, w, h, ry = 0, o = {}) {
    const mat = o.basic
      ? new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: o.opacity ?? 1, side: THREE.DoubleSide, toneMapped: o.toneMapped ?? true })
      : new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.95, metalness: 0, emissive: 0x111111, emissiveMap: tex, emissiveIntensity: o.emissive ?? 0.12, polygonOffset: true, polygonOffsetFactor: -2, alphaTest: o.alphaTest ?? 0 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); m.rotation.y = ry; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz;
    m.renderOrder = o.order ?? 2;
    root.add(m); return m;
  }
  const glowTex = T.makeGlowTexture();
  function glow(color, x, y, z, size, opacity = 0.55, p = root) {
    const mat = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: true });
    const s = new THREE.Sprite(mat); s.position.set(x, y, z); s.scale.set(size, size, 1); p.add(s); return s;
  }

  // ---------- walls ----------
  function wallMesh(x1, z1, x2, z2, mat, o = {}) {
    const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz);
    const h = o.h ?? WALL_H, thick = o.thick ?? 0.28, y0 = o.y0 ?? 0;
    const geo = new THREE.BoxGeometry(len, h, thick);
    const us = len / 3.4, vs = h / 3.4, uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * us, uv.getY(i) * vs);
    const m = new THREE.Mesh(geo, mat);
    m.position.set((x1 + x2) / 2, y0 + h / 2, (z1 + z2) / 2);
    m.rotation.y = -Math.atan2(dz, dx);
    root.add(m);
    if (o.block !== false) shootBlockers.push(m);
    const collide = o.collide !== false && y0 < 1.0;
    if (collide) {
      if (Math.abs(dx) >= Math.abs(dz)) addColliderAABB(Math.min(x1, x2), Math.max(x1, x2), z1 - thick / 2, z1 + thick / 2);
      else addColliderAABB(x1 - thick / 2, x1 + thick / 2, Math.min(z1, z2), Math.max(z1, z2));
      if (y0 === 0) wallSegments.push({ x1, z1, x2, z2 });
    }
    return m;
  }
  const DOOR_H = 2.6;
  function wallWithGaps(axis, fixed, start, end, gaps, mat, o = {}) {
    const thick = o.thick ?? 0.28;
    const gs = [...gaps].sort((a, b) => a[0] - b[0]);
    let cur = start;
    for (const [g0, g1] of gs) {
      if (g0 - cur > 0.01) {
        if (axis === 'x') wallMesh(cur, fixed, g0, fixed, mat, { thick });
        else wallMesh(fixed, cur, fixed, g0, mat, { thick });
      }
      if (axis === 'x') wallMesh(g0, fixed, g1, fixed, mat, { h: WALL_H - DOOR_H, y0: DOOR_H, thick });
      else wallMesh(fixed, g0, fixed, g1, mat, { h: WALL_H - DOOR_H, y0: DOOR_H, thick });
      cur = g1;
    }
    if (end - cur > 0.01) {
      if (axis === 'x') wallMesh(cur, fixed, end, fixed, mat, { thick });
      else wallMesh(fixed, cur, fixed, end, mat, { thick });
    }
  }

  const WM = {}; for (const k of Object.keys(wallTex)) WM[k] = wallMat(k);
  // outer shell
  wallMesh(-22, -18, -8, -18, WM.intake, { thick: 0.32 });
  wallMesh(-8, -18, 6, -18, WM.chapel, { thick: 0.32 });
  wallMesh(6, -18, 22, -18, WM.hydro, { thick: 0.32 });
  wallMesh(-22, 18, -11, 18, WM.records, { thick: 0.32 });
  wallMesh(-11, 18, 0, 18, WM.morgue, { thick: 0.32 });
  wallMesh(0, 18, 11, 18, WM.surgery, { thick: 0.32 });
  wallMesh(11, 18, 22, 18, WM.seclusion, { thick: 0.32 });
  wallMesh(-22, -18, -22, -2.4, WM.intake, { thick: 0.32 });
  wallMesh(-22, -2.4, -22, 2.4, WM.corridor, { thick: 0.32 });
  wallMesh(-22, 2.4, -22, 18, WM.records, { thick: 0.32 });
  wallMesh(22, -18, 22, -2.4, WM.hydro, { thick: 0.32 });
  wallMesh(22, -2.4, 22, 2.4, WM.corridor, { thick: 0.32 });
  wallMesh(22, 2.4, 22, 18, WM.seclusion, { thick: 0.32 });

  // room partitions (split thickness so each room shows its own wall finish)
  const HT = 0.14;
  wallMesh(-8.07, -18, -8.07, -2.4, WM.intake, { thick: HT });
  wallMesh(-7.93, -18, -7.93, -2.4, WM.chapel, { thick: HT });
  wallMesh(5.93, -18, 5.93, -2.4, WM.chapel, { thick: HT });
  wallMesh(6.07, -18, 6.07, -2.4, WM.hydro, { thick: HT });
  wallMesh(-11.07, 2.4, -11.07, 18, WM.records, { thick: HT });
  wallMesh(-10.93, 2.4, -10.93, 18, WM.morgue, { thick: HT });
  wallMesh(-0.07, 2.4, -0.07, 18, WM.morgue, { thick: HT });
  wallMesh(0.07, 2.4, 0.07, 18, WM.surgery, { thick: HT });
  wallMesh(10.93, 2.4, 10.93, 18, WM.surgery, { thick: HT });
  wallMesh(11.07, 2.4, 11.07, 18, WM.seclusion, { thick: HT });

  // corridor boundary walls + door openings
  const topGaps = [[-16.1, -13.9], [-1.9, 0.3], [12.2, 14.6]];
  const botGaps = [[-17.4, -15.2], [-6.4, -4.2], [4.3, 6.5], [15.3, 17.5]];
  wallWithGaps('x', -2.4, -22, 22, topGaps, WM.corridor);
  wallWithGaps('x', 2.4, -22, 22, botGaps, WM.corridor);

  // floors & ceilings
  function slab(key, x0, x1, z0, z1, isCeil = false) {
    const w = x1 - x0, d = z1 - z0;
    const tex = isCeil ? ceilTex[key] : floorTex[key];
    const rx = isCeil ? w / 2.4 : w / 4, rz = isCeil ? d / 2.4 : d / 4;
    const mat = matTex(tex, rx, rz, isCeil ? { color: 0x8d9492, roughness: 1 } : { roughness: 0.9 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = isCeil ? Math.PI / 2 : -Math.PI / 2;
    m.position.set((x0 + x1) / 2, isCeil ? WALL_H : 0.008, (z0 + z1) / 2);
    root.add(m); return m;
  }
  const roomRects = {
    intake: [-22, -8, -18, -2.4], chapel: [-8, 6, -18, -2.4], hydro: [6, 22, -18, -2.4],
    records: [-22, -11, 2.4, 18], morgue: [-11, 0, 2.4, 18], surgery: [0, 11, 2.4, 18], seclusion: [11, 22, 2.4, 18],
    corridor: [-22, 22, -2.4, 2.4],
  };
  for (const [k, r] of Object.entries(roomRects)) { slab(k, ...r, false); slab(k, ...r, true); }

  // ceiling beams in corridor for depth
  for (const x of [-18, -12, -6, 6, 12, 18]) box(0.28, 0.24, 4.8, M.woodDark, x, WALL_H - 0.13, 0);

  // ---------- lights ----------
  const hemi = new THREE.HemisphereLight(0x4f6c84, 0x1b1611, 0.5);
  scene.add(hemi);
  const lights = {};
  function pLight(key, color, intensity, distance, decay, x, y, z) {
    const l = new THREE.PointLight(color, intensity, distance, decay); l.position.set(x, y, z); root.add(l); lights[key] = l; return l;
  }
  pLight('intake', 0xffb35c, 11, 10, 1.75, -12.2, 1.5, -11.4);
  pLight('corridor', 0xff3527, 24, 27, 1.65, 0, 3.0, 0);
  pLight('chapel', 0xffb35e, 22, 13, 1.8, -1.0, 2.7, -13.4);
  pLight('hydro', 0x68e2bd, 17, 14, 1.75, 14.0, 2.8, -11.8);
  pLight('morgue', 0x78a9e8, 15, 12, 1.8, -5.4, 2.75, 11.8);
  pLight('surgery', 0xff3a2c, 18, 13, 1.75, 2.0, 2.95, 15.2);

  // ---------- prop context ----------
  const ctx = {
    THREE, root, scene, M, wallTex, floorTex, colliders, shootBlockers, wallSegments, dynamic, anchors, lights, hemi, tex: T,
    unitBox, floorTexKeys: null, glowTex,
    std, matTex, addColliderAABB, colliderRect, box, cyl, sphere, torus, decal, glow, pLight,
  };

  buildProps(ctx);

  // ---------- dust motes ----------
  const dustGeo = new THREE.BufferGeometry();
  const dustCount = 420, dp = new Float32Array(dustCount * 3);
  const dr = T.rng(99);
  for (let i = 0; i < dustCount; i++) { dp[i * 3] = -21.5 + dr() * 43; dp[i * 3 + 1] = 0.25 + dr() * 3.1; dp[i * 3 + 2] = -17.5 + dr() * 35; }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xe4dcc6, size: 0.026, transparent: true, opacity: 0.34, depthWrite: false, sizeAttenuation: true }));
  root.add(dust);
  const dustBase = dp.slice();

  function update(time, dt) {
    for (const fn of dynamic) fn(time, dt);
    for (let i = 0; i < dustCount; i++) {
      dp[i * 3 + 1] = 0.25 + ((dustBase[i * 3 + 1] - 0.25 - time * (0.018 + (i % 7) * 0.004)) % 3.1 + 3.1) % 3.1;
      dp[i * 3] = dustBase[i * 3] + Math.sin(time * 0.2 + i) * 0.18;
    }
    dustGeo.attributes.position.needsUpdate = true;
  }

  return { root, colliders, shootBlockers, wallSegments, dynamic, anchors, lights, hemi, wallMat: WM, update, M };
}
