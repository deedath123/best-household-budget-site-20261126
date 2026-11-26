// DompetKeluarga — router.js
// Hash routing: every page is reached by a nav link, and the route table is
// the single list of pages the site has.

import { about, budget, bills, goals, missing, overview, reports, transactions } from './views.js';

export const ROUTES = [
  { hash: '#/', title: 'Ringkasan', view: overview },
  { hash: '#/transaksi', title: 'Transaksi', view: transactions },
  { hash: '#/anggaran', title: 'Anggaran', view: budget },
  { hash: '#/tagihan', title: 'Tagihan', view: bills },
  { hash: '#/target', title: 'Target', view: goals },
  { hash: '#/laporan', title: 'Laporan', view: reports },
  { hash: '#/tentang', title: 'Tentang', view: about },
];

export function navHtml(currentHash) {
  return ROUTES.map((r) => {
    const active = r.hash === currentHash ? ' aria-current="page"' : '';
    return `<a href="${r.hash}"${active}>${r.title}</a>`;
  }).join('');
}

export function resolve(hash) {
  const clean = (hash || '#/').split('?')[0];
  return ROUTE_MAP.get(clean) ?? null;
}

const ROUTE_MAP = new Map(ROUTES.map((r) => [r.hash, r]));

export function renderInto(app, hash) {
  const route = resolve(hash);
  if (route) {
    document.title = `${route.title} | DompetKeluarga`;
    app.innerHTML = route.view();
    return route;
  }
  document.title = 'Tidak ditemukan | DompetKeluarga';
  app.innerHTML = missing();
  return null;
}
