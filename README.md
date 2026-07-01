# ⛪ GKRI Bethel - Website Gereja Professional

Website gereja modern dengan admin panel lengkap, dibangun dengan **vanilla JavaScript** dan **localStorage** untuk penyimpanan data. Siap di-deploy ke **GitHub Pages** tanpa perlu backend server!

## ✨ Fitur Lengkap

### 🌐 Website Publik
- **Hero Section** - Banner utama dengan tombol CTA
- **Tentang** - Sejarah, visi, misi gereja
- **Tim Pelayanan** - Profil staff gereja
- **Jadwal Ibadah** - Informasi jadwal ibadah
- **Acara & Kegiatan** - Kalender acara gereja
- **Khotbah & Renungan** - Arsip khotbah
- **Galeri Foto** - Galeri gambar dengan filter kategori
- **Blog/Artikel** - Artikel rohani dengan konten lengkap
- **Kontak & Map** - Informasi kontak dan Google Maps
- **Dark/Light Theme** - Mode gelap-terang
- **Fully Responsive** - Mobile-friendly

### 🔐 Admin Panel (di `/admin/`)
- **Dashboard** - Statistik dan overview
- **Manajemen Hero** - Ubah teks, tombol, gambar background
- **Manajemen Tentang** - Edit konten, visi, misi
- **Manajemen Staff** - CRUD tim pelayanan
- **Jadwal Ibadah** - CRUD jadwal
- **Acara** - CRUD acara dan kegiatan
- **Khotbah** - CRUD khotbah
- **Galeri** - CRUD foto
- **Blog** - CRUD artikel
- **Kontak** - Edit informasi kontak dan jam operasional
- **Pesan Masuk** - Lihat dan kelola pesan dari pengunjung
- **Pengaturan Website** - Nama, warna, tema, sosial media
- **Mode Maintenance** - Aktifkan/nonaktifkan
- **Import/Export Data** - Backup dan restore data JSON
- **Reset Data** - Kembalikan ke pengaturan awal

## 🚀 Cara Deploy ke GitHub Pages

### 1. Buat Repository GitHub

```bash
git init
git add .
git commit -m "Initial commit: GKRI Bethel Church Website"
```

Buat repository baru di GitHub (misalnya `gereja-bethel`), lalu:

```bash
git remote add origin https://github.com/username/gereja-bethel.git
git branch -M main
git push -u origin main
```

### 2. Aktifkan GitHub Pages

1. Buka repository di GitHub
2. **Settings** → **Pages**
3. Source: **Deploy from a branch**
4. Branch: **main**, folder: **/(root)**
5. Klik **Save**

Website akan live di: `https://username.github.io/gereja-bethel/`

### 3. Akses Admin Panel

Buka `https://username.github.io/gereja-bethel/admin/`

**Login Default:**
- **Username:** `admin`
- **Password:** `admin123`

> ⚠️ **PENTING:** Ganti password segera setelah pertama kali login!

## 📁 Struktur Folder

```
gereja-kristen/
├── index.html              # Halaman utama website
├── 404.html                # Fallback GitHub Pages
├── README.md               # Dokumentasi
├── admin/
│   ├── index.html          # Admin panel (login + dashboard)
│   └── 404.html            # Fallback admin
├── assets/
│   ├── css/
│   │   └── style.css       # Semua styling
│   ├── js/
│   │   ├── data.js         # Data layer (localStorage CRUD)
│   │   └── app.js          # Website frontend logic
│   └── images/             # Folder untuk gambar
```

## 🛠️ Teknologi

- **HTML5** - Struktur semantic
- **CSS3** - Custom properties, grid, flexbox, animasi
- **JavaScript ES6+** - Vanilla JS (no framework)
- **localStorage** - Penyimpanan data di browser
- **Google Fonts** - Inter font family

## 📝 Custom Domain (Opsional)

1. Di repository Settings → Pages, masukkan custom domain
2. Buat file `CNAME` di root dengan isi domain Anda
3. Atur DNS di penyedia domain (CNAME record ke `username.github.io`)

## 🔧 Pengembangan Lokal

Jalankan langsung dengan browser (buka `index.html`) atau gunakan live server:

```bash
# Python
python -m http.server 8000

# Node (http-server)
npx http-server .
```

## 📄 Lisensi

Dibuat dengan ❤️ untuk pelayanan gereja. Bebas digunakan dan dimodifikasi.

---

**DnoCodeX Church Management System** - Memberdayakan gereja dengan teknologi digital.
