// Indonesia in Numbers — the pages.
//
// Each page is a function returning its HTML. Charts are mounted by
// mountPage() after the HTML is in the document, so every chart is real SVG
// drawn from data.js and every control on the page does something.

import {
  POPULATION_SERIES, GDP_GROWTH_SERIES, INFLATION_SERIES, POVERTY_SERIES,
  UNEMPLOYMENT_SERIES, LITERACY_SERIES, SCHOOLING_SERIES, GDP_SECTORS,
  AGE_GROUPS, PARTICIPATION, PROVINCES, HEADLINES, HEALTH, TRADE, RELEASES,
} from './data.js';
import { lineChart, barChart, hbarChart } from './charts.js';

function kpiCards() {
  return `<div class="kpis">` + HEADLINES.map((h) => `
    <article class="kpi">
      <div class="kpi-label">${h.label}</div>
      <div class="kpi-value">${h.value}</div>
      <div class="kpi-note">${h.note}</div>
      <div class="kpi-source">${h.source}</div>
    </article>`).join('') + `</div>`;
}

function yearButtons(series, activeYear) {
  return `<div class="year-row" role="group" aria-label="Choose a year">` +
    series.map((p) => `<button type="button" class="year-btn${p.year === activeYear ? ' active' : ''}" data-year="${p.year}">${p.year}</button>`).join('') +
    `</div>`;
}

function sourceLine(text) {
  return `<p class="source-line">Source: ${text}</p>`;
}

function topProvinces(n) {
  return [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, n);
}

export function homePage() {
  return `
  <section class="hero">
    <p class="hero-eyebrow">Statistics Indonesia · 2019–2024</p>
    <h1>Indonesia in numbers</h1>
    <p class="hero-lede">The population, economy, health and education of the world's
    fourth-largest country — every figure with its source and year, free to
    read, on a desktop or a phone.</p>
    <p class="hero-stats"><strong>281.6 million</strong> people · <strong>38</strong> provinces ·
    <strong>17,000+</strong> islands · <strong>Rp 22,139 trillion</strong> of GDP in 2024</p>
  </section>
  ${kpiCards()}
  <section class="card">
    <h2>Population, 2019–2024</h2>
    <p class="card-sub">Mid-year estimate, millions of people. Pick a year to see the detail.</p>
    <div id="chart-population"></div>
    <div id="year-detail" class="year-detail" aria-live="polite"></div>
    ${yearButtons(POPULATION_SERIES, 2024)}
    ${sourceLine('BPS, Statistik Indonesia 2025; 2020 Population Census.')}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Real GDP growth</h2>
      <p class="card-sub">Annual change in real GDP, percent. 2020 is the pandemic year.</p>
      <div id="chart-gdp"></div>
      ${sourceLine('BPS national accounts.')}
    </section>
    <section class="card">
      <h2>Latest releases</h2>
      <ul class="releases">
        ${RELEASES.map((r) => `<li><span class="release-date">${r.date}</span> ${r.text}</li>`).join('')}
      </ul>
      <p class="card-sub">Summaries of BPS releases; the full tables are on the subject pages.</p>
    </section>
  </div>
  <section class="card">
    <h2>The five largest provinces</h2>
    <p class="card-sub">Share of the 2024 population, millions of people.</p>
    <div id="chart-top5"></div>
    ${sourceLine('BPS mid-2024 population estimates.')}
    <p><a class="text-link" href="#/regions">See all 38 provinces →</a></p>
  </section>`;
}

