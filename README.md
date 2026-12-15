# LabSchedule — PSDKU PNUP Kolaka

Prototype **Sistem Informasi Penjadwalan Penggunaan Ruang Laboratorium Berbasis Web**. Aplikasi ini menggunakan HTML, CSS, dan JavaScript murni tanpa framework, build step, npm, atau database.

## Fitur

### Halaman publik (`index.html`)
- Landing page informasi sistem dan daftar ruang laboratorium.
- Daftar jadwal yang telah disetujui atau masih menunggu.
- Form pengajuan penggunaan ruang dengan validasi waktu dan pemeriksaan bentrok sederhana.
- Informasi/pengumuman yang dikelola admin.

### Dashboard admin (`admin.html`)
- Login demonstrasi: `admin` / `lab123`.
- CRUD data ruang laboratorium.
- CRUD jadwal/pengajuan, termasuk persetujuan dan penolakan.
- CRUD informasi/pengumuman.
- Data demo disimpan di `localStorage` browser.

> **Penting:** Login dan penyimpanan ini hanya untuk demonstrasi frontend. Data berada di browser/perangkat masing-masing dan dapat diubah melalui Developer Tools. Belum ada server, database terpusat, otorisasi sungguhan, audit log, atau perlindungan data. Jangan gunakan untuk operasional kampus atau menyimpan data pribadi nyata sebelum backend dan autentikasi aman dibuat.

## Struktur proyek

```text
sistem-penjadwalan-lab-psdku-pnup-kolaka/
├── index.html
├── admin.html
├── css/
│   └── style.css
├── js/
│   ├── store.js
│   ├── app.js
│   └── admin.js
├── vercel.json
├── netlify.toml
├── .nojekyll
└── README.md
```

## Menjalankan secara lokal

1. Ekstrak ZIP.
2. Buka `index.html` langsung di browser, atau jalankan static server dari folder proyek, misalnya:
   - Python: `python -m http.server 8000`
   - Kemudian buka `http://localhost:8000`.
3. Buka `admin.html` untuk dashboard.
4. Gunakan akun demo `admin` dan password `lab123`.

Disarankan memakai static server untuk pengalaman yang konsisten. Aplikasi tidak memerlukan instalasi package.

## Data demo

Data awal ruang dan pengumuman akan dibuat otomatis pada browser saat pertama kali dibuka. Pengajuan dan perubahan admin tersimpan pada `localStorage` dengan key `labschedule_demo_v1`. Data tidak otomatis tersinkron antarperangkat atau antar-browser. Menghapus data situs/browser akan menghapus data demo.

Data nama ruang, kapasitas, dan kegiatan awal hanyalah contoh. Sesuaikan dengan fasilitas serta kebijakan PSDKU PNUP Kolaka.

## Deployment

### Vercel
1. Unggah/push seluruh isi folder proyek ke repository Git.
2. Masuk ke Vercel dan pilih **Add New → Project**.
3. Impor repository tersebut.
4. Pilih framework **Other** atau static site.
5. Kosongkan Build Command; gunakan folder root (`.`) sebagai output/public directory bila diminta.
6. Deploy. `vercel.json` sudah menyetel `cleanUrls`.

### Netlify
1. Masuk ke Netlify.
2. Pilih **Add new site → Import an existing project**, atau drag & drop folder hasil ekstrak ke area deploy manual.
3. Build command: kosongkan/tidak digunakan.
4. Publish directory: `.` (root proyek).
5. Deploy. `netlify.toml` berisi publish directory dan header keamanan dasar.

### GitHub Pages
1. Buat repository baru di GitHub.
2. Unggah seluruh isi folder proyek ke root repository (termasuk `.nojekyll`).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai; buka URL GitHub Pages yang diberikan.
7. Semua asset menggunakan path relatif agar bisa berjalan pada project site `username.github.io/nama-repo/`.

## Pengembangan untuk penggunaan nyata

Untuk implementasi kampus, tahap berikutnya adalah membuat backend/API dan database (misalnya MySQL), autentikasi berbasis server dengan role admin/pengelola/pengguna, validasi bentrok jadwal di server, pencatatan persetujuan, backup, serta kebijakan privasi. Informasi fasilitas, jam operasional, aturan peminjaman, dan alur persetujuan perlu dikonfirmasi kepada pengelola laboratorium.
