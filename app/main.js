// DompetKeluarga — main.js
// Bootstrap: renders the current hash route, then wires up every control on
// the page (add-transaction form, search/filter, delete buttons, budget
// inputs, bill toggles, goal top-ups, reset). Re-rendering re-wires, so every
// control keeps working after any change.
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  addToGoal,
  addTransaction,
  deleteTransaction,
  resetAll,
  setBudget,
  state,
  toggleBill,
} from './data.js';
import { navHtml, renderInto } from './router.js';

const app = document.getElementById('app');
const nav = document.getElementById('nav');

function txRowHtml(t) {
  const sign = t.amount < 0 ? 'in' : 'out';
  const shown = t.amount < 0 ? '+' + t.amount.toLocaleString('id-ID') : t.amount.toLocaleString('id-ID');
  const date = t.date.split('-');
  const shownDate = `${Number(date[2])} Nov ${date[0]}`;
  const escName = t.name.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const escCat = t.category.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  return `<tr>
    <td>${shownDate}</td>
    <td>${escName}</td>
    <td><span class="tag">${escCat}</span></td>
    <td class="num ${sign}">Rp ${shown}</td>
    <td><button class="btn-small danger" data-delete-tx="${t.id}" type="button">Hapus</button></td>
  </tr>`;
}

function wireDeletes() {
  // Re-wired after every list rebuild: renderTxList replaces the rows, so
  // their buttons are new elements each time.
  app.querySelectorAll('[data-delete-tx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteTransaction(Number(btn.dataset.deleteTx));
      render();
    });
  });
}

function renderTxList() {
  const list = document.getElementById('tx-list');
  const search = document.getElementById('tx-search');
  const filter = document.getElementById('tx-filter');
  const count = document.getElementById('tx-count');
  if (!list) return;
  const q = (search?.value ?? '').trim().toLowerCase();
  const cat = filter?.value ?? 'Semua';
  const rows = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id))
    .filter((t) => (cat === 'Semua' || t.category === cat) && (!q || t.name.toLowerCase().includes(q)));
  list.innerHTML = rows.length
    ? `<table class="tx"><thead><tr><th>Tanggal</th><th>Transaksi</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead><tbody>${rows.map(txRowHtml).join('')}</tbody></table>`
    : '<p class="hint">Tidak ada transaksi yang cocok.</p>';
  if (count) count.textContent = `${rows.length} dari ${state.transactions.length} transaksi`;
  wireDeletes();
}

function wire() {
  // Add-transaction form (Transactions page).
  const form = document.getElementById('add-tx');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      const amount = Number(data.get('amount'));
      const name = String(data.get('name') ?? '').trim();
      if (!name || !(amount > 0) && !(amount < 0)) return;
      addTransaction({
        date: String(data.get('date') || '2026-11-26'),
        name,
        category: String(data.get('category')),
        amount,
      });
      form.reset();
      form.querySelector('[name="date"]').value = '2026-11-26';
      render();
      // Set the confirmation after render(): render rebuilds the page, so
      // the message element must be the fresh one.
      const msg = document.getElementById('add-tx-msg');
      if (msg) msg.textContent = `Ditambahkan: ${name} — Rp ${Math.abs(amount).toLocaleString('id-ID')}.`;
    });
    const search = document.getElementById('tx-search');
    const filter = document.getElementById('tx-filter');
    search?.addEventListener('input', renderTxList);
    filter?.addEventListener('change', renderTxList);
    renderTxList();
  }

  // Delete buttons on pages that list transactions without the filter list
  // (e.g. the Overview's recent-transactions table).
  wireDeletes();

  // Budget inputs: live update on change.
  app.querySelectorAll('[data-budget-cat]').forEach((input) => {
    input.addEventListener('change', () => {
      const value = Number(input.value);
      if (Number.isFinite(value) && value >= 0) {
        setBudget(input.dataset.budgetCat, value);
        render();
      }
    });
  });

  // Bill paid/unpaid toggles.
  app.querySelectorAll('[data-toggle-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleBill(Number(btn.dataset.toggleBill));
      render();
    });
  });

  // Goal top-up forms.
  app.querySelectorAll('.goal-form').forEach((goalForm) => {
    goalForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const input = goalForm.querySelector('input');
      const value = Number(input.value);
      if (Number.isFinite(value) && value > 0) {
        addToGoal(Number(goalForm.dataset.goal), value);
        render();
      }
    });
  });

  // Reset button on the About page.
  document.getElementById('reset-all')?.addEventListener('click', () => {
    resetAll();
    render();
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = renderInto(app, hash);
  if (nav) nav.innerHTML = navHtml(route ? route.hash : '');
  window.scrollTo(0, 0);
  wire();
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