export function populationPage() {
  const latest = POPULATION_SERIES[POPULATION_SERIES.length - 1];
  return `
  <section class="page-head">
    <h1>Population</h1>
    <p class="lede">Indonesia had <strong>${latest.millions} million people</strong> in mid-2024,
    growing about 1% a year — the fourth-largest population on earth, spread over
    more than 17,000 islands.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>How the population grew</h2>
      <div id="chart-population"></div>
      ${sourceLine('BPS, Statistik Indonesia 2025; 2020 Population Census.')}
    </section>
    <section class="card">
      <h2>Who lives here</h2>
      <dl class="facts">
        <div><dt>Median age</dt><dd>30.6 years (2024)</dd></div>
        <div><dt>Urban share</dt><dd>58.6% of people live in cities (2024)</dd></div>
        <div><dt>Density</dt><dd>147 people per km² (2024)</dd></div>
        <div><dt>Largest island</dt><dd>Java holds 56% of the population on 7% of the land</dd></div>
      </dl>
      <p class="card-sub">Java's density is over 1,100 people per km²; Papua's is under 15.</p>
    </section>
  </div>
  <section class="card">
    <h2>Age structure, 2024</h2>
    <p class="card-sub">Share of the population in each age band. Nearly seven in ten Indonesians
    are of working age — the demographic dividend the economy is built on.</p>
    <div id="chart-age"></div>
    ${sourceLine('BPS population projections, 2024.')}
  </section>
  <section class="card">
    <h2>Population by year</h2>
    <table class="data-table">
      <thead><tr><th>Year</th><th>Population (millions)</th><th>Annual growth</th></tr></thead>
      <tbody>
        ${POPULATION_SERIES.map((p, i) => {
          const prev = POPULATION_SERIES[i - 1];
          const g = prev ? (((p.millions - prev.millions) / prev.millions) * 100).toFixed(2) + '%' : '—';
          return `<tr><td>${p.year}</td><td>${p.millions.toFixed(1)}</td><td>${g}</td></tr>`;
        }).join('')}
      </tbody>
    </table>
    ${sourceLine('BPS, Statistik Indonesia 2025.')}
  </section>`;
}

export function economyPage() {
  return `
  <section class="page-head">
    <h1>Economy</h1>
    <p class="lede">Southeast Asia's largest economy: <strong>Rp 22,139 trillion</strong> of GDP in
    2024, growing <strong>5.03%</strong> in real terms, with inflation back down to
    <strong>1.57%</strong>.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Real GDP growth, 2019–2024</h2>
      <div id="chart-gdp"></div>
      ${sourceLine('BPS national accounts.')}
    </section>
    <section class="card">
      <h2>Inflation, 2019–2024</h2>
      <p class="card-sub">Consumer prices, December year on year, percent.</p>
      <div id="chart-inflation"></div>
      ${sourceLine('BPS consumer price statistics.')}
    </section>
  </div>
  <section class="card">
    <h2>What the economy is made of</h2>
    <p class="card-sub">Share of GDP by industry, 2024, current prices. Manufacturing is the
    largest single industry at just under a fifth of the economy.</p>
    <div id="chart-sectors"></div>
    ${sourceLine('BPS national accounts, 2024.')}
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Trade, 2024</h2>
      <dl class="facts">
        <div><dt>Exports</dt><dd>US$${TRADE.exports.toFixed(1)} billion</dd></div>
        <div><dt>Imports</dt><dd>US$${TRADE.imports.toFixed(1)} billion</dd></div>
        <div><dt>Trade balance</dt><dd>US$${TRADE.surplus.toFixed(1)} billion surplus</dd></div>
      </dl>
      <p>${TRADE.topExport}. ${TRADE.topPartner}.</p>
      ${sourceLine('BPS foreign trade statistics, 2024.')}
    </section>
    <section class="card">
      <h2>Poverty and jobs</h2>
      <p class="card-sub">Poverty rate, September of each year, percent of population.</p>
      <div id="chart-poverty"></div>
      ${sourceLine('BPS, SUSENAS. Unemployment was 4.91% in August 2024 (BPS, Sakernas).')}
    </section>
  </div>`;
}

export function healthPage() {
  return `
  <section class="page-head">
    <h1>Health</h1>
    <p class="lede">Indonesians live longer than ever — <strong>74.2 years</strong> at birth in 2024 —
    and child survival keeps improving, while stunting remains the big unfinished job.</p>
  </section>
  <section class="card">
    <h2>Health in 2024</h2>
    <table class="data-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>
        ${HEALTH.map((h) => `<tr><td>${h.indicator}</td><td><strong>${h.value}</strong></td><td>${h.year}</td><td>${h.source}</td></tr>`).join('')}
      </tbody>
    </table>
    <p class="card-sub">Stunting is the share of children under five shorter than the WHO
    standard for their age; the government target is 14% by 2029.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Life expectancy</h2>
      <p class="big-number">74.2 <span>years</span></p>
      <p>At birth, 2024. Women live about four years longer than men. Life expectancy
      has risen by roughly three years since 2015, interrupted only by the pandemic.</p>
      ${sourceLine('BPS, 2024.')}
    </section>
    <section class="card">
      <h2>Child survival</h2>
      <p class="big-number">16 <span>per 1,000</span></p>
      <p>Infant deaths per 1,000 live births, 2024 — down from about 20 a decade ago.
      Nine in ten births now take place in a health facility.</p>
      ${sourceLine('BPS, 2024; Ministry of Health.')}
    </section>
  </div>
  <section class="card">
    <h2>The care system</h2>
    <p>Care is delivered through about 10,400 community health centres (puskesmas) —
    at least one in every subdistrict — and about 3,170 hospitals. Since 2014 the
    national health insurance scheme (JKN) has covered the large majority of the
    population, and it pays for most hospital admissions.</p>
    ${sourceLine('Ministry of Health, 2023; BPJS Kesehatan.')}
  </section>`;
}

