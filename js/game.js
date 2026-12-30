import * as THREE from '../vendor/three.module.min.js';
import { buildWorld } from './world.js';
import { PLACES, buildPlace } from './places.js';
import { AudioEngine } from './audio.js';
import * as T from './textures.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
const TAU = Math.PI * 2;
const params = new URLSearchParams(location.search);
const IS_TOUCH = params.get('touch') === '1' || (!params.has('touch') && (matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(hover: hover)').matches)));
if (IS_TOUCH) document.body.classList.add('touch');

// ---------- wait for fonts (canvas textures use them) ----------
try {
  await Promise.race([
    (async () => { await document.fonts.load('700 80px "Barlow Condensed"'); await document.fonts.load('600 40px "Barlow Condensed"'); await document.fonts.load('400 40px "Special Elite"'); await document.fonts.ready; })(),
    new Promise((r) => setTimeout(r, 2200)),
  ]);
} catch (e) { /* fall back to system fonts */ }

// ---------- renderer / scene / camera ----------
const canvas = $('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !IS_TOUCH, powerPreference: 'high-performance', alpha: false, stencil: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 1.4 : 1.6));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.setClearColor(0x030506, 1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, 1, 0.05, 75);
camera.rotation.order = 'YXZ';
scene.add(camera);

// ---------- campaign locations ----------
const ASYLUM_META = {
  id: 'asylum', name: 'Blackwood State Asylum', short: 'BLACKWOOD ASYLUM', menuTitleSpan: 'ASYLUM',
  mapLabel: 'Ward C · Floor plan', hudLocation: 'Ward C',
  kicker: 'SOMETIMES THE DOORS LOCK FROM THE INSIDE',
  blurb: 'Blackwood State Asylum was condemned in 2014. Tonight, its silent alarm went off.',
  itemSingular: 'case file', itemPlural: 'case files', itemTag: 'FILES', markerLabel: 'CASE FILE',
  radioLabel: 'intake radio', holdName: 'intake', extractionSeconds: 30,
  enemyCount: 8, enemySpeed: 1.33,
  intro: [
    'Dispatch to Cole. Four case files are still inside Blackwood. Recover them, then call for extraction from the intake radio.',
    'Watch the corridors, Cole. You are not alone in there.',
  ],
  outro: 'The floodlights cut through the red. Sergeant Mills pulls you into the cruiser. Behind you, every window in Blackwood is lit.',
  tagline: 'Twelve years sealed. Four case files missing.<br>One officer inside.',
  briefingHtml: '<p>Blackwood State Asylum was condemned in 2014. Tonight, its silent alarm went off.</p><p>You are <strong>Officer J. Cole, Badge 4471</strong>. Search the abandoned ward, recover the <strong>four missing patient case files</strong>, then reach the intake radio and call for extraction.</p>',
  objectives: ['Search all seven rooms', 'Recover four case files', 'Radio for backup &amp; survive'],
};
const LEVELS = [ASYLUM_META, ...PLACES];
const CLEAR_KEY = 'blackwood_night_shift_cleared_v1';
function loadClearedSet() {
  try {
    const raw = JSON.parse(localStorage.getItem(CLEAR_KEY) || '[]');
    return new Set(Array.isArray(raw) ? raw.filter((id) => LEVELS.some((l) => l.id === id)) : []);
  } catch (e) { return new Set(); }
}
function saveClearedSet() {
  try { localStorage.setItem(CLEAR_KEY, JSON.stringify([...cleared])); } catch (e) { /* storage unavailable */ }
}
const cleared = loadClearedSet();
let world = null;
let anchors = null;
let currentLevel = ASYLUM_META;
let levelIndex = 0;

const flashlight = new THREE.SpotLight(0xfff0d4, 9, 34, 0.5, 0.7, 1.35);
flashlight.position.set(0.13, -0.12, 0.05);
const flashTarget = new THREE.Object3D(); flashTarget.position.set(0, -0.05, -6);
camera.add(flashlight); camera.add(flashTarget); flashlight.target = flashTarget;

// ============================================================
// PICKUPS / INTERACTABLES
// ============================================================
const glowTex = T.makeGlowTexture();
const matCache = {};
const mat = (key, make) => matCache[key] || (matCache[key] = make());
const folderMat = new THREE.MeshStandardMaterial({ color: 0xc9a65e, roughness: 0.86, metalness: 0, emissive: 0x7a4a12, emissiveIntensity: 0.55 });
const paperMat = new THREE.MeshStandardMaterial({ color: 0xe2dac0, roughness: 0.92, emissive: 0x29241a, emissiveIntensity: 0.35 });
const stampMat = new THREE.MeshStandardMaterial({ color: 0x8e1f18, roughness: 0.8, emissive: 0x3a0806, emissiveIntensity: 0.4 });
const ammoBoxMat = new THREE.MeshStandardMaterial({ color: 0x3d4938, roughness: 0.7, metalness: 0.3 });
const ammoBrassMat = new THREE.MeshStandardMaterial({ color: 0xc9a04e, roughness: 0.35, metalness: 0.85, emissive: 0x3a2a0c, emissiveIntensity: 0.3 });
const medBoxMat = new THREE.MeshStandardMaterial({ color: 0xd6d2c4, roughness: 0.65, emissive: 0x232320, emissiveIntensity: 0.3 });
const medCrossMat = new THREE.MeshStandardMaterial({ color: 0xb52b22, roughness: 0.5, emissive: 0x6b0c08, emissiveIntensity: 0.5 });

function lbox(w, h, d, material, x, y, z, parent, o = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material); m.position.set(x, y, z);
  if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
  parent.add(m); return m;
}
function lcyl(rt, rb, h, seg, material, x, y, z, parent, o = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material); m.position.set(x, y, z);
  if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
  parent.add(m); return m;
}
function spriteGlow(color, x, y, z, size, opacity, parent, blending = THREE.AdditiveBlending) {
  const sm = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, blending, depthWrite: false, fog: false });
  const s = new THREE.Sprite(sm); s.position.set(x, y, z); s.scale.set(size, size, 1); parent.add(s); return s;
}
function addFloatingMarker(group, color, gemColor, o = {}) {
  const yGem = o.yGem ?? 0.52, beamH = o.beamH ?? 1.9, beamOp = o.beamOp ?? 0.11, glowSize = o.glowSize ?? 1.05;
  const glow = spriteGlow(color, 0, yGem - 0.28, 0, glowSize, 0.34, group);
  const gemMat = new THREE.MeshStandardMaterial({ color: gemColor, emissive: gemColor, emissiveIntensity: 2.0, roughness: 0.25, metalness: 0.1 });
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(o.gemSize ?? 0.055, 0), gemMat);
  gem.position.y = yGem; gem.rotation.z = 0.2; group.add(gem);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, o.beamR ?? 0.1, beamH, 8, 1, true),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: beamOp, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })
  );
  beam.position.y = beamH / 2 - 0.05; group.add(beam);
  return { glow, gem, beam, yGem };
}

const interactables = [];
const pickupAnims = [];
const fileItems = {};
const supplyItems = [];
const pickupGroups = [];
const sharedPickupMats = new Set([folderMat, paperMat, stampMat, ammoBoxMat, ammoBrassMat, medBoxMat, medCrossMat]);
let radioBeacon = null;
let radioItemRef = null;

function disposeObject(rootObj, keepMaterials = null, keepMaps = false) {
  rootObj.traverse((o) => {
    if (o.geometry && o.geometry.dispose) o.geometry.dispose();
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    for (const m of mats) {
      if (keepMaterials && keepMaterials.has(m)) continue;
      if (!keepMaps && m.map && m.map.dispose) m.map.dispose();
      if (m.dispose) m.dispose();
    }
  });
}
function clearPickups() {
  for (const g of pickupGroups) { scene.remove(g); disposeObject(g, sharedPickupMats, true); }
  pickupGroups.length = 0;
  for (const k of Object.keys(fileItems)) delete fileItems[k];
  supplyItems.length = 0;
  interactables.length = 0;
  pickupAnims.length = 0;
  radioBeacon = null;
  radioItemRef = null;
}

function buildPickups() {
  clearPickups();
  anchors.files.forEach((f, idx) => {
    const g = new THREE.Group(); g.position.copy(f.pos); g.rotation.y = -0.28 + idx * 0.23; scene.add(g); pickupGroups.push(g);
    const folder = lbox(0.35, 0.028, 0.26, folderMat, 0, 0.018, 0, g);
    const paper = lbox(0.31, 0.02, 0.22, paperMat, 0.008, 0.038, -0.005, g, { ry: 0.06 });
    lbox(0.085, 0.006, 0.045, stampMat, 0.07, 0.052, 0.035, g, { ry: 0.2 });
    lbox(0.3, 0.008, 0.012, folderMat, 0, 0.052, -0.095, g, { ry: -0.06 });
    lbox(0.07, 0.06, 0.012, folderMat, 0.1, 0.05, 0.125, g);
    const beacon = addFloatingMarker(g, 0xffa53a, 0xffc266);
    const it = {
      type: 'file', id: f.id, room: f.room, title: f.title, name: f.name, blurb: f.blurb, pos: f.pos.clone(),
      radius: 2.35, group: g, beacon, collected: false, anchor: f,
      available() { return !this.collected; },
      label() { return `Collect ${f.title} — ${f.name}`; },
    };
    fileItems[f.id] = it; interactables.push(it); pickupAnims.push({ it, ...beacon, phase: idx * 1.7, color: 0xffa53a });
  });

  for (const s of anchors.supplies) {
    const g = new THREE.Group(); g.position.copy(s.pos); scene.add(g); pickupGroups.push(g);
    if (s.type === 'ammo') {
      lbox(0.3, 0.13, 0.2, ammoBoxMat, 0, 0.065, 0, g, { ry: 0.14 });
      lbox(0.305, 0.02, 0.205, new THREE.MeshStandardMaterial({ color: 0x2a3327, roughness: 0.7 }), 0, 0.13, 0, g, { ry: 0.14 });
      for (let i = 0; i < 5; i++) {
        lcyl(0.017, 0.017, 0.11, 7, ammoBrassMat, -0.1 + i * 0.05, 0.075, 0.07, g, { ry: 0.14 });
        lcyl(0.006, 0.017, 0.03, 7, ammoBrassMat, -0.1 + i * 0.05 + 0.012, 0.075, 0.145, g, { rx: Math.PI / 2 });
      }
      lbox(0.13, 0.055, 0.008, paperMat, 0, 0.07, 0.104, g, { ry: 0.14 });
      const beacon = addFloatingMarker(g, 0xe6bd6a, 0xf0d28e, { yGem: 0.42, beamH: 1.15, beamOp: 0.085, glowSize: 0.78, gemSize: 0.04, beamR: 0.075 });
      const it = { type: 'ammo', pos: s.pos.clone(), radius: 1.95, group: g, beacon, taken: false, available() { return !this.taken; }, label() { return state.reserve >= MAX_RESERVE ? 'Ammo pouch full' : 'Take 6 rounds (.38 special)'; } };
      supplyItems.push(it); interactables.push(it); pickupAnims.push({ it, ...beacon, phase: supplyItems.length, color: 0xe6bd6a });
    } else {
      lbox(0.34, 0.13, 0.24, medBoxMat, 0, 0.065, 0, g, { ry: -0.12 });
      lbox(0.11, 0.012, 0.035, medCrossMat, 0, 0.136, 0, g, { ry: -0.12 });
      lbox(0.035, 0.012, 0.11, medCrossMat, 0, 0.136, 0, g, { ry: -0.12 });
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 12, Math.PI), new THREE.MeshStandardMaterial({ color: 0x8c8c84, roughness: 0.5, metalness: 0.6 }));
      handle.position.set(0, 0.145, -0.09); handle.rotation.x = 0; g.add(handle);
      const beacon = addFloatingMarker(g, 0xff7b66, 0xffb199, { yGem: 0.42, beamH: 1.15, beamOp: 0.08, glowSize: 0.78, gemSize: 0.04, beamR: 0.075 });
      const it = { type: 'medkit', pos: s.pos.clone(), radius: 1.95, group: g, beacon, taken: false, available() { return !this.taken; }, label() { return state.health >= 100 ? 'Health already full' : 'Use medkit (+40 vitals)'; } };
      supplyItems.push(it); interactables.push(it); pickupAnims.push({ it, ...beacon, phase: supplyItems.length, color: 0xff7b66 });
    }
  }

  // radio beacon (activates once all 4 items are recovered)
  const rg = new THREE.Group(); rg.position.copy(anchors.radio); rg.position.y += 0.04; scene.add(rg); pickupGroups.push(rg);
  const rmark = addFloatingMarker(rg, 0x64e6e0, 0x9ffcf4, { yGem: 0.62, beamH: 1.85, beamOp: 0.11, glowSize: 1.05, gemSize: 0.06, beamR: 0.11 });
  radioBeacon = { group: rg, ...rmark, visible: false };
  pickupAnims.push({ special: 'radio', ...rmark, color: 0x64e6e0, phase: 0 });
  radioItemRef = { type: 'radio', pos: anchors.radio.clone(), radius: 2.55, available() { return true; }, label() { return state.files >= 4 ? (state.extracting ? 'Radio — backup already en route' : 'Radio Dispatch for extraction') : `Radio — 4 ${currentLevel.itemPlural} required`; } };
  interactables.push(radioItemRef);
}

