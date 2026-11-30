// Memverifikasi skenario tugas T2/T3 pada kedua dataset (pakai logika yang sama dengan aplikasi).
import { DATASETS } from '../src/data/matkul.js'
import { bentrok } from '../src/logic.js'

const TUGAS = {
  awal: { t2: { kode: 'CIF62305', kelas: 'B' }, t3: { kode: 'CIF62401', konflik: 'B', aman: 'A' } },
  pembanding: { t2: { kode: 'CIF62404', kelas: 'C' }, t3: { kode: 'CIF62405', konflik: 'B', aman: 'A' } },
}

let ok = true
const cek = (cond, msg) => { console.log((cond ? 'OK   ' : 'GAGAL') + ' ' + msg); if (!cond) ok = false }
const kelasDi = (ds, kode, kelas) => ds.find((k) => k.kode === kode && k.kelas === kelas)

for (const [nama, t] of Object.entries(TUGAS)) {
  const ds = DATASETS[nama]
  console.log('\n=== dataset', nama)
  const t2 = kelasDi(ds, t.t2.kode, t.t2.kelas)
  const baris2 = ds.filter((k) => k.kode === t.t2.kode).reduce((a, k) => a + k.sesi.length, 0)
  cek(t2 && t2.total < t2.max, `T2 ${t2.nama} kelas ${t2.kelas} tersedia (${t2.total}/${t2.max}), ${baris2} baris hasil pencarian`)
  const jadwalT2 = t2.sesi.map((s) => `${s.hari} ${s.mulai.slice(0, 5)}-${s.selesai.slice(0, 5)}`).join(' & ')
  const kembar = ds.filter((k) => k.kode === t.t2.kode && k.kelas !== t.t2.kelas && k.sesi.some((s) => t2.sesi.some((x) => x.hari === s.hari && x.mulai === s.mulai)))
  cek(kembar.length === 0, `jadwal T2 (${jadwalT2}) unik di antara kelas ${t2.nama}`)
  const t3k = kelasDi(ds, t.t3.kode, t.t3.konflik)
  const t3a = kelasDi(ds, t.t3.kode, t.t3.aman)
  const baris3 = ds.filter((k) => k.kode === t.t3.kode).reduce((a, k) => a + k.sesi.length, 0)
  cek(bentrok(t3k, [t2]), `T3 ${t3k.nama} kelas ${t3k.kelas} BENTROK dengan T2 (${t3k.sesi.map((s) => `${s.hari} ${s.mulai.slice(0, 5)}-${s.selesai.slice(0, 5)}`).join(' & ')})`)
  cek(t3k.total < t3k.max, `kelas bentrok T3 tidak penuh (${t3k.total}/${t3k.max}), jadi satu-satunya penyebab gagal adalah bentrok`)
  cek(!bentrok(t3a, [t2]) && t3a.total < t3a.max, `T3 ${t3a.nama} kelas ${t3a.kelas} aman & tersedia (${t3a.total}/${t3a.max})`)
  const lain = ds.filter((k) => k.kode === t.t3.kode && k.kelas !== t.t3.konflik && k.kelas !== t.t3.aman)
  cek(lain.length === 0, `T3 hanya punya 2 kelas (${baris3} baris hasil pencarian)`)
  cek(t2.sks + t3a.sks <= 24, `total SKS T2+T3 = ${t2.sks + t3a.sks} (<= 24)`)
}
console.log(ok ? '\nSEMUA PEMERIKSAAN LULUS' : '\nADA YANG GAGAL')
process.exit(ok ? 0 : 1)
