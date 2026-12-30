import * as THREE from '../vendor/three.module.min.js';

export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  return c;
}

function texFrom(canvas, { repeat = true, color = true } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = 4;
  return t;
}

function speckle(g, w, h, rnd, count, colors, maxSize = 2.5, alpha = 0.15) {
  for (let i = 0; i < count; i++) {
    g.globalAlpha = alpha * (0.4 + rnd() * 0.8);
    g.fillStyle = colors[(rnd() * colors.length) | 0];
    const s = 0.5 + rnd() * maxSize;
    g.fillRect(rnd() * w, rnd() * h, s, s);
  }
  g.globalAlpha = 1;
}

function blotch(g, x, y, r, color, alpha) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, color.replace('A', alpha.toFixed(3)));
  gr.addColorStop(0.65, color.replace('A', (alpha * 0.55).toFixed(3)));
  gr.addColorStop(1, color.replace('A', '0'));
  g.fillStyle = gr;
  g.fillRect(x - r, y - r, r * 2, r * 2);
}

export function makeWallTexture({
  plaster = '#8f8a72', plasterDark = '#5e5a49', tile = '#3f5a50', tileAlt = '#48665a',
  grout = '#1f2a26', rail = '#2d2a20', wainscot = 0.42, tileSize = 62, seed = 1, padded = false,
} = {}) {
  return texFrom(makeCanvas(512, 512, (g, W, H) => {
    const rnd = rng(seed);
    if (padded) {
      g.fillStyle = '#7f7660'; g.fillRect(0, 0, W, H);
      const cols = 4, rows = 4, pw = W / cols, ph = H / rows;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = c * pw, y = r * ph;
        const gr = g.createRadialGradient(x + pw / 2, y + ph / 2, 8, x + pw / 2, y + ph / 2, pw * 0.72);
        const l = 0.82 + rnd() * 0.25;
        gr.addColorStop(0, `rgb(${(128 * l) | 0},${(119 * l) | 0},${(96 * l) | 0})`);
        gr.addColorStop(0.62, `rgb(${(104 * l) | 0},${(95 * l) | 0},${(74 * l) | 0})`);
        gr.addColorStop(1, 'rgb(42,38,29)');
        g.fillStyle = gr; g.fillRect(x, y, pw, ph);
        g.strokeStyle = 'rgba(20,17,12,.8)'; g.lineWidth = 4; g.strokeRect(x + 1, y + 1, pw - 2, ph - 2);
        g.strokeStyle = 'rgba(205,192,158,.16)'; g.lineWidth = 1; g.strokeRect(x + 6, y + 6, pw - 12, ph - 12);
        for (const [dx, dy] of [[12, 12], [pw - 12, 12], [12, ph - 12], [pw - 12, ph - 12]]) {
          g.fillStyle = 'rgba(18,15,11,.85)'; g.beginPath(); g.arc(x + dx, y + dy, 4.5, 0, 7); g.fill();
          g.fillStyle = 'rgba(190,176,142,.25)'; g.beginPath(); g.arc(x + dx - 1.5, y + dy - 1.5, 2, 0, 7); g.fill();
        }
      }
      for (let i = 0; i < 24; i++) blotch(g, rnd() * W, rnd() * H, 22 + rnd() * 55, 'rgba(48,36,22,A)', 0.22 + rnd() * 0.3);
      for (let i = 0; i < 6; i++) { // rips
        const x = rnd() * W, y = rnd() * H, r = 8 + rnd() * 15;
        g.fillStyle = '#2c251b'; g.beginPath();
        for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; const rr = r * (0.5 + rnd() * 0.7); g.lineTo(x + Math.cos(a) * rr * 1.6, y + Math.sin(a) * rr); }
        g.closePath(); g.fill();
      }
      speckle(g, W, H, rnd, 1200, ['#1c1711', '#b9ac8d', '#3d3224'], 2, 0.22);
      return;
    }
    // upper plaster
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, plasterDark); gr.addColorStop(0.5, plaster); gr.addColorStop(1, plaster);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 50; i++) {
      blotch(g, rnd() * W, rnd() * H * 0.7, 20 + rnd() * 80, i % 3 ? 'rgba(40,34,24,A)' : 'rgba(180,165,125,A)', 0.08 + rnd() * 0.16);
    }
    // water drips
    for (let i = 0; i < 26; i++) {
      const x = rnd() * W, y = rnd() * H * 0.5, len = 40 + rnd() * 210, w = 1 + rnd() * 6;
      const dg = g.createLinearGradient(0, y, 0, y + len);
      dg.addColorStop(0, 'rgba(35,28,18,.34)'); dg.addColorStop(1, 'rgba(35,28,18,0)');
      g.fillStyle = dg; g.fillRect(x, y, w, len);
    }
    // peeling patches
    for (let i = 0; i < 7; i++) {
      const x = rnd() * W, y = 20 + rnd() * (H * wainscot > 0 ? H * (1 - wainscot) * 0.7 : H * 0.6);
      const rx = 12 + rnd() * 42, ry = 8 + rnd() * 24;
      g.save(); g.translate(x, y); g.rotate(rnd() * 3);
      g.fillStyle = rnd() > 0.5 ? '#3f3529' : '#695f4c';
      g.beginPath();
      for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; g.lineTo(Math.cos(a) * rx * (0.6 + rnd() * 0.55), Math.sin(a) * ry * (0.6 + rnd() * 0.55)); }
      g.closePath(); g.fill();
      g.strokeStyle = 'rgba(20,16,11,.45)'; g.lineWidth = 2; g.stroke();
      g.restore();
    }
    // cracks
    for (let i = 0; i < 5; i++) {
      let x = rnd() * W, y = rnd() * H * 0.7, a = Math.PI / 2 + (rnd() - 0.5);
      g.strokeStyle = 'rgba(18,16,12,.5)'; g.lineWidth = 1 + rnd();
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 8; k++) { a += (rnd() - 0.5) * 1.1; x += Math.cos(a) * (10 + rnd() * 14); y += Math.abs(Math.sin(a)) * (10 + rnd() * 12); g.lineTo(x, y); }
      g.stroke();
    }
    speckle(g, W, H, rnd, 1100, ['#1f1b14', '#e2d6b8', '#5c5340'], 2.4, 0.14);
    // tiles / wainscot
    const split = Math.floor(H * (1 - wainscot));
    if (wainscot > 0) {
      g.fillStyle = grout; g.fillRect(0, split, W, H - split);
      for (let y = split; y < H; y += tileSize) for (let x = 0; x < W; x += tileSize) {
        const alt = ((Math.round(x / tileSize) + Math.round((y - split) / tileSize)) % 2) === 0;
        const l = 0.9 + rnd() * 0.2;
        g.fillStyle = alt ? tileAlt : tile;
        g.globalAlpha = Math.min(1, l);
        g.fillRect(x + 2, y + 2, tileSize - 4, Math.min(tileSize - 4, H - y - 2));
        g.globalAlpha = 1;
        // bevel
        g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + 3, y + 3, tileSize - 6, 2);
        g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + 3, y + tileSize - 5, tileSize - 6, 2);
        if (rnd() < 0.16) { blotch(g, x + rnd() * tileSize, y + rnd() * tileSize, 10 + rnd() * 22, 'rgba(22,18,12,A)', 0.25 + rnd() * 0.3); }
      }
      // grime near floor
      const fg = g.createLinearGradient(0, H - 90, 0, H);
      fg.addColorStop(0, 'rgba(18,15,10,0)'); fg.addColorStop(1, 'rgba(18,15,10,.62)');
      g.fillStyle = fg; g.fillRect(0, H - 90, W, 90);
      // rail
      g.fillStyle = rail; g.fillRect(0, split - 8, W, 12);
      g.fillStyle = 'rgba(255,240,200,.12)'; g.fillRect(0, split - 8, W, 2);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, split + 4, W, 3);
    }
    for (let i = 0; i < 12; i++) blotch(g, rnd() * W, Math.max(split, H * 0.72) + rnd() * 80, 16 + rnd() * 42, 'rgba(26,36,24,A)', 0.25 + rnd() * 0.3);
  }));
}

export function makeFloorTexture({ a = '#6a705c', b = '#3d4a41', grout = '#1a1f1b', tiles = 4, seed = 2, planks = false, concrete = false, grime = 0.5 } = {}) {
  return texFrom(makeCanvas(512, 512, (g, W, H) => {
    const rnd = rng(seed);
    if (concrete) {
      g.fillStyle = a; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 70; i++) blotch(g, rnd() * W, rnd() * H, 20 + rnd() * 70, i % 2 ? 'rgba(20,18,14,A)' : 'rgba(190,180,155,A)', 0.08 + grime * 0.2);
      for (let i = 0; i < 6; i++) {
        g.strokeStyle = 'rgba(15,13,10,.4)'; g.lineWidth = 1.5; g.beginPath();
        let x = rnd() * W, y = rnd() * H, a2 = rnd() * 6.28; g.moveTo(x, y);
        for (let k = 0; k < 8; k++) { a2 += (rnd() - 0.5); x += Math.cos(a2) * 24; y += Math.sin(a2) * 24; g.lineTo(x, y); }
        g.stroke();
      }
      speckle(g, W, H, rnd, 1800, ['#16140f', '#cfc3a5', '#6c6657'], 2, 0.2);
      return;
    }
    if (planks) {
      const rows = 8, ph = H / rows;
      for (let r = 0; r < rows; r++) {
        const y = r * ph, off = (r % 2) * 140;
        for (let s = -1; s < 4; s++) {
          const x = off + s * 280, w = 280 - 3;
          const l = 0.78 + rnd() * 0.42;
          g.fillStyle = `rgb(${(78 * l) | 0},${(53 * l) | 0},${(34 * l) | 0})`;
          g.fillRect(x, y, w, ph - 3);
          // grain
          for (let k = 0; k < 10; k++) {
            g.strokeStyle = `rgba(20,12,7,${0.08 + rnd() * 0.16})`; g.lineWidth = 1;
            const yy = y + rnd() * ph; g.beginPath(); g.moveTo(x + 6, yy); g.bezierCurveTo(x + 80, yy + (rnd() - 0.5) * 8, x + 180, yy + (rnd() - 0.5) * 8, x + w - 6, yy + (rnd() - 0.5) * 6); g.stroke();
          }
          g.fillStyle = 'rgba(10,7,4,.45)'; g.fillRect(x + w - 3, y, 4, ph);
          g.fillStyle = 'rgba(12,8,5,.7)'; for (const nx of [x + 10, x + w - 12]) for (const ny of [y + 8, y + ph - 12]) { g.beginPath(); g.arc(nx, ny, 1.6, 0, 7); g.fill(); }
        }
        g.fillStyle = 'rgba(10,7,4,.55)'; g.fillRect(0, y + ph - 3, W, 4);
      }
      for (let i = 0; i < 14; i++) blotch(g, rnd() * W, rnd() * H, 24 + rnd() * 70, 'rgba(18,11,7,A)', 0.2 + grime * 0.35);
      speckle(g, W, H, rnd, 900, ['#120d08', '#a48760'], 2, 0.15);
      return;
    }
    const ts = W / tiles;
    g.fillStyle = grout; g.fillRect(0, 0, W, H);
    for (let r = 0; r < tiles; r++) for (let c = 0; c < tiles; c++) {
      const alt = (r + c) % 2 === 0;
      const l = 0.86 + rnd() * 0.24;
      const col = alt ? a : b;
      g.fillStyle = col; g.globalAlpha = Math.min(1, l);
      g.fillRect(c * ts + 2, r * ts + 2, ts - 4, ts - 4);
      g.globalAlpha = 1;
      g.fillStyle = 'rgba(255,248,225,.05)'; g.fillRect(c * ts + 3, r * ts + 3, ts - 6, 2);
      g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(c * ts + 3, (r + 1) * ts - 5, ts - 6, 2);
      if (rnd() < 0.22) { // cracked tile
        g.strokeStyle = 'rgba(12,12,10,.55)'; g.lineWidth = 1.2; g.beginPath();
        let x = c * ts + rnd() * ts, y = r * ts + 4; g.moveTo(x, y);
        for (let k = 0; k < 4; k++) { x += (rnd() - 0.5) * 24; y += ts / 5; g.lineTo(x, y); }
        g.stroke();
      }
    }
    // grime & scuffs
    for (let i = 0; i < 20; i++) blotch(g, rnd() * W, rnd() * H, 24 + rnd() * 70, i % 3 ? 'rgba(16,15,11,A)' : 'rgba(104,72,36,A)', 0.12 + grime * 0.4);
    for (let i = 0; i < 12; i++) {
      g.strokeStyle = `rgba(10,10,8,${0.1 + rnd() * 0.15})`; g.lineWidth = 1 + rnd() * 2;
      g.beginPath(); const x = rnd() * W, y = rnd() * H; g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 120, y + (rnd() - 0.5) * 60); g.stroke();
    }
    speckle(g, W, H, rnd, 1000, ['#0e0d0a', '#cfc6ab', '#5e5848'], 2, 0.14);
  }));
}