// ============================================================
// FIRST-PERSON VIEWMODEL (revolver + hand + sleeve)
// ============================================================
function makeMuzzleTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'); g.translate(128, 128);
  const grd = g.createRadialGradient(0, 0, 2, 0, 0, 120);
  grd.addColorStop(0, 'rgba(255,255,235,1)'); grd.addColorStop(0.2, 'rgba(255,214,120,.95)'); grd.addColorStop(0.45, 'rgba(255,130,30,.55)'); grd.addColorStop(1, 'rgba(255,90,10,0)');
  g.fillStyle = grd; g.beginPath();
  for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, r = i % 2 ? 34 + Math.random() * 24 : 86 + Math.random() * 34; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fill();
  return new THREE.CanvasTexture(c);
}

const view = { recoil: 0, recoilVel: 0, flashT: 0, shake: 0, kickPitch: 0, bobT: 0, swayX: 0, swayY: 0, base: { x: 0.27, y: -0.265, z: -0.52 }, roll: 0 };
const gun = new THREE.Group(); camera.add(gun);
const gunParts = {};
{
  const gm = {
    steel: new THREE.MeshStandardMaterial({ color: 0x424b4f, roughness: 0.32, metalness: 0.9 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x171b1d, roughness: 0.45, metalness: 0.75 }),
    black: new THREE.MeshStandardMaterial({ color: 0x080a0a, roughness: 0.6, metalness: 0.3 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x3d2618, roughness: 0.72, metalness: 0.05 }),
    glove: new THREE.MeshStandardMaterial({ color: 0x181b1d, roughness: 0.8, metalness: 0.02 }),
    sleeve: new THREE.MeshStandardMaterial({ color: 0x172635, roughness: 0.9, metalness: 0 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xc59a4e, roughness: 0.35, metalness: 0.85 }),
    cuff: new THREE.MeshStandardMaterial({ color: 0x222f3c, roughness: 0.88 }),
  };
  // barrel + underlug + frame
  lcyl(0.021, 0.021, 0.31, 12, gm.steel, 0, 0.05, -0.29, gun, { rx: Math.PI / 2 });
  lbox(0.036, 0.028, 0.23, gm.steel, 0, 0.018, -0.26, gun);
  lbox(0.058, 0.068, 0.19, gm.steel, 0, 0.042, -0.035, gun);
  lbox(0.032, 0.018, 0.24, gm.dark, 0, 0.095, -0.07, gun);
  lbox(0.007, 0.024, 0.022, gm.dark, 0, 0.113, -0.4, gun);
  lbox(0.034, 0.032, 0.02, gm.dark, 0, 0.066, 0.072, gun);
  // hammer
  lbox(0.022, 0.055, 0.028, gm.dark, 0, 0.094, 0.085, gun, { rx: -0.32 });
  // cylinder
  const cylMesh = lcyl(0.053, 0.053, 0.105, 14, gm.steel, 0, 0.045, -0.015, gun, { rx: Math.PI / 2 });
  gunParts.cyl = cylMesh; gunParts.cylHome = cylMesh.position.clone();
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; lbox(0.012, 0.012, 0.11, gm.dark, Math.cos(a) * 0.052, 0.045 + Math.sin(a) * 0.052, -0.015, gun); }
  // cylinder release latch
  lbox(0.015, 0.028, 0.06, gm.dark, -0.034, 0.06, 0.005, gun);
  // trigger guard + trigger
  const tg = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.007, 6, 16), gm.dark); tg.position.set(0, -0.022, -0.015); tg.scale.set(0.9, 1.1, 1); tg.rotation.x = 0.12; gun.add(tg);
  lbox(0.012, 0.04, 0.012, gm.steel, 0, -0.012, -0.012, gun, { rx: 0.25 });
  // grip
  const grip = lbox(0.06, 0.165, 0.075, gm.wood, 0, -0.075, 0.078, gun, { rx: -0.27 });
  lbox(0.066, 0.03, 0.03, gm.brass, 0, -0.17, 0.104, gun, { rx: -0.27 });
  // gloved hand wrapped around grip
  const hand = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), gm.glove); hand.position.set(0.012, -0.062, 0.088); hand.scale.set(0.9, 1.15, 1.05); hand.rotation.x = -0.25; gun.add(hand);
  lbox(0.07, 0.032, 0.07, gm.glove, -0.005, -0.035, 0.045, gun, { ry: 0.15, rz: 0.1 });
  lbox(0.07, 0.028, 0.06, gm.glove, 0.008, -0.075, 0.035, gun, { ry: -0.1 });
  const thumb = lbox(0.032, 0.075, 0.04, gm.glove, -0.048, -0.03, 0.085, gun, { rz: 0.42, rx: -0.1 });
  // sleeve / forearm coming from lower right
  function limb(p1, p2, r1, r2, material) {
    const a = new THREE.Vector3(...p1), b = new THREE.Vector3(...p2), d = b.clone().sub(a), len = d.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r1, len, 10), material); m.position.copy(a).addScaledVector(d, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); gun.add(m); return m;
  }
  limb([0.01, -0.1, 0.14], [0.07, -0.18, 0.28], 0.045, 0.052, gm.cuff);
  limb([0.07, -0.18, 0.28], [0.26, -0.4, 0.68], 0.056, 0.075, gm.sleeve);
  // tiny reflective badge patch on sleeve
  const patch = lbox(0.028, 0.05, 0.012, gm.brass, 0.132, -0.262, 0.432, gun, { rx: -0.42, rz: 0.36 }); patch.scale.set(0.9, 1, 1);
  // muzzle flash
  const flashTex = makeMuzzleTexture();
  const flashMat = new THREE.MeshBasicMaterial({ map: flashTex, color: 0xffd58a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false });
  const flash = new THREE.Group(); flash.position.set(0, 0.05, -0.47); gun.add(flash);
  const fp1 = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), flashMat); flash.add(fp1);
  const fp2 = fp1.clone(); fp2.rotation.y = Math.PI / 2; flash.add(fp2);
  const fp3 = fp1.clone(); fp3.rotation.x = Math.PI / 2; flash.add(fp3);
  flash.visible = false; gunParts.flash = flash; gunParts.flashPieces = [fp1, fp2, fp3];
}
gun.position.set(view.base.x, view.base.y, view.base.z);

// ============================================================
// GAME STATE / PLAYER
// ============================================================
const MAX_AMMO = 6, MAX_RESERVE = 48, RELOAD_TIME = 1.65;
const state = {
  mode: 'loading', files: 0, health: 100, stamina: 100, ammo: MAX_AMMO, reserve: 18,
  reloading: false, reloadT: 0, flashOn: true, extracting: false, extractT: 30,
  waveIdx: 0, waveTimer: 0, elapsed: 0, shots: 0, hits: 0, kills: 0, target: null,
  damageFlash: 0, heartbeatT: 0, ambientT: 9, alarmT: 0, warn20: false, warn10: false, warn5: false,
  locked: false, deadT: 0, winT: 0, hudTimer: 0, mapTimer: 0, stepT: 0, introDone: false, lockUnsupported: false,
};
const player = { x: -17.2, z: -13.6, yaw: -2.25, pitch: 0, radius: 0.32, eye: 1.68, staminaDelay: 0, moving: 0, sprinting: false };
const touchInput = { x: 0, y: 0, run: false };
const keys = new Set();
const audio = new AudioEngine();
const glowHits = [];

function collides(x, z, r = player.radius) {
  const cs = world.colliders;
  for (let i = 0; i < cs.length; i++) {
    const c = cs[i];
    if (x + r > c.x0 && x - r < c.x1 && z + r > c.z0 && z - r < c.z1) return true;
  }
  return false;
}
function moveWithCollision(pos, dx, dz, r) {
  let hitX = false, hitZ = false;
  if (dx !== 0) {
    const nx = pos.x + dx;
    if (!collides(nx, pos.z, r)) pos.x = nx; else hitX = true;
  }
  if (dz !== 0) {
    const nz = pos.z + dz;
    if (!collides(pos.x, nz, r)) pos.z = nz; else hitZ = true;
  }
  return hitX || hitZ;
}
function lineClear(x1, z1, x2, z2, r = 0.28) {
  const dx = x2 - x1, dz = z2 - z1, d = Math.hypot(dx, dz);
  if (d < 0.001) return true;
  const steps = Math.ceil(d / 0.28);
  for (let i = 1; i < steps; i++) { const t = i / steps; if (collides(x1 + dx * t, z1 + dz * t, r)) return false; }
  return true;
}

// ============================================================
// ENEMIES — the "Wardens" of Blackwood
// ============================================================
const gownTex = T.makeGownTexture(31);
const faceTex = T.makeFaceTexture(41);
const EG = {
  torso: new THREE.CylinderGeometry(0.21, 0.33, 0.96, 10, 1, true),
  strapA: new THREE.CylinderGeometry(0.248, 0.268, 0.055, 10, 1, true),
  strapB: new THREE.CylinderGeometry(0.225, 0.242, 0.05, 10, 1, true),
  neck: new THREE.CylinderGeometry(0.05, 0.062, 0.14, 7),
  head: new THREE.SphereGeometry(0.155, 12, 10),
  face: new THREE.CircleGeometry(0.135, 18),
  eye: new THREE.SphereGeometry(0.022, 7, 6),
  sleeve: new THREE.CylinderGeometry(0.074, 0.086, 0.28, 8, 1, true),
  arm: new THREE.CylinderGeometry(0.044, 0.055, 0.46, 7),
  hand: new THREE.SphereGeometry(0.058, 8, 6),
  leg: new THREE.CylinderGeometry(0.06, 0.048, 0.64, 7),
  foot: new THREE.BoxGeometry(0.1, 0.07, 0.24),
  shoulder: new THREE.SphereGeometry(0.082, 8, 6),
};
const enemies = [];
const dying = [];
const particleGeo = new THREE.SphereGeometry(1, 6, 5);
const particleMats = {};
function pMat(color) { return particleMats[color] || (particleMats[color] = new THREE.MeshStandardMaterial({ color, roughness: 0.7, emissive: color, emissiveIntensity: 0.1 })); }
const particles = [];
function spawnPuff(x, y, z, n, color = 0x4b0d0a) {
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(particleGeo, pMat(color)); const s = 0.012 + Math.random() * 0.026; m.scale.setScalar(s); m.position.set(x, y, z); scene.add(m);
    particles.push({ m, vx: (Math.random() - 0.5) * 2.6, vy: 0.4 + Math.random() * 2.2, vz: (Math.random() - 0.5) * 2.6, life: 0.45 + Math.random() * 0.35, max: 0.8, s });
  }
}
function updateParticles(dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i]; p.life -= dt; if (p.life <= 0) { scene.remove(p.m); particles.splice(i, 1); continue; }
    p.vy -= 7 * dt; p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt;
    if (p.m.position.y < 0.03) { p.m.position.y = 0.03; p.vy *= -0.25; p.vx *= 0.6; p.vz *= 0.6; }
    p.m.scale.setScalar(p.s * clamp(p.life / 0.5, 0, 1));
  }
}

function buildEnemyModel(seed) {
  const root = new THREE.Group();
  const rig = new THREE.Group(); root.add(rig);
  const gownMat = new THREE.MeshStandardMaterial({ map: gownTex, roughness: 0.95, metalness: 0, side: THREE.DoubleSide, emissive: 0x000000 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xb8b29f, roughness: 0.86, emissive: 0x000000 });
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.88, emissive: 0x000000 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x181a12, emissive: 0xd8eab6, emissiveIntensity: 1.0, roughness: 0.4 });
  const leather = world.M.leatherStrap;
  const torso = new THREE.Mesh(EG.torso, gownMat); torso.position.y = 1.1; rig.add(torso);
  const sa = new THREE.Mesh(EG.strapA, leather); sa.position.y = 0.95; rig.add(sa);
  const sb = new THREE.Mesh(EG.strapB, leather); sb.position.y = 1.27; rig.add(sb);
  // strap buckles
  for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.06, 0.025), world.M.brass); b.position.set(sx * 0.12, 0.95, 0.245); rig.add(b); }
  const neck = new THREE.Mesh(EG.neck, skinMat); neck.position.y = 1.61; rig.add(neck);
  const headGroup = new THREE.Group(); headGroup.position.set(0, 1.72, 0.01); rig.add(headGroup);
  const head = new THREE.Mesh(EG.head, skinMat); head.scale.set(0.95, 1.1, 1.0); headGroup.add(head);
  const face = new THREE.Mesh(EG.face, faceMat); face.position.set(0, -0.005, 0.148); face.scale.set(0.97, 1.13, 1); headGroup.add(face);
  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(EG.eye, eyeMat); eye.position.set(sx * 0.05, 0.032, 0.15); eye.scale.set(1, 0.8, 0.6); headGroup.add(eye);
    const sh = new THREE.Mesh(EG.shoulder, gownMat); sh.position.set(sx * 0.235, 1.47, 0.01); rig.add(sh);
  }
  const mkArm = (sx) => {
    const g = new THREE.Group(); g.position.set(sx * 0.28, 1.46, 0.02); rig.add(g);
    const sleeve = new THREE.Mesh(EG.sleeve, gownMat); sleeve.position.y = -0.14; g.add(sleeve);
    const arm = new THREE.Mesh(EG.arm, skinMat); arm.position.y = -0.47; g.add(arm);
    const hand = new THREE.Mesh(EG.hand, skinMat); hand.position.y = -0.74; hand.scale.set(1, 1.35, 1); g.add(hand);
    return g;
  };
  const armL = mkArm(-1), armR = mkArm(1);
  armL.rotation.set(-0.58, 0, -0.12); armR.rotation.set(-0.58, 0, 0.12);
  const mkLeg = (sx) => {
    const g = new THREE.Group(); g.position.set(sx * 0.115, 0.64, 0); rig.add(g);
    const leg = new THREE.Mesh(EG.leg, skinMat); leg.position.y = -0.32; g.add(leg);
    const foot = new THREE.Mesh(EG.foot, skinMat); foot.position.set(0, -0.61, 0.07); g.add(foot);
    return g;
  };
  const legL = mkLeg(-1), legR = mkLeg(1);
  const eyeGlow = spriteGlow(0xd9efbd, 0, 1.72, 0.26, 0.8, 0.05, root);
  scene.add(root);
  return { root, rig, legL, legR, armL, armR, headGroup, gownMat, skinMat, faceMat, eyeMat, eyeGlow };
}

function spawnEnemyAt(x, z, opt = {}) {
  const parts = buildEnemyModel(opt.seed || 1);
  const e = {
    x, z, hp: 100, awake: !!opt.awake, speed: opt.speed || 1.32,
    ...parts, facing: opt.facing ?? Math.random() * TAU, anim: Math.random() * 8,
    stagger: 0, hitFlash: 0, atkCd: 0.4 + Math.random() * 0.5, attackAnim: 0, moving: false,
    path: [], pathI: 0, repath: Math.random() * 0.4, cell: '', growlT: 1.5 + Math.random() * 4,
    dead: false, shade: 0.86 + Math.random() * 0.24,
  };
  e.gownMat.color.setRGB(e.shade, e.shade, e.shade * 0.94);
  e.skinMat.color.setRGB(0.72 * e.shade, 0.7 * e.shade, 0.62 * e.shade);
  e.root.position.set(x, 0, z); e.root.rotation.y = e.facing;
  enemies.push(e);
  return e;
}

function wakeEnemy(e) {
  if (e.awake) return;
  e.awake = true; e.growlT = 0.1; e.path = []; e.repath = 0;
  const d = Math.hypot(e.x - player.x, e.z - player.z);
  if (d < 15 && Math.random() < 0.8) audio.growl();
}
function wakeAllEnemies() { for (const e of enemies) { if (!e.awake) { e.awake = true; e.growlT = 0.1 + Math.random() * 2; e.path = []; e.repath = Math.random() * 0.3; } } }
function wakeNear(x, z, r) { for (const e of enemies) { if (!e.awake && Math.hypot(e.x - x, e.z - z) < r) wakeEnemy(e); } }

// ---------- navigation grid + A* ----------
const NAV = { CELL: 0.7, W: 63, H: 52, walk: null };
function buildNav() {
  const { CELL, W, H } = NAV; const w = new Uint8Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = -22 + (i + 0.5) * CELL, z = -18 + (j + 0.5) * CELL;
    w[j * W + i] = !collides(x, z, 0.295) ? 1 : 0;
  }
  NAV.walk = w;
}
const navFree = (i, j) => i >= 0 && j >= 0 && i < NAV.W && j < NAV.H && NAV.walk[j * NAV.W + i] === 1;
function navCell(x, z) { return [clamp(Math.floor((x + 22) / NAV.CELL), 0, NAV.W - 1), clamp(Math.floor((z + 18) / NAV.CELL), 0, NAV.H - 1)]; }
function navCenter(i, j) { return { x: -22 + (i + 0.5) * NAV.CELL, z: -18 + (j + 0.5) * NAV.CELL }; }
function nearestNavCell(i, j) {
  if (navFree(i, j)) return [i, j];
  for (let r = 1; r <= 8; r++) {
    let best = null, bd = 1e9;
    for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
      if (Math.max(Math.abs(di), Math.abs(dj)) !== r || !navFree(i + di, j + dj)) continue;
      const d = di * di + dj * dj; if (d < bd) { bd = d; best = [i + di, j + dj]; }
    }
    if (best) return best;
  }
  return null;
}
function findPath(sx, sz, tx, tz) {
  const { W, H } = NAV;
  const s0 = navCell(sx, sz), g0 = navCell(tx, tz);
  const s = nearestNavCell(s0[0], s0[1]), g = nearestNavCell(g0[0], g0[1]);
  if (!s || !g) return [];
  const si = s[1] * W + s[0], gi = g[1] * W + g[0];
  const N = W * H, gScore = new Float32Array(N).fill(Infinity), fScore = new Float32Array(N).fill(Infinity), came = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
  const heap = [];
  const push = (idx, f) => { let i = heap.length; heap.push(idx); fScore[idx] = f; while (i > 0) { const p = (i - 1) >> 1; if (fScore[heap[p]] <= fScore[heap[i]]) break; const t = heap[p]; heap[p] = heap[i]; heap[i] = t; i = p; } };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) { heap[0] = last; let i = 0; for (;;) { let l = i * 2 + 1, r = l + 1, m = i; if (l < heap.length && fScore[heap[l]] < fScore[heap[m]]) m = l; if (r < heap.length && fScore[heap[r]] < fScore[heap[m]]) m = r; if (m === i) break; const t = heap[m]; heap[m] = heap[i]; heap[i] = t; i = m; } }
    return top;
  };
  const oct = (a, b) => { const dx = Math.abs(a % W - b % W), dz = Math.abs(((a / W) | 0) - ((b / W) | 0)); return Math.max(dx, dz) + 0.41421356 * Math.min(dx, dz); };
  gScore[si] = 0; push(si, oct(si, gi));
  const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142]];
  let found = false, iter = 0;
  while (heap.length && iter++ < 5000) {
    const cur = pop(); if (closed[cur]) continue; closed[cur] = 1; if (cur === gi) { found = true; break; }
    const ci = cur % W, cj = (cur / W) | 0;
    for (const [di, dj, cost] of dirs) {
      const ni = ci + di, nj = cj + dj; if (!navFree(ni, nj)) continue;
      if (di && dj && (!navFree(ci + di, cj) || !navFree(ci, cj + dj))) continue;
      const niIdx = nj * W + ni; if (closed[niIdx]) continue;
      const ng = gScore[cur] + cost;
      if (ng < gScore[niIdx]) { gScore[niIdx] = ng; came[niIdx] = cur; push(niIdx, ng + oct(niIdx, gi)); }
    }
  }
  if (!found) return [];
  const pts = []; let cur = gi, guard = 0;
  while (cur !== -1 && guard++ < 4000) { pts.push(navCenter(cur % W, (cur / W) | 0)); if (cur === si) break; cur = came[cur]; }
  pts.reverse();
  // string-pull smoothing
  const out = []; let cx = sx, cz = sz, idx = 0;
  while (idx < pts.length) {
    let far = idx;
    for (let k = pts.length - 1; k > idx; k--) { if (lineClear(cx, cz, pts[k].x, pts[k].z, 0.3)) { far = k; break; } }
    out.push(pts[far]); cx = pts[far].x; cz = pts[far].z; idx = far + 1;
  }
  return out;
}

function moveEnemy(e, dx, dz) {
  let hit = false;
  if (dx !== 0) { if (!collides(e.x + dx, e.z, 0.28)) e.x += dx; else hit = true; }
  if (dz !== 0) { if (!collides(e.x, e.z + dz, 0.28)) e.z += dz; else hit = true; }
  return hit;
}

function updateEnemies(dt) {
  const px = player.x, pz = player.z;
  for (let ei = 0; ei < enemies.length; ei++) {
    const e = enemies[ei];
    const dx = px - e.x, dz = pz - e.z, dist = Math.hypot(dx, dz);
    e.anim += dt * (e.awake ? 1 : 0.38);
    e.stagger = Math.max(0, e.stagger - dt); e.hitFlash = Math.max(0, e.hitFlash - dt);
    e.attackAnim = Math.max(0, e.attackAnim - dt * 3.6); e.atkCd = Math.max(0, e.atkCd - dt);
    e.moving = false;
    if (!e.awake) {
      if (dist < 7.6 && lineClear(e.x, e.z, px, pz, 0.2)) wakeEnemy(e);
      else { poseEnemy(e, dt, dist); continue; }
    }
    e.growlT -= dt;
    if (e.growlT <= 0) { e.growlT = 5 + Math.random() * 7; if (dist < 15 && Math.random() < 0.72) audio.growl(); }
    const direct = dist < 20 && lineClear(e.x, e.z, px, pz, 0.26);
    let mvx = 0, mvz = 0;
    if (e.stagger > 0 || e.attackAnim > 0.72) {
      // reeling / mid-swing
    } else if (dist < 1.34) {
      if (e.atkCd <= 0) {
        e.atkCd = 1.2 + Math.random() * 0.22; e.attackAnim = 1; audio.whiff();
        damagePlayer(14 + (state.extracting ? 1 : 0), e);
      }
    } else {
      if (direct) { mvx = dx / dist; mvz = dz / dist; e.path.length = 0; }
      else {
        e.repath -= dt;
        const tcell = Math.floor((px + 22) / NAV.CELL) + ',' + Math.floor((pz + 18) / NAV.CELL);
        if (e.repath <= 0 || !e.path.length || e.cell !== tcell) {
          e.path = findPath(e.x, e.z, px, pz); e.pathI = 0; e.repath = 0.45 + Math.random() * 0.35; e.cell = tcell;
        }
        while (e.pathI < e.path.length) { const p = e.path[e.pathI]; if (Math.hypot(p.x - e.x, p.z - e.z) < 0.3) e.pathI++; else break; }
        if (e.pathI < e.path.length) { const p = e.path[e.pathI]; const ddx = p.x - e.x, ddz = p.z - e.z, dd = Math.hypot(ddx, ddz) || 1; mvx = ddx / dd; mvz = ddz / dd; }
      }
      const sp = e.speed * (state.extracting ? 1.07 : 1) * (e.hp < 50 ? 0.9 : 1);
      const wasHit = moveEnemy(e, mvx * sp * dt, mvz * sp * dt);
      if (wasHit) e.repath = 0;
      e.moving = Math.abs(mvx) + Math.abs(mvz) > 0.1;
      // soft separation from other enemies
      for (let k = 0; k < enemies.length; k++) {
        if (k === ei) continue; const o = enemies[k]; const ox = e.x - o.x, oz = e.z - o.z, od = Math.hypot(ox, oz);
        if (od > 0.001 && od < 0.62) { const push = (0.62 - od) * 0.5; const nx = e.x + (ox / od) * push, nz = e.z + (oz / od) * push; if (!collides(nx, nz, 0.28)) { e.x = nx; e.z = nz; } }
      }
    }
    // face target (or direction of travel while pathing)
    let fx = dx, fz = dz;
    if (!direct && e.attackAnim <= 0 && (mvx || mvz) && dist > 2.4) { fx = mvx; fz = mvz; }
    const want = Math.atan2(fx, fz);
    let diff = ((want - e.facing + Math.PI * 3) % TAU) - Math.PI;
    e.facing += diff * Math.min(1, dt * (6.5 + 5 * e.attackAnim));
    poseEnemy(e, dt, dist);
  }
}

function poseEnemy(e, dt, dist) {
  e.root.position.set(e.x, e.moving && e.awake ? Math.abs(Math.sin(e.anim * 5.4)) * 0.045 : 0, e.z);
  e.root.rotation.y = e.facing;
  const st = e.stagger > 0 ? Math.sin(e.stagger * 48) * Math.min(1, e.stagger * 6) * 0.075 : 0;
  e.rig.rotation.z = st;
  e.rig.rotation.x = 0.055 + (e.attackAnim > 0 ? 0.16 * Math.sin(e.attackAnim * Math.PI) : 0);
  e.rig.position.z = e.attackAnim > 0 ? 0.16 * Math.sin(e.attackAnim * Math.PI) : 0;
  e.rig.position.x = e.stagger > 0 ? Math.cos(e.stagger * 48) * 0.05 : 0;
  const sw = Math.sin(e.anim * 5.4);
  const stride = e.awake && e.moving ? 1 : 0;
  e.legL.rotation.x = sw * 0.52 * stride; e.legR.rotation.x = -sw * 0.52 * stride;
  const baseArm = e.awake ? -1.02 : -0.56;
  const idle = Math.sin(e.anim * 1.35) * 0.07;
  const atk = e.attackAnim > 0 ? -0.58 * Math.sin(e.attackAnim * Math.PI) : 0;
  e.armL.rotation.x = baseArm + (e.moving ? -sw * 0.12 : idle) + atk;
  e.armR.rotation.x = baseArm + (e.moving ? sw * 0.12 : -idle) + atk;
  e.armL.rotation.z = -0.12 + (e.awake ? 0 : -idle * 0.4);
  e.armR.rotation.z = 0.12 + (e.awake ? 0 : idle * 0.4);
  e.headGroup.rotation.z = e.awake ? Math.sin(e.anim * 0.9) * 0.08 + st * 1.5 : 0.2 + Math.sin(e.anim * 0.7) * 0.06;
  e.headGroup.rotation.x = e.awake ? 0.05 * Math.sin(e.anim * 1.2) : 0.18;
  const hf = e.hitFlash > 0 ? e.hitFlash / 0.22 : 0;
  e.gownMat.emissive.setHex(0x86110c); e.gownMat.emissiveIntensity = hf * 1.7;
  e.skinMat.emissive.setHex(0x70140e); e.skinMat.emissiveIntensity = hf * 1.4;
  e.faceMat.emissive.setHex(0x70140e); e.faceMat.emissiveIntensity = hf * 1.2;
  e.eyeMat.emissiveIntensity = e.awake ? 2.1 + 0.35 * Math.sin(e.anim * 6) : 0.35;
  e.eyeGlow.material.opacity = e.awake ? 0.24 + 0.06 * Math.sin(e.anim * 6) : 0.03;
}

function disposeEnemyModel(e) {
  scene.remove(e.root);
  for (const k of ['gownMat', 'skinMat', 'faceMat', 'eyeMat']) if (e[k] && e[k].dispose) e[k].dispose();
  if (e.eyeGlow && e.eyeGlow.material && e.eyeGlow.material.dispose) e.eyeGlow.material.dispose();
}
function clearActors() {
  for (const e of enemies) disposeEnemyModel(e);
  enemies.length = 0;
  for (const d of dying) disposeEnemyModel(d.e);
  dying.length = 0;
  for (const p of particles) scene.remove(p.m);
  particles.length = 0;
}
function killEnemy(e, headshot) {
  const i = enemies.indexOf(e); if (i >= 0) enemies.splice(i, 1);
  if (e.dead) return; e.dead = true;
  state.kills++;
  spawnPuff(e.x, 1.25, e.z, 10, 0x4c0e0b);
  e.eyeGlow.visible = false;
  dying.push({ e, t: 0, side: (Math.random() - 0.5) * 0.5 });
}

function updateDying(dt) {
  for (let i = dying.length - 1; i >= 0; i--) {
    const d = dying[i], e = d.e; d.t += dt;
    const fall = Math.min(1, d.t * 3.4), ease = 1 - Math.pow(1 - fall, 2);
    e.root.rotation.x = -ease * 1.42; e.root.rotation.z = d.side * ease * 0.4;
    e.armL.rotation.x = -0.3 * ease; e.armR.rotation.x = -0.3 * ease;
    e.legL.rotation.x = 0.12 * ease; e.legR.rotation.x = -0.12 * ease;
    e.root.position.y = -Math.max(0, d.t - 1.35) * 1.4;
    if (d.t > 2.15) { disposeEnemyModel(e); dying.splice(i, 1); }
  }
}

function pickSpawnPoint(minDist = 8, maxDist = 999, prefer = null) {
  const cands = prefer || anchors.spawnPoints;
  let best = [], list = [];
  for (const p of cands) {
    if (collides(p.x, p.z, 0.34)) continue;
    const d = Math.hypot(p.x - player.x, p.z - player.z);
    if (d < minDist || d > maxDist) continue;
    if (enemies.some((e) => Math.hypot(e.x - p.x, e.z - p.z) < 1.1)) continue;
    list.push(p);
  }
  if (!list.length) {
    for (const p of anchors.spawnPoints) { if (collides(p.x, p.z, 0.34)) continue; const d = Math.hypot(p.x - player.x, p.z - player.z); if (d >= minDist * 0.55) list.push(p); }
  }
  if (!list.length) list = anchors.spawnPoints.slice();
  return list[(Math.random() * list.length) | 0];
}
function spawnAtFar(minDist = 8, opt = {}) {
  const p = pickSpawnPoint(minDist);
  return spawnEnemyAt(p.x, p.z, { awake: true, ...opt });
}
const FINALE_SPAWNS = [{ x: -20.0, z: 0.0 }, { x: 20.0, z: 0.0 }, { x: -11.5, z: 0.15 }, { x: 11.8, z: -0.2 }];

// ============================================================
// COMBAT / DAMAGE
// ============================================================
const raycaster = new THREE.Raycaster();
const camOrigin = new THREE.Vector3(), camDir = new THREE.Vector3();
let hmT = 0, dryMsgCd = 0;
const hmEl = $('hitmarker');
function showHitmarker(type, kill) {
  hmT = kill ? 0.28 : 0.17;
  hmEl.classList.toggle('head', type === 'head' && !kill);
  hmEl.classList.toggle('kill', !!kill);
}
function raySphere(o, d, cx, cy, cz, r) {
  const ox = cx - o.x, oy = cy - o.y, oz = cz - o.z;
  const t = ox * d.x + oy * d.y + oz * d.z; if (t < 0) return null;
  const d2 = ox * ox + oy * oy + oz * oz - t * t; if (d2 > r * r) return null;
  return t - Math.sqrt(r * r - d2);
}
function shoot() {
  if (state.mode !== 'playing' || state.reloading || !state.introDone || state.fireCd > 0) return;
  if (state.ammo <= 0) {
    audio.dryFire();
    if (state.reserve > 0) { if (dryMsgCd <= 0) say('Revolver empty. Reload!', 1.8, 'FIELD NOTE', true); }
    else { if (dryMsgCd <= 0) say('Out of ammunition. Find an ammo box.', 2, 'FIELD NOTE', true); }
    dryMsgCd = 1.2; updateHUD(); return;
  }
  state.ammo--; state.shots++; state.fireCd = 0.2;
  audio.shot();
  view.recoil = 1; view.recoilVel = 0; view.flashT = 0.06; view.shake = Math.min(1, view.shake + 0.38); view.kickPitch = 0.024;
  gunParts.flash.rotation.z = Math.random() * TAU; gunParts.flash.scale.setScalar(0.8 + Math.random() * 0.45);
  if (IS_TOUCH && navigator.vibrate) navigator.vibrate(18);

  camera.getWorldPosition(camOrigin); camera.getWorldDirection(camDir);
  raycaster.set(camOrigin, camDir); raycaster.far = 65;
  const wh = raycaster.intersectObjects(world.shootBlockers, false);
  const wallT = wh.length ? wh[0].distance : 65;
  let best = null;
  for (const e of enemies) {
    const hb = e.moving ? Math.abs(Math.sin(e.anim * 5.4)) * 0.03 : 0;
    const th = raySphere(camOrigin, camDir, e.x, 1.73 + hb, e.z, 0.265);
    const tb = raySphere(camOrigin, camDir, e.x, 1.14 + hb, e.z, 0.45);
    const tl = raySphere(camOrigin, camDir, e.x, 0.62, e.z, 0.36);
    let tt = Infinity, part = null;
    if (th !== null && th < tt) { tt = th; part = 'head'; }
    if (tb !== null && tb < tt) { tt = tb; part = 'body'; }
    if (tl !== null && tl < tt) { tt = tl; part = 'legs'; }
    if (part && tt < wallT + 0.12 && (!best || tt < best.t)) best = { e, t: tt, part };
  }
  if (best) {
    const e = best.e, isHead = best.part === 'head';
    if (!e.awake) wakeEnemy(e);
    state.hits++;
    e.hp -= isHead ? 135 : (best.part === 'legs' ? 46 : 58);
    e.hitFlash = 0.22; e.stagger = isHead ? 0.5 : 0.27; e.growlT = 1.2;
    audio.hit(isHead);
    spawnPuff(camOrigin.x + camDir.x * best.t, camOrigin.y + camDir.y * best.t, camOrigin.z + camDir.z * best.t, isHead ? 9 : 5, isHead ? 0x6c1610 : 0x47100c);
    showHitmarker(isHead ? 'head' : 'body', e.hp <= 0);
    if (e.hp <= 0) killEnemy(e, isHead);
  }
  wakeNear(player.x, player.z, 18);
  updateHUD();
}
function startReload() {
  if (state.mode !== 'playing' || state.reloading || state.reserve <= 0 || state.ammo >= MAX_AMMO) return;
  state.reloading = true; state.reloadT = RELOAD_TIME; audio.reload(); updateHUD();
}
function finishReload() {
  const need = MAX_AMMO - state.ammo, take = Math.min(need, state.reserve);
  state.ammo += take; state.reserve -= take; state.reloading = false; state.reloadT = 0; updateHUD();
}
function toggleFlash() {
  if (state.mode !== 'playing') return;
  state.flashOn = !state.flashOn; flashlight.visible = state.flashOn;
  document.body.classList.toggle('flashlight-off', !state.flashOn);
  $('btnLight').classList.toggle('off', !state.flashOn);
  audio.tone({ freq: state.flashOn ? 880 : 520, dur: 0.045, type: 'square', gain: 0.045 });
}
function damagePlayer(amount, src) {
  if (state.mode !== 'playing' || state.god) return;
  state.health = Math.max(0, state.health - amount);
  state.damageFlash = 1; view.shake = Math.min(1, view.shake + 0.85);
  audio.hurt();
  if (IS_TOUCH && navigator.vibrate) navigator.vibrate([30, 25, 40]);
  spawnPuff(player.x - Math.sin(player.yaw) * 0.85, 1.15, player.z - Math.cos(player.yaw) * 0.85, 4, 0x5d100c);
  if (state.health <= 0) die();
  updateHUD();
}

// ============================================================
// SUBTITLES / DISPATCH
// ============================================================
let subActive = null, subT = 0;
const subQueue = [];
function showSub(entry) {
  const el = $('subtitle');
  $('subtitleSpeaker').textContent = entry.speaker;
  $('subtitleText').textContent = entry.text;
  el.classList.remove('evidence', 'radio');
  const sp = entry.speaker.toUpperCase();
  if (sp.includes('EVIDENCE')) el.classList.add('evidence');
  else if (sp.includes('RADIO')) el.classList.add('radio');
  el.classList.add('show');
}
function say(text, dur = 3.8, speaker = 'DISPATCH', force = false) {
  const entry = { text, dur, speaker };
  if (force) {
    subActive = entry; subT = dur; subQueue.length = 0; showSub(entry); return;
  }
  if (!subActive) { subActive = entry; subT = dur; showSub(entry); }
  else {
    if (subQueue.length >= 2) subQueue.shift();
    subQueue.push(entry);
  }
}
function updateSub(dt) {
  if (!subActive) return;
  subT -= dt;
  if (subT > 0) return;
  if (subQueue.length) { subActive = subQueue.shift(); subT = subActive.dur; showSub(subActive); }
  else { subActive = null; $('subtitle').classList.remove('show'); }
}
function clearSubs() {
  subActive = null; subT = 0; subQueue.length = 0;
  $('subtitle').classList.remove('show', 'evidence', 'radio');
}
function fmtTime(s) {
  s = Math.max(0, Math.floor(s));
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}
const capFirst = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
const levelNo = (i = levelIndex) => String(i + 1).padStart(2, '0');
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const holdLabel = () => (currentLevel.holdName || 'position');
const holdUpper = () => holdLabel().toUpperCase();
const radioUpper = () => (currentLevel.radioLabel || 'radio').toUpperCase();

// ============================================================
// CAMPAIGN MENU / LOCATION LOADING
// ============================================================
const MENU_TITLES = {
  asylum: 'ASYLUM', cathedral: "ST. ALDRIC'S", hotel: 'EXCELSIOR', motel: 'ROUTE 9',
  lighthouse: 'HARROW POINT', camp: 'CAMP WREN', polaris: 'POLARIS 7',
  theatre: 'ORPHEUS', mill: 'BLACKPINE', mine: 'HOLLOW CREEK', ship: 'MERIDIAN',
};
function applyMenuUI() {
  const lv = currentLevel;
  const isAsylum = lv.id === 'asylum';
  $('menuKicker').textContent = lv.kicker || '';
  $('menuTitle').innerHTML = 'BLACKWOOD<span>' + escapeHtml(lv.menuTitleSpan || MENU_TITLES[lv.id] || lv.short) + '</span>';
  $('menuRule').textContent = isAsylum ? 'LOCKDOWN' : 'NIGHT ' + levelNo() + ' · ' + lv.itemTag;
  $('menuTagline').innerHTML = lv.tagline || ('Four ' + escapeHtml(lv.itemPlural) + ' missing.<br>One officer inside.');
  $('menuBlurb').innerHTML = lv.briefingHtml || (
    '<p>' + escapeHtml(lv.blurb) + '</p>' +
    '<p>You are <strong>Officer J. Cole, Badge 4471</strong>. Recover the <strong>four missing ' +
    escapeHtml(lv.itemPlural) + '</strong>, then reach the ' + escapeHtml(lv.radioLabel) + ' and call for extraction.</p>'
  );
  const objectives = lv.objectives || [
    'Search every room',
    'Recover four ' + escapeHtml(lv.itemPlural),
    'Radio for backup &amp; survive',
  ];
  $('menuObjectives').innerHTML = objectives.map((text, i) =>
    '<div><b>' + String(i + 1).padStart(2, '0') + '</b><span>' + text + '</span></div>'
  ).join('');
  $('briefingTime').textContent = isAsylum ? 'CASE 0447 · 23:47' : 'CASE 0447 · NIGHT ' + levelNo();
  $('btnStartSub').textContent = 'ENTER ' + lv.short;
}
function applyLevelUI() {
  const lv = currentLevel;
  $('officerMeta').textContent = 'B.C.P.D. · Badge 4471 · ' + (lv.hudLocation || lv.short);
  $('mapTitle').textContent = lv.mapLabel || lv.name;
  $('extractLabel').textContent = 'Extraction inbound — hold the ' + holdLabel();
}
function updateMenuProgress() {
  const el = $('menuProgress');
  if (el) el.textContent = cleared.size + ' / ' + LEVELS.length + ' CLEARED';
}
function renderLocationStrip() {
  const strip = $('locationStrip');
  if (!strip) return;
  strip.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const b = document.createElement('button');
    const selected = i === levelIndex;
    b.type = 'button';
    b.className = 'loc-card' + (selected ? ' selected' : '');
    b.dataset.index = String(i);
    b.setAttribute('role', 'option');
    b.setAttribute('aria-selected', selected ? 'true' : 'false');
    b.title = lv.name;
    b.innerHTML =
      '<span class="loc-top"><span class="loc-num">' + String(i + 1).padStart(2, '0') + '</span>' +
      (cleared.has(lv.id) ? '<span class="loc-check">CLEAR</span>' : '') + '</span>' +
      '<span class="loc-name">' + escapeHtml(lv.short) + '</span>' +
      '<span class="loc-tag">' + escapeHtml(lv.itemTag) + '</span>';
    strip.appendChild(b);
  });
  const card = strip.children[levelIndex];
  if (card && strip.clientWidth > 0) {
    const left = card.offsetLeft, right = left + card.offsetWidth;
    if (left < strip.scrollLeft) strip.scrollLeft = Math.max(0, left - 4);
    else if (right > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = right - strip.clientWidth + 4;
  }
}
function disposeWorld(w) {
  if (!w) return;
  clearActors();
  clearPickups();
  scene.remove(w.root);
  if (w.hemi) scene.remove(w.hemi);
  disposeObject(w.root);
}
function loadLevel(index, opts = {}) {
  const idx = clamp(index | 0, 0, LEVELS.length - 1);
  const changed = !world || idx !== levelIndex;
  levelIndex = idx;
  currentLevel = LEVELS[levelIndex];
  if (changed) {
    if (world) disposeWorld(world);
    world = null; anchors = null;
    if (currentLevel.id === 'asylum') {
      world = buildWorld(scene);
      scene.background = new THREE.Color(0x030506);
      scene.fog = new THREE.FogExp2(0x060b0d, 0.026);
    } else {
      world = buildPlace(scene, currentLevel);
    }
    anchors = world.anchors;
    buildNav();
    buildPickups();
    buildMapBase();
  }
  applyMenuUI();
  applyLevelUI();
  renderLocationStrip();
  updateMenuProgress();
  if (opts.reset !== false) resetGame();
}
function selectLevel(index) {
  if (state.mode !== 'menu') return;
  if (index === levelIndex && world) return;
  loadLevel(index);
}
function returnToMenu() {
  document.body.classList.remove('extracting');
  if (document.pointerLockElement) document.exitPointerLock();
  hidePrompt(); clearKeys(); clearSubs();
  audio.setDucked(false);
  setMode('menu');
  resetGame();
  applyMenuUI(); applyLevelUI(); renderLocationStrip(); updateMenuProgress();
  updateHUD(); updateCompass(); drawMinimap(0);
}
function startLevel(index) {
  loadLevel(index, { reset: false });
  startGame();
}

// ============================================================
// HUD / COMPASS / MINIMAP
// ============================================================
function updateHUD() {
  const hp = Math.round(state.health), st = Math.round(state.stamina);
  $('healthValue').textContent = hp;
  $('healthFill').style.width = clamp(hp, 0, 100) + '%';
  $('staminaValue').textContent = st;
  $('staminaFill').style.width = clamp(st, 0, 100) + '%';
  $('ammoCur').textContent = state.ammo;
  $('ammoRes').textContent = state.reserve;
  const ch = $('chambers').children;
  for (let i = 0; i < ch.length; i++) ch[i].classList.toggle('on', i < state.ammo);
  let txt = 'R — RELOAD', cls = 'reload-status';
  if (state.reloading) { txt = 'RELOADING…'; cls += ' loading'; }
  else if (state.ammo <= 0) { txt = state.reserve > 0 ? 'R — RELOAD' : 'OUT OF AMMO'; cls += ' empty'; }
  else if (state.reserve <= 0) { txt = 'NO RESERVE'; }
  if (IS_TOUCH) txt = txt.replace('R — ', '');
  const rs = $('reloadStatus');
  rs.textContent = txt; rs.className = cls;
  const pips = $('pips').children;
  for (let i = 0; i < pips.length; i++) pips[i].classList.toggle('on', i < state.files);
  $('fileCount').textContent = state.files + ' / 4 ' + currentLevel.itemTag;
  let obj;
  if (state.extracting) obj = 'Hold the ' + holdLabel() + ' — extraction inbound';
  else if (state.files >= 4) obj = 'Reach the ' + currentLevel.radioLabel + ' & call for extraction';
  else if (state.files === 0) obj = 'Recover the four missing ' + currentLevel.itemPlural;
  else obj = 'Recover the missing ' + currentLevel.itemPlural + ' — ' + state.files + ' of 4';
  $('objectiveText').textContent = obj;
  const secs = Math.max(0, Math.ceil(state.extractT));
  $('extractTime').textContent = fmtTime(secs);
  $('extractSub').textContent = 'Backup ETA ' + secs + ' second' + (secs === 1 ? '' : 's') + ' · Keep them off you';
  $('lowOverlay').classList.toggle('on', state.mode === 'playing' && state.health <= 38 && state.health > 0);
}

function updateCompass() {
  let tx = anchors.radio.x, tz = anchors.radio.z, label = radioUpper();
  if (state.extracting) label = 'HOLD THE ' + holdUpper();
  else if (state.files < 4) {
    let best = null, bd = 1e9;
    for (const f of anchors.files) {
      const it = fileItems[f.id];
      if (!it || it.collected) continue;
      const d = Math.hypot(f.pos.x - player.x, f.pos.z - player.z);
      if (d < bd) { bd = d; best = f; }
    }
    if (best) { tx = best.pos.x; tz = best.pos.z; label = currentLevel.markerLabel + ' · ' + best.room; }
  }
  const dx = tx - player.x, dz = tz - player.z, dist = Math.hypot(dx, dz);
  const yawT = Math.atan2(-dx, -dz);
  let d = yawT - player.yaw;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  $('compassArrow').style.transform = 'rotate(' + (-d * 180 / Math.PI).toFixed(1) + 'deg)';
  let text;
  if (state.extracting) text = 'HOLD THE ' + holdUpper();
  else if (state.files >= 4 && dist < 2.7) text = 'RADIO IN RANGE · CALL DISPATCH';
  else text = label + ' · ' + Math.round(dist) + 'm';
  $('compassText').textContent = text;
}

let mapBase = null;
const MAP_W = 352, MAP_H = 288;
const mapX = (x) => (x + 22) / 44 * MAP_W;
const mapZ = (z) => (z + 18) / 36 * MAP_H;
function buildMapBase() {
  const c = document.createElement('canvas'); c.width = MAP_W; c.height = MAP_H;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, MAP_W, MAP_H);
  bg.addColorStop(0, '#0a1719'); bg.addColorStop(1, '#060d0f');
  g.fillStyle = bg; g.fillRect(0, 0, MAP_W, MAP_H);
  g.strokeStyle = 'rgba(130,170,160,.06)'; g.lineWidth = 1;
  for (let x = -20; x <= 20; x += 4) { g.beginPath(); g.moveTo(mapX(x), 0); g.lineTo(mapX(x), MAP_H); g.stroke(); }
  for (let z = -16; z <= 16; z += 4) { g.beginPath(); g.moveTo(0, mapZ(z)); g.lineTo(MAP_W, mapZ(z)); g.stroke(); }
  for (const c2 of world.colliders) {
    const x0 = mapX(c2.x0), x1 = mapX(c2.x1), z0 = mapZ(c2.z0), z1 = mapZ(c2.z1);
    const w = Math.max(1.2, x1 - x0), h = Math.max(1.2, z1 - z0);
    const isWall = Math.min(w, h) <= 7.5 && Math.max(w, h) > 10;
    g.fillStyle = isWall ? 'rgba(158,186,172,.62)' : 'rgba(80,108,98,.48)';
    g.fillRect(x0, z0, w, h);
  }
  g.strokeStyle = 'rgba(200,220,205,.25)'; g.lineWidth = 2;
  g.strokeRect(mapX(-22) + 1, mapZ(-18) + 1, mapX(22) - mapX(-22) - 2, mapZ(18) - mapZ(-18) - 2);
  mapBase = c;
}
function drawMinimap(time) {
  const c = $('minimap'); if (!c || !mapBase) return;
  const g = c.getContext('2d');
  g.clearRect(0, 0, MAP_W, MAP_H);
  g.drawImage(mapBase, 0, 0);
  // evidence markers
  for (const f of anchors.files) {
    const it = fileItems[f.id]; if (!it || it.collected) continue;
    const x = mapX(f.pos.x), y = mapZ(f.pos.z), pulse = 0.5 + 0.5 * Math.sin(time * 4 + f.pos.x);
    g.beginPath(); g.arc(x, y, 4 + pulse * 2.4, 0, TAU); g.fillStyle = 'rgba(240,164,58,' + (0.18 + 0.25 * pulse).toFixed(2) + ')'; g.fill();
    g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fillStyle = '#ffc15c'; g.fill();
  }
  // radio
  const rx = mapX(anchors.radio.x), ry = mapZ(anchors.radio.z), ready = state.files >= 4;
  if (ready && !state.extracting) {
    for (let k = 0; k < 2; k++) {
      const q = (time * 0.75 + k * 0.5) % 1;
      g.beginPath(); g.arc(rx, ry, 5 + q * 13, 0, TAU);
      g.strokeStyle = 'rgba(114,229,223,' + ((1 - q) * 0.6).toFixed(2) + ')'; g.lineWidth = 1.5; g.stroke();
    }
  }
  g.beginPath(); g.arc(rx, ry, ready ? 4.6 + Math.sin(time * 5) * 0.8 : 3.2, 0, TAU);
  g.fillStyle = ready ? '#72e5df' : 'rgba(114,229,223,.38)'; g.fill();
  // awake hostiles
  for (const e of enemies) {
    if (!e.awake) continue;
    const d = Math.hypot(e.x - player.x, e.z - player.z); if (d > 20) continue;
    const x = mapX(e.x), y = mapZ(e.z), a = clamp(1.15 - d / 22, 0.35, 1);
    g.beginPath(); g.arc(x, y, 3.3, 0, TAU); g.fillStyle = 'rgba(255,86,72,' + a.toFixed(2) + ')'; g.fill();
    g.beginPath(); g.arc(x, y, 6.4, 0, TAU); g.strokeStyle = 'rgba(255,86,72,' + (a * 0.35).toFixed(2) + ')'; g.lineWidth = 1.5; g.stroke();
  }
  // player + facing cone
  const px = mapX(player.x), py = mapZ(player.z);
  const ang = Math.atan2(-Math.cos(player.yaw), -Math.sin(player.yaw));
  g.save(); g.translate(px, py); g.rotate(ang);
  g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 30, -0.5, 0.5); g.closePath(); g.fillStyle = 'rgba(240,164,58,.13)'; g.fill();
  g.beginPath(); g.moveTo(9, 0); g.lineTo(-6, -5.5); g.lineTo(-3, 0); g.lineTo(-6, 5.5); g.closePath();
  g.fillStyle = '#ffe1a3'; g.fill(); g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 1; g.stroke();
  g.restore();
  if (state.extracting) {
    g.beginPath(); g.arc(rx, ry, 9 + 3 * Math.sin(time * 6), 0, TAU);
    g.strokeStyle = 'rgba(255,90,76,.85)'; g.lineWidth = 2; g.stroke();
  }
}

