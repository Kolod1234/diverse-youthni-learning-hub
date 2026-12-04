/*
 * Shared canvas helpers + render runner for CCEA A2 Health and Social Care diagrams.
 * Uses @napi-rs/canvas directly for crisp 1448x1086 textbook PNGs.
 * Output dir: public/lesson-assets/ccea-a2-hsc/.
 */
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const fs = require('fs');
const path = require('path');

try {
  GlobalFonts.registerFromPath('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 'DV');
  GlobalFonts.registerFromPath('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 'DV');
} catch (_) {}

const W = 1448, H = 1086;
const DIR = path.resolve(process.cwd(), 'public/lesson-assets/ccea-a2-hsc');
const BLUE = '#1d4ed8', RED = '#dc2626', AMBER = '#b45309', GREY = '#64748b',
      LIGHT = '#cbd5e1', SOFT = '#334155', GREEN = '#15803d', PURPLE = '#7c3aed',
      DARK = '#0f172a', TEAL = '#0f766e', ROSE = '#be123c', INDIGO = '#4338ca';

let _canvas = null;
function make(w = W, h = H) {
  const c = createCanvas(w, h);
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, w, h);
  x.lineCap = 'round';
  x.lineJoin = 'round';
  _canvas = c;
  return [c, x];
}

function text(x, s, px, py, o = {}) {
  x.save();
  x.font = `${o.bold ? 'bold ' : ''}${o.size || 22}px DV, DejaVu Sans, Arial, sans-serif`;
  x.fillStyle = o.color || DARK;
  x.textAlign = o.align || 'center';
  x.textBaseline = o.base || 'middle';
  x.fillText(String(s), px, py);
  x.restore();
}

function circle(x, cx, cy, r, o = {}) {
  x.beginPath();
  x.arc(cx, cy, r, 0, Math.PI * 2);
  if (o.fill) { x.fillStyle = o.fill; x.fill(); }
  if (o.stroke !== false) {
    x.strokeStyle = o.stroke || GREY;
    x.lineWidth = o.lw || 3;
    if (o.dash) x.setLineDash(o.dash);
    x.stroke();
    x.setLineDash([]);
  }
}

function rrect(x, tx, ty, w, h, r = 14, o = {}) {
  x.beginPath();
  x.moveTo(tx + r, ty);
  x.arcTo(tx + w, ty, tx + w, ty + h, r);
  x.arcTo(tx + w, ty + h, tx, ty + h, r);
  x.arcTo(tx, ty + h, tx, ty, r);
  x.arcTo(tx, ty, tx + w, ty, r);
  x.closePath();
  if (o.fill !== false) {
    x.fillStyle = o.fill || '#f8fafc';
    x.fill();
  }
  if (o.stroke !== false) {
    x.strokeStyle = o.stroke || LIGHT;
    x.lineWidth = o.lw || 2;
    if (o.dash) x.setLineDash(o.dash);
    x.stroke();
    x.setLineDash([]);
  }
}

function box(x, tx, ty, w, h, o = {}) {
  rrect(x, tx, ty, w, h, o.r === undefined ? 12 : o.r, o);
}

function line(x, x1, y1, x2, y2, o = {}) {
  x.beginPath();
  x.moveTo(x1, y1);
  x.lineTo(x2, y2);
  x.strokeStyle = o.color || DARK;
  x.lineWidth = o.lw || 3;
  if (o.dash) x.setLineDash(o.dash);
  x.stroke();
  x.setLineDash([]);
}

function arrowHead(x, x1, y1, x2, y2, o = {}) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = o.len || 16;
  x.beginPath();
  x.moveTo(x2, y2);
  x.lineTo(x2 - L * Math.cos(a - 0.42), y2 - L * Math.sin(a - 0.42));
  x.lineTo(x2 - L * Math.cos(a + 0.42), y2 - L * Math.sin(a + 0.42));
  x.closePath();
  x.fillStyle = o.color || DARK;
  x.fill();
}

function arrow(x, x1, y1, x2, y2, o = {}) {
  line(x, x1, y1, x2, y2, o);
  arrowHead(x, x1, y1, x2, y2, o);
}

function title2(x, s) { text(x, s, W / 2, 42, { size: 30, bold: true, color: DARK }); }
function sub2(x, s) { text(x, s, W / 2, 82, { size: 19, color: GREY }); }

function panelHeader(x, px, py, num, name, col, nameSize) {
  circle(x, px + 26, py, 19, { fill: col || BLUE, stroke: false });
  text(x, String(num), px + 26, py + 1, { size: 19, bold: true, color: '#ffffff' });
  text(x, name, px + 54, py, { size: nameSize || 20, bold: true, align: 'left', color: DARK });
}

function wrap(x, s, x0, x1, y, o = {}) {
  const size = o.size || 17, lh = o.lh || Math.round(size * 1.4);
  x.font = `${o.bold ? 'bold ' : ''}${size}px DV, DejaVu Sans, Arial, sans-serif`;
  const maxW = x1 - x0;
  const paras = String(s).split('\n');
  let lines = [];
  for (const p of paras) {
    const words = p.trim().split(/\s+/).filter(Boolean);
    let ln = '';
    for (const wd of words) {
      const t = ln ? ln + ' ' + wd : wd;
      if (x.measureText(t).width > maxW && ln) { lines.push(ln); ln = wd; } else ln = t;
    }
    if (ln) lines.push(ln);
  }
  const align = o.align || 'left';
  lines.forEach((L, i) => text(x, L, align === 'left' ? x0 : (x0 + x1) / 2, y + i * lh, {
    size, color: o.color || SOFT, align, bold: o.bold
  }));
  return y + lines.length * lh;
}

function band(x, y0, h, head, body, o = {}) {
  box(x, 54, y0, W - 108, h, { fill: o.fill || '#eff6ff', stroke: o.stroke || '#93c5fd', lw: 2 });
  text(x, head, W / 2, y0 + 28, { size: o.headSize || 20, bold: true, color: o.headColor || BLUE });
  wrap(x, body, 86, W - 86, y0 + (o.bodyY || 58), { size: o.size || 16, lh: o.lh || 23, align: 'center', color: SOFT });
}

async function run(renderers) {
  fs.mkdirSync(DIR, { recursive: true });
  const results = [];
  for (const r of renderers) {
    _canvas = null;
    const meta = r();
    if (!_canvas) throw new Error('renderer produced no canvas: ' + meta.file);
    const out = path.join(DIR, meta.file);
    fs.writeFileSync(out, _canvas.toBuffer('image/png'));
    results.push(meta.file);
  }
  return results;
}

module.exports = {
  make, box, rrect, title2, sub2, panelHeader, wrap, band, run,
  arrow, line, circle, text, W, H, DIR,
  BLUE, RED, AMBER, GREY, LIGHT, SOFT, GREEN, PURPLE, DARK, TEAL, ROSE, INDIGO
};