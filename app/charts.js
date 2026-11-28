// Hand-drawn SVG charts — no chart library, no network. All numbers come from data.js.
const NS = 'http://www.w3.org/2000/svg';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function fmt(n, decimals = 0) {
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const step = (max - min) / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + 1e-9; v += s) ticks.push(v);
  return { ticks, step: s };
}

// Full line chart with axes. series: [{year, value}]. Returns an SVG string.
export function lineChart(series, opts = {}) {
  const { color = '#0f766e', height = 300, decimals = 0, unit = '', label = '' } = opts;
  const W = 720, H = height, padL = 64, padR = 16, padT = 18, padB = 34;
  const xs = series.map((p) => p.year);
  const ys = series.map((p) => p.value);
  let min = Math.min(...ys), max = Math.max(...ys);
  const span = max - min || 1;
  min -= span * 0.12; max += span * 0.12;
  const { ticks } = niceTicks(min, max, 4);
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const X = (i) => padL + (innerW * i) / (series.length - 1);
  const Y = (v) => padT + innerH * (1 - (v - min) / (max - min));
  const pts = series.map((p, i) => [X(i), Y(p.value)]);
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${padT + innerH} L${pts[0][0].toFixed(1)},${padT + innerH} Z`;
  const last = series[series.length - 1];
  const first = series[0];
  const yLabel = (v) => {
    if (Math.abs(v) >= 1000) return fmt(Math.round(v));
    if (Number.isInteger(v)) return String(v);
    return v.toFixed(1);
  };
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label || 'Line chart')}" preserveAspectRatio="xMidYMid meet">`;
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="none"/>`;
  for (const t of ticks) {
    if (t < min || t > max) continue;
    const y = Y(t);
    s += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#d8d3c8" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="#6b6558">${esc(yLabel(t))}</text>`;
  }
  s += `<path d="${area}" fill="${color}" fill-opacity="0.10"/>`;
  s += `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (let i = 0; i < series.length; i++) {
    if (i % 2 === 0 || i === series.length - 1) {
      s += `<text x="${X(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#6b6558">${series[i].year}</text>`;
    }
    s += `<circle cx="${X(i).toFixed(1)}" cy="${Y(series[i].value).toFixed(1)}" r="3.2" fill="#fff" stroke="${color}" stroke-width="2"/>`;
  }
  s += `<text x="${X(0).toFixed(1)}" y="${(Y(first.value) - 10).toFixed(1)}" text-anchor="start" font-size="12.5" font-weight="600" fill="#16283a">${esc(fmt(first.value, decimals))}</text>`;
  s += `<text x="${X(series.length - 1).toFixed(1)}" y="${(Y(last.value) - 10).toFixed(1)}" text-anchor="end" font-size="13" font-weight="700" fill="${color}">${esc(fmt(last.value, decimals))}${unit ? ' ' + esc(unit) : ''}</text>`;
  s += '</svg>';
  return s;
}

// Tiny sparkline for cards. series: [{year, value}].
export function sparkline(series, color = '#0f766e') {
  const W = 220, H = 44, pad = 3;
  const ys = series.map((p) => p.value);
  let min = Math.min(...ys), max = Math.max(...ys);
  if (min === max) { min -= 1; max += 1; }
  const X = (i) => pad + ((W - 2 * pad) * i) / (series.length - 1);
  const Y = (v) => pad + (H - 2 * pad) * (1 - (v - min) / (max - min));
  const pts = series.map((p, i) => [X(i), Y(p.value)]);
  const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${H - pad} L${pts[0][0].toFixed(1)},${H - pad} Z`;
  const last = pts[pts.length - 1];
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${area}" fill="${color}" fill-opacity="0.12"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/><circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3.5" fill="${color}"/></svg>`;
}

// Paired horizontal bars for one compare row. Values are in the row's own unit.
export function pairedBars(cnV, usV, unit, decimals = 0) {
  const max = Math.max(cnV, usV);
  const pct = (v) => Math.max(2, (v / max) * 100).toFixed(1);
  return `<div class="bars" role="img" aria-label="China ${esc(fmt(cnV, decimals))} ${esc(unit)}, United States ${esc(fmt(usV, decimals))} ${esc(unit)}">
    <div class="bar-row"><span class="bar-label">China</span><span class="bar-track"><span class="bar-fill cn" style="width:${pct(cnV)}%"></span></span><span class="bar-value">${esc(fmt(cnV, decimals))}</span></div>
    <div class="bar-row"><span class="bar-label">United States</span><span class="bar-track"><span class="bar-fill us" style="width:${pct(usV)}%"></span></span><span class="bar-value">${esc(fmt(usV, decimals))}</span></div>
  </div>`;
}

export { NS };
