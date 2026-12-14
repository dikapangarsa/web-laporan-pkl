# Website Laporan PKL — Dika (XI RPL 1)

Website laporan Praktik Kerja Lapangan (PKL) berbasis web statis yang dibuat untuk mendokumentasikan profil perusahaan tempat PKL (**JPT / CV. KARYA PRATAMA PERKASA**), hasil proyek, tools yang digunakan, dan timeline kegiatan selama periode **Juli – Desember 2026**.

## URL Website

- **Website Laporan PKL:** *Belum tersedia (akan diisi setelah deploy gratis ke Vercel atau Cloudflare Pages).*
- **Proyek yang Ditampilkan (Website Portofolio):** https://portfolio-f5lw0ia2c-dikapangarse-4358.vercel.app/

## Teknologi yang Digunakan

- **HTML5** (Multi-page static: `index.html`, `company.html`, `projects.html`, `penutup.html`)
- **CSS3** (Custom Properties untuk Dark/Light Mode, CSS Grid, Flexbox, animasi transisi, dan responsif HP/tablet/desktop)
- **JavaScript ES6 (Vanilla JS)** (`IntersectionObserver`, `localStorage`, *event delegation*, galeri *crossfade*, dan efek *ripple*)
- **Google Fonts** (`Plus Jakarta Sans`) & ikon vektor **SVG inline**

> Proyek ini tidak menggunakan backend, database, maupun *build tools* eksternal.

## Fitur Utama

- **Desain Responsif:** Menyesuaikan tampilan secara rapi di layar HP, tablet, dan desktop.
- **Navbar Melayang & Light/Dark Mode:** Dilengkapi badge `SMK TI`, penanda halaman aktif berwarna hijau teal, dan tombol pergantian mode terang/gelap beranimasi yang tersimpan otomatis.
- **Animasi Halaman Halus:** Konten muncul perlahan secara bertahap (*staggered reveal*) saat halaman dibuka dan memudar halus saat berpindah halaman.
- **Halaman Home (`index.html`):** Pengantar laporan, kartu biodata siswa (`Dika · XI RPL 1 · SMK TI Bali Global Denpasar`), ringkasan durasi PKL (`6 Bulan`, `160++ Hari kerja`), dan kartu navigasi `Jelajahi laporan`.
- **Halaman Company (`company.html`):** Logo transparan JPT, profil **CV. KARYA PRATAMA PERKASA / JPTRETAILINDO**, galeri 3 foto dengan pergantian otomatis setiap 3 detik tanpa terpotong, informasi lengkap (alamat, website, jam kerja), visi & misi, serta bagan struktur organisasi 4 divisi.
- **Halaman Projects (`projects.html`):** Showcase website portofolio dengan mockup window + tombol **`Buka Website`**, Tujuan & Hasil, daftar 5 Tools (`Antigravity`, `ChatGPT`, `GitHub`, `VS Code`, `Vercel`), dan timeline kegiatan **Juli – Desember 2026**.
- **Halaman Penutup (`penutup.html`):** Foto dokumentasi bersama tim JPT, ucapan *"Terima Kasih Atas Pengalamannya"*, dan tombol shortcut navigasi bawah di seluruh sub-halaman.

## Struktur Folder

```text
laporan-pkl-web/
├── index.html          # Halaman Home
├── company.html        # Halaman Company (JPT / CV. KARYA PRATAMA PERKASA)
├── projects.html       # Halaman Projects, Tools, & Timeline Juli–Desember
├── penutup.html        # Halaman Penutup
├── assets/
│   ├── css/
│   │   └── style.css   # Tema Dark/Light, layout responsif, & animasi
│   ├── js/
│   │   ├── data.js     # Arsip/referensi data laporan PKL
│   │   └── main.js     # Theme toggle, animasi reveal, galeri 3 detik, & ripple
│   └── images/         # Logo JPT, foto perusahaan, screenshot proyek, & foto penutup
├── .gitignore
└── README.md
```

## Cara Instalasi

Proyek ini tidak memerlukan instalasi paket (`npm install`), framework, maupun konfigurasi database.

1. Clone repository dari GitHub:
   ```bash
   git clone https://github.com/<username-anda>/<nama-repository>.git
   ```
2. Masuk ke folder proyek:
   ```bash
   cd <nama-repository>
   ```

## Cara Menjalankan Proyek

Pilih salah satu cara berikut untuk menjalankan website secara lokal:

1. **VS Code Live Server (Disarankan):**
   * Buka folder proyek di VS Code.
   * Klik kanan `index.html`, lalu pilih **Open with Live Server**.
2. **Server Lokal via Terminal (jika tersedia Node.js atau Python):**
   ```powershell
   npx serve .
   ```
   atau:
   ```powershell
   python -m http.server 8080
   ```
3. **Langsung di Browser:**
   * Klik dua kali file `index.html` untuk membukanya langsung di Chrome/Edge/Firefox.

## Cara Deploy Gratis (Vercel / Cloudflare Pages)

1. Push proyek ini ke repository **GitHub**.
2. Impor repository di **Vercel** atau **Cloudflare Pages**.
3. Biarkan **Build Command** kosong dan arahkan **Output Directory** ke `.` (root folder), lalu klik **Deploy**.
4. Setelah selesai, salin URL live ke bagian **URL Website** di atas.
