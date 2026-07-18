# ⛪ GPdI Imanuel Pangkal Balam - Website Gereja Professional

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
- **Google OAuth Login** - Login dengan akun Google
- **Mode Maintenance** - Aktifkan/nonaktifkan
- **Import/Export Data** - Backup dan restore data JSON
- **Reset Data** - Kembalikan ke pengaturan awal

## 🚀 Deploy ke GitHub Pages

Website sudah ter-deploy secara otomatis ke:
**https://imanuelmediapangkalbalam-del.github.io/gpdi-imanuel-pangkal-balam/**

### Akses Admin Panel

Buka: https://imanuelmediapangkalbalam-del.github.io/gpdi-imanuel-pangkal-balam/admin/

**Login Default:**
- **Username:** `admin`
- **Password:** `admin123`

> ⚠️ **PENTING:** Ganti password segera setelah pertama kali login melalui admin panel!

## 🔐 Setup Google OAuth Login

Untuk mengaktifkan login dengan Google di admin panel:

### 1. Buat Project di Google Cloud Console
1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project existing
3. Aktifkan **Google Identity Services API**

### 2. Buat OAuth 2.0 Client ID
1. Buka **APIs & Services** → **Credentials**
2. Klik **Create Credentials** → **OAuth client ID**
3. Application type: **Web application**
4. Authorized JavaScript origins:
   - `https://imanuelmediapangkalbalam-del.github.io`
   - `http://localhost:8000` (untuk development)
5. Authorized redirect URIs:
   - `https://imanuelmediapangkalbalam-del.github.io/gpdi-imanuel-pangkal-balam/admin/`
6. Simpan dan copy **Client ID**

### 3. Konfigurasi di Admin Panel
1. Login ke admin panel dengan username/password default
2. Buka **Pengaturan** → **Google OAuth Login**
3. Masukkan **Google Client ID** yang sudah didapat
4. Centang **Aktifkan Google Login**
4. Klik **Simpan Pengaturan**
5. Refresh halaman login - tombol "Lanjutkan dengan Google" akan muncul

## 📁 Struktur Folder

```
gpdi-imanuel-pangkal-balam/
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
- **Google Identity Services** - OAuth 2.0 login
- **Google Fonts** - Inter font family

## 📄 Lisensi

Dibuat dengan ❤️ untuk pelayanan gereja. Bebas digunakan dan dimodifikasi.

---

**DnoCodeX Church Management System** - Memberdayakan gereja dengan teknologi digital.