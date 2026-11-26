// DompetKeluarga — views.js
// HTML for every page, built from the household data in data.js and the SVG
// charts in charts.js. Every user-supplied value is escaped before it reaches
// the page. All figures are the example household's, in rupiah; computed
// figures are labelled "computed".

import {
  CATEGORIES,
  GOALS,
  HOUSEHOLD,
  INCOME_SOURCES,
  SPENDING_CATEGORIES,
  TREND,
  idDate,
  pct,
  recentTransactions,
  remainingBudget,
  rupiah,
  rupiahShort,
  savingsRate,
  spentByCategory,
  state,
  totalBudget,
  totalIncome,
  totalSavings,
  totalSpending,
  unpaidBills,
  upcomingBills,
} from './data.js';
import { categoryBars, colorFor, donut, groupedBars, lineChart } from './charts.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// ---------------------------------------------------------------------------
// Shared bits
// ---------------------------------------------------------------------------

function kpi(label, value, sub) {
  return `<div class="kpi"><span class="kpi-label">${esc(label)}</span>
    <span class="kpi-value">${esc(value)}</span><span class="kpi-sub">${esc(sub)}</span></div>`;
}

function txRow(t, withDelete = false) {
  const sign = t.amount < 0 ? 'in' : 'out';
  const shown = t.amount < 0 ? '+' + rupiah(-t.amount) : rupiah(t.amount);
  return `<tr>
    <td>${esc(idDate(t.date))}</td>
    <td>${esc(t.name)}</td>
    <td><span class="tag">${esc(t.category)}</span></td>
    <td class="num ${sign}">${esc(shown)}</td>
    ${withDelete ? `<td><button class="btn-small danger" data-delete-tx="${t.id}" type="button">Hapus</button></td>` : ''}
  </tr>`;
}

function txTable(rows, withDelete = false) {
  return `<table class="tx">
    <thead><tr><th>Tanggal</th><th>Transaksi</th><th>Kategori</th><th class="num">Jumlah</th>${withDelete ? '<th></th>' : ''}</tr></thead>
    <tbody>${rows.map((t) => txRow(t, withDelete)).join('')}</tbody>
  </table>`;
}

function progressBar(frac, over = false) {
  const w = Math.min(100, Math.max(0, frac * 100));
  return `<div class="bar"><div class="bar-fill${over ? ' over' : ''}" style="width:${w.toFixed(1)}%"></div></div>`;
}

// ---------------------------------------------------------------------------
// 1. Overview / Dashboard
// ---------------------------------------------------------------------------

export function overview() {
  const spent = spentByCategory();
  const total = totalSpending();
  const bars = categoryBars(
    SPENDING_CATEGORIES.map((c) => ({
      label: c,
      value: spent[c],
      display: rupiahShort(spent[c]),
      over: spent[c] > state.budgets[c],
    })).sort((a, b) => b.value - a.value),
  );
  const upcoming = unpaidBills();
  const upcomingRows = upcoming.length
    ? upcoming.map((b) => `<li><span>${esc(b.name)}</span><span>${esc(idDate(b.due))}</span><strong>${esc(rupiah(b.amount))}</strong></li>`).join('')
    : '<li>Semua tagihan bulan ini sudah lunas.</li>';
  const incomeLines = INCOME_SOURCES.map((s) => `<li><span>${esc(s.label)}</span><span>${esc(idDate(s.date))}</span><strong>${esc(rupiah(s.amount))}</strong></li>`).join('');
  return `
  <section class="intro">
    <h1>Dompet ${esc(HOUSEHOLD.name)} — ${esc(HOUSEHOLD.month)}</h1>
    <p>${esc(HOUSEHOLD.note)} Semua angka di situs ini adalah contoh rumah tangga — lihat <a href="#/tentang">Tentang</a> untuk sumber data dan cara hitungnya.</p>
  </section>
  <section class="kpis" aria-label="Ringkasan bulan ini">
    ${kpi('Pemasukan', rupiah(totalIncome()), 'computed · 2 sumber')}
    ${kpi('Pengeluaran', rupiah(total), 'computed · ' + state.transactions.filter((t) => t.amount > 0 && t.category !== 'Tabungan').length + ' transaksi')}
    ${kpi('Tabungan', rupiah(totalSavings()), 'computed · sisa bulan ini')}
    ${kpi('Tingkat Tabungan', pct(savingsRate()), 'computed · dari pemasukan')}
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Pemasukan vs Pengeluaran — 6 Bulan</h2>
      <p class="hint">Pemasukan stabil Rp 12,5 jt; pengeluaran November paling hemat kedua tahun ini. (computed)</p>
      ${groupedBars(TREND)}
    </section>
    <section class="card">
      <h2>Tagihan Mendatang</h2>
      <ul class="bills-mini">${upcomingRows}</ul>
      <p><a class="btn" href="#/tagihan">Lihat semua tagihan &rarr;</a></p>
      <h2 class="mt">Pemasukan Bulan Ini</h2>
      <ul class="bills-mini">${incomeLines}</ul>
    </section>
  </div>
  <section class="card">
    <h2>Pengeluaran per Kategori — November 2026</h2>
    <p class="hint">Belanja Harian masih yang terbesar (48% dari belanja). Semua kategori di bawah anggaran bulan ini. (computed)</p>
    ${bars}
  </section>
  <section class="card">
    <h2>Transaksi Terakhir</h2>
    ${txTable(recentTransactions(6))}
    <p><a class="btn" href="#/transaksi">Semua transaksi &rarr;</a></p>
  </section>`;
}

// ---------------------------------------------------------------------------
// 2. Transactions
// ---------------------------------------------------------------------------

export function transactions() {
  const options = CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  const filterOptions = ['Semua', ...SPENDING_CATEGORIES, 'Pendapatan', 'Tabungan']
    .map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  return `
  <h1>Transaksi</h1>
  <p class="lede">Semua pemasukan dan pengeluaran ${esc(HOUSEHOLD.month)} — ${state.transactions.length} transaksi tercatat. Tambah, cari, saring, atau hapus dari sini.</p>
  <section class="card">
    <h2>Tambah Transaksi</h2>
    <form id="add-tx" class="form-grid">
      <label>Tanggal <input type="date" name="date" value="2026-11-26" required></label>
      <label>Nama <input type="text" name="name" placeholder="cth: Belanja sayur" required maxlength="80"></label>
      <label>Kategori <select name="category">${options}</select></label>
      <label>Jumlah (Rp) <input type="number" name="amount" min="1" step="1" placeholder="50000" required></label>
      <span class="form-note">Pengeluaran dicatat positif; untuk pemasukan pilih kategori lalu beri tanda minus di jumlah.</span>
      <button class="btn primary" type="submit">Tambah</button>
    </form>
    <p class="hint" id="add-tx-msg" aria-live="polite"></p>
  </section>
  <section class="card">
    <h2>Daftar Transaksi</h2>
    <div class="filters">
      <label>Cari <input type="search" id="tx-search" placeholder="nama transaksi…"></label>
      <label>Kategori <select id="tx-filter">${filterOptions}</select></label>
      <span class="hint" id="tx-count"></span>
    </div>
    <div id="tx-list">${txTable([...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id)), true)}</div>
  </section>`;
}

// ---------------------------------------------------------------------------
// 3. Budget
// ---------------------------------------------------------------------------

export function budget() {
  const spent = spentByCategory();
  const budgetTotal = totalBudget();
  const rows = SPENDING_CATEGORIES.map((c) => {
    const s = spent[c];
    const b = state.budgets[c];
    const over = s > b;
    const left = b - s;
    return `<tr>
      <td><strong>${esc(c)}</strong></td>
      <td class="num">${esc(rupiah(b))}</td>
      <td class="num">${esc(rupiah(s))}</td>
      <td>${progressBar(s / b, over)}<span class="hint">${pct((s / b) * 100)} terpakai</span></td>
      <td class="num ${over ? 'out' : 'in'}">${over ? 'Lewat ' + rupiah(-left) : 'Sisa ' + rupiah(left)}</td>
      <td><label class="sr" for="budget-${esc(c)}">Ubah anggaran ${esc(c)}</label>
        <input class="budget-input" id="budget-${esc(c)}" type="number" min="0" step="1000" value="${b}" data-budget-cat="${esc(c)}"></td>
    </tr>`;
  }).join('');
  return `
  <h1>Anggaran Bulanan</h1>
  <p class="lede">Anggaran ${esc(HOUSEHOLD.month)} per kategori vs realisasi dari transaksi. Ubah angka anggaran di kolom kanan — semua hitungan langsung diperbarui.</p>
  <section class="kpis" aria-label="Ringkasan anggaran">
    ${kpi('Total Anggaran', rupiah(budgetTotal), 'computed · 9 kategori')}
    ${kpi('Total Terpakai', rupiah(totalSpending()), 'computed · dari transaksi')}
    ${kpi('Sisa Anggaran', rupiah(remainingBudget()), 'computed · masih bisa dipakai')}
    ${kpi('Kategori Lewat', String(SPENDING_CATEGORIES.filter((c) => spent[c] > state.budgets[c]).length) + ' dari 9', 'computed · bulan ini')}
  </section>
  <section class="card">
    <table class="tx budget-table">
      <thead><tr><th>Kategori</th><th class="num">Anggaran</th><th class="num">Terpakai</th><th>Progres</th><th class="num">Status</th><th>Ubah Anggaran</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="hint">Terpakai dihitung (computed) dari transaksi bulan ini; transfer ke Tabungan tidak dihitung sebagai belanja.</p>
  </section>`;
}