// ============================================================
// PICKUPS / INTERACTION
// ============================================================
function hidePrompt() {
  state.target = null;
  $('prompt').classList.remove('show', 'locked');
  $('btnUse').classList.remove('ready');
}
function updatePickups(time, dt) {
  for (const a of pickupAnims) {
    let visible;
    if (a.special === 'radio') {
      visible = state.files >= 4 && !state.extracting && !state.extractDone;
      if (radioBeacon) radioBeacon.group.visible = visible;
    } else {
      visible = !(a.it.collected || a.it.taken);
    }
    if (!visible) continue;
    const p = time * 1.6 + a.phase;
    a.gem.position.y = a.yGem + Math.sin(p) * 0.055;
    a.gem.rotation.y += dt * 1.5;
    a.glow.material.opacity = 0.26 + 0.1 * Math.sin(p * 1.3);
    a.beam.material.opacity = (a.special === 'radio' ? 0.085 : 0.07) + 0.032 * Math.sin(p * 0.9);
  }
}
function updateTarget() {
  if (state.mode !== 'playing') { hidePrompt(); return; }
  let best = null, bestScore = 1e9;
  const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
  for (const it of interactables) {
    if (!it.available()) continue;
    const dx = it.pos.x - player.x, dz = it.pos.z - player.z, d = Math.hypot(dx, dz);
    if (d > it.radius) continue;
    const dot = d > 0.001 ? (dx * fx + dz * fz) / d : 1;
    if (d > 1.2 && dot < 0.05) continue;
    const score = d - dot * 0.4;
    if (score < bestScore) { bestScore = score; best = it; }
  }
  state.target = best;
  const pr = $('prompt');
  if (!best) { pr.classList.remove('show', 'locked'); $('btnUse').classList.remove('ready'); return; }
  let locked = false;
  if (best.type === 'radio') locked = state.files < 4 || state.extracting;
  else if (best.type === 'ammo') locked = state.reserve >= MAX_RESERVE;
  else if (best.type === 'medkit') locked = state.health >= 100;
  $('promptKey').textContent = IS_TOUCH ? 'USE' : 'E';
  $('promptText').textContent = best.label();
  pr.classList.add('show'); pr.classList.toggle('locked', locked);
  $('btnUse').classList.toggle('ready', !locked);
}
function collectFile(it) {
  if (it.collected) return;
  it.collected = true; it.group.visible = false;
  state.files++;
  audio.pickup();
  wakeNear(it.pos.x, it.pos.z, 10);
  say(it.title + ' — ' + it.name + '. ' + it.blurb, 4.8, 'EVIDENCE', true);
  const left = 4 - state.files;
  if (left <= 0) {
    wakeNear(player.x, player.z, 16);
    say('All four ' + currentLevel.itemPlural + ' secured. Get to the ' + currentLevel.radioLabel + ' and call for extraction.', 4.2, 'DISPATCH');
  } else {
    say(left + ' ' + currentLevel.itemSingular + (left === 1 ? '' : 's') + ' still missing.', 2.8, 'DISPATCH');
  }
  updateHUD();
}
function takeSupply(it) {
  if (it.taken) return;
  if (it.type === 'ammo') {
    if (state.reserve >= MAX_RESERVE) { audio.dryFire(); say('Ammo pouch is full.', 1.8, 'FIELD NOTE', true); return; }
    state.reserve = Math.min(MAX_RESERVE, state.reserve + 6);
    it.taken = true; it.group.visible = false;
    audio.pickupAmmo();
    say('+6 rounds recovered.', 1.8, 'FIELD NOTE', true);
  } else {
    if (state.health >= 100) { audio.dryFire(); say('Vitals are already stable.', 1.8, 'FIELD NOTE', true); return; }
    state.health = Math.min(100, state.health + 40);
    it.taken = true; it.group.visible = false;
    audio.heal();
    say('Medkit used — vitals stabilised.', 2.2, 'FIELD NOTE', true);
  }
  updateHUD();
}
function interact() {
  if (state.mode !== 'playing') return;
  const it = state.target;
  if (!it || !it.available()) return;
  if (it.type === 'file') collectFile(it);
  else if (it.type === 'ammo' || it.type === 'medkit') takeSupply(it);
  else if (it.type === 'radio') {
    if (state.extracting) { say('Backup is already en route. Hold the ' + holdLabel() + '!', 2.4, 'DISPATCH · RADIO', true); }
    else if (state.files < 4) {
      audio.dryFire();
      say('Dispatch needs all four ' + currentLevel.itemPlural + ' first. ' + (4 - state.files) + ' still missing.', 3.2, 'FIELD NOTE', true);
    } else beginExtraction();
  }
}

// ============================================================
// EXTRACTION / WIN / DEATH
// ============================================================
const WAVE_FRACTIONS = [0, 0.3, 0.57, 0.8];
function spawnFinaleWave(idx) {
  const counts = [2, 1, 2, 2, 2];
  const want = counts[Math.min(idx, counts.length - 1)];
  const pts = currentLevel.id === 'asylum' ? FINALE_SPAWNS.slice() : [];
  for (const p of anchors.spawnPoints) if (Math.hypot(p.x - player.x, p.z - player.z) > 11) pts.push(p);
  for (let i = pts.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    const t = pts[i]; pts[i] = pts[j]; pts[j] = t;
  }
  let spawned = 0;
  for (const p of pts) {
    if (spawned >= want || enemies.length >= 11) break;
    if (collides(p.x, p.z, 0.34)) continue;
    if (Math.hypot(p.x - player.x, p.z - player.z) < 9) continue;
    if (enemies.some((e) => Math.hypot(e.x - p.x, e.z - p.z) < 1.4)) continue;
    spawnEnemyAt(p.x, p.z, { awake: true, speed: 1.24 + Math.random() * 0.2 + idx * 0.025 });
    spawnPuff(p.x, 0.6, p.z, 4, 0x3d0c09);
    wakeNear(p.x, p.z, 6);
    spawned++;
  }
}
const HOLD_WORDS = { 30: 'thirty', 32: 'thirty-two', 34: 'thirty-four' };
function beginExtraction() {
  if (state.extracting || state.files < 4) return;
  const secs = currentLevel.extractionSeconds || 30;
  state.extracting = true; state.extractT = secs; state.extractTotal = secs; state.waveIdx = 1;
  state.warn20 = state.warn10 = state.warn5 = false; state.alarmT = 4.5;
  document.body.classList.add('extracting');
  audio.radio(); wakeAllEnemies(); spawnFinaleWave(0);
  const hold = currentLevel.holdName || 'position';
  const secsWord = HOLD_WORDS[secs] || String(secs);
  say('Copy that, Cole. Backup is rolling — hold the ' + hold + ' for ' + secsWord + ' seconds. Keep them off you.', 5.2, 'DISPATCH · RADIO', true);
  updateHUD();
}
function updateExtraction(dt) {
  if (!state.extracting) return;
  state.extractT -= dt;
  const total = state.extractTotal || 30;
  const elapsed = total - state.extractT;
  while (state.waveIdx < WAVE_FRACTIONS.length && elapsed >= total * WAVE_FRACTIONS[state.waveIdx]) {
    spawnFinaleWave(state.waveIdx);
    state.waveIdx++;
  }
  const rem = state.extractT;
  if (!state.warn20 && rem <= 20) {
    state.warn20 = true; audio.alarm();
    say(currentLevel.id === 'asylum' ? 'Twenty seconds! They are coming through the east corridor.' : 'Twenty seconds! They are closing in from every side.', 2.8, 'DISPATCH · RADIO', true);
  }
  if (!state.warn10 && rem <= 10) { state.warn10 = true; audio.alarm(); say('Ten seconds! Hold that door, Cole!', 2.8, 'DISPATCH · RADIO', true); }
  if (!state.warn5 && rem <= 5) {
    state.warn5 = true; audio.beep(true);
    say(currentLevel.id === 'asylum' ? 'Five seconds — lights on the north gate!' : 'Five seconds — lights at the extraction point!', 2.6, 'DISPATCH · RADIO', true);
  }
  if (rem <= 0) { win(); }
}
function win() {
  if (state.mode !== 'playing') return;
  state.extracting = false; state.extractDone = true;
  document.body.classList.remove('extracting');
  const acc = state.shots > 0 ? state.hits / state.shots : 0;
  let score = state.health * 0.35 + Math.min(30, acc * 45) + Math.max(0, 20 - state.elapsed / 20) + Math.min(15, state.kills * 1.2);
  const rating = score >= 78 ? 'S' : score >= 62 ? 'A' : score >= 45 ? 'B' : score >= 30 ? 'C' : 'D';
  cleared.add(currentLevel.id); saveClearedSet(); renderLocationStrip(); updateMenuProgress();
  const isAsylum = currentLevel.id === 'asylum';
  $('winKicker').textContent = isAsylum ? 'EXTRACTION COMPLETE · CASE 0447' : 'EXTRACTION COMPLETE · NIGHT ' + levelNo();
  $('winTitle').innerHTML = 'BACKUP<br>HAS ARRIVED';
  $('winLead').textContent = currentLevel.outro || ASYLUM_META.outro;
  $('winFileLabel').textContent = capFirst(currentLevel.itemPlural);
  $('winTime').textContent = fmtTime(state.elapsed);
  $('winKills').textContent = state.kills;
  $('winAccuracy').textContent = Math.round(acc * 100) + '%';
  $('winShots').textContent = state.shots;
  $('winHealth').textContent = Math.round(state.health) + '%';
  $('winRating').textContent = rating;
  const next = LEVELS[levelIndex + 1];
  if (next) {
    $('btnNextMain').textContent = 'NEXT LOCATION';
    $('btnNextSub').textContent = 'CONTINUE TO ' + next.short;
  } else {
    $('btnNextMain').textContent = 'ALL NIGHTS CLEARED';
    $('btnNextSub').textContent = 'RETURN TO THE CASE BOARD';
  }
  state.winT = 0;
  hidePrompt(); clearKeys();
  if (document.pointerLockElement) document.exitPointerLock();
  setMode('won');
  audio.win(); audio.setDucked(true);
  $('lowOverlay').classList.remove('on');
  $('damageOverlay').style.opacity = '0';
}
function die() {
  if (state.mode !== 'playing') return;
  state.extracting = false;
  document.body.classList.remove('extracting');
  const isAsylum = currentLevel.id === 'asylum';
  $('deadKicker').textContent = 'OFFICER DOWN · BADGE 4471';
  $('deadTitle').innerHTML = isAsylum ? 'THE WARD<br>KEEPS YOU' : 'THE NIGHT<br>KEEPS YOU';
  $('deadLead').textContent = isAsylum
    ? 'Officer Cole never left Blackwood. Somewhere in the dark, a new file is being written.'
    : 'Officer Cole never left ' + currentLevel.name + '. Somewhere in the dark, the case keeps writing itself.';
  $('deadFilesLabel').textContent = capFirst(currentLevel.itemPlural) + ' found';
  $('btnRetryMain').textContent = 'TRY AGAIN';
  $('btnRetrySub').textContent = 'RE-ENTER ' + currentLevel.short;
  $('deadTime').textContent = fmtTime(state.elapsed);
  $('deadFiles').textContent = state.files + ' / 4';
  $('deadKills').textContent = state.kills;
  state.deadT = 0; gun.visible = false;
  hidePrompt(); clearKeys();
  if (document.pointerLockElement) document.exitPointerLock();
  setMode('dead');
  audio.lose(); audio.setDucked(true);
  $('lowOverlay').classList.remove('on');
  $('damageOverlay').style.opacity = '0';
}

