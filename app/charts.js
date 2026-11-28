// Indonesia in Numbers — hand-drawn SVG charts.
//
// No chart library is vendored: every chart is plain SVG built from the
// data in data.js, so the first load stays small and the site works with
// JavaScript only (no network, no fonts, no images).

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs, text) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  if (text !== undefined) el.textContent = text;
  return el;
}

function fmt(n, decimals = 1) {
  return Number(n).toFixed(decimals);
}

// A line chart with labelled axes, gridlines and a dot per year.
// points: [{year, value}], valueLabel formats a value for its label.
export function lineChart(points, opts) {
  const { width = 640, height = 300, valueLabel, unit = '', color = '#14655c' } = opts;
  const padL = 44, padR = 14, padT = 18, padB = 34;
  const values = points.map((p) => p.value);
  let lo = Math.min(...values), hi = Math.max(...values);
  if (hi === lo) { hi += 1; lo -= 1; }
  const span = hi - lo;
  lo -= span * 0.12; hi += span * 0.12;
  const x = (i) => padL + (i * (width - padL - padR)) / (points.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (height - padT - padB);
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': opts.label || 'Line chart',
  });
  // Gridlines + y labels (4 ticks).
  for (let t = 0; t <= 4; t++) {
    const v = lo + ((hi - lo) * t) / 4;
    const yy = y(v);
    svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: yy, y2: yy, class: 'grid' }));
    svg.appendChild(svgEl('text', { x: padL - 8, y: yy + 4, class: 'axis', 'text-anchor': 'end' },
      (valueLabel ? valueLabel(v) : fmt(v)) + unit));
  }
  // Area fill under the line.
  const area = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ')
    + ` L${x(points.length - 1).toFixed(1)},${height - padB} L${x(0).toFixed(1)},${height - padB} Z`;
  svg.appendChild(svgEl('path', { d: area, class: 'area', fill: color, opacity: 0.12 }));
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('path', { d: line, class: 'line', stroke: color, fill: 'none' }));
  points.forEach((p, i) => {
    const dot = svgEl('circle', { cx: x(i), cy: y(p.value), r: 4.5, class: 'dot', fill: color });
    dot.appendChild(svgEl('title', {}, `${p.year}: ${(valueLabel ? valueLabel(p.value) : fmt(p.value))}${unit}`));
    svg.appendChild(dot);
    svg.appendChild(svgEl('text', { x: x(i), y: y(p.value) - 10, class: 'point-label', 'text-anchor': 'middle' },
      (valueLabel ? valueLabel(p.value) : fmt(p.value)) + unit));
    svg.appendChild(svgEl('text', { x: x(i), y: height - 10, class: 'axis', 'text-anchor': 'middle' }, String(p.year)));
  });
  return svg;
}

// A vertical bar chart. Negative values draw below the zero line.
export function barChart(points, opts) {
  const { width = 640, height = 300, valueLabel, unit = '', color = '#14655c', negColor = '#b3402a' } = opts;
  const padL = 44, padR = 14, padT = 26, padB = 34;
  const values = points.map((p) => p.value);
  const lo = Math.min(0, ...values), hi = Math.max(0, ...values);
  const span = hi - lo || 1;
  const x = (i) => padL + (i * (width - padL - padR)) / points.length;
  const bw = ((width - padL - padR) / points.length) * 0.62;
  const y = (v) => padT + ((hi - v) / span) * (height - padT - padB);
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': opts.label || 'Bar chart',
  });
  for (let t = 0; t <= 4; t++) {
    const v = lo + (span * t) / 4;
    const yy = y(v);
    svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: yy, y2: yy, class: 'grid' }));
    svg.appendChild(svgEl('text', { x: padL - 8, y: yy + 4, class: 'axis', 'text-anchor': 'end' },
      (valueLabel ? valueLabel(v) : fmt(v)) + unit));
  }
  // Zero line.
  svg.appendChild(svgEl('line', { x1: padL, x2: width - padR, y1: y(0), y2: y(0), class: 'zero' }));
  points.forEach((p, i) => {
    const bx = x(i) + (((width - padL - padR) / points.length) - bw) / 2;
    const top = Math.min(y(0), y(p.value));
    const h = Math.abs(y(p.value) - y(0));
    const rect = svgEl('rect', {
      x: bx, y: top, width: bw, height: Math.max(h, 1.5),
      fill: p.value < 0 ? negColor : color, rx: 2,
    });
    rect.appendChild(svgEl('title', {}, `${p.year}: ${(valueLabel ? valueLabel(p.value) : fmt(p.value))}${unit}`));
    svg.appendChild(rect);
    // The value label sits above a positive bar; for a negative bar it sits
    // just inside the bar below the zero line (white on the red fill), so it
    // never collides with the year label underneath.
    const neg = p.value < 0;
    svg.appendChild(svgEl('text', {
      x: bx + bw / 2, y: neg ? y(0) + 16 : top - 7,
      class: neg ? 'point-label neg-label' : 'point-label', 'text-anchor': 'middle',
    }, (valueLabel ? valueLabel(p.value) : fmt(p.value)) + unit));
    svg.appendChild(svgEl('text', { x: bx + bw / 2, y: height - 10, class: 'axis', 'text-anchor': 'middle' }, String(p.year)));
  });
  return svg;
}

// Horizontal bars with the label on the left and the value at the bar end.
// rows: [{name, value}], valueLabel formats the value.
export function hbarChart(rows, opts) {
  const { width = 640, rowHeight = 34, valueLabel, unit = '', color = '#14655c' } = opts;
  const labelW = opts.labelWidth || 190;
  const height = rowHeight * rows.length + 16;
  const max = Math.max(...rows.map((r) => r.value));
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`, role: 'img',
    'aria-label': opts.label || 'Horizontal bar chart',
  });
  rows.forEach((r, i) => {
    const cy = 8 + i * rowHeight + rowHeight / 2;
    const barW = ((width - labelW - 64) * r.value) / max;
    svg.appendChild(svgEl('text', { x: 0, y: cy + 4, class: 'hbar-label' }, r.name));
    svg.appendChild(svgEl('rect', {
      x: labelW, y: cy - 9, width: Math.max(barW, 2), height: 18,
      fill: color, rx: 3,
    }));
    svg.appendChild(svgEl('text', { x: labelW + barW + 8, y: cy + 4, class: 'hbar-value' },
      (valueLabel ? valueLabel(r.value) : fmt(r.value)) + unit));
  });
  return svg;
}
