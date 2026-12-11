# ArcHan — Film & Series Archive

Aplikasi web katalog film dan serial interaktif berbasis **React**, **React Router**, **Vite**, dan **Tailwind CSS** yang mengambil data dari **TVMaze Public API**. Proyek ini disusun dengan arsitektur modular untuk memenuhi ketentuan tugas mata kuliah *Pengembangan Aplikasi Web*.

## Fitur Utama

* **Spotlight & Rekomendasi Beranda (`/`)**: Menampilkan judul unggulan dengan *switcher* interaktif serta daftar rekomendasi dengan rating tertinggi.
* **Katalog Interaktif (`/katalog`)**:
  * **Search**: Pencarian judul film atau serial berdasarkan kata kunci.
  * **Filter**: Penyaringan berdasarkan genre.
  * **Sorting**: Pengurutan data berdasarkan rating tertinggi, judul (`A - Z`), atau tanggal rilis terbaru.
  * **Pagination**: Pembagian hasil katalog ke beberapa halaman.
  * **URL State**: Menyimpan parameter `q`, `genre`, `sort`, dan `page` langsung pada query string URL.
* **Halaman Detail (`/film/:id`)**: Menampilkan informasi lengkap judul (sinopsis, rating, status, bahasa, genre, tanggal rilis, durasi rata-rata, dan jaringan/channel) berdasarkan parameter dinamis `id` pada URL serta tombol simpan ke *Watchlist*.
* **Ulasan & Catatan Lokal (`/ulasan`)**: Formulir *controlled component* dengan validasi wajib isi, panjang karakter minimum, rentang skor `1 - 10`, dan pesan *error* per kolom untuk menyimpan catatan ulasan lokal.
* **Global State & Navigasi**: *Sidebar* yang bisa dibuka-tutup pada layar *desktop* dan menu responsif di *mobile* tanpa *reload* halaman penuh, dengan penyimpanan *Watchlist* dan *Ulasan Lokal* di `ArcHanContext`.

## Struktur Folder

```text
src/
├── components/     # Komponen UI yang dapat digunakan ulang (Cover, Navbar, MovieCard, FilterBar, Pagination, StatusView)
├── context/        # Global state menggunakan React Context API (ArcHanContext.jsx)
├── hooks/          # Custom hook untuk mengambil & mengelola state data API (useMovies.js)
├── layouts/        # Layout utama aplikasi dengan nested route Outlet (MainLayout.jsx)
├── pages/          # Halaman utama (HomePage, CatalogPage, MovieDetailPage, ReviewFormPage)
├── services/       # Modul akses TVMaze Public API (MovieService.js)
├── App.jsx         # Konfigurasi routing React Router & provider context
└── main.jsx        # Entry point aplikasi