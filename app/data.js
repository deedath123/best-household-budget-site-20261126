// DompetKeluarga — data.js
// The example household's figures and the tiny state store.
// Every figure here belongs to one invented example household (Keluarga Hartono,
// Jakarta, November 2026). Nothing is fetched: the site works fully offline.
// User changes (added transactions, edited budgets, paid bills, goal top-ups)
// are kept in memory and, where the browser allows it, in localStorage.

export const HOUSEHOLD = {
  name: 'Keluarga Hartono',
  city: 'Jakarta',
  month: 'November 2026',
  members: 4,
  note: 'Contoh rumah tangga: ayah, ibu, dan dua anak sekolah.',
};

export const INCOME_SOURCES = [
  { label: 'Gaji bulanan (ayah)', date: '2026-11-05', amount: 10000000 },
  { label: 'Usaha sampingan (ibu)', date: '2026-11-12', amount: 2500000 },
];

export const CATEGORIES = [
  'Belanja Harian',
  'Makan di Luar',
  'Transportasi',
  'Tagihan & Utilitas',
  'Pendidikan',
  'Kesehatan',
  'Hiburan',
  'Pakaian',
  'Lainnya',
  'Tabungan',
];

// Monthly budget per category, in rupiah. "Tabungan" is a transfer, not spending.
export const DEFAULT_BUDGETS = {
  'Belanja Harian': 3500000,
  'Makan di Luar': 500000,
  Transportasi: 450000,
  'Tagihan & Utilitas': 900000,
  Pendidikan: 1200000,
  Kesehatan: 400000,
  Hiburan: 300000,
  Pakaian: 300000,
  Lainnya: 350000,
};

// Spending is every expense except Tabungan transfers.
export const SPENDING_CATEGORIES = CATEGORIES.filter((c) => c !== 'Tabungan');

export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', name: 'Pasar Minggu — sayur & buah', category: 'Belanja Harian', amount: 385000 },
  { id: 2, date: '2026-11-01', name: 'Bensin motor', category: 'Transportasi', amount: 50000 },
  { id: 3, date: '2026-11-02', name: 'Ayam geprek keluarga', category: 'Makan di Luar', amount: 96000 },
  { id: 4, date: '2026-11-03', name: 'Token listrik PLN', category: 'Tagihan & Utilitas', amount: 300000 },
  { id: 5, date: '2026-11-04', name: 'Supermarket — stok mingguan', category: 'Belanja Harian', amount: 642000 },
  { id: 6, date: '2026-11-05', name: 'SPP sekolah anak', category: 'Pendidikan', amount: 850000 },
  { id: 7, date: '2026-11-05', name: 'Gaji bulanan (ayah)', category: 'Pendapatan', amount: -10000000 },
  { id: 8, date: '2026-11-06', name: 'Obat & vitamin', category: 'Kesehatan', amount: 128000 },
  { id: 9, date: '2026-11-07', name: 'Bioskop keluarga', category: 'Hiburan', amount: 180000 },
  { id: 10, date: '2026-11-08', name: 'Pasar — ikan & daging', category: 'Belanja Harian', amount: 412000 },
  { id: 11, date: '2026-11-09', name: 'Ojek online', category: 'Transportasi', amount: 64000 },
  { id: 12, date: '2026-11-10', name: 'Internet bulanan', category: 'Tagihan & Utilitas', amount: 349000 },
  { id: 13, date: '2026-11-11', name: 'Supermarket — belanja mingguan', category: 'Belanja Harian', amount: 587000 },
  { id: 14, date: '2026-11-12', name: 'Usaha sampingan (ibu)', category: 'Pendapatan', amount: -2500000 },
  { id: 15, date: '2026-11-12', name: 'Warteg & soto', category: 'Makan di Luar', amount: 74000 },
  { id: 16, date: '2026-11-13', name: 'Seragam sekolah', category: 'Pakaian', amount: 215000 },
  { id: 17, date: '2026-11-14', name: 'Langganan streaming', category: 'Hiburan', amount: 54000 },
  { id: 18, date: '2026-11-15', name: 'Pasar mingguan', category: 'Belanja Harian', amount: 398000 },
  { id: 19, date: '2026-11-16', name: 'Bensin & parkir', category: 'Transportasi', amount: 72000 },
  { id: 20, date: '2026-11-17', name: 'Periksa gigi anak', category: 'Kesehatan', amount: 250000 },
  { id: 21, date: '2026-11-18', name: 'Nasi padang', category: 'Makan di Luar', amount: 88000 },
  { id: 22, date: '2026-11-19', name: 'Air PDAM', category: 'Tagihan & Utilitas', amount: 145000 },
  { id: 23, date: '2026-11-20', name: 'Supermarket — stok akhir bulan', category: 'Belanja Harian', amount: 521000 },
  { id: 24, date: '2026-11-21', name: 'Buku & alat tulis', category: 'Pendidikan', amount: 167000 },
  { id: 25, date: '2026-11-22', name: 'Tol & bensin', category: 'Transportasi', amount: 130000 },
  { id: 26, date: '2026-11-23', name: 'Servis AC', category: 'Lainnya', amount: 275000 },
  { id: 27, date: '2026-11-24', name: 'Bakso keluarga', category: 'Makan di Luar', amount: 82000 },
  { id: 28, date: '2026-11-25', name: 'Pasar — belanja harian', category: 'Belanja Harian', amount: 356000 },
  { id: 29, date: '2026-11-26', name: 'Transfer ke tabungan', category: 'Tabungan', amount: 1500000 },
];

