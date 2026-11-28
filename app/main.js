// Statline router + controls. Hash routes:
//   #/                          dashboard (China by default)
//   #/us  /  #/cn               dashboard for that country
//   #/indicator/<country>/<id>  indicator detail page
//   #/compare                   China vs United States
//   #/sources                   method & sources
//   #/about                     about this site
import { homeView, indicatorView, compareView, sourcesView, aboutView } from './views.js';

const app = document.getElementById('app');
const state = { country: 'cn', query: '', category: 'all', sort: 'default' };
let lastHash = null;

function render() {
  const hash = window.location.hash || '#/';
  const routeChanged = hash !== lastHash;
  lastHash = hash;
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  let html;
  if (parts.length === 0) {
    html = homeView(state);
  } else if (parts[0] === 'cn' || parts[0] === 'us') {
    state.country = parts[0];
    html = homeView(state);
  } else if (parts[0] === 'indicator' && parts.length === 3) {
    state.country = parts[1] === 'us' ? 'us' : 'cn';
    html = indicatorView(parts[1], parts[2]);
  } else if (parts[0] === 'compare') {
    html = compareView();
  } else if (parts[0] === 'sources') {
    html = sourcesView();
  } else if (parts[0] === 'about') {
    html = aboutView();
  } else {
    html = `<section class="narrow"><h1>Page not found</h1><p>That page does not exist. <a href="#/">Back to the dashboard</a>.</p></section>`;
  }
  app.innerHTML = html;
  if (routeChanged) window.scrollTo(0, 0);
  bindControls();
}

function bindControls() {
  const q = document.getElementById('q');
  if (q) {
    q.addEventListener('input', () => {
      state.query = q.value;
      refreshHomeOnly();
    });
    q.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') e.preventDefault();
    });
  }
  const cat = document.getElementById('cat');
  if (cat) cat.addEventListener('change', () => { state.category = cat.value; render(); });
  const sort = document.getElementById('sort');
  if (sort) sort.addEventListener('change', () => { state.sort = sort.value; render(); });
  const clear = document.getElementById('clear');
  if (clear) clear.addEventListener('click', () => {
    state.query = ''; state.category = 'all'; state.sort = 'default';
    render();
  });
  app.querySelectorAll('[data-country]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.country = btn.dataset.country;
      render();
    });
  });
  app.querySelectorAll('[data-country-link]').forEach((a) => {
    a.addEventListener('click', () => { state.country = a.dataset.countryLink; });
  });
  const clearBtn = app.querySelector('[data-clear]');
  if (clearBtn) clearBtn.addEventListener('click', () => {
    state.query = ''; state.category = 'all'; state.sort = 'default';
    render();
  });
}

// Re-render the home view in place while typing, keeping focus in the search box.
function refreshHomeOnly() {
  const hash = window.location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts.length > 1) return; // not on the dashboard; nothing to refresh
  const active = document.activeElement;
  const wasSearch = active && active.id === 'q';
  const pos = wasSearch ? active.selectionStart : null;
  render();
  if (wasSearch) {
    const q = document.getElementById('q');
    if (q) { q.focus(); q.setSelectionRange(pos, pos); }
  }
}

window.addEventListener('hashchange', render);
render();