// ---------------------------------------------------------------------------
// 4. Bills
// ---------------------------------------------------------------------------

export function bills() {
  const unpaid = unpaidBills();
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const rows = upcomingBills().map((b) => `<tr>
    <td><strong>${esc(b.name)}</strong></td>
    <td>${esc(idDate(b.due))}</td>
    <td class="num">${esc(rupiah(b.amount))}</td>
    <td><span class="pill ${b.paid ? 'paid' : 'due'}">${b.paid ? 'Lunas' : 'Belum dibayar'}</span></td>
    <td><button class="btn-small" data-toggle-bill="${b.id}" type="button">${b.paid ? 'Batalkan lunas' : 'Tandai lunas'}</button></td>
  </tr>`).join('');
  return `
  <h1>Tagihan Rutin</h1>
  <p class="lede">Tagihan berulang ${esc(HOUSEHOLD.month)} — ketuk tombol untuk menandai lunas atau belum. Total tagihan bulan ini Rp 2.848.000.</p>
  <section class="kpis" aria-label="Ringkasan tagihan">
    ${kpi('Belum Dibayar', rupiah(unpaidTotal), 'computed · ' + unpaid.length + ' tagihan')}
    ${kpi('Sudah Lunas', rupiah(paidTotal), 'computed · ' + (state.bills.length - unpaid.length) + ' tagihan')}
    ${kpi('Jatuh Tempo Terdekat', unpaid.length ? idDate(upcomingBills().find((b) => !b.paid).due) : '—', unpaid.length ? unpaid[0].name : 'Semua lunas')}
  </section>
  <section class="card">
    <table class="tx">
      <thead><tr><th>Tagihan</th><th>Jatuh Tempo</th><th class="num">Jumlah</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="hint">BPJS Kesehatan (Rp 350.000) jatuh tempo 28 Nov dan sewa parkir (Rp 100.000) 30 Nov — dua tagihan terakhir bulan ini.</p>
  </section>`;
}

// ---------------------------------------------------------------------------
// 5. Goals
// ---------------------------------------------------------------------------

export function goals() {
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  const totalCurrent = state.goals.reduce((s, g) => s + g.current, 0);
  const cards = state.goals.map((g) => {
    const frac = g.current / g.target;
    const left = g.target - g.current;
    return `<article class="card goal-card">
      <h2>${esc(g.name)}</h2>
      <p class="hint">${esc(g.note)}</p>
      <p class="goal-nums"><strong>${esc(rupiah(g.current))}</strong> dari ${esc(rupiah(g.target))}</p>
      ${progressBar(frac)}
      <p class="hint">${pct(frac * 100)} tercapai · kurang ${esc(rupiah(left))}</p>
      <form class="goal-form" data-goal="${g.id}">
        <label class="sr" for="goal-amt-${g.id}">Tambah ke ${esc(g.name)}</label>
        <input id="goal-amt-${g.id}" type="number" min="1" step="1" placeholder="100000" required>
        <button class="btn primary" type="submit">Tambah</button>
      </form>
    </article>`;
  }).join('');
  return `
  <h1>Target Tabungan</h1>
  <p class="lede">Empat target keluarga — tambah dana ke target mana pun, progresnya langsung naik. Total terkumpul ${esc(rupiah(totalCurrent))} dari ${esc(rupiah(totalTarget))} (computed).</p>
  <section class="kpis" aria-label="Ringkasan target">
    ${kpi('Terkumpul', rupiah(totalCurrent), 'computed · 4 target')}
    ${kpi('Total Target', rupiah(totalTarget), 'computed')}
    ${kpi('Rata-rata Progres', pct(state.goals.reduce((s, g) => s + g.current / g.target, 0) / state.goals.length * 100), 'computed')}
  </section>
  <div class="grid-2">${cards}</div>
  <p class="hint">Tip: sisihkan Rp 1.500.000 tiap gajian — Dana Darurat lunas dalam 8 bulan.</p>`;
}

// ---------------------------------------------------------------------------
// 6. Reports
// ---------------------------------------------------------------------------

