'use client';
import * as THREE from 'three';
import { script, sans, serif } from './fonts';

export const TW = 512;
export const TH = 1126; // wrapper body aspect 1 : 2.2

const F = {
  script: script.style.fontFamily,
  sans: sans.style.fontFamily,
  serif: serif.style.fontFamily,
};

let fontsPromise;
export function ensureFonts() {
  if (typeof document === 'undefined') return Promise.resolve();
  if (!fontsPromise) {
    fontsPromise = Promise.all([
      document.fonts.load(`700 80px ${F.script}`),
      document.fonts.load(`800 80px ${F.sans}`),
      document.fonts.load(`600 40px ${F.sans}`),
      document.fonts.load(`700 40px ${F.serif}`),
    ]).catch(() => {});
  }
  return fontsPromise;
}

/* ---------- drawing helpers ---------- */
function goldGradient(ctx, y0, y1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#fff3b0');
  g.addColorStop(0.45, '#f2c94c');
  g.addColorStop(0.55, '#d4a12a');
  g.addColorStop(1, '#fbe08a');
  return g;
}

function foil(ctx, v, w = TW, h = TH) {
  const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
  g.addColorStop(0, v.bg[0]);
  g.addColorStop(1, v.bg[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const r = ctx.createRadialGradient(w * 0.35, h * 0.38, 10, w * 0.35, h * 0.38, w * 1.1);
  r.addColorStop(0, 'rgba(255,255,255,0.22)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = r;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  for (let i = 0; i < 7; i++) {
    ctx.globalAlpha = 0.035 + (i % 3) * 0.015;
    ctx.fillStyle = '#ffffff';
    ctx.save();
    ctx.translate(-w * 0.2 + i * w * 0.28, 0);
    ctx.rotate(0.35);
    ctx.fillRect(0, -h * 0.2, 18 + (i % 2) * 30, h * 1.6);
    ctx.restore();
  }
  ctx.restore();
}

function fitText(ctx, text, maxW, size, font) {
  let s = size;
  ctx.font = font(s);
  while (ctx.measureText(text).width > maxW && s > 10) {
    s -= 2;
    ctx.font = font(s);
  }
  return s;
}

function band(ctx, v, y, h) {
  ctx.fillStyle = goldGradient(ctx, y, y + h);
  ctx.fillRect(0, y, TW, h);
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.fillRect(0, y + h - 4, TW, 4);
  ctx.fillStyle = v.bg[1];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  fitText(ctx, v.bandText, TW - 80, 52, (s) => `800 ${s}px ${F.sans}`);
  ctx.fillText(v.bandText, TW / 2, y + h / 2 + 3);
}

function cadbury(ctx, y, size = 96) {
  ctx.save();
  ctx.font = `700 ${size}px ${F.script}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = goldGradient(ctx, y - size / 2, y + size / 2);
  ctx.fillText('Cadbury', TW / 2, y);
  ctx.restore();
}

function glass(ctx, x, y, rot, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(-22, -40);
  ctx.lineTo(22, -40);
  ctx.lineTo(17, 40);
  ctx.lineTo(-17, 40);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.fill();
  ctx.fillStyle = 'rgba(200,210,255,0.5)';
  ctx.fillRect(-14, -30, 6, 60);
  ctx.restore();
}

function milkGlasses(ctx, y) {
  glass(ctx, TW / 2 - 34, y, -0.12, 0.9);
  glass(ctx, TW / 2 + 30, y - 18, 0.75, 0.7);
  ctx.save();
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(TW / 2 + 8, y - 30);
  ctx.quadraticCurveTo(TW / 2 - 4, y + 10, TW / 2 - 2, y + 54);
  ctx.stroke();
  ctx.restore();
}

function title(ctx, v) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  ctx.font = `800 132px ${F.sans}`;
  ctx.fillText('Dairy', TW / 2, 520);
  ctx.fillText('Milk', TW / 2 - 14, 650);
  // little swoosh
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(TW / 2 + 140, 640);
  ctx.quadraticCurveTo(TW / 2 + 170, 630, TW / 2 + 172, 600);
  ctx.stroke();
  if (v.sub) {
    ctx.fillStyle = v.accent;
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    const s = fitText(ctx, v.sub, TW - 70, 104, (sz) => `700 ${sz}px ${F.script}`);
    ctx.fillText(v.sub, TW / 2, 650 + s * 0.95);
  }
  ctx.restore();
}

function bottomLabel(ctx, text = 'CHOCOLATE') {
  ctx.save();
  ctx.font = `700 50px ${F.serif}`;
  if ('letterSpacing' in ctx) ctx.letterSpacing = '6px';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = 6;
  ctx.fillStyle = goldGradient(ctx, 1030, 1080);
  ctx.fillText(text, TW / 2, 1055);
  ctx.restore();
}

function chunk(ctx, x, y, s, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 8;
  const g = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2);
  g.addColorStop(0, '#8a4d28');
  g.addColorStop(0.5, '#5a2c14');
  g.addColorStop(1, '#2c1206');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(-s / 2, -s / 2, s, s, s * 0.14);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255,220,190,0.22)';
  ctx.lineWidth = s * 0.05;
  ctx.beginPath();
  ctx.roundRect(-s * 0.32, -s * 0.32, s * 0.64, s * 0.64, s * 0.08);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath();
  ctx.ellipse(-s * 0.18, -s * 0.22, s * 0.16, s * 0.05, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function almond(ctx, x, y, s, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  const g = ctx.createLinearGradient(-s, -s, s, s);
  g.addColorStop(0, '#e9b277');
  g.addColorStop(1, '#8a4f22');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-s * 1.4, 0);
  ctx.quadraticCurveTo(0, -s * 1.1, s * 1.4, 0);
  ctx.quadraticCurveTo(0, s * 1.1, -s * 1.4, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(90,45,15,0.5)';
  ctx.lineWidth = 2;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(-s * 0.9, i * s * 0.18);
    ctx.quadraticCurveTo(0, i * s * 0.35, s * 0.9, i * s * 0.18);
    ctx.stroke();
  }
  ctx.restore();
}

function raisin(ctx, x, y, s) {
  ctx.save();
  const g = ctx.createRadialGradient(x - s * 0.3, y - s * 0.3, 2, x, y, s);
  g.addColorStop(0, '#9b4a5e');
  g.addColorStop(1, '#3a0f1e');
  ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const r = s * (0.85 + ((i * 37) % 7) / 30);
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function bubble(ctx, x, y, r, color) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = Math.max(2, r * 0.12);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath();
  ctx.ellipse(x - r * 0.35, y - r * 0.4, r * 0.22, r * 0.12, -0.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function cookie(ctx, x, y, r) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#1d1a22';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.82, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, r * 0.05, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.beginPath();
  ctx.moveTo(x - r * 0.4, y - r * 0.4);
  ctx.lineTo(x + r * 0.4, y + r * 0.4);
  ctx.moveTo(x + r * 0.4, y - r * 0.4);
  ctx.lineTo(x - r * 0.4, y + r * 0.4);
  ctx.stroke();
  ctx.restore();
}

function sandwich(ctx, x, y, w) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.25);
  ctx.fillStyle = '#1d1a22';
  ctx.beginPath();
  ctx.roundRect(-w / 2, -22, w, 16, 8);
  ctx.fill();
  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(-w / 2 + 6, -6, w - 12, 12);
  ctx.fillStyle = '#1d1a22';
  ctx.beginPath();
  ctx.roundRect(-w / 2, 6, w, 16, 8);
  ctx.fill();
  ctx.restore();
}

function hazelnut(ctx, x, y, r) {
  ctx.save();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.2, 2, x, y, r);
  g.addColorStop(0, '#c98b45');
  g.addColorStop(1, '#5e3210');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y + r * 0.1, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e3c08c';
  ctx.beginPath();
  ctx.ellipse(x, y - r * 0.72, r * 0.62, r * 0.32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6b3f1b';
  ctx.beginPath();
  ctx.arc(x, y - r * 1.02, r * 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function ribbon(ctx, y, color1, color2) {
  ctx.save();
  const g = ctx.createLinearGradient(0, y - 60, TW, y + 60);
  g.addColorStop(0, color1);
  g.addColorStop(0.5, color2);
  g.addColorStop(1, color1);
  ctx.strokeStyle = g;
  ctx.lineCap = 'round';
  ctx.lineWidth = 46;
  ctx.beginPath();
  ctx.moveTo(-30, y + 40);
  ctx.bezierCurveTo(TW * 0.3, y - 90, TW * 0.6, y + 110, TW + 30, y - 40);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-30, y + 28);
  ctx.bezierCurveTo(TW * 0.3, y - 102, TW * 0.6, y + 98, TW + 30, y - 52);
  ctx.stroke();
  ctx.restore();
}

function decor(ctx, v) {
  const cy = 875;
  const cx = TW / 2;
  switch (v.decor) {
    case 'silk':
      ribbon(ctx, cy, '#5a2a12', '#b06a3a');
      chunk(ctx, cx + 50, cy + 30, 120, 0.3);
      chunk(ctx, cx - 90, cy - 10, 80, -0.4);
      break;
    case 'bubbles':
      chunk(ctx, cx, cy + 10, 140, 0.2);
      [[-150, -50, 26], [-110, 60, 16], [140, -70, 30], [160, 40, 18], [90, 95, 12], [-60, -95, 14], [40, -110, 20], [-170, 20, 10]].forEach(
        ([dx, dy, r]) => bubble(ctx, cx + dx, cy + dy, r, v.accent)
      );
      break;
    case 'fruitnut':
      chunk(ctx, cx - 20, cy + 10, 130, -0.2);
      raisin(ctx, cx + 120, cy - 60, 26);
      raisin(ctx, cx - 140, cy + 60, 22);
      raisin(ctx, cx + 70, cy + 90, 18);
      almond(ctx, cx - 130, cy - 70, 26, 0.6);
      almond(ctx, cx + 150, cy + 40, 24, -0.5);
      break;
    case 'almonds':
      chunk(ctx, cx, cy + 10, 130, 0.15);
      almond(ctx, cx - 150, cy - 40, 30, 0.5);
      almond(ctx, cx + 150, cy - 60, 28, -0.6);
      almond(ctx, cx - 110, cy + 85, 24, -0.3);
      almond(ctx, cx + 120, cy + 80, 26, 0.9);
      almond(ctx, cx + 10, cy - 110, 22, 0.1);
      break;
    case 'crackle':
      chunk(ctx, cx, cy, 140, -0.15);
      for (let i = 0; i < 26; i++) {
        const a = i * 2.39;
        const r = 95 + (i % 5) * 14;
        ctx.save();
        ctx.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8);
        ctx.rotate(a);
        ctx.fillStyle = i % 2 ? '#f3d9a6' : '#e8c27d';
        ctx.beginPath();
        ctx.ellipse(0, 0, 10, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      break;
    case 'oreo':
      cookie(ctx, cx - 60, cy, 82);
      chunk(ctx, cx + 100, cy + 40, 100, 0.35);
      sandwich(ctx, cx + 110, cy - 80, 110);
      break;
    case 'hazelnut':
      ribbon(ctx, cy + 40, '#4d2510', '#9a5a2e');
      chunk(ctx, cx, cy - 10, 120, -0.2);
      hazelnut(ctx, cx - 140, cy - 40, 32);
      hazelnut(ctx, cx + 140, cy + 20, 36);
      hazelnut(ctx, cx - 70, cy + 90, 24);
      break;
    case 'mousse': {
      ctx.save();
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = ['#7a3f1d', '#94512a', '#b06a3a', '#c98856'][i];
        ctx.beginPath();
        ctx.ellipse(cx, cy + 50 - i * 34, 150 - i * 32, 42 - i * 4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.moveTo(cx - 20, cy - 80);
      ctx.quadraticCurveTo(cx, cy - 130, cx + 18, cy - 80);
      ctx.fill();
      ctx.restore();
      chunk(ctx, cx + 150, cy + 70, 70, 0.4);
      break;
    }
    default:
      chunk(ctx, cx, cy, 130, 0.2);
  }
}

/* ---------- public canvases ---------- */
const canvasCache = new Map();

export function frontCanvas(v) {
  const key = `front-${v.id}`;
  if (canvasCache.has(key)) return canvasCache.get(key);
  const c = document.createElement('canvas');
  c.width = TW;
  c.height = TH;
  const ctx = c.getContext('2d');
  foil(ctx, v);
  band(ctx, v, 40, 110);
  cadbury(ctx, 240);
  milkGlasses(ctx, 335);
  title(ctx, v);
  decor(ctx, v);
  bottomLabel(ctx);
  canvasCache.set(key, c);
  return c;
}

export function backCanvas(v) {
  const key = `back-${v.id}`;
  if (canvasCache.has(key)) return canvasCache.get(key);
  const c = document.createElement('canvas');
  c.width = TW;
  c.height = TH;
  const ctx = c.getContext('2d');
  foil(ctx, v);
  cadbury(ctx, 150, 80);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  ctx.font = `800 54px ${F.sans}`;
  ctx.fillText(v.name, TW / 2, 260, TW - 60);
  ctx.font = `500 26px ${F.sans}`;
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillText('A glass and a half of', TW / 2, 330);
  ctx.fillText('fresh milk in every bar', TW / 2, 366);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.beginPath();
  ctx.roundRect(50, 430, TW - 100, 360, 20);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = `600 24px ${F.sans}`;
  ctx.fillText('FLAVOUR NOTES', TW / 2, 485);
  ctx.font = `500 30px ${F.sans}`;
  v.notes.forEach((n, i) => ctx.fillText(n, TW / 2, 560 + i * 70));
  // barcode
  ctx.fillStyle = '#fff';
  ctx.fillRect(TW / 2 - 120, 860, 240, 140);
  ctx.fillStyle = '#111';
  let x = TW / 2 - 105;
  let i = 0;
  while (x < TW / 2 + 105) {
    const w = [2, 4, 2, 6, 3, 2, 5][i++ % 7];
    ctx.fillRect(x, 875, w, 95);
    x += w + 3;
  }
  ctx.font = `600 22px ${F.sans}`;
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillText(`NET WT. ${v.weight}`, TW / 2, 1060);
  canvasCache.set(key, c);
  return c;
}

export function crimpCanvas(v) {
  const key = `crimp-${v.id}`;
  if (canvasCache.has(key)) return canvasCache.get(key);
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  const pleats = 32;
  const pw = 512 / pleats;
  for (let i = 0; i < pleats; i++) {
    const g = ctx.createLinearGradient(i * pw, 0, (i + 1) * pw, 0);
    g.addColorStop(0, v.bg[1]);
    g.addColorStop(0.5, v.bg[0]);
    g.addColorStop(1, v.bg[1]);
    ctx.fillStyle = g;
    ctx.fillRect(i * pw, 0, pw + 1, 128);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(0, 98, 512, 6);
  // zig-zag outer edge
  ctx.globalCompositeOperation = 'destination-out';
  const teeth = 28;
  const tw = 512 / teeth;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (let i = 0; i <= teeth; i++) {
    ctx.lineTo(i * tw, 0);
    ctx.lineTo(i * tw + tw / 2, 22);
  }
  ctx.lineTo(512, 0);
  ctx.closePath();
  ctx.fill();
  canvasCache.set(key, c);
  return c;
}

const urlCache = new Map();
export function frontDataURL(v) {
  if (v.image) return v.image;
  if (!urlCache.has(v.id)) urlCache.set(v.id, frontCanvas(v).toDataURL('image/png'));
  return urlCache.get(v.id);
}

/* ---------- three.js textures ---------- */
const texCache = new Map();
function canvasTex(key, canvas) {
  if (texCache.has(key)) return texCache.get(key);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  texCache.set(key, t);
  return t;
}

export function getTextures(v) {
  let front;
  if (v.image) {
    const key = `img-${v.id}`;
    if (!texCache.has(key)) {
      const t = new THREE.TextureLoader().load(v.image);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      texCache.set(key, t);
    }
    front = texCache.get(key);
  } else {
    front = canvasTex(`front-${v.id}`, frontCanvas(v));
  }
  return {
    front,
    back: canvasTex(`back-${v.id}`, backCanvas(v)),
    crimp: canvasTex(`crimp-${v.id}`, crimpCanvas(v)),
  };
}
