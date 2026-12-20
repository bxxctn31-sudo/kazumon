// カズモン 12種類 の 共通部品（オリジナル）。MON[key] = { name:[3], type, style, units, draw:[f1,f2,f3] }
const MON = {};
const MB = (() => {
  const OL = '#4A3020', SOFT = '#6E5A57';
  const G = (inner, w = 5, c = OL) => `<g stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const svg = b => `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
  const eye = (x, y, rx = 8, ry = 11) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#2B1B10"/><circle cx="${x + rx * .3}" cy="${y - ry * .35}" r="${rx * .4}" fill="#fff"/>`;
  const dot = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2B1B10"/><circle cx="${x + r * .35}" cy="${y - r * .38}" r="${r * .38}" fill="#fff"/><circle cx="${x - r * .3}" cy="${y + r * .32}" r="${r * .18}" fill="#fff"/>`;
  const big = (x, y, r = 9, c = '#3A2350') => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${c}"/><circle cx="${x + r * .33}" cy="${y - r * .42}" r="${r * .38}" fill="#fff"/><circle cx="${x - r * .32}" cy="${y + r * .42}" r="${r * .2}" fill="#fff"/>`;
  const blush = (x1, x2, y, r = 10) => `<ellipse cx="${x1}" cy="${y}" rx="${r}" ry="${r * .6}" fill="#FF9DB5" opacity=".75"/><ellipse cx="${x2}" cy="${y}" rx="${r}" ry="${r * .6}" fill="#FF9DB5" opacity=".75"/>`;
  const w3 = (x, y, c = OL, s = 1) => `<path d="M${x - 8 * s} ${y} q${4 * s} ${6 * s} ${8 * s} 0 q${4 * s} ${6 * s} ${8 * s} 0" fill="none" stroke="${c}" stroke-width="${3.5 * s}" stroke-linecap="round"/>`;
  const smile = (x, y, w = 10, c = OL) => `<path d="M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
  const grin = (x, y, w = 12) => `<path d="M${x - w} ${y} Q${x} ${y + w * 1.1} ${x + w} ${y} Z" fill="#fff" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`;
  const fang = (x, y) => `<path d="M${x - 3} ${y} l3 6 l3 -6" fill="#fff" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const brows = (x1, x2, y, d = 1) => `<path d="M${x1 - 12} ${y - 6 * d} L${x1 + 8} ${y} M${x2 + 12} ${y - 6 * d} L${x2 - 8} ${y}" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  const limb = (d, w, fill, ol = OL) => `<path d="${d}" fill="none" stroke="${ol}" stroke-width="${w + 10}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`;
  const sp = (x, y, s, c = '#FFE27A') => `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z" fill="${c}"/>`;
  const star = (x, y, r, fill, w = 3.5, c = OL) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); } return G(`<path d="${d}Z" fill="${fill}"/>`, w, c); };
  const plus = (x, y, r, fill) => `<path d="M${x - r * .35} ${y - r} h${r * .7} v${r * .65} h${r * .65} v${r * .7} h${-r * .65} v${r * .65} h${-r * .7} v${-r * .65} h${-r * .65} v${-r * .7} h${r * .65} z" fill="${fill}"/>`;
  const blob = (cx, cy, rx, ry, fill, w = 5, c = OL) => G(`<path d="M${cx - rx} ${cy} Q${cx - rx} ${cy - ry} ${cx} ${cy - ry} Q${cx + rx} ${cy - ry} ${cx + rx} ${cy} Q${cx + rx} ${cy + ry} ${cx} ${cy + ry} Q${cx - rx} ${cy + ry} ${cx - rx} ${cy} Z" fill="${fill}"/>`, w, c);
  const tiara = (cx, y, c = SOFT) => G(`<path d="M${cx - 28} ${y + 14} L${cx - 24} ${y - 6} L${cx - 12} ${y + 6} L${cx} ${y - 14} L${cx + 12} ${y + 6} L${cx + 24} ${y - 6} L${cx + 28} ${y + 14} Z" fill="#FFE27A"/>`, 3.5, c) + `<circle cx="${cx}" cy="${y}" r="4.5" fill="#FF9EBB"/>`;
  const frill = (cx, y, w, fill, c = SOFT) => { let d = `M${cx - w} ${y}`; const n = 7, s = w * 2 / n; for (let i = 0; i < n; i++) d += ` Q${cx - w + s * i + s / 2} ${y - 12} ${cx - w + s * (i + 1)} ${y}`; d += ` L${cx + w + 6} ${y + 26} Q${cx} ${y + 40} ${cx - w - 6} ${y + 26} Z`; return G(`<path d="${d}" fill="${fill}"/>`, 4, c); };
  return { OL, SOFT, G, svg, eye, dot, big, blush, w3, smile, grin, fang, brows, limb, sp, star, plus, blob, tiara, frill };
})();