export function makeCeilingTexture(seed = 3, base = '#39423f') {
  return texFrom(makeCanvas(512, 512, (g, W, H) => {
    const rnd = rng(seed);
    g.fillStyle = '#171b1a'; g.fillRect(0, 0, W, H);
    const n = 4, s = W / n;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const l = 0.88 + rnd() * 0.22;
      g.fillStyle = base; g.globalAlpha = l; g.fillRect(c * s + 3, r * s + 3, s - 6, s - 6); g.globalAlpha = 1;
      // acoustic pin holes
      for (let k = 0; k < 70; k++) { g.fillStyle = 'rgba(8,10,9,.35)'; g.fillRect(c * s + 6 + rnd() * (s - 12), r * s + 6 + rnd() * (s - 12), 1.6, 1.6); }
      if (rnd() < 0.45) blotch(g, c * s + rnd() * s, r * s + rnd() * s, 20 + rnd() * 50, 'rgba(70,46,20,A)', 0.35 + rnd() * 0.3);
    }
    for (let i = 0; i < 9; i++) blotch(g, rnd() * W, rnd() * H, 20 + rnd() * 60, 'rgba(12,10,7,A)', 0.35);
  }));
}

function fitText(g, text, maxW, startPx, weight = 700, family = "'Barlow Condensed', sans-serif") {
  let px = startPx;
  do { g.font = `${weight} ${px}px ${family}`; px -= 2; } while (g.measureText(text).width > maxW && px > 12);
}

