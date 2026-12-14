# Prototipe SIAM UB — alur KRS (rancangan perbaikan hasil co-design)

Prototipe frontend fungsional untuk **evaluasi pembanding** pada skripsi "Evaluasi dan Perbaikan Antarmuka Pengguna pada SIAM UB Menggunakan Pendekatan Participatory Design". Dibangun dari `replika-siam` (kondisi awal) dengan menerapkan rancangan final Subbab 4.3.5 (Tabel 4.15). Data simulasi, tanpa backend.

## Menjalankan
```
npm install
npm run dev        # http://127.0.0.1:5174
npm run build      # hasil di dist/ (siap deploy ke Vercel)
node tools/cek-tugas.mjs   # memeriksa skenario tugas T2/T3 pada kedua dataset
```
- `http://127.0.0.1:5174/` memakai dataset **pembanding** (bawaan, untuk evaluasi pembanding).
- `http://127.0.0.1:5174/?set=awal` memakai dataset awal (hanya untuk pemeriksaan/perbandingan dengan replika).
- Memuat ulang halaman = KRS kembali kosong (untuk sesi partisipan berikutnya).

## Perbedaan dari replika kondisi awal (Tabel 4.15)
| # | Rancangan final | Permasalahan | Di prototipe |
|---|---|---|---|
| 1 | Pencarian dengan kode atau nama; saran berbentuk dropdown | PU-05 | Kolom **Kode atau Nama MK**; saat mengetik muncul daftar saran "KODE - Nama" di bawah kolom (klik atau tombol panah + Enter). Pencarian juga jalan tanpa memilih saran (cocok sebagian kode atau nama, tanpa membedakan huruf besar/kecil). |
| 2 | Satu kelas satu baris dengan seluruh jadwal sesinya | PU-06 | Hasil pencarian menampilkan satu baris per kelas; semua sesi ditumpuk di sel **Lokasi & Jadwal**. Filter hari menampilkan kelas yang punya sesi pada hari itu. |
| 3 | Kolom Jadwal (hari dan jam) di antara Kelas dan SKS pada KRS | PU-03 | Kolom **Jadwal** pada tabel KRS (mis. "Rabu, 16:00 - 17:40"), semua sesi, urut hari. |
| 4 | Setelah berhasil menambah, kembali ke KRS | PU-07 | Setelah konfirmasi **Ikuti** dan toast berhasil, kartu pencarian tertutup dan tampilan kembali ke KRS. |
| 5 | Baris mata kuliah yang baru ditambahkan disorot | PU-07 | Baris terbaru berlatar hijau pada KRS; sorotan berpindah ke penambahan berikutnya dan hilang saat ada penghapusan. |
| 6 | Kelas bentrok ditandai merah dengan keterangan "Bentrok dengan …" | PU-01, PU-02 | Pada hasil pencarian, baris kelas yang jadwalnya bentrok dengan KRS berlatar merah dengan keterangan "Bentrok dengan {MK} ({kelas})" di bawah nama. |
| 7 | Tombol Tambah dinonaktifkan saat bentrok | PU-02, PU-04 | Tombol **+ Tambah** abu-abu dan tidak dapat ditekan. |
| 8 | Tanpa kotak saran kelas lain | PU-04 | Tidak ada. |
| 9 | Tanpa keterangan saat tombol nonaktif ditekan | PU-02 | Tidak ada (tombol nonaktif tidak bereaksi). |

Setiap kali **Tambah KRS** dibuka, kartu pencarian dimulai dari kosong (kolom Kode atau Nama MK, filter Hari, dan hasil pencarian sebelumnya dihapus).

Tidak berubah dari replika: tata letak, sidebar, kartu ringkasan, pop up konfirmasi SweetAlert2 ("Anda Yakin Menambahkan MK - … pada KRS anda?", Ikuti/Cancel), toast simple-notify, bar kuota. Kegagalan karena kuota penuh, mata kuliah sudah diambil, atau melebihi SKS maksimum tetap memakai toast generik "MK Gagal Ditambahkan di KRS" (perbaikan co-design hanya mencakup bentrok).

## Dataset dan tugas evaluasi pembanding
Dataset **pembanding**: struktur sama dengan dataset awal, hari dipetakan ulang (Senin→Rabu, Selasa→Kamis, Rabu→Jumat, Kamis→Senin, Jumat→Selasa), dan **kombinasi mata kuliah tugas berbeda** dari evaluasi awal (mengurangi efek belajar), dengan tujuan tugas yang sama.

| Tugas | Evaluasi awal | Evaluasi pembanding |
|---|---|---|
| T1 | Menjelajahi halaman KRS (pemanasan, tidak dianalisis) | sama |
| T2 | Menambahkan **Aljabar Linear kelas B** (CIF62305; 7 kelas, 1 sesi per kelas) | Menambahkan **Interaksi Manusia dan Komputer kelas C** (CIF62404; 7 kelas, 1 sesi per kelas; Rabu 16:00-17:40) |
| T3 | Menambahkan **Basis Data kelas B** (CIF62401; bentrok dengan T2) | Menambahkan **Kecerdasan Buatan kelas B** (CIF62405; Rabu 16:00-17:40 dan Senin 16:00-17:40; bentrok dengan T2) |

Cara menyelesaikan T3 pada evaluasi pembanding (setara dengan evaluasi awal):
- memilih **Kecerdasan Buatan kelas A** (Selasa 07:00-08:40 dan Kamis 07:00-08:40, kuota 20/30), atau
- menghapus Interaksi Manusia dan Komputer kelas C lalu memilih kelas lain yang tidak bentrok.

Hasil `node tools/cek-tugas.mjs`: seluruh pemeriksaan lulus untuk kedua dataset (kelas T2 tersedia dan jadwalnya unik; kelas bentrok T3 tidak penuh sehingga satu-satunya penyebab gagal adalah bentrok; kelas pengganti aman dan tersedia; total SKS T2+T3 = 5).

## Catatan penggunaan pada sesi
- Evaluasi pembanding **tanpa Think Aloud** untuk semua partisipan; waktu penyelesaian hanya dibandingkan untuk P4 sampai P12 (batas waktu 3 menit untuk T2 dan 5 menit untuk T3).
- Pencatatan waktu otomatis tidak ada; waktu diukur dari rekaman layar.
- Evaluator Heuristic Evaluation putaran 2 (E4 sampai E6) adalah orang yang belum pernah melihat materi co-design.

## Deploy ke Vercel
1. `npm run build` (menghasilkan `dist/`).
2. Unggah folder proyek ini ke GitHub, lalu impor di Vercel (Framework: Vite, Build: `npm run build`, Output: `dist`); atau jalankan `npx vercel` dari folder ini. Login ke Vercel dilakukan sendiri oleh peneliti.
3. Cek tautan hasil deploy dengan alur T1 sampai T3 sebelum dipakai (uji coba pendahuluan, Subbab 4.4).

## Asumsi dan belum dikerjakan
- Teks "Bentrok dengan …" dan perilaku saran mengikuti gambar putaran 3 co-design; bentuk persisnya di SIAM asli tidak ada.
- Saran muncul setelah mengetik minimal satu karakter dan memuat paling banyak delapan mata kuliah.
- Sidebar selain KRS tidak membuka halaman (sengaja). Mode gelap tidak ada.
- Pencarian lintas program studi menghasilkan daftar kosong (sama dengan replika).

## Versi

- **v1-diuji** (tag, commit `1be62e5`, cabang `main`): versi yang dipakai pada seluruh pengujian (evaluasi validasi dan evaluasi komparatif).
- **final-he2** (cabang): versi final setelah menerapkan tiga temuan Heuristic Evaluation putaran 2 (HE2-01 tombol "Ganti" pada kelas bentrok dan penyorotan item KRS yang bentrok, HE2-02 ringkasan KRS saat memilih kelas, HE2-03 teks konfirmasi). Versi ini tidak diuji ulang pada partisipan.