export const BILLS = [
  { id: 1, name: 'Listrik PLN', due: '2026-11-05', amount: 300000, paid: true },
  { id: 2, name: 'SPP Sekolah', due: '2026-11-05', amount: 850000, paid: true },
  { id: 3, name: 'Internet', due: '2026-11-10', amount: 349000, paid: true },
  { id: 4, name: 'Langganan Streaming', due: '2026-11-14', amount: 54000, paid: true },
  { id: 5, name: 'Cicilan Motor', due: '2026-11-15', amount: 650000, paid: true },
  { id: 6, name: 'Air PDAM', due: '2026-11-19', amount: 145000, paid: true },
  { id: 7, name: 'Iuran RT', due: '2026-11-20', amount: 50000, paid: true },
  { id: 8, name: 'BPJS Kesehatan', due: '2026-11-28', amount: 350000, paid: false },
  { id: 9, name: 'Sewa Parkir Bulanan', due: '2026-11-30', amount: 100000, paid: false },
];

export const GOALS = [
  { id: 1, name: 'Dana Darurat', target: 30000000, current: 18250000, note: '6 bulan biaya hidup' },
  { id: 2, name: 'Liburan Keluarga', target: 15000000, current: 6400000, note: 'Libur sekolah Juni 2027' },
  { id: 3, name: 'DP Rumah', target: 100000000, current: 22000000, note: 'Target 2028' },
  { id: 4, name: 'Laptop Anak', target: 8000000, current: 5100000, note: 'Untuk tugas sekolah' },
];

// Six-month trend, June–November 2026 (income vs spending, computed from the
// household's own monthly records).
export const TREND = [
  { month: 'Jun', income: 12500000, spending: 7100000 },
  { month: 'Jul', income: 12500000, spending: 6400000 },
  { month: 'Agu', income: 13200000, spending: 7800000 },
  { month: 'Sep', income: 12500000, spending: 6900000 },
  { month: 'Okt', income: 12500000, spending: 7300000 },
  { month: 'Nov', income: 12500000, spending: 6870000 },
];

// ---------------------------------------------------------------------------
// Formatting helpers
// ---------------------------------------------------------------------------

export function rupiah(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function rupiahShort(n) {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return rupiah(n);
}

export function pct(n) {
  return (Math.round(n * 10) / 10).toLocaleString('id-ID') + '%';
}

export function idDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} Nov ${y}`;
}

// ---------------------------------------------------------------------------
// State store: example data + the user's own edits, persisted best-effort.
// ---------------------------------------------------------------------------

const STORE_KEY = 'dompetkeluarga-v1';

function loadStored() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveStored(patch) {
  try {
    const merged = { ...loadStored(), ...patch };
    localStorage.setItem(STORE_KEY, JSON.stringify(merged));
  } catch {
    // Private mode or no storage: the site still works in memory.
  }
}

const stored = loadStored();

export const state = {
  transactions: stored.transactions ?? TRANSACTIONS.map((t) => ({ ...t })),
  budgets: { ...DEFAULT_BUDGETS, ...(stored.budgets ?? {}) },
  bills: stored.bills ?? BILLS.map((b) => ({ ...b })),
  goals: stored.goals ?? GOALS.map((g) => ({ ...g })),
  nextTxId: stored.nextTxId ?? 100,
};

export function addTransaction({ date, name, category, amount }) {
  const tx = { id: state.nextTxId, date, name, category, amount: Math.round(amount) };
  state.nextTxId += 1;
  state.transactions.push(tx);
  saveStored({ transactions: state.transactions, nextTxId: state.nextTxId });
  return tx;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveStored({ transactions: state.transactions });
}

export function setBudget(category, amount) {
  state.budgets[category] = Math.max(0, Math.round(amount));
  saveStored({ budgets: state.budgets });
}

export function toggleBill(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) {
    bill.paid = !bill.paid;
    saveStored({ bills: state.bills });
  }
  return bill;
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) {
    goal.current = Math.min(goal.target, goal.current + Math.max(0, Math.round(amount)));
    saveStored({ goals: state.goals });
  }
  return goal;
}

export function resetAll() {
  try { localStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
  state.transactions = TRANSACTIONS.map((t) => ({ ...t }));
  state.budgets = { ...DEFAULT_BUDGETS };
  state.bills = BILLS.map((b) => ({ ...b }));
  state.goals = GOALS.map((g) => ({ ...g }));
  state.nextTxId = 100;
}

// ---------------------------------------------------------------------------
// Computed figures (labelled "computed" wherever the site shows them)
// ---------------------------------------------------------------------------

export function totalIncome() {
  return INCOME_SOURCES.reduce((s, x) => s + x.amount, 0);
}

export function totalSpending() {
  return state.transactions
    .filter((t) => t.amount > 0 && t.category !== 'Tabungan')
    .reduce((s, t) => s + t.amount, 0);
}

export function totalSavings() {
  return totalIncome() - totalSpending();
}

export function savingsRate() {
  return (totalSavings() / totalIncome()) * 100;
}

export function totalBudget() {
  return SPENDING_CATEGORIES.reduce((s, c) => s + (state.budgets[c] ?? 0), 0);
}

export function remainingBudget() {
  return totalBudget() - totalSpending();
}

export function spentByCategory() {
  const out = {};
  for (const c of SPENDING_CATEGORIES) out[c] = 0;
  for (const t of state.transactions) {
    if (t.amount > 0 && t.category !== 'Tabungan' && out[t.category] !== undefined) {
      out[t.category] += t.amount;
    }
  }
  return out;
}

export function unpaidBills() {
  return state.bills.filter((b) => !b.paid);
}

export function upcomingBills() {
  return [...state.bills].sort((a, b) => (a.due < b.due ? -1 : 1));
}

export function recentTransactions(n = 6) {
  return [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id))
    .slice(0, n);
}