function weather(g, W, H, rnd, amount = 0.5) {
  for (let i = 0; i < 14; i++) blotch(g, rnd() * W, rnd() * H, 18 + rnd() * 70, i % 2 ? 'rgba(48,34,18,A)' : 'rgba(12,10,7,A)', 0.12 + rnd() * amount);
  speckle(g, W, H, rnd, 600, ['#2a2115', '#e6dcc0', '#6d5a3d'], 2, 0.18);
  // dog-eared grime edges
  const eg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
  eg.addColorStop(0, 'rgba(0,0,0,0)'); eg.addColorStop(1, 'rgba(10,8,5,.6)');
  g.fillStyle = eg; g.fillRect(0, 0, W, H);
}

export function makeSignTexture(title, sub = '', { seed = 1, bg = '#c9c1a8', fg = '#1d221f', accent = '#7a2a1f' } = {}) {
  return texFrom(makeCanvas(512, 192, (g, W, H) => {
    const rnd = rng(seed);
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(10, 10, W - 20, H - 20);
    g.lineWidth = 2; g.strokeRect(19, 19, W - 38, H - 38);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = fg;
    fitText(g, title, W - 70, 104, 700);
    g.fillText(title, W / 2, sub ? H * 0.42 : H * 0.52);
    if (sub) {
      g.fillStyle = accent; g.fillRect(W * 0.25, H * 0.62, W * 0.5, 2);
      g.fillStyle = fg; g.font = "400 23px 'Special Elite', monospace";
      g.fillText(sub, W / 2, H * 0.75);
    }
    // rusted screw heads
    for (const [x, y] of [[30, 30], [W - 30, 30], [30, H - 30], [W - 30, H - 30]]) {
      g.fillStyle = '#2b241a'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,230,180,.3)'; g.beginPath(); g.arc(x - 2, y - 2, 2, 0, 7); g.fill();
    }
    weather(g, W, H, rnd, 0.28);
  }), { repeat: false });
}

