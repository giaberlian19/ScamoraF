# Scamora - Marketplace Preloved Aman dengan AI

![Scamora Logo](assets/abaoutpages.png)

Scamora adalah purwarupa (prototype) aplikasi web marketplace pakaian preloved yang inovatif, berfokus pada keamanan transaksi menggunakan simulasi *AI Trust Engine*. Proyek ini dirancang untuk memberikan pengalaman berbelanja yang aman, modern, dan tepercaya bagi pengguna.

## 🌟 Fitur Utama

- **AI Trust Score:** Sistem penilaian keamanan otomatis untuk penjual berdasarkan rating, ulasan, riwayat transaksi, dan kecepatan respons.
- **Asisten AI Interaktif:** Chatbot cerdas di halaman detail produk untuk membantu pembeli menganalisis keamanan toko dan menjawab pertanyaan tentang produk.
- **Sistem Keranjang & Simpan Produk (Wishlist):** Pengelolaan keranjang belanja dan daftar keinginan produk yang disimpan mulus tanpa perlu pindah halaman (menggunakan *Offcanvas*).
- **Pembayaran Cepat & Aman (Simulasi):** Alur checkout yang lancar dengan jaminan perlindungan dana (Rekening Bersama).
- **Desain Modern & Responsif:** Antarmuka yang indah dengan sentuhan *Glassmorphism*, transisi mulus, dan tata letak yang beradaptasi dengan baik di berbagai ukuran layar (Desktop, Tablet, Mobile).

## 🚀 Teknologi yang Digunakan

Proyek ini dibangun menggunakan teknologi web standar dan alat modern:

- **HTML5:** Struktur semantik untuk pengalaman pengguna yang baik.
- **CSS3 (Vanilla):** Gaya kustom dengan variabel CSS, animasi kunci (*keyframes*), dan desain modern.
- **JavaScript (ES6):** Logika interaktif (*Vanilla JS*) untuk keranjang, chatbot, filter pencarian, dan sistem AI pura-pura (*mock*).
- **Bootstrap 5:** *Framework* CSS untuk sistem *grid* yang cepat dan komponen UI (Modal, Offcanvas, Toast).
- **Vite:** *Build tool* dan peladen pengembangan (*dev server*) yang super cepat.

## 📦 Struktur Proyek

```text
Scamora/
├── index.html           # Halaman Beranda (Home)
├── main.js              # Logika JavaScript utama (Produk, Keranjang, Wishlist)
├── style.css            # Gaya kustom utama
├── vite.config.js       # Konfigurasi Vite (Multi-page build)
├── pages/               # Halaman tambahan
│   ├── about.html       # Halaman Tentang Kami
│   ├── blog.html        # Halaman Blog
│   ├── checkout.html    # Halaman Pembayaran
│   ├── detail.html      # Halaman Detail Produk & Chatbot AI
│   ├── products.html    # Halaman Daftar Produk
│   ├── search.html      # Halaman Pencarian
│   └── seller.html      # Halaman Profil Penjual
├── checkout.js          # Logika khusus untuk proses pembayaran
└── assets/              # Aset gambar statis
```

## 🛠️ Cara Menjalankan Proyek Secara Lokal

Pastikan Anda telah menginstal [Node.js](https://nodejs.org/) di perangkat Anda.

1. **Klon (Clone) repositori ini atau ekstrak folder proyek.**
2. **Buka terminal dan arahkan ke direktori proyek:**
   ```bash
   cd Scamora
   ```
3. **Instal dependensi (Vite & Bootstrap Icons):**
   ```bash
   npm install
   ```
4. **Jalankan peladen pengembangan (*Development Server*):**
   ```bash
   npm run dev
   ```
   Aplikasi akan terbuka secara otomatis di `http://localhost:5173`.

## 🚢 Cara Melakukan Build & Deploy

Aplikasi ini menggunakan Vite untuk memaketkan file agar siap diunggah ke server (*production-ready*).

1. **Jalankan perintah build:**
   ```bash
   npm run build
   ```
2. **Folder `dist` akan dibuat.** Folder ini berisi semua file HTML, CSS, JS yang sudah dikompres dan dioptimasi.
3. Anda dapat mengunggah isi folder `dist` tersebut ke layanan *hosting* statis seperti **Vercel**, **Netlify**, atau **GitHub Pages**.

Untuk menguji hasil build secara lokal sebelum di-*deploy*, Anda dapat menjalankan:
```bash
npm run preview
```

## 📜 Lisensi

Proyek ini dibuat untuk keperluan lomba desain web. Hak cipta © 2026 Scamora.