export function educationPage() {
  return `
  <section class="page-head">
    <h1>Education</h1>
    <p class="lede">Nearly every Indonesian child now finishes primary school, and
    <strong>96.7%</strong> of adults can read and write (2024). The gap is in the years
    after: only about eight in ten teenagers are still in school at 16–18.</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Literacy, 2019–2024</h2>
      <p class="card-sub">Adults aged 15 and over who can read and write, percent.</p>
      <div id="chart-literacy"></div>
      ${sourceLine('BPS, SUSENAS.')}
    </section>
    <section class="card">
      <h2>Mean years of schooling, 2019–2024</h2>
      <p class="card-sub">Average years of formal schooling, population aged 25 and over.</p>
      <div id="chart-schooling"></div>
      ${sourceLine('BPS, SUSENAS.')}
    </section>
  </div>
  <section class="card">
    <h2>Who is in school, 2024</h2>
    <p class="card-sub">School participation rate (APS) by age group, percent of children enrolled.</p>
    <div id="chart-participation"></div>
    ${sourceLine('BPS, SUSENAS 2024.')}
  </section>
  <section class="card">
    <h2>Reading the numbers</h2>
    <p>Indonesia made nine years of schooling compulsory and free at public schools,
    and enrolment at primary level is effectively universal. The fall-off starts
    after junior secondary: at 16–18, cost, distance and work pull teenagers out.
    Mean years of schooling — 9.1 years in 2024 — is the figure the government
    watches most closely, because it moves only when the older cohorts who left
    school early are replaced by better-schooled ones.</p>
  </section>`;
}

export function regionsPage() {
  return `
  <section class="page-head">
    <h1>Regions</h1>
    <p class="lede">All <strong>38 provinces</strong>, from West Java's 50.3 million people to North
    Kalimantan's 0.8 million. Search, or click a column heading to sort.</p>
  </section>
  <section class="card">
    <div class="table-tools">
      <label class="search-label" for="region-search">Search provinces</label>
      <input id="region-search" type="search" placeholder="Type a province or capital…" autocomplete="off">
      <p class="table-count" id="region-count" aria-live="polite"></p>
    </div>
    <div class="table-wrap">
      <table class="data-table sortable" id="regions-table">
        <thead><tr>
          <th data-key="name">Province</th>
          <th data-key="capital">Capital</th>
          <th data-key="pop" class="num">Population 2024 (m)</th>
          <th data-key="area" class="num">Area (km²)</th>
          <th data-key="density" class="num">Density (/km²)</th>
          <th data-key="share" class="num">Share of Indonesia</th>
        </tr></thead>
        <tbody id="regions-body"></tbody>
      </table>
    </div>
    ${sourceLine('BPS mid-2024 population estimates; official land areas. Density is population ÷ area. Figures rounded; shares may not sum to 100%.')}
  </section>
  <section class="card">
    <h2>The five largest provinces</h2>
    <div id="chart-top5"></div>
    ${sourceLine('BPS mid-2024 population estimates.')}
  </section>`;
}

