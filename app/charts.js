// DompetKeluarga — charts.js
// Hand-rolled SVG charts. No library, no network: every chart is drawn from
// the household's own figures with plain SVG strings.

const PALETTE = [
  '#1d5c4d', '#e8a13c', '#d95f4b', '#4a7fa5', '#7a5ea3',
  '#3d8b6e', '#b7791f', '#8c6d4f', '#5b7c99',
];

export function colorFor(i) {
  return PALETTE[i % PALETTE.length];
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Horizontal bars: one row per category with a label, a bar and a value.
export function categoryBars(rows, { width = 640, barHeight = 22, gap = 10 } = {}) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  const labelW = 150;
  const valueW = 92;
  const plotW = width - labelW - valueW;
  const height = rows.length * (barHeight + gap) + 6;
  const body = rows.map((r, i) => {
    const y = 6 + i * (barHeight + gap);
    const w = Math.max(2, (r.value / max) * plotW);
    const fill = r.over ? '#d95f4b' : colorFor(i);
    return `<g>
      <text x="0" y="${y + 15}" class="chart-label">${esc(r.label)}</text>
      <rect x="${labelW}" y="${y}" width="${w}" height="${barHeight}" rx="4" fill="${fill}"/>
      <text x="${labelW + w + 8}" y="${y + 15}" class="chart-value">${esc(r.display)}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Diagram batang per kategori">${body}</svg>`;
}

// Donut: shares of total spending by category, with a centre total.
export function donut(rows, { size = 260 } = {}) {
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 34;
  let acc = 0;
  const slices = rows.map((row, i) => {
    const frac = row.value / total;
    const a0 = acc * Math.PI * 2 - Math.PI / 2;
    const a1 = (acc + frac) * Math.PI * 2 - Math.PI / 2;
    acc += frac;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    if (frac >= 0.999) {
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colorFor(i)}" stroke-width="${r - inner}"/>`;
    }
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colorFor(i)}"/>`;
  }).join('');
  const legend = rows.map((row, i) => {
    const share = Math.round((row.value / total) * 100);
    return `<li><span class="swatch" style="background:${colorFor(i)}"></span>${esc(row.label)} — ${share}%</li>`;
  }).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Diagram donat pengeluaran per kategori">
      ${slices}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-centre-num">${esc(rows.totalLabel || '')}</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-centre-cap">total belanja</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Grouped bars: income vs spending across months.
export function groupedBars(months, { width = 640, height = 260 } = {}) {
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.spending]));
  const padL = 64;
  const padB = 26;
  const padT = 14;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const slot = plotW / months.length;
  const barW = Math.min(26, (slot - 18) / 2);
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = padT + plotH * (1 - f);
    return `<line x1="${padL}" y1="${y}" x2="${width - 12}" y2="${y}" class="gridline"/>
      <text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="chart-axis">${Math.round((max * f) / 1000000)} jt</text>`;
  }).join('');
  const bars = months.map((m, i) => {
    const x = padL + i * slot + (slot - barW * 2 - 6) / 2;
    const hI = (m.income / max) * plotH;
    const hS = (m.spending / max) * plotH;
    return `<g>
      <rect x="${x}" y="${padT + plotH - hI}" width="${barW}" height="${hI}" rx="3" fill="#1d5c4d"/>
      <rect x="${x + barW + 6}" y="${padT + plotH - hS}" width="${barW}" height="${hS}" rx="3" fill="#e8a13c"/>
      <text x="${x + barW + 3}" y="${height - 8}" text-anchor="middle" class="chart-axis">${esc(m.month)}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Pemasukan vs pengeluaran 6 bulan">
    ${grid}${bars}
    <g class="chart-legend-inline">
      <rect x="${width - 232}" y="0" width="12" height="12" fill="#1d5c4d"/><text x="${width - 215}" y="10" class="chart-axis">Pemasukan</text>
      <rect x="${width - 124}" y="0" width="12" height="12" fill="#e8a13c"/><text x="${width - 107}" y="10" class="chart-axis">Pengeluaran</text>
    </g>
  </svg>`;
}

// Line chart: savings rate trend across months.
export function lineChart(points, { width = 640, height = 220 } = {}) {
  const max = Math.max(10, ...points.map((p) => p.value));
  const padL = 44;
  const padB = 26;
  const padT = 16;
  const plotW = width - padL - 16;
  const plotH = height - padT - padB;
  const xs = points.map((_, i) => padL + (i / Math.max(1, points.length - 1)) * plotW);
  const ys = points.map((p) => padT + plotH * (1 - p.value / max));
  const line = points.map((_, i) => `${i === 0 ? 'M' : 'L'} ${xs[i].toFixed(1)} ${ys[i].toFixed(1)}`).join(' ');
  const area = `${line} L ${xs[xs.length - 1].toFixed(1)} ${padT + plotH} L ${xs[0].toFixed(1)} ${padT + plotH} Z`;
  const dots = points.map((p, i) => `<circle cx="${xs[i]}" cy="${ys[i]}" r="4.5" fill="#1d5c4d" stroke="#fff" stroke-width="1.5"/>
    <text x="${xs[i]}" y="${ys[i] - 10}" text-anchor="middle" class="chart-value">${p.value}%</text>`).join('');
  const labels = points.map((p, i) => `<text x="${xs[i]}" y="${height - 8}" text-anchor="middle" class="chart-axis">${esc(p.label)}</text>`).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Tren tingkat tabungan 6 bulan">
    <path d="${area}" fill="#1d5c4d" opacity="0.12"/>
    <path d="${line}" fill="none" stroke="#1d5c4d" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${labels}
  </svg>`;
}