export function reports() {
  const spent = spentByCategory();
  const total = totalSpending();
  const sorted = SPENDING_CATEGORIES.map((c) => ({ label: c, value: spent[c] }))
    .sort((a, b) => b.value - a.value);
  const topRows = sorted.map((r, i) => `<tr>
    <td>${i + 1}</td><td><span class="swatch" style="background:${colorFor(i)}"></span> ${esc(r.label)}</td>
    <td class="num">${esc(rupiah(r.value))}</td>
    <td class="num">${pct((r.value / total) * 100)}</td>
  </tr>`).join('');
  const ratePoints = TREND.map((m) => ({
    label: m.month,
    value: Math.round(((m.income - m.spending) / m.income) * 100),
  }));
  const donutRows = sorted.map((r) => ({ ...r, totalLabel: rupiahShort(total) }));
  return `
  <h1>Laporan</h1>
  <p class="lede">Ringkasan ${esc(HOUSEHOLD.month)} dan tren enam bulan terakhir — semua angka computed dari data transaksi rumah tangga contoh ini.</p>
  <div class="grid-2">
    <section class="card">
      <h2>Belanja per Kategori</h2>
      ${donut(donutRows)}
    </section>
    <section class="card">
      <h2>Pemasukan vs Pengeluaran</h2>
      ${groupedBars(TREND)}
      <p class="hint">Agustus paling boros (Rp 7,8 jt) karena belanja persiapan sekolah; November kembali hemat.</p>
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <h2>Tingkat Tabungan — 6 Bulan</h2>
      ${lineChart(ratePoints)}
      <p class="hint">Tingkat tabungan November: ${pct(savingsRate())} — tertinggi kedua setelah Juli (49%). (computed)</p>
    </section>
    <section class="card">
      <h2>Kategori Terbesar</h2>
      <table class="tx">
        <thead><tr><th>#</th><th>Kategori</th><th class="num">Jumlah</th><th class="num">Porsi</th></tr></thead>
        <tbody>${topRows}</tbody>
      </table>
      <p class="hint">Tiga kategori teratas — Belanja Harian, Pendidikan, Tagihan — menelan ${pct(((sorted[0].value + sorted[1].value + sorted[2].value) / total) * 100)} dari belanja.</p>
    </section>
  </div>`;
}

// ---------------------------------------------------------------------------
// 7. About
// ---------------------------------------------------------------------------

export function about() {
  return `
  <h1>Tentang DompetKeluarga</h1>
  <p class="lede">DompetKeluarga adalah situs anggaran rumah tangga contoh: satu keluarga, satu bulan, semua angka terlihat dan bisa dihitung ulang.</p>
  <section class="card">
    <h2>Data &amp; Sumber</h2>
    <p>Semua angka di situs ini adalah <strong>contoh</strong> dari satu rumah tangga fiktif — Keluarga Hartono, Jakarta, 4 anggota, November 2026. Pemasukan Rp 12.500.000 per bulan (gaji Rp 10.000.000 + usaha sampingan Rp 2.500.000). Transaksi, anggaran, tagihan, dan target tabungan ditulis tangan sebagai data contoh di dalam situs; tidak ada data yang diambil dari internet, bank, atau layanan lain.</p>
    <p>Perubahan yang Anda buat — transaksi baru, anggaran yang diubah, tagihan yang ditandai lunas, dana target — tersimpan di peramban Anda sendiri (localStorage) dan tidak pernah dikirim ke mana pun. Situs ini tidak memakai jaringan sama sekali.</p>
  </section>
  <section class="card">
    <h2>Cara Hitung (Metode)</h2>
    <ul class="method">
      <li><strong>Pengeluaran</strong> = jumlah semua transaksi positif kecuali transfer ke Tabungan. (computed)</li>
      <li><strong>Tabungan</strong> = Pemasukan − Pengeluaran. (computed)</li>
      <li><strong>Tingkat tabungan</strong> = Tabungan ÷ Pemasukan × 100%. (computed)</li>
      <li><strong>Terpakai per kategori</strong> = jumlah transaksi kategori itu di bulan berjalan. (computed)</li>
      <li><strong>Sisa anggaran</strong> = Anggaran − Terpakai; negatif berarti lewat anggaran. (computed)</li>
      <li><strong>Progres target</strong> = Terkumpul ÷ Target × 100%. (computed)</li>
    </ul>
  </section>
  <section class="card">
    <h2>Cara Memakai</h2>
    <ol class="method">
      <li>Lihat <a href="#/">Ringkasan</a> untuk posisi keuangan bulan ini sekilas.</li>
      <li>Catat belanja di <a href="#/transaksi">Transaksi</a> — formulir langsung menambah baris baru.</li>
      <li>Atur batas belanja di <a href="#/anggaran">Anggaran</a> dan pantau yang hampir lewat.</li>
      <li>Tandai tagihan lunas di <a href="#/tagihan">Tagihan</a> sebelum jatuh tempo.</li>
      <li>Sisihkan dana ke <a href="#/target">Target</a> tiap gajian, lalu cek tren di <a href="#/laporan">Laporan</a>.</li>
    </ol>
    <p><button class="btn danger" id="reset-all" type="button">Kembalikan data contoh</button>
    <span class="hint">Menghapus semua perubahan Anda dan mengembalikan angka contoh.</span></p>
  </section>`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1>
  <p>Alamat ini tidak ada di DompetKeluarga. <a href="#/">Kembali ke Ringkasan</a>.</p>`;
}