export function wrapLines(g, text, x, y, maxW, lh, align = 'left') {
  g.textAlign = align;
  const words = text.split(' ');
  let line = '', yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (g.measureText(test).width > maxW && line) { g.fillText(line, x, yy); yy += lh; line = w; }
    else line = test;
  }
  if (line) { g.fillText(line, x, yy); yy += lh; }
  return yy;
}

export function makePosterTexture({ title = 'NOTICE', sub = '', body = [], footer = 'BLACKWOOD STATE ASYLUM', seed = 1, accent = '#7a241b', dark = false } = {}) {
  return texFrom(makeCanvas(384, 512, (g, W, H) => {
    const rnd = rng(seed);
    g.fillStyle = dark ? '#1e211d' : '#cfc6ab'; g.fillRect(0, 0, W, H);
    const ink = dark ? '#d8d0b8' : '#23231d';
    g.strokeStyle = ink; g.lineWidth = 5; g.strokeRect(12, 12, W - 24, H - 24);
    g.fillStyle = accent; g.fillRect(24, 24, W - 48, 8);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = ink;
    fitText(g, title, W - 64, 66, 700);
    g.fillText(title, W / 2, 82);
    if (sub) { g.font = "400 22px 'Special Elite', monospace"; g.fillStyle = accent; g.fillText(sub, W / 2, 126); }
    g.fillStyle = ink; g.globalAlpha = 0.55; g.fillRect(44, 148, W - 88, 2); g.globalAlpha = 1;
    g.textAlign = 'left'; g.font = "400 22px 'Barlow Condensed', sans-serif";
    let y = 180;
    for (const p of body) {
      y = wrapLines(g, p, 40, y, W - 80, 27) + 8;
      if (y > H - 100) break;
    }
    g.strokeStyle = ink; g.globalAlpha = 0.5; g.lineWidth = 1.5; g.beginPath(); g.moveTo(40, H - 76); g.lineTo(W - 40, H - 76); g.stroke(); g.globalAlpha = 1;
    g.textAlign = 'center'; g.font = "400 17px 'Special Elite', monospace"; g.fillStyle = ink;
    g.fillText(footer, W / 2, H - 48);
    // seal
    g.save(); g.translate(W - 68, H - 130); g.rotate(-0.18); g.strokeStyle = accent; g.globalAlpha = 0.55; g.lineWidth = 3;
    g.beginPath(); g.arc(0, 0, 38, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, 30, 0, 7); g.stroke();
    g.font = "700 15px 'Barlow Condensed', sans-serif"; g.fillStyle = accent; g.textAlign = 'center'; g.fillText('B.S.A.', 0, 5); g.restore();
    weather(g, W, H, rnd, 0.35);
  }), { repeat: false });
}

export function makeScrawlTexture(text, { color = '#8c1410', seed = 1, w = 768, h = 448, size = 150, font = "'Special Elite', monospace", align = 'center' } = {}) {
  return texFrom(makeCanvas(w, h, (g, W, H) => {
    const rnd = rng(seed);
    const lines = text.split('\n');
    g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = color;
    const px = Math.min(size, (H * 0.78) / lines.length);
    g.font = `700 ${px}px ${font}`;
    const lh = px * 1.05;
    lines.forEach((line, i) => {
      g.save();
      let fs = px; do { g.font = `700 ${fs}px ${font}`; fs -= 3; } while (g.measureText(line).width > W * 0.9 && fs > 20);
      g.translate(W / 2, H / 2 + (i - (lines.length - 1) / 2) * lh);
      g.rotate((rnd() - 0.5) * 0.045);
      for (let k = 0; k < 2; k++) { g.globalAlpha = k ? 0.45 : 0.9; g.fillText(line, (rnd() - 0.5) * 5, (rnd() - 0.5) * 5); }
      g.restore();
    });
    // drips
    g.globalAlpha = 0.9;
    for (let i = 0; i < 26; i++) {
      const x = W * (0.12 + rnd() * 0.76), y = H * (0.35 + rnd() * 0.35), len = 18 + rnd() * 110, lw = 2 + rnd() * 5;
      const gr = g.createLinearGradient(0, y, 0, y + len);
      gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(70,8,6,0)');
      g.fillStyle = gr; g.fillRect(x, y, lw, len);
      g.beginPath(); g.arc(x + lw / 2, y, lw * 0.8, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
    // splatter dots
    for (let i = 0; i < 45; i++) {
      g.fillStyle = color; g.globalAlpha = 0.25 + rnd() * 0.5;
      g.beginPath(); g.arc(rnd() * W, rnd() * H, 1 + rnd() * 5, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
  }), { repeat: false });
}

export function makeStainedGlassTexture(seed = 5) {
  return texFrom(makeCanvas(512, 768, (g, W, H) => {
    const rnd = rng(seed);
    g.clearRect(0, 0, W, H);
    // gothic pointed arch path
    const path = () => {
      g.beginPath();
      g.moveTo(22, H - 8); g.lineTo(22, 300); g.quadraticCurveTo(30, 130, W / 2, 14);
      g.quadraticCurveTo(W - 30, 130, W - 22, 300); g.lineTo(W - 22, H - 8); g.closePath();
    };
    // stone frame
    g.save(); path(); g.fillStyle = '#171b1b'; g.fill(); g.clip();
    g.fillStyle = '#0a0f12'; g.fillRect(0, 0, W, H);
    const palette = ['#1d3f77', '#23548f', '#6b1a24', '#8f2a27', '#a35b1f', '#b98a2e', '#1d5d59', '#3a2a66', '#d0a441', '#204a7a'];
    const cols = 5, rows = 9, cw = W / cols, ch = H / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      // central cross motif
      const cx = Math.floor(cols / 2);
      let col;
      if ((c === cx && r >= 2 && r <= 6) || (r === 4 && c >= 1 && c <= 3)) col = r % 2 ? '#d6aa45' : '#c9912f';
      else col = palette[(rnd() * palette.length) | 0];
      g.fillStyle = col; g.fillRect(c * cw, r * ch, cw, ch);
      const gr = g.createLinearGradient(c * cw, r * ch, (c + 1) * cw, (r + 1) * ch);
      gr.addColorStop(0, 'rgba(255,240,200,.28)'); gr.addColorStop(0.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.35)');
      g.fillStyle = gr; g.fillRect(c * cw, r * ch, cw, ch);
      g.strokeStyle = '#070a0a'; g.lineWidth = 7; g.strokeRect(c * cw, r * ch, cw, ch);
    }
    // round rose top
    g.strokeStyle = '#070a0a'; g.lineWidth = 10; g.beginPath(); g.arc(W / 2, 150, 78, 0, 7); g.stroke();
    g.fillStyle = '#b8872e'; g.beginPath(); g.arc(W / 2, 150, 66, 0, 7); g.fill();
    for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#7a1b22' : '#1f4b89'; g.beginPath(); g.moveTo(W / 2, 150); g.arc(W / 2, 150, 62, k * Math.PI / 4, (k + 1) * Math.PI / 4); g.closePath(); g.fill(); }
    g.strokeStyle = '#070a0a'; g.lineWidth = 7; for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(W / 2, 150); g.lineTo(W / 2 + Math.cos(k * Math.PI / 4) * 64, 150 + Math.sin(k * Math.PI / 4) * 64); g.stroke(); }
    // leading bars
    g.strokeStyle = '#070a0a'; g.lineWidth = 9; g.beginPath(); g.moveTo(0, H * 0.4); g.lineTo(W, H * 0.4); g.stroke();
    // dirt
    for (let i = 0; i < 10; i++) blotch(g, rnd() * W, rnd() * H, 30 + rnd() * 80, 'rgba(10,10,8,A)', 0.25 + rnd() * 0.3);
    g.restore();
  }), { repeat: false });
}

export function makeWindowTexture(seed = 6) {
  return texFrom(makeCanvas(256, 384, (g, W, H) => {
    const rnd = rng(seed);
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#1b3352'); gr.addColorStop(0.55, '#345a7a'); gr.addColorStop(1, '#0e1a26');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // moon
    const mg = g.createRadialGradient(W * 0.66, H * 0.28, 4, W * 0.66, H * 0.28, 70);
    mg.addColorStop(0, 'rgba(210,226,226,.95)'); mg.addColorStop(0.35, 'rgba(150,185,200,.35)'); mg.addColorStop(1, 'rgba(80,120,150,0)');
    g.fillStyle = mg; g.fillRect(0, 0, W, H);
    g.fillStyle = '#d7e3df'; g.beginPath(); g.arc(W * 0.66, H * 0.28, 22, 0, 7); g.fill();
    // branches
    g.strokeStyle = '#070d12'; g.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      let x = rnd() * W, y = H; g.lineWidth = 4 + rnd() * 5;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 5; k++) { x += (rnd() - 0.5) * 50; y -= 60 + rnd() * 20; g.lineTo(x, y); g.lineWidth *= 0.72; }
      g.stroke();
    }
    // filth
    const fg = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 300);
    fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(5,8,8,.72)'); g.fillStyle = fg; g.fillRect(0, 0, W, H);
    // mullions
    g.strokeStyle = '#0b0f0f'; g.lineWidth = 14; g.strokeRect(4, 4, W - 8, H - 8);
    g.lineWidth = 9; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.moveTo(0, H * 0.42); g.lineTo(W, H * 0.42); g.stroke();
  }), { repeat: false });
}