// ============================================================
// ENEMY SPAWNING
// ============================================================
const INITIAL_ENEMIES = [
  { x: 0, z: 0, awake: true, speed: 1.28 },
  { x: -10.8, z: 0, awake: false, speed: 1.3 },
  { x: 4.2, z: -15.8, awake: false, speed: 1.35 },
  { x: 20.6, z: -14, awake: false, speed: 1.38 },
  { x: -20.3, z: 14, awake: false, speed: 1.32 },
  { x: -9.85, z: 15.2, awake: false, speed: 1.36 },
  { x: 9.9, z: 16, awake: false, speed: 1.4 },
  { x: 18.7, z: 14.2, awake: false, speed: 1.34 },
];
function spawnInitialEnemies() {
  if (currentLevel.id === 'asylum') {
    for (const p of INITIAL_ENEMIES) {
      let x = p.x, z = p.z;
      if (collides(x, z, 0.3)) {
        const c = navCell(x, z), nc = nearestNavCell(c[0], c[1]);
        if (nc) { const q = navCenter(nc[0], nc[1]); x = q.x; z = q.z; }
      }
      if (collides(x, z, 0.3)) continue;
      spawnEnemyAt(x, z, { awake: p.awake, speed: p.speed });
    }
    return;
  }
  const baseSpeed = currentLevel.enemySpeed || 1.34;
  const want = currentLevel.enemyCount || 8;
  const pts = anchors.spawnPoints
    .filter((p) => !collides(p.x, p.z, 0.34) && Math.hypot(p.x - player.x, p.z - player.z) > 5.5)
    .map((p) => ({ x: p.x, z: p.z }));
  for (let i = pts.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0; const t = pts[i]; pts[i] = pts[j]; pts[j] = t;
  }
  let spawned = 0;
  for (const p of pts) {
    if (spawned >= want) break;
    if (enemies.some((e) => Math.hypot(e.x - p.x, e.z - p.z) < 1.1)) continue;
    const far = Math.hypot(p.x - player.x, p.z - player.z) > 8.5;
    spawnEnemyAt(p.x, p.z, { awake: spawned === 0 && far, speed: baseSpeed + ((spawned % 5) - 2) * 0.022, seed: spawned + 1 });
    spawned++;
  }
}

// ============================================================
// PLAYER CAMERA + VIEWMODEL + GAME UPDATE
// ============================================================
function lookBy(dx, dy, sens = 0.0022) {
  if (state.mode !== 'playing') return;
  player.yaw -= dx * sens;
  player.pitch = clamp(player.pitch - dy * sens, -1.28, 1.28);
  view.swayX = clamp(view.swayX - dx * sens * 0.07, -0.035, 0.035);
  view.swayY = clamp(view.swayY + dy * sens * 0.07, -0.035, 0.035);
}
function updateCamera(dt, time, inR) {
  const spd = clamp(player.moving, 0, 1.3);
  view.bobT += dt * (player.sprinting ? 11.5 : 8.2) * spd;
  const bobY = Math.sin(view.bobT) * 0.032 * spd;
  const bobX = Math.cos(view.bobT * 0.5) * 0.022 * spd;
  view.shake = Math.max(0, view.shake - dt * 2.7);
  const sh = view.shake * view.shake;
  view.kickPitch = damp(view.kickPitch, 0, 9, dt);
  const sx = (Math.sin(time * 61.3) + Math.sin(time * 37.1)) * 0.5 * sh;
  const sy = (Math.sin(time * 53.7) + Math.sin(time * 29.3)) * 0.5 * sh;
  camera.position.set(player.x + bobX * 0.25 + sx * 0.012, player.eye + bobY + sy * 0.014, player.z);
  camera.rotation.set(
    player.pitch + view.kickPitch + sy * 0.02,
    player.yaw + sx * 0.022,
    -inR * 0.018 + bobX * 0.35 + Math.sin(time * 43.0) * sh * 0.03
  );
  if (state.flashOn) {
    const flick = state.health < 35 ? (Math.random() < 0.06 ? 0.45 : 1) : 1;
    flashlight.intensity = (8.6 + Math.sin(time * 31.0) * 0.35 + Math.sin(time * 7.3) * 0.5) * flick;
  }
}
function updateViewmodel(dt, time) {
  if (state.mode !== 'playing' || !gun.visible) return;
  view.recoilVel += -view.recoil * 170 * dt;
  view.recoilVel *= Math.exp(-13 * dt);
  view.recoil += view.recoilVel * dt;
  if (Math.abs(view.recoil) < 0.0005 && Math.abs(view.recoilVel) < 0.005) { view.recoil = 0; view.recoilVel = 0; }
  view.swayX = damp(view.swayX, 0, 9, dt);
  view.swayY = damp(view.swayY, 0, 9, dt);
  const spd = clamp(player.moving, 0, 1.25);
  const bobX = Math.cos(view.bobT * 0.5) * 0.013 * spd;
  const bobY = Math.sin(view.bobT) * 0.009 * spd;
  let rp = 0, rz = 0, ry = 0, lower = 0, tiltX = 0;
  if (state.reloading) {
    rp = 1 - clamp(state.reloadT / RELOAD_TIME, 0, 1);
    const s = Math.sin(rp * Math.PI);
    lower = s * 0.2; rz = s * 0.72; ry = s * 0.28; tiltX = -s * 0.26;
  }
  const narrow = camera.aspect < 0.8;
  const gunBaseX = view.base.x * clamp(camera.aspect / 1.6, 0.45, 1);
  const gunBaseY = view.base.y + (IS_TOUCH && camera.aspect < 1 ? 0.06 : 0);
  gun.scale.setScalar(narrow ? 0.8 : 1);
  gun.position.set(
    gunBaseX + view.swayX + bobX,
    gunBaseY + view.swayY + bobY - lower - view.recoil * 0.012,
    view.base.z + view.recoil * 0.058
  );
  gun.rotation.set(view.recoil * 0.42 + tiltX, ry, rz + view.swayX * 0.55);
  if (view.flashT > 0) {
    view.flashT -= dt; gunParts.flash.visible = true; gunParts.flash.rotation.z += dt * 30;
  } else gunParts.flash.visible = false;
}

function updateGame(dt, time) {
  state.elapsed += dt;
  if (!state.introDone) { state.introT -= dt; if (state.introT <= 0) state.introDone = true; }
  state.fireCd = Math.max(0, state.fireCd - dt);
  dryMsgCd = Math.max(0, dryMsgCd - dt);
  if (hmT > 0) {
    hmT -= dt;
    hmEl.style.opacity = hmT > 0 ? '1' : '0';
    if (hmT <= 0) hmEl.className = 'hitmarker';
  }
  updateSub(dt);
  if (state.reloading) { state.reloadT -= dt; if (state.reloadT <= 0) finishReload(); }

  // movement input
  const fwdKey = ((keys.has('KeyW') || keys.has('ArrowUp')) ? 1 : 0) - ((keys.has('KeyS') || keys.has('ArrowDown')) ? 1 : 0);
  const strKey = ((keys.has('KeyD') || keys.has('ArrowRight')) ? 1 : 0) - ((keys.has('KeyA') || keys.has('ArrowLeft')) ? 1 : 0);
  let inF = fwdKey - touchInput.y, inR = strKey + touchInput.x;
  const mag = Math.hypot(inF, inR);
  if (mag > 1) { inF /= mag; inR /= mag; }
  const moving = Math.hypot(inF, inR) > 0.05;
  const wantSprint = moving && inF > 0.1 && (keys.has('ShiftLeft') || keys.has('ShiftRight') || touchInput.run);
  if (wantSprint && state.stamina > 0.5) {
    player.sprinting = true;
    state.stamina = Math.max(0, state.stamina - 22 * dt);
    player.staminaDelay = 0.8;
    if (state.stamina <= 0) player.sprinting = false;
  } else {
    player.sprinting = false;
    player.staminaDelay = Math.max(0, player.staminaDelay - dt);
    if (player.staminaDelay <= 0) state.stamina = Math.min(100, state.stamina + 14 * dt);
  }
  const speed = player.sprinting ? 4.7 : 2.75;
  const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
  const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
  const vx = (fx * inF + rx * inR) * speed, vz = (fz * inF + rz * inR) * speed;
  if (moving) {
    moveWithCollision(player, vx * dt, vz * dt, player.radius);
    state.stepT += speed * dt;
    const stride = player.sprinting ? 2.45 : 1.85;
    if (state.stepT >= stride) {
      state.stepT -= stride;
      audio.step(player.sprinting);
      wakeNear(player.x, player.z, player.sprinting ? 7.0 : 2.2);
    }
  }
  player.moving = damp(player.moving, moving ? (player.sprinting ? 1.25 : 1) : 0, 11, dt);

  // touch autofire
  if (touchInput.fire) {
    touchFireNext -= dt;
    if (touchFireNext <= 0) { touchFireNext = 0.44; shoot(); }
  }

  updateExtraction(dt);
  if (state.mode !== 'playing') return;
  updateEnemies(dt);
  if (state.mode !== 'playing') return;
  updateDying(dt);
  updateParticles(dt);

  // heartbeat when badly hurt
  if (state.health <= 40) {
    state.heartbeatT -= dt;
    if (state.heartbeatT <= 0) {
      state.heartbeatT = 0.58 + (state.health / 40) * 0.45;
      audio.heartbeat();
    }
  }
  // ambient one-shots
  state.ambientT -= dt;
  if (state.ambientT <= 0) {
    state.ambientT = 7 + Math.random() * 9;
    const r = Math.random();
    if (r < 0.45) audio.creak(); else if (r < 0.75) audio.clank(); else audio.whisper();
  }
  if (state.extracting) {
    state.alarmT -= dt;
    if (state.alarmT <= 0) { state.alarmT = 5.4; audio.alarm(); }
  }
  // damage vignette
  if (state.damageFlash > 0) {
    state.damageFlash = Math.max(0, state.damageFlash - dt * 2.2);
    $('damageOverlay').style.opacity = (state.damageFlash * 0.95).toFixed(2);
  } else if ($('damageOverlay').style.opacity !== '0') {
    $('damageOverlay').style.opacity = '0';
  }

  updateTarget();
  updatePickups(time, dt);
  state.hudTimer -= dt;
  if (state.hudTimer <= 0) { state.hudTimer = 0.1; updateHUD(); }
  updateCompass();
  state.mapTimer -= dt;
  if (state.mapTimer <= 0) { state.mapTimer = 0.1; drawMinimap(time); }

  updateCamera(dt, time, inR);
  updateViewmodel(dt, time);
}

// ============================================================
// CONTROLS
// ============================================================
const MOVEMENT_CODES = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']);
const joyEl = $('joystick'), joyKnob = $('joystickKnob'), lookZone = $('lookZone');
let joyId = null, lookId = null, lookLastX = 0, lookLastY = 0, touchFireNext = 0, mouseDown = false, lockTimer = 0;

function clearKeys() {
  keys.clear();
  touchInput.x = 0; touchInput.y = 0; touchInput.run = false; touchInput.fire = false;
  joyId = null; lookId = null; mouseDown = false;
  joyEl.classList.remove('active');
  joyKnob.style.transform = 'translate(0px, 0px)';
  for (const id of ['btnRun', 'btnFire', 'btnUse', 'btnLight', 'btnReload']) $(id).classList.remove('active');
}
function setMode(mode) { state.mode = mode; document.body.dataset.mode = mode; }

