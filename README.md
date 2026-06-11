# 🌿 Portfolio & Blog — Arum Jennivia Sari

Nama: Arum Jennivia Sari
NIM: 255150707111036
Program Studi: Teknologi Informasi
Website portofolio personal sekaligus blog yang dibuat sebagai tugas individu mata kuliah Dasar Desain Antarmuka Pengguna. Dibangun dari nol menggunakan HTML, CSS, JavaScript, dan Bootstrap 5 — tanpa framework JS, tanpa database.

---

## 📋 Deskripsi

Website ini terdiri dari tiga halaman utama:

- **Home** — perkenalan singkat, skill, dan preview tulisan terbaru
- **Portfolio** — kumpulan proyek yang pernah dikerjain, bisa difilter per kategori
- **Blog** — tulisan personal yang dikategorikan jadi: Belajar, Cerita, Pengalaman, dan Traveling

Nulis blog di sini lebih ke arah non-formal — catatan belajar, overthinking random, sampai jurnal perjalanan.

---

## 🛠️ Tech Stack

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Struktur halaman |
| CSS3 + Custom Properties | Styling & theming (dark/light mode) |
| JavaScript (Vanilla) | Interaksi, filter, dark mode, scroll reveal |
| Bootstrap 5.3 | Grid, layout, komponen responsif |
| Google Fonts | Playfair Display + Plus Jakarta Sans |

> Tidak menggunakan database. Semua konten hardcode di HTML — cocok buat static hosting.

---

## 📁 Struktur File

```
portfolio-website/
├── index.html        # Halaman Home
├── portfolio.html    # Halaman Portfolio
├── blog.html         # Halaman Blog
├── style.css         # Semua styling (shared)
├── main.js           # Shared JS: dark mode, scroll reveal, navbar
└── README.md
```

---

## ✨ Fitur

- **Dark / Light Mode** — toggle di navbar, preferensi disimpan di `localStorage`, auto-detect dari OS
- **Scroll Reveal** — elemen muncul animasi saat di-scroll pakai `IntersectionObserver`
- **Filter Proyek** — portfolio bisa difilter per kategori (Web App, UI/UX)
- **Filter & Search Blog** — filter per kategori + search real-time dari judul dan isi artikel
- **Post Reader Modal** — artikel blog bisa dibaca langsung di halaman tanpa pindah page
- **Tag Cloud** — klik tag di sidebar langsung trigger search
- **Responsive** — layout menyesuaikan dari mobile sampai desktop
- **Sticky Navbar** — navbar ikut scroll dengan efek backdrop blur

---

## 🎨 Color Palette

| Token | Light | Dark | Keterangan |
|---|---|---|---|
| `--bg` | `#F7F3EE` | `#0D1829` | Background utama (cream / navy gelap) |
| `--bg-card` | `#FDFAF6` | `#1A2B42` | Background kartu |
| `--accent` | `#1B3A6B` | `#5B8FD4` | Navy UB — warna aksen utama |
| `--warm` | `#8B5E3C` | `#C4884E` | Cokelat caramel — aksen kedua |
| `--text` | `#0F1C2E` | `#EDE8E0` | Teks utama |
| `--border` | `#DDD5C8` | `#1E3250` | Border & pemisah |

Font: **Playfair Display** (judul) + **Plus Jakarta Sans** (body)

---
