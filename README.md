# DompetKeluarga — Anggaran Rumah Tangga

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/deedath123/best-household-budget-site-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/deedath123/best-household-budget-site-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

DompetKeluarga adalah situs anggaran rumah tangga contoh — satu keluarga, satu
bulan, semua angka terlihat dan bisa dihitung ulang. Dibangun untuk bounty
make.fun "Make the best household budget site". Situs ini statis, tanpa
jaringan sama sekali: tanpa fetch, tanpa font atau pustaka eksternal, grafik
SVG digambar tangan, dan semua perubahan tersimpan hanya di peramban Anda
(localStorage).

Contoh rumah tangga: Keluarga Hartono, Jakarta, 4 anggota, November 2026.
Pemasukan Rp 12.500.000/bulan (gaji Rp 10.000.000 + usaha sampingan
Rp 2.500.000), pengeluaran Rp 6.870.000, tabungan Rp 5.630.000 (45%).

## Halaman

- **Ringkasan** (`#/`): KPI bulan ini (pemasukan, pengeluaran, tabungan,
  tingkat tabungan), grafik pemasukan vs pengeluaran 6 bulan, pengeluaran per
  kategori, transaksi terakhir, tagihan mendatang.
- **Transaksi** (`#/transaksi`): 29 transaksi November 2026 dengan angka
  nyata; formulir tambah transaksi yang benar-benar menambah, cari, saring
  per kategori, hapus.
- **Anggaran** (`#/anggaran`): anggaran bulanan per kategori vs realisasi,
  bilah progres, label lewat/sisa — angka anggaran bisa diubah dan semua
  hitungan langsung diperbarui.
- **Tagihan** (`#/tagihan`): 9 tagihan rutin dengan tanggal jatuh tempo dan
  jumlah; tombol tandai lunas/belum yang benar-benar bekerja.
- **Target** (`#/target`): 4 target tabungan (Dana Darurat, Liburan Keluarga,
  DP Rumah, Laptop Anak) dengan progres dan kontrol tambah dana.
- **Laporan** (`#/laporan`): donat belanja per kategori, tren 6 bulan,
  tingkat tabungan, dan tabel kategori terbesar.
- **Tentang** (`#/tentang`): sumber data dan metode hitung — semua angka
  adalah contoh, dan setiap angka computed diberi label "computed".

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

## Membangun dossier (hand-in make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis
`dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.

## Struktur

- `app/index.html` — kerangka situs + navigasi
- `app/data.js` — data contoh rumah tangga + state (localStorage)
- `app/charts.js` — grafik SVG digambar tangan (batang, donat, garis)
- `app/views.js` — tampilan ketujuh halaman
- `app/router.js` — routing hash
- `app/main.js` — bootstrap + semua kontrol interaktif
- `app/style.css` — gaya (palet hijau tua, krem, amber)
- `main.ts` — program hand-in (Node 22, stdlib saja)
- `serve.ts` — server statis untuk pengembangan
- `screenshots/` — 4 tangkapan layar asli (desktop + ponsel)