function markLockUnsupported() {
  if (state.lockUnsupported) return;
  state.lockUnsupported = true;
  if (state.mode === 'playing') say('Mouse capture unavailable — hold and drag to aim.', 3.2, 'FIELD NOTE', true);
}
function requestLock() {
  if (IS_TOUCH || state.lockUnsupported) return;
  try {
    const p = canvas.requestPointerLock();
    if (p && typeof p.catch === 'function') p.catch(() => markLockUnsupported());
  } catch (err) { markLockUnsupported(); return; }
  clearTimeout(lockTimer);
  lockTimer = setTimeout(() => { if (!state.locked && state.mode === 'playing') markLockUnsupported(); }, 700);
}
function startGame() {
  audio.init(); audio.setDucked(false);
  if (!world) loadLevel(levelIndex, { reset: false });
  audio.setDucked(false);
  setMode('playing');
  resetGame();
  requestLock();
  updateHUD();
  clock.getDelta();
  const intro = currentLevel.intro || ASYLUM_META.intro;
  intro.forEach((line, i) => say(line, i === 0 ? 6.2 : 4.4, 'DISPATCH'));
}
function pauseGame() {
  if (state.mode !== 'playing') return;
  setMode('paused');
  hidePrompt(); clearKeys();
  if (document.pointerLockElement) document.exitPointerLock();
  audio.setDucked(true);
}
function resumeGame() {
  if (state.mode !== 'paused') return;
  setMode('playing');
  audio.setDucked(false);
  requestLock();
  clock.getDelta();
}

function bindHold(id, onDown, onUp) {
  const el = $(id);
  el.addEventListener('pointerdown', (e) => {
    if (state.mode !== 'playing') return;
    e.preventDefault(); e.stopPropagation();
    try { el.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
    el.classList.add('active');
    if (onDown) onDown(e);
  });
  const end = () => { el.classList.remove('active'); if (onUp) onUp(); };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('lostpointercapture', end);
}

function updateJoy(e) {
  const r = joyEl.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  let dx = e.clientX - cx, dy = e.clientY - cy;
  const max = Math.max(24, r.width * 0.34);
  const len = Math.hypot(dx, dy);
  if (len > max) { dx *= max / len; dy *= max / len; }
  joyKnob.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px)';
  touchInput.x = dx / max; touchInput.y = dy / max;
}
function resetJoy() {
  joyId = null; joyEl.classList.remove('active');
  joyKnob.style.transform = 'translate(0px, 0px)';
  touchInput.x = 0; touchInput.y = 0;
}

function bindEvents() {
  $('btnStart').addEventListener('click', startGame);
  $('btnResume').addEventListener('click', resumeGame);
  $('btnRestartPause').addEventListener('click', startGame);
  $('btnRetry').addEventListener('click', startGame);
  $('btnAgain').addEventListener('click', startGame);
  $('btnPause').addEventListener('click', (e) => { e.stopPropagation(); pauseGame(); });
  $('locationStrip').addEventListener('click', (e) => {
    const card = e.target instanceof Element ? e.target.closest('.loc-card') : null;
    if (!card) return;
    const idx = Number(card.dataset.index);
    if (Number.isFinite(idx)) selectLevel(idx);
  });
  $('btnNext').addEventListener('click', () => {
    if (levelIndex + 1 < LEVELS.length) startLevel(levelIndex + 1);
    else returnToMenu();
  });
  $('btnDeadMenu').addEventListener('click', returnToMenu);
  $('btnWinMenu').addEventListener('click', returnToMenu);

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 160));
  document.addEventListener('visibilitychange', () => { if (document.hidden && state.mode === 'playing') pauseGame(); });
  window.addEventListener('blur', () => { keys.clear(); mouseDown = false; });

  window.addEventListener('keydown', (e) => {
    const c = e.code;
    if (state.mode === 'playing') {
      if (MOVEMENT_CODES.has(c)) { e.preventDefault(); keys.add(c); return; }
      if (e.repeat) return;
      if (c === 'KeyR') startReload();
      else if (c === 'KeyF' || c === 'KeyL') toggleFlash();
      else if (c === 'KeyE' || c === 'Space') { e.preventDefault(); interact(); }
      else if (c === 'Escape' || c === 'KeyP') { e.preventDefault(); pauseGame(); }
      else if (c === 'KeyM') { audio.setMuted(!audio.muted); say(audio.muted ? 'Audio muted.' : 'Audio on.', 1.4, 'SYSTEM', true); }
    } else if (state.mode === 'paused') {
      if ((c === 'Escape' || c === 'KeyP' || c === 'Enter') && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); resumeGame(); }
    } else if (state.mode === 'menu') {
      if ((c === 'Enter' || c === 'Space') && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); startGame(); }
    } else if (state.mode === 'dead' || state.mode === 'won') {
      if ((c === 'Enter' || c === 'KeyR') && e.target === document.body) { e.preventDefault(); startGame(); }
    }
  });
  window.addEventListener('keyup', (e) => { keys.delete(e.code); });

  // mouse / pointer-lock look + shooting
  document.addEventListener('pointerlockchange', () => {
    state.locked = document.pointerLockElement === canvas;
    if (state.locked) { clearTimeout(lockTimer); }
    else if (state.mode === 'playing' && !state.lockUnsupported) pauseGame();
  });
  document.addEventListener('pointerlockerror', () => { state.locked = false; markLockUnsupported(); });
  document.addEventListener('mousemove', (e) => {
    if (state.mode !== 'playing') return;
    if (state.locked || (state.lockUnsupported && mouseDown)) {
      lookBy(clamp(e.movementX || 0, -90, 90), clamp(e.movementY || 0, -90, 90), 0.0022);
    }
  });
  canvas.addEventListener('mousedown', (e) => {
    if (IS_TOUCH || e.button !== 0 || state.mode !== 'playing') return;
    mouseDown = true;
    if (state.locked || state.lockUnsupported) shoot();
    else requestLock();
  });
  window.addEventListener('mouseup', () => { mouseDown = false; });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());

  // touch joystick
  joyEl.addEventListener('pointerdown', (e) => {
    if (state.mode !== 'playing') return;
    e.preventDefault();
    joyId = e.pointerId;
    try { joyEl.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
    joyEl.classList.add('active');
    updateJoy(e);
  });
  joyEl.addEventListener('pointermove', (e) => { if (e.pointerId !== joyId) return; e.preventDefault(); updateJoy(e); });
  joyEl.addEventListener('pointerup', (e) => { if (e.pointerId === joyId) { e.preventDefault(); resetJoy(); } });
  joyEl.addEventListener('pointercancel', (e) => { if (e.pointerId === joyId) resetJoy(); });
  joyEl.addEventListener('lostpointercapture', (e) => { if (e.pointerId === joyId) resetJoy(); });

  // touch look zone
  lookZone.addEventListener('pointerdown', (e) => {
    if (state.mode !== 'playing' || lookId !== null) return;
    e.preventDefault();
    lookId = e.pointerId; lookLastX = e.clientX; lookLastY = e.clientY;
    try { lookZone.setPointerCapture(e.pointerId); } catch (_) { /* noop */ }
  });
  lookZone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== lookId) return;
    e.preventDefault();
    const dx = e.clientX - lookLastX, dy = e.clientY - lookLastY;
    lookLastX = e.clientX; lookLastY = e.clientY;
    const k = IS_TOUCH ? 1.9 : 1.0;
    lookBy(dx * k, dy * k, 0.0022);
  });
  const endLook = (e) => { if (e.pointerId === lookId) lookId = null; };
  lookZone.addEventListener('pointerup', endLook);
  lookZone.addEventListener('pointercancel', endLook);
  lookZone.addEventListener('lostpointercapture', endLook);

  bindHold('btnFire', () => { touchInput.fire = true; touchFireNext = 0.46; shoot(); }, () => { touchInput.fire = false; });
  bindHold('btnReload', () => startReload());
  bindHold('btnLight', () => toggleFlash());
  bindHold('btnUse', () => interact());
  bindHold('btnRun', () => { touchInput.run = true; }, () => { touchInput.run = false; });
}

// ============================================================
// RESET / FRAME LOOP / BOOT
// ============================================================
function resetGame() {
  clearActors();

  for (const it of interactables) {
    if (it.type === 'file') { it.collected = false; it.group.visible = true; }
    else if (it.type === 'ammo' || it.type === 'medkit') { it.taken = false; it.group.visible = true; }
  }
  if (radioBeacon) radioBeacon.group.visible = false;

  const secs = currentLevel.extractionSeconds || 30;
  Object.assign(state, {
    files: 0, health: 100, stamina: 100, ammo: MAX_AMMO, reserve: 18, reloading: false, reloadT: 0, flashOn: true,
    extracting: false, extractDone: false, extractT: secs, extractTotal: secs, waveIdx: 0, elapsed: 0, shots: 0, hits: 0, kills: 0, target: null,
    damageFlash: 0, heartbeatT: 0, ambientT: 7, alarmT: 0, warn20: false, warn10: false, warn5: false, deadT: 0, winT: 0,
    hudTimer: 0, mapTimer: 0, stepT: 0, introDone: false, introT: 0.65, fireCd: 0,
  });
  Object.assign(player, { x: -17.2, z: -13.6, yaw: -2.25, pitch: 0, radius: 0.32, eye: 1.68, staminaDelay: 0, moving: 0, sprinting: false });
  if (anchors.playerSpawn) { player.x = anchors.playerSpawn.x; player.z = anchors.playerSpawn.z; player.yaw = anchors.playerSpawn.yaw; }
  Object.assign(view, { recoil: 0, recoilVel: 0, flashT: 0, shake: 0, kickPitch: 0, bobT: 0, swayX: 0, swayY: 0, roll: 0 });

  flashlight.visible = true; flashlight.intensity = 9;
  document.body.classList.remove('flashlight-off', 'extracting');
  $('btnLight').classList.remove('off');
  $('damageOverlay').style.opacity = '0';
  $('lowOverlay').classList.remove('on');
  gun.visible = true; gun.position.set(view.base.x, view.base.y, view.base.z); gun.rotation.set(0, 0, 0); gun.scale.setScalar(1);
  gunParts.flash.visible = false; gunParts.cyl.position.copy(gunParts.cylHome);
  camera.position.set(player.x, player.eye, player.z); camera.rotation.set(0, player.yaw, 0);
  hmT = 0; dryMsgCd = 0; hmEl.style.opacity = '0'; hmEl.className = 'hitmarker';
  clearSubs(); hidePrompt(); clearKeys();
  if (audio.ctx) audio.setDucked(false);

  spawnInitialEnemies();
  updateHUD(); updateCompass();
  if (mapBase) drawMinimap(0);
}

const clock = new THREE.Clock();

function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;
  if (state.mode === 'playing') {
    updateGame(dt, time);
  } else if (state.mode === 'menu' || state.mode === 'loading') {
    const yaw = player.yaw + Math.sin(time * 0.07) * 0.42;
    const pitch = -0.03 + Math.sin(time * 0.11) * 0.035;
    camera.position.set(player.x, player.eye + Math.sin(time * 0.6) * 0.015, player.z);
    camera.rotation.set(pitch, yaw, Math.sin(time * 0.09) * 0.012);
    world.update(time, dt);
    updatePickups(time, dt);
    for (const e of enemies) { e.anim += dt * 0.38; poseEnemy(e, dt, 99); }
    updateParticles(dt);
  } else if (state.mode === 'dead') {
    state.deadT += dt;
    const k = Math.min(1, state.deadT * 1.25), e2 = 1 - Math.pow(1 - k, 2);
    camera.position.y = lerp(player.eye, 0.4, e2);
    camera.rotation.z = lerp(0, 0.62, e2);
    camera.rotation.x = lerp(player.pitch, -0.16, e2);
    world.update(time, dt);
    updateDying(dt);
    updateParticles(dt);
  } else if (state.mode === 'won') {
    state.winT += dt;
    world.update(time, dt * 0.5);
    updatePickups(time, dt);
  }
  renderer.render(scene, camera);
}

function resize() {
  const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 1.4 : 1.6));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function boot() {
  if (params.get('nolock') === '1') state.lockUnsupported = true;
  bindEvents();
  resize();
  loadLevel(0);
  setMode('menu');
  updateHUD(); updateCompass(); drawMinimap(0);
  clock.start();
  requestAnimationFrame(frame);
  if (params.get('debug') === '1') {
    const dbg = {
      state, player, enemies, interactables, fileItems, camera, renderer, gun, flashlight, LEVELS, cleared,
      startGame, startLevel, selectLevel, loadLevel, returnToMenu, resetGame, interact, shoot, startReload,
      toggleFlash, collectFile, takeSupply, beginExtraction, win, die, collides, findPath, spawnFinaleWave, updateHUD,
    };
    Object.defineProperty(dbg, 'world', { get: () => world });
    Object.defineProperty(dbg, 'anchors', { get: () => anchors });
    Object.defineProperty(dbg, 'levelIndex', { get: () => levelIndex });
    window.__game = dbg;
  }
}
boot();