export function aboutPage() {
  return `
  <section class="page-head">
    <h1>About this site</h1>
    <p class="lede">Indonesia in Numbers is an independent reference, built to answer the
    questions people actually ask about Indonesia — how many people, how rich,
    how healthy, how schooled — with the figure, the year and the source, every time.</p>
  </section>
  <section class="card">
    <h2>Sources</h2>
    <ul class="sources">
      <li><strong>Statistics Indonesia (BPS)</strong> — Statistik Indonesia 2025; the 2020 Population Census and mid-year population estimates; national accounts; consumer price statistics; SUSENAS (socio-economic survey); Sakernas (labour force survey).</li>
      <li><strong>Ministry of Health</strong> — health facility counts, 2023; the 2024 Indonesian Nutrition Status Survey (SSGI) for stunting.</li>
      <li><strong>BPJS Kesehatan</strong> — coverage of the national health insurance scheme (JKN).</li>
    </ul>
  </section>
  <section class="card">
    <h2>How to read the figures</h2>
    <ul class="sources">
      <li>Figures are <strong>rounded</strong> from the publications above: populations to 0.1 million, rates to two decimals or fewer. Rounded parts may not add exactly to a rounded total.</li>
      <li><strong>Years matter.</strong> Population and GDP figures are mid-year or full-year as labelled; poverty is measured in September, unemployment in August, inflation in December.</li>
      <li><strong>Provinces.</strong> Indonesia has had 38 provinces since the 2022 creation of South, Central, Highland and Southwest Papua. Areas are official land areas; density is population divided by area.</li>
      <li><strong>Nothing here is fetched live.</strong> The site is static files: no network request, no tracking, no cookies. Update the figures by editing <code>app/data.js</code>.</li>
    </ul>
  </section>
  <section class="card">
    <h2>How to cite it</h2>
    <p>“Indonesia in Numbers — population 281.6 million (BPS mid-2024 estimate).”
    Every page names its source next to the figure; cite that source, not this site,
    when the number matters.</p>
  </section>`;
}

// Mount charts and controls for the page that was just rendered.
export function mountPage(route) {
  const byId = (id) => document.getElementById(id);
  const pop = (id) => {
    const el = byId(id);
    if (el) el.appendChild(lineChart(POPULATION_SERIES.map((p) => ({ year: p.year, value: p.millions })), {
      label: 'Population of Indonesia, 2019 to 2024, in millions',
      valueLabel: (v) => v.toFixed(1),
    }));
  };
  const gdp = (id) => {
    const el = byId(id);
    if (el) el.appendChild(barChart(GDP_GROWTH_SERIES.map((p) => ({ year: p.year, value: p.pct })), {
      label: 'Real GDP growth of Indonesia, 2019 to 2024, in percent',
      valueLabel: (v) => v.toFixed(2), unit: '%',
    }));
  };
  const top5 = (id) => {
    const el = byId(id);
    if (el) el.appendChild(hbarChart(topProvinces(5).map((p) => ({ name: p.name, value: p.pop })), {
      label: 'Five largest provinces by population, 2024',
      valueLabel: (v) => v.toFixed(1), unit: 'm',
    }));
  };

  if (route === 'home' || route === 'population') pop('chart-population');
  if (route === 'home' || route === 'economy') gdp('chart-gdp');
  if (route === 'home' || route === 'regions') top5('chart-top5');
  if (route === 'population') {
    const el = byId('chart-age');
    if (el) el.appendChild(hbarChart(AGE_GROUPS.map((a) => ({ name: a.group, value: a.pct })), {
      label: 'Age structure of Indonesia, 2024', valueLabel: (v) => v.toFixed(1), unit: '%',
    }));
  }
  if (route === 'economy') {
    const inf = byId('chart-inflation');
    if (inf) inf.appendChild(lineChart(INFLATION_SERIES.map((p) => ({ year: p.year, value: p.pct })), {
      label: 'Inflation in Indonesia, 2019 to 2024, percent', valueLabel: (v) => v.toFixed(2), unit: '%',
    }));
    const sec = byId('chart-sectors');
    if (sec) sec.appendChild(hbarChart(GDP_SECTORS.map((s) => ({ name: s.name, value: s.pct })), {
      label: 'Share of GDP by industry, 2024', valueLabel: (v) => v.toFixed(1), unit: '%', labelWidth: 230,
    }));
    const pov = byId('chart-poverty');
    if (pov) pov.appendChild(lineChart(POVERTY_SERIES.map((p) => ({ year: p.year, value: p.pct })), {
      label: 'Poverty rate in Indonesia, 2019 to 2024, percent', valueLabel: (v) => v.toFixed(2), unit: '%',
    }));
  }
  if (route === 'education') {
    const lit = byId('chart-literacy');
    if (lit) lit.appendChild(lineChart(LITERACY_SERIES.map((p) => ({ year: p.year, value: p.pct })), {
      label: 'Adult literacy in Indonesia, 2019 to 2024, percent', valueLabel: (v) => v.toFixed(1), unit: '%',
    }));
    const sch = byId('chart-schooling');
    if (sch) sch.appendChild(lineChart(SCHOOLING_SERIES.map((p) => ({ year: p.year, value: p.years })), {
      label: 'Mean years of schooling in Indonesia, 2019 to 2024', valueLabel: (v) => v.toFixed(1),
    }));
    const par = byId('chart-participation');
    if (par) par.appendChild(hbarChart(PARTICIPATION.map((p) => ({ name: p.group, value: p.pct })), {
      label: 'School participation by age group, 2024', valueLabel: (v) => v.toFixed(1), unit: '%',
    }));
  }
  if (route === 'home') setupYearPicker();
  if (route === 'regions') setupRegionsTable();
}

// Home page year picker: buttons highlight a year and show its detail.
function setupYearPicker() {
  const detail = document.getElementById('year-detail');
  const buttons = [...document.querySelectorAll('.year-btn')];
  if (!detail || buttons.length === 0) return;
  const show = (year) => {
    const p = POPULATION_SERIES.find((r) => r.year === year);
    const g = GDP_GROWTH_SERIES.find((r) => r.year === year);
    const i = POPULATION_SERIES.indexOf(p);
    const prev = POPULATION_SERIES[i - 1];
    const growth = prev ? (((p.millions - prev.millions) / prev.millions) * 100).toFixed(2) : '—';
    detail.innerHTML = `<strong>${p.year}:</strong> ${p.millions.toFixed(1)} million people` +
      ` (up ${growth}% on the year before) · real GDP grew ${g ? g.pct.toFixed(2) + '%' : '—'}.`;
    buttons.forEach((b) => b.classList.toggle('active', Number(b.dataset.year) === year));
  };
  buttons.forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.year))));
  show(2024);
}

// Regions page: searchable, sortable province table.
function setupRegionsTable() {
  const body = document.getElementById('regions-body');
  const search = document.getElementById('region-search');
  const count = document.getElementById('region-count');
  const table = document.getElementById('regions-table');
  if (!body || !table) return;
  const total = POPULATION_SERIES[POPULATION_SERIES.length - 1].millions;
  const rows = PROVINCES.map((p) => ({
    ...p,
    density: (p.pop * 1e6) / p.area,
    share: (p.pop / total) * 100,
  }));
  let sortKey = 'pop';
  let sortDir = -1;
  const render = () => {
    const q = (search.value || '').trim().toLowerCase();
    const filtered = rows
      .filter((r) => !q || r.name.toLowerCase().includes(q) || r.capital.toLowerCase().includes(q))
      .sort((a, b) => (a[sortKey] < b[sortKey] ? -1 : a[sortKey] > b[sortKey] ? 1 : 0) * sortDir);
    body.innerHTML = filtered.map((r) => `<tr>
      <td>${r.name}</td><td>${r.capital}</td>
      <td class="num">${r.pop.toFixed(1)}</td>
      <td class="num">${r.area.toLocaleString('en-US')}</td>
      <td class="num">${Math.round(r.density).toLocaleString('en-US')}</td>
      <td class="num">${r.share.toFixed(1)}%</td></tr>`).join('');
    count.textContent = `Showing ${filtered.length} of ${rows.length} provinces`;
    table.querySelectorAll('th').forEach((th) => {
      th.classList.toggle('sorted', th.dataset.key === sortKey);
      th.textContent = th.textContent.replace(/ [▲▼]$/, '') + (th.dataset.key === sortKey ? (sortDir === 1 ? ' ▲' : ' ▼') : '');
    });
  };
  table.querySelectorAll('th').forEach((th) => th.addEventListener('click', () => {
    const key = th.dataset.key;
    if (key === sortKey) sortDir *= -1;
    else { sortKey = key; sortDir = key === 'name' || key === 'capital' ? 1 : -1; }
    render();
  }));
  search.addEventListener('input', render);
  render();
}
