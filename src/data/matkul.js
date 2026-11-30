// Dataset kurasi untuk replika SIAM (data simulasi, bukan data akademik sebenarnya).
// Sebagian baris (Aljabar Linear, Embedded System) mengikuti screenshot SIAM pada saat KRS dibuka.

const S = (ruang, hari, mulai, selesai) => ({ ruang, hari, mulai, selesai })

const TI = 'Teknik Informatika'
const TK = 'Teknik Komputer'

// Satu entri = satu kelas. Setiap sesi ditampilkan sebagai satu baris pada tabel penawaran.
const BASE = [
  // ---- Aljabar Linear (sesuai screenshot)
  { kode: 'CIF62305', nama: 'Aljabar Linear', prodi: TI, kelas: 'A', sks: 2, total: 0, max: 2, sesi: [S('TIF06 F4.4', 'Senin', '08:45:00', '10:25:00')] },
  { kode: 'CIF62305', nama: 'Aljabar Linear', prodi: TI, kelas: 'B', sks: 2, total: 1, max: 2, sesi: [S('TIF06 F4.4', 'Selasa', '08:45:00', '10:25:00')] },
  { kode: 'CIF62305', nama: 'Aljabar Linear', prodi: TI, kelas: 'C', sks: 2, total: 0, max: 2, sesi: [S('TIF06 F4.2', 'Selasa', '15:20:00', '17:00:00')] },
  { kode: 'CIF62305', nama: 'Aljabar Linear', prodi: TI, kelas: 'D', sks: 2, total: 2, max: 2, sesi: [S('TIF06 F2.2', 'Rabu', '12:30:00', '14:10:00')] },
  { kode: 'CIF62305', nama: 'Aljabar Linear', prodi: TI, kelas: 'E', sks: 2, total: 0, max: 2, sesi: [S('TIF06 F3.1', 'Selasa', '15:20:00', '17:00:00')] },
  { kode: 'CIF62305', nama: 'Aljabar Linear', prodi: TI, kelas: 'F', sks: 2, total: 1, max: 2, sesi: [S('TIF06 F3.8', 'Kamis', '08:45:00', '10:25:00')] },
  { kode: 'CIF62305', nama: 'Aljabar Linear', prodi: TI, kelas: 'G', sks: 2, total: 0, max: 2, sesi: [S('TIF06 F4.5', 'Senin', '10:30:00', '12:10:00')] },

  // ---- Embedded System (sesuai screenshot, dua sesi per kelas)
  { kode: 'CCE62307', nama: 'Embedded System', prodi: TK, kelas: 'A', sks: 3, total: 29, max: 30, sesi: [S('TIF06 F2.8', 'Kamis', '08:45:00', '10:25:00'), S('TIF07 G1.6', 'Kamis', '16:00:00', '17:40:00')] },
  { kode: 'CCE62307', nama: 'Embedded System', prodi: TK, kelas: 'B', sks: 3, total: 28, max: 30, sesi: [S('TIF06 F3.17', 'Senin', '07:00:00', '08:40:00'), S('TIF07 G1.3', 'Rabu', '08:45:00', '10:25:00')] },
  { kode: 'CCE62307', nama: 'Embedded System', prodi: TK, kelas: 'C', sks: 3, total: 21, max: 30, sesi: [S('TIF07 G1.3', 'Selasa', '15:20:00', '17:00:00'), S('TIF06 F4.5', 'Kamis', '15:20:00', '17:00:00')] },
  { kode: 'CCE62307', nama: 'Embedded System', prodi: TK, kelas: 'D', sks: 3, total: 30, max: 30, sesi: [S('TIF06 F4.9', 'Senin', '08:45:00', '10:25:00'), S('TIF07 G1.2', 'Rabu', '10:30:00', '12:10:00')] },
  { kode: 'CCE62307', nama: 'Embedded System', prodi: TK, kelas: 'E', sks: 3, total: 1, max: 30, sesi: [S('TIF07 G1.5', 'Selasa', '14:15:00', '15:55:00'), S('TIF06 F4.9', 'Kamis', '10:30:00', '12:10:00')] },

  // ---- Mata kuliah tambahan (simulasi, dirancang agar ada kombinasi yang bentrok)
  { kode: 'CIF62306', nama: 'Struktur Data', prodi: TI, kelas: 'A', sks: 3, total: 10, max: 30, sesi: [S('TIF06 F3.2', 'Senin', '07:00:00', '08:40:00'), S('TIF06 F3.2', 'Rabu', '07:00:00', '08:40:00')] },
  { kode: 'CIF62306', nama: 'Struktur Data', prodi: TI, kelas: 'B', sks: 3, total: 22, max: 30, sesi: [S('TIF06 F3.4', 'Selasa', '10:30:00', '12:10:00'), S('TIF06 F3.4', 'Kamis', '10:30:00', '12:10:00')] },
  { kode: 'CIF62306', nama: 'Struktur Data', prodi: TI, kelas: 'C', sks: 3, total: 30, max: 30, sesi: [S('TIF06 F3.6', 'Senin', '12:30:00', '14:10:00'), S('TIF06 F3.6', 'Rabu', '12:30:00', '14:10:00')] },

  { kode: 'CIF62401', nama: 'Basis Data', prodi: TI, kelas: 'A', sks: 3, total: 18, max: 30, sesi: [S('TIF06 F4.1', 'Senin', '08:45:00', '10:25:00'), S('TIF07 G1.1', 'Kamis', '08:45:00', '10:25:00')] },
  { kode: 'CIF62401', nama: 'Basis Data', prodi: TI, kelas: 'B', sks: 3, total: 5, max: 30, sesi: [S('TIF06 F4.1', 'Selasa', '08:45:00', '10:25:00'), S('TIF07 G1.1', 'Jumat', '08:45:00', '10:25:00')] },

  { kode: 'CIF62402', nama: 'Jaringan Komputer', prodi: TI, kelas: 'A', sks: 3, total: 24, max: 30, sesi: [S('TIF06 F2.3', 'Selasa', '15:20:00', '17:00:00'), S('TIF06 F2.3', 'Kamis', '15:20:00', '17:00:00')] },
  { kode: 'CIF62402', nama: 'Jaringan Komputer', prodi: TI, kelas: 'B', sks: 3, total: 12, max: 30, sesi: [S('TIF07 G1.4', 'Rabu', '14:15:00', '15:55:00'), S('TIF07 G1.4', 'Jumat', '14:15:00', '15:55:00')] },

  { kode: 'CIF62403', nama: 'Pemrograman Berorientasi Objek', prodi: TI, kelas: 'A', sks: 3, total: 15, max: 30, sesi: [S('TIF06 F4.3', 'Senin', '10:30:00', '12:10:00'), S('TIF06 F4.3', 'Rabu', '10:30:00', '12:10:00')] },

  { kode: 'CIF62404', nama: 'Interaksi Manusia dan Komputer', prodi: TI, kelas: 'A', sks: 2, total: 8, max: 30, sesi: [S('TIF06 F2.2', 'Rabu', '12:30:00', '14:10:00')] },
  { kode: 'CIF62404', nama: 'Interaksi Manusia dan Komputer', prodi: TI, kelas: 'B', sks: 2, total: 27, max: 30, sesi: [S('TIF06 F2.2', 'Kamis', '12:30:00', '14:10:00')] },
  { kode: 'CIF62404', nama: 'Interaksi Manusia dan Komputer', prodi: TI, kelas: 'C', sks: 2, total: 14, max: 30, sesi: [S('TIF06 F4.7', 'Senin', '16:00:00', '17:40:00')] },
  { kode: 'CIF62404', nama: 'Interaksi Manusia dan Komputer', prodi: TI, kelas: 'D', sks: 2, total: 29, max: 30, sesi: [S('TIF06 F4.7', 'Selasa', '10:30:00', '12:10:00')] },
  { kode: 'CIF62404', nama: 'Interaksi Manusia dan Komputer', prodi: TI, kelas: 'E', sks: 2, total: 3, max: 30, sesi: [S('TIF06 F4.8', 'Jumat', '10:30:00', '12:10:00')] },
  { kode: 'CIF62404', nama: 'Interaksi Manusia dan Komputer', prodi: TI, kelas: 'F', sks: 2, total: 19, max: 30, sesi: [S('TIF06 F4.8', 'Selasa', '12:30:00', '14:10:00')] },
  { kode: 'CIF62404', nama: 'Interaksi Manusia dan Komputer', prodi: TI, kelas: 'G', sks: 2, total: 0, max: 30, sesi: [S('TIF06 F4.9', 'Jumat', '14:15:00', '15:55:00')] },

  { kode: 'CIF62405', nama: 'Kecerdasan Buatan', prodi: TI, kelas: 'A', sks: 3, total: 20, max: 30, sesi: [S('TIF06 F3.1', 'Selasa', '07:00:00', '08:40:00'), S('TIF06 F3.1', 'Jumat', '07:00:00', '08:40:00')] },
  { kode: 'CIF62405', nama: 'Kecerdasan Buatan', prodi: TI, kelas: 'B', sks: 3, total: 3, max: 30, sesi: [S('TIF07 G1.6', 'Senin', '16:00:00', '17:40:00'), S('TIF07 G1.6', 'Kamis', '16:00:00', '17:40:00')] },
]

// Set "pembanding": struktur dan tingkat kesulitan sama, tetapi hari dipetakan ulang
// supaya pasangan bentrok berpindah hari (mengurangi efek hafalan antar putaran).
const HARI_MAP = { Senin: 'Rabu', Selasa: 'Kamis', Rabu: 'Jumat', Kamis: 'Senin', Jumat: 'Selasa' }

const remap = (rows) =>
  rows.map((r) => ({ ...r, sesi: r.sesi.map((s) => ({ ...s, hari: HARI_MAP[s.hari] || s.hari })) }))

export const DATASETS = { awal: BASE, pembanding: remap(BASE) }

export const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']

export const MAHASISWA = {
  sksMaks: 24,
  semester: 7,
  ipLulus: '3.50',
  sksLulus: 110,
  ipBeban: '3.50',
  sksBeban: 110,
  tahunAkademik: '2026 Ganjil',
  akhirKrs: '15 Agus 2026 23:59',
}
