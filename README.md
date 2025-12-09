# 🎓 School Management System - SUPER MUDAH! 🚀

**Upload file ke Netlify → Langsung berjalan!** ✨  
**Tidak perlu backend server!**

## ⚡ QUICK START (5 MINUTES)

### 1. Test Locally
```bash
# Open test.html
open test.html
# atau
python3 -m http.server 8000
# Visit: http://localhost:8000/test.html
```

### 2. Deploy ke Netlify
```bash
git add .
git commit -m "Deploy ke Netlify"
git push origin main
```

Kemudian klik di https://app.netlify.com → Import → Deploy!

### 3. Login dengan:
- Username: `admin`  
- Password: `admin123`

**Itu saja! 🎉**

---

## 📋 Fitur

### 1. **Halaman Login (index.html)**
- Tab login untuk 3 role berbeda (Siswa, Guru, Admin TU)
- Validasi input dan keamanan password
- Demo akun untuk testing
- Desain responsif dan modern dengan animasi

### 2. **Dashboard Siswa**
- **Profil**: Lihat informasi pribadi dan orang tua
- **Jadwal Pelajaran**: Jadwal mingguan lengkap dengan guru dan ruang
- **Nilai**: Ringkasan nilai, distribusi nilai, dan detail per mata pelajaran
- **Tugas**: Daftar tugas dengan status dan deadline
- **Kehadiran**: Statistik dan riwayat kehadiran
- **Pengumuman**: Informasi terbaru dari sekolah
- **Pesan**: Kirim dan terima pesan dari guru

### 3. **Dashboard Guru**
- **Profil**: Informasi pribadi dan pengalaman mengajar
- **Kelas Mengajar**: Kelola 3 kelas dengan statistik siswa
- **Jadwal Mengajar**: Jadwal mingguan lengkap
- **Absensi Siswa**: Input dan monitoring kehadiran
- **Input Nilai**: Form input nilai siswa per kelas
- **Tugas & PR**: Kelola tugas dan lihat pengumpulan
- **Progress Siswa**: Pantau perkembangan akademik siswa
- **Pengumuman**: Buat dan lihat pengumuman

### 4. **Dashboard Admin TU**
- **Dashboard Utama**: Statistik keseluruhan sekolah
- **Kelola Siswa**: CRUD siswa dengan export data
- **Kelola Guru**: Manajemen data guru
- **Kelola Kelas**: Kelola kelas dan alokasi siswa
- **Kelola Mata Pelajaran**: Manajemen kurikulum
- **Jadwal Pelajaran**: Edit jadwal mengajar
- **Laporan Kehadiran**: Analisis kehadiran siswa
- **Laporan Nilai**: Laporan akademik komprehensif
- **Kelola User**: Manajemen akun pengguna
- **Pengaturan Sistem**: Konfigurasi sekolah
- **Log Aktivitas**: Monitor aktivitas sistem

## 🎨 Desain & UI/UX

- **Tema Modern**: Gradient colors dan smooth animations
- **Responsif**: Sempurna di desktop, tablet, dan mobile
- **Sidebar Dinamis**: Kolapsibel di perangkat mobile
- **Cards & Badges**: Komponen UI yang konsisten
- **Tables**: Responsive tables dengan styling profesional
- **Modal & Forms**: Form input yang user-friendly

## 🔐 Autentikasi & Keamanan

### Demo Credentials:

**Siswa:**
- NISN: `0098765432`
- Password: `password123`

**Guru:**
- NIP: `123456789`
- Password: `guru123`

**Admin TU:**
- Username: `admin`
- Password: `admin123`

### Fitur Keamanan:
- Session management menggunakan sessionStorage
- Password validation
- Role-based access control
- Automatic redirect ke login jika belum authenticated

## 📁 Struktur File

```
school-management-system/
├── index.html                 # Halaman login utama
├── css/
│   └── style.css             # Stylesheet komprehensif
├── js/
│   ├── auth.js               # Sistem autentikasi
│   ├── student-dashboard.js  # Logic dashboard siswa
│   ├── teacher-dashboard.js  # Logic dashboard guru
│   └── admin-dashboard.js    # Logic dashboard admin
└── pages/
    ├── student-dashboard.html # Halaman dashboard siswa
    ├── teacher-dashboard.html # Halaman dashboard guru
    └── admin-dashboard.html   # Halaman dashboard admin
```

## 🚀 Cara Menggunakan

### 1. Buka Aplikasi
```bash
# Buka file index.html di browser
# Atau gunakan live server
```

### 2. Login
- Pilih role (Siswa, Guru, atau Admin TU)
- Masukkan kredensial sesuai role
- Klik "Masuk"

### 3. Navigasi Dashboard
- Gunakan sidebar untuk navigasi antar menu
- Klik burger menu di mobile untuk membuka/tutup sidebar
- Klik logout untuk keluar dari sistem

## 📊 Data Simulasi

Sistem ini menggunakan data simulasi yang disimpan di `js/auth.js`:
- 2 siswa sample
- 2 guru sample
- 1 admin sample

Data dapat dimodifikasi sesuai kebutuhan dengan mengedit file tersebut.

## 💾 Penyimpanan Data

- **Session Storage**: Menyimpan data login untuk sesi saat ini
- **Local Storage**: Menyimpan timestamp login terakhir
- Data tidak persisten (reset saat page refresh atau logout)

## 🔧 Customization

### Menambah Data Siswa:
```javascript
// Di js/auth.js -> usersDatabase.students
{
    nisn: '0012345678',
    password: 'password123',
    name: 'Nama Siswa',
    class: 'XII IPA 1',
    // ... field lainnya
}
```

### Mengubah Warna Tema:
```css
/* Di css/style.css -> root */
:root {
    --primary-color: #4a90e2;
    --secondary-color: #50c878;
    /* ... warna lainnya */
}
```

## 📱 Fitur Responsif

- **Desktop**: Layout penuh dengan sidebar tetap
- **Tablet**: Sidebar kolapsibel, grid 2 kolom
- **Mobile**: Sidebar offcanvas, grid 1 kolom

## 🎯 Fitur yang Dapat Dikembangkan

1. **Database Integration**: Koneksi ke backend (PHP, Node.js, Python)
2. **File Upload**: Upload dokumen dan lampiran
3. **Email Notification**: Notifikasi email untuk pengumuman
4. **Print Functionality**: Cetak rapor dan laporan
5. **Mobile App**: Native mobile application
6. **API Integration**: REST API untuk mobile clients
7. **Analytics**: Dashboard analytics dengan charts
8. **Two-Factor Authentication**: Keamanan login berlapis

## 📝 Requirements

- Browser modern yang support HTML5, CSS3, dan ES6 JavaScript
- JavaScript enabled
- Ukuran layar minimal 320px (mobile)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 Lisensi

Sistem Informasi Sekolah - Copyright 2024

## 👨‍💻 Pengembang

Dikembangkan sebagai solusi manajemen informasi sekolah yang komprehensif dan mudah digunakan.

## 📞 Support

Untuk bantuan atau pertanyaan, hubungi admin@sch.id

---

**Versi**: 1.0.0  
**Terakhir Diupdate**: Desember 2024
