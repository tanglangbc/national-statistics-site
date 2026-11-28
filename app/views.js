// View renderers for Statline. All content is local data from data.js.
import { COUNTRIES, CATEGORIES, INDICATORS, COMPARE_ROWS, SOURCES, indicatorsFor, findIndicator } from './data.js';
import { lineChart, sparkline, pairedBars, fmt } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function decimalsFor(ind) {
  if (ind.seriesUnit === '%' || ind.seriesUnit === 'million') return ind.id === 'population' ? 2 : 1;
  return 0;
}

export function cardHTML(ind) {
  const color = ind.country === 'cn' ? '#0f766e' : '#b3541e';
  const chart = ind.series
    ? `<div class="spark">${sparkline(ind.series, color)}</div>`
    : `<div class="spark single"><span>One verified observation — no series chart</span></div>`;
  return `<article class="card">
    <h3><a href="#/indicator/${ind.country}/${ind.id}">${esc(ind.name)}</a></h3>
    <p class="card-value">${esc(ind.value)} <span class="card-unit">${esc(ind.unit)}</span></p>
    <p class="card-change">${ind.change ? esc(ind.change) : ''} <span class="card-asof">· ${esc(ind.asOf)}</span></p>
    ${chart}
    <p class="card-blurb">${esc(ind.blurb)}</p>
    <p class="card-source">Source: ${esc(ind.source)}</p>
    <p class="card-link"><a href="#/indicator/${ind.country}/${ind.id}">See the chart and data →</a></p>
  </article>`;
}

export function homeView(state) {
  const country = COUNTRIES[state.country];
  let list = indicatorsFor(state.country);
  if (state.category !== 'all') list = list.filter((d) => d.category === state.category);
  if (state.query) {
    const q = state.query.toLowerCase();
    list = list.filter((d) => `${d.name} ${d.short} ${d.keywords} ${d.value}`.toLowerCase().includes(q));
  }
  const sorted = [...list];
  if (state.sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
  const cats = CATEGORIES.map((c) => `<option value="${c.id}"${state.category === c.id ? ' selected' : ''}>${c.label}</option>`).join('');
  const cards = sorted.length
    ? sorted.map(cardHTML).join('')
    : `<p class="empty">No indicator matches “${esc(state.query)}”. Try another word, or <button type="button" class="linklike" data-clear>clear the search</button>.</p>`;
  const other = state.country === 'cn' ? 'us' : 'cn';
  return `
  <section class="hero">
    <p class="kicker">NATIONAL STATISTICS · VERIFIED AT THE SOURCE</p>
    <h1>${esc(country.name)} in numbers</h1>
    <p class="lede">${esc(country.blurb)}</p>
    <p class="asof-line">All headline figures: ${esc(country.asOf)}. Every figure names its publisher and release date.</p>
    <div class="country-tabs" role="tablist" aria-label="Country">
      <button type="button" role="tab" aria-selected="${state.country === 'cn'}" data-country="cn" class="${state.country === 'cn' ? 'active' : ''}">China</button>
      <button type="button" role="tab" aria-selected="${state.country === 'us'}" data-country="us" class="${state.country === 'us' ? 'active' : ''}">United States</button>
    </div>
  </section>

  <aside class="latest">
    <strong>${esc(country.latest.title)}</strong> — ${esc(country.latest.text)}
    <span class="latest-source">(${esc(country.latest.source)})</span>
    <a class="latest-link" href="#/compare">Compare China and the U.S. →</a>
  </aside>

  <section class="controls" aria-label="Search and filter indicators">
    <label>Search <input id="q" type="search" placeholder="Try “gdp”, “inflation”, “jobs”…" value="${esc(state.query)}"></label>
    <label>Category <select id="cat"><option value="all">All categories</option>${cats}</select></label>
    <label>Sort <select id="sort"><option value="default">As listed</option><option value="name"${state.sort === 'name' ? ' selected' : ''}>A–Z</option></select></label>
    <button id="clear" type="button">Clear filters</button>
  </section>
  <p class="count" aria-live="polite">Showing ${sorted.length} of ${indicatorsFor(state.country).length} indicators · ${esc(country.name)}</p>

  <section class="cards">${cards}</section>

  <section class="cta-row">
    <a class="cta" href="#/compare">Compare China &amp; the United States →</a>
    <a class="cta ghost" href="#/sources">Where every number comes from →</a>
  </section>`;
}

export function indicatorView(countryCode, id) {
  const ind = findIndicator(countryCode, id);
  const country = COUNTRIES[countryCode];
  if (!ind || !country) {
    return `<section class="narrow"><h1>Indicator not found</h1><p>That indicator does not exist. <a href="#/">Back to the dashboard</a>.</p></section>`;
  }
  const color = ind.country === 'cn' ? '#0f766e' : '#b3541e';
  const other = ind.country === 'cn' ? 'us' : 'cn';
  const twin = findIndicator(other, id);
  const chartBlock = ind.series
    ? `<figure class="chart">
        ${lineChart(ind.series, { color, decimals: decimalsFor(ind), unit: ind.seriesUnit, label: `${ind.name}, ${ind.series[0].year}–${ind.series[ind.series.length - 1].year}` })}
        <figcaption>${esc(ind.seriesNote)} Values: ${ind.series.map((p) => `${p.year} ${fmt(p.value, decimalsFor(ind))}`).join(' · ')}.</figcaption>
      </figure>
      <h2>Data table</h2>
      <table class="data-table">
        <thead><tr><th>Year</th><th>${esc(ind.name)} (${esc(ind.seriesUnit)})</th></tr></thead>
        <tbody>${ind.series.map((p) => `<tr><td>${p.year}</td><td>${fmt(p.value, decimalsFor(ind))}</td></tr>`).join('')}</tbody>
      </table>`
    : `<div class="single-note"><p><strong>One verified observation.</strong> ${esc(ind.seriesNote)}</p>
       <p class="big-single">${esc(ind.value)} <span>${esc(ind.unit)}</span></p>
       <p>${esc(ind.asOf)}${ind.change ? ` · ${esc(ind.change)}` : ''}</p></div>`;
  const related = indicatorsFor(ind.country).filter((d) => d.id !== ind.id && d.category === ind.category);
  return `
  <nav class="crumbs"><a href="#/">All indicators</a> › <a href="#/" data-country-link="${ind.country}">${esc(country.name)}</a> › ${esc(ind.name)}</nav>
  <section class="detail">
    <p class="kicker">${esc(country.name.toUpperCase())} · ${esc(CATEGORIES.find((c) => c.id === ind.category)?.label ?? '')}</p>
    <h1>${esc(ind.name)}</h1>
    <p class="big-value">${esc(ind.value)} <span>${esc(ind.unit)}</span></p>
    <p class="detail-meta">${ind.change ? esc(ind.change) + ' · ' : ''}${esc(ind.asOf)}</p>
    <p class="lede">${esc(ind.blurb)}</p>
    ${chartBlock}
    <h2>What this measures</h2>
    <p>${esc(ind.definition)}</p>
    <h2>Source</h2>
    <p class="source-box"><strong>${esc(ind.source)}</strong> — ${esc(ind.sourceDetail)}</p>
    <p class="source-box">Figures on this page were checked on 28–29 November 2026. If a newer release supersedes them, this page is out of date — check the publisher.</p>
    ${twin ? `<p class="twin-link"><a href="#/indicator/${other}/${id}">Same indicator for ${esc(COUNTRIES[other].name)} →</a></p>` : ''}
    ${related.length ? `<h2>More ${esc(CATEGORIES.find((c) => c.id === ind.category)?.label ?? '')} indicators</h2>
    <ul class="related">${related.map((d) => `<li><a href="#/indicator/${d.country}/${d.id}">${esc(d.name)}</a> — ${esc(d.value)} ${esc(d.unit)} (${esc(d.asOf)})</li>`).join('')}</ul>` : ''}
    <p><a href="#/compare">Compare China and the U.S. →</a></p>
  </section>`;
}

export function compareView() {
  const rows = COMPARE_ROWS.map((r) => {
    const href = `#/indicator/cn/${r.id}`;
    return `<section class="compare-row">
      <h2><a href="${href}">${esc(r.label)}</a> <span class="compare-unit">(${esc(r.unit)})</span></h2>
      ${pairedBars(r.cnV, r.usV, r.unit, r.decimals ?? 0)}
      <p class="compare-values"><strong>China:</strong> ${esc(r.cn)} &nbsp;·&nbsp; <strong>United States:</strong> ${esc(r.us)}</p>
      <p class="compare-note">${esc(r.note)}</p>
    </section>`;
  }).join('');
  return `
  <section class="narrow">
    <p class="kicker">HEAD TO HEAD · 2024</p>
    <h1>China vs the United States</h1>
    <p class="lede">Six headline indicators, same year, side by side. Bars in each row share that row’s own scale — never compare a bar from one row with a bar from another.</p>
    ${rows}
    <h2>Reading this page</h2>
    <p>China’s economy is smaller in dollars but growing faster; its population is four times larger, so GDP per person is far lower. Inflation in China was near zero in 2024 while U.S. prices rose 2.9%. Unemployment uses each country’s own official definition — China’s is the surveyed urban rate, the U.S. rate covers the whole civilian labour force — so the two are close cousins, not twins.</p>
    <p><a href="#/">Back to the dashboard →</a></p>
  </section>`;
}

export function sourcesView() {
  return `
  <section class="narrow">
    <p class="kicker">METHOD &amp; SOURCES</p>
    <h1>Where every number comes from</h1>
    <p class="lede">Every figure on this site was read from the publisher named beside it and checked on 28–29 November 2026. Nothing is estimated, modelled, or copied from another statistics site. Where only one year could be verified, the page says so and draws no chart.</p>
    <table class="data-table sources-table">
      <thead><tr><th>Publisher</th><th>Release</th><th>Date</th><th>What it covers here</th></tr></thead>
      <tbody>${SOURCES.map((s) => `<tr><td>${esc(s.publisher)}</td><td>${esc(s.release)}</td><td>${esc(s.date)}</td><td>${esc(s.covers)}</td></tr>`).join('')}</tbody>
    </table>
    <h2>What “verified” means here</h2>
    <ul>
      <li>Headline figures come from the statistical office itself (China’s NBS, the U.S. BEA, BLS and Census Bureau) or from the IMF / World Bank / OECD republishing them.</li>
      <li>Series values are the publisher’s own annual figures, in the publisher’s own units.</li>
      <li>U.S. GDP per capita by year is the one calculated series: BEA GDP divided by Census population, labelled as calculated on its page.</li>
      <li>China’s 2024 GDP is shown on the preliminary figure (¥134,908.4bn) with the final verification (¥134,806.6bn) noted — growth is 5.0% on either basis.</li>
    </ul>
    <p><a href="#/">Back to the dashboard →</a></p>
  </section>`;
}

export function aboutView() {
  return `
  <section class="narrow">
    <p class="kicker">ABOUT STATLINE</p>
    <h1>About this site</h1>
    <p class="lede">Statline is a small, fast statistics reader: pick a country, pick an indicator, see the number, the chart, the table and the source — nothing else.</p>
    <h2>How it works</h2>
    <ul>
      <li>Every figure lives in the site’s own files. The site makes no network request at all — no analytics, no fonts, no chart library.</li>
      <li>Charts are hand-drawn SVG from the same numbers shown in the tables.</li>
      <li>Search filters the indicator cards; category and sort controls reorder them; every indicator has its own linkable page.</li>
    </ul>
    <h2>What it is not</h2>
    <p>Not a news site and not a forecast: it reports what the statistical offices have published, with the release date beside each figure. Figures are full-year 2024 unless a page says otherwise.</p>
    <p class="fine">Statline is an independent project built for make.fun’s “Make the best national statistics site” bounty. It is not affiliated with any statistical office named here.</p>
    <p><a href="#/">Back to the dashboard →</a></p>
  </section>`;
}

export { INDICATORS };