export function makeClockTexture() {
  return texFrom(makeCanvas(256, 256, (g, W, H) => {
    const rnd = rng(77);
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#2a251d'; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill();
    g.fillStyle = '#c8c2aa'; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.fill();
    g.strokeStyle = '#211f1a'; g.lineWidth = 3;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.beginPath(); g.moveTo(128 + Math.sin(a) * 86, 128 - Math.cos(a) * 86); g.lineTo(128 + Math.sin(a) * 98, 128 - Math.cos(a) * 98); g.stroke(); }
    // hands at 3:07
    g.lineCap = 'round'; g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 56, 128 + 2); g.stroke();
    g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(0.73) * 86, 128 - Math.cos(0.73) * 86); g.stroke();
    g.fillStyle = '#211f1a'; g.beginPath(); g.arc(128, 128, 8, 0, 7); g.fill();
    // crack / grime
    g.strokeStyle = 'rgba(20,18,14,.65)'; g.lineWidth = 2; g.beginPath(); g.moveTo(40, 60); g.lineTo(120, 122); g.lineTo(170, 118); g.lineTo(220, 70); g.stroke();
    for (let i = 0; i < 5; i++) blotch(g, 40 + rnd() * 180, 40 + rnd() * 180, 25 + rnd() * 40, 'rgba(40,30,15,A)', 0.25);
  }), { repeat: false });
}

export function makeTallyTexture(seed = 12) {
  return texFrom(makeCanvas(384, 448, (g, W, H) => {
    const rnd = rng(seed);
    g.clearRect(0, 0, W, H);
    g.strokeStyle = 'rgba(42,30,22,.88)'; g.lineCap = 'round';
    let y = 44;
    while (y < H - 40) {
      const count = 4 + ((rnd() * 5) | 0);
      let x = 28;
      for (let i = 0; i < count; i++) {
        g.lineWidth = 4 + rnd() * 3; g.beginPath();
        g.moveTo(x + (rnd() - 0.5) * 8, y + (rnd() - 0.5) * 6);
        g.lineTo(x + (rnd() - 0.5) * 10, y + 58 + (rnd() - 0.5) * 8); g.stroke(); x += 15 + rnd() * 4;
      }
      g.lineWidth = 4 + rnd() * 3; g.beginPath(); g.moveTo(24, y + 38 + rnd() * 10); g.lineTo(x - 4, y + 20 + rnd() * 10); g.stroke();
      y += 74 + rnd() * 6;
    }
    g.save(); g.translate(W / 2, H - 28); g.fillStyle = 'rgba(82,16,12,.9)'; g.font = "700 46px 'Special Elite', monospace"; g.textAlign = 'center'; g.rotate(-0.03); g.fillText('DAY 4,471', 0, 0); g.restore();
  }), { repeat: false });
}

