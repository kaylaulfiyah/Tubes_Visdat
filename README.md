# SeismoScope — Gempa Dunia 30 Hari

Dashboard web responsif yang merangkum gempa bumi di seluruh dunia dari feed GeoJSON resmi USGS untuk 30 hari terakhir. Data diambil langsung saat halaman dibuka, sehingga angka mengikuti pembaruan katalog USGS.

🌐 Demo: belum dideploy

Dokumen yang disiapkan: [laporan PDF](Laporan_SeismoScope.pdf), [slide PDF](Presentasi_SeismoScope.pdf), [draf laporan Markdown](laporan.md), dan [draf slide Markdown](presentasi.md).

## Isi Dashboard

- **Aktivitas dari hari ke hari** — jumlah kejadian per tanggal UTC dalam grafik garis.
- **Kelompok magnitudo** — proporsi kejadian di lima rentang magnitudo dalam grafik doughnut.
- **Gempa paling kuat** — lima kejadian dengan magnitudo tertinggi dalam grafik batang; klik batang untuk membuka halaman detail USGS.
- **KPI** — jumlah kejadian, magnitudo terbesar, rata-rata magnitudo, dan jumlah kejadian M ≥ 4.0.
- **Interaktivitas** — filter ambang magnitudo memperbarui KPI dan ketiga grafik; tooltip aktif saat hover.
- **Animasi** — animasi entrance Chart.js dan elemen sinyal CSS.

## Sumber Data

- Dataset: USGS Earthquake Hazards Program, GeoJSON Summary Feed — All Earthquakes, Past 30 Days.
- URL: <https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson>
- Feed diperbarui berkala oleh USGS. Waktu kejadian dinyatakan dalam UTC. Jumlah dan magnitudo dapat berubah ketika katalog diperbarui.

## Cara Jalankan di Lokal

1. Buka `index.html` di browser modern dengan koneksi internet, atau jalankan server statis (misalnya ekstensi Live Server di VS Code).
2. Pastikan browser dapat mengakses `earthquake.usgs.gov` dan CDN Chart.js.

Tidak perlu instalasi npm. Berkas yang dibutuhkan: `index.html`, `style.css`, dan `app.js`.

## Deploy ke Vercel

1. Push folder ini ke repository GitHub publik.
2. Impor repository melalui dashboard Vercel dan gunakan preset **Other** (tanpa build command; output direktori `.`).
3. Setelah deploy, buka URL publik di desktop dan ponsel, lalu verifikasi chart serta koneksi feed.
4. Ganti tautan demo di README dan masukkan URL tersebut ke laporan.

## Teknologi

- HTML, CSS, JavaScript
- Chart.js 4 melalui jsDelivr CDN
- USGS GeoJSON Summary Feed
- Vercel (target deployment)

## Anggota

- Isi nama lengkap dan NIM anggota kelompok sebelum pengumpulan.

## Deklarasi Penggunaan AI

Saya, **[Nama Lengkap] / [NIM]**, menyatakan bahwa saya menggunakan alat AI generatif dalam pengerjaan tugas ini. Seluruh interpretasi, insight, dan kesimpulan yang disampaikan merupakan hasil pemahaman saya sendiri.

| No | Nama Tools AI | Bagian yang Dibantu | Bentuk Bantuan / Tujuan Prompt | Tingkat Ketergantungan |
|---|---|---|---|---|
| 1 | ChatGPT (OpenAI) | Kerangka dashboard, JavaScript Chart.js, dan draf dokumentasi | Membuat visualisasi interaktif dari feed publik USGS dan merangkum requirement proyek | Sedang |

Lampirkan screenshot percakapan AI yang menunjukkan platform, prompt, dan respons pada berkas terpisah bernama `Screenshot_AI_[NIM]` atau pada lokasi yang ditentukan dosen. Verifikasi kode, interpretasi, dan insight sebelum pengumpulan.