export function makeBloodTexture(seed = 21) {
  return texFrom(makeCanvas(256, 256, (g, W, H) => {
    const rnd = rng(seed);
    g.clearRect(0, 0, W, H);
    const drawBlob = (x, y, r, alpha) => {
      g.fillStyle = `rgba(48,7,7,${alpha})`; g.beginPath();
      for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, rr = r * (0.55 + rnd() * 0.7); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      g.closePath(); g.fill();
    };
    drawBlob(W * 0.5, H * 0.5, 70, 0.8);
    for (let i = 0; i < 14; i++) drawBlob(W * 0.5 + (rnd() - 0.5) * 190, H * 0.5 + (rnd() - 0.5) * 190, 6 + rnd() * 24, 0.4 + rnd() * 0.4);
  }), { repeat: false });
}

export function makeGlowTexture() {
  return texFrom(makeCanvas(128, 128, (g, W, H) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.22, 'rgba(255,255,255,.65)');
    gr.addColorStop(0.55, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }), { repeat: false });
}

export function makeGownTexture(seed = 31) {
  return texFrom(makeCanvas(256, 256, (g, W, H) => {
    const rnd = rng(seed);
    g.fillStyle = '#9da391'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 22; i++) blotch(g, rnd() * W, rnd() * H, 14 + rnd() * 50, i % 3 ? 'rgba(60,56,38,A)' : 'rgba(70,20,14,A)', 0.2 + rnd() * 0.5);
    for (let i = 0; i < 8; i++) { // blood streaks running down
      const x = rnd() * W, y = rnd() * H * 0.6, len = 30 + rnd() * 100;
      const gr = g.createLinearGradient(0, y, 0, y + len); gr.addColorStop(0, 'rgba(75,14,10,.75)'); gr.addColorStop(1, 'rgba(75,14,10,0)');
      g.fillStyle = gr; g.fillRect(x, y, 2 + rnd() * 7, len);
    }
    // seams and faded stencil
    g.strokeStyle = 'rgba(30,30,24,.3)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 30); g.lineTo(W, 30); g.moveTo(0, 220); g.lineTo(W, 220); g.stroke();
    g.fillStyle = 'rgba(40,44,38,.55)'; g.font = "700 34px 'Special Elite', monospace"; g.textAlign = 'center';
    g.fillText('B.S.A.', 64, 138);
    g.font = "700 28px 'Barlow Condensed', sans-serif"; g.fillText('13', 198, 138);
    speckle(g, W, H, rnd, 500, ['#23261f', '#d2cfbf'], 2, 0.2);
  }));
}

export function makeFaceTexture(seed = 41) {
  return texFrom(makeCanvas(256, 256, (g, W, H) => {
    const rnd = rng(seed);
    g.fillStyle = '#b7b3a2'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++) blotch(g, rnd() * W, rnd() * H, 14 + rnd() * 40, i % 2 ? 'rgba(74,68,52,A)' : 'rgba(96,28,20,A)', 0.2 + rnd() * 0.35);
    // forehead/temple shading, eye stains (eyes are separate meshes on the front)
    for (const x of [88, 168]) blotch(g, x, 110, 36, 'rgba(20,14,10,A)', 0.75);
    // mouth (sewn shut)
    g.strokeStyle = 'rgba(20,12,10,.85)'; g.lineWidth = 5; g.beginPath(); g.moveTo(96, 182); g.quadraticCurveTo(128, 174, 160, 182); g.stroke();
    g.lineWidth = 3; for (let x = 102; x < 160; x += 12) { g.beginPath(); g.moveTo(x, 172); g.lineTo(x + 2, 192); g.stroke(); }
    speckle(g, W, H, rnd, 400, ['#28241c', '#d9d2bd'], 2, 0.18);
  }), { repeat: false });
}
