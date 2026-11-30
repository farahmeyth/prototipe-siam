import { DATASETS } from '../src/data/matkul.js'
import { bentrok } from '../src/logic.js'
const key = (k) => `${k.kode} ${k.nama} kelas ${k.kelas}`
for (const [name, ds] of Object.entries(DATASETS)) {
  console.log('=== dataset', name)
  const kodes = [...new Set(ds.map((k) => k.kode))]
  for (const t2 of ds) {
    if (t2.prodi !== 'Teknik Informatika' || t2.total >= t2.max) continue
    // mata kuliah lain yang punya kelas bentrok dan kelas tidak bentrok (tersedia)
    const cands = kodes.filter((k) => k !== t2.kode).map((k) => {
      const kls = ds.filter((x) => x.kode === k && x.prodi === 'Teknik Informatika')
      const konflik = kls.filter((x) => bentrok(x, [t2]))
      const aman = kls.filter((x) => !bentrok(x, [t2]) && x.total < x.max)
      return { k, nama: kls[0]?.nama, konflik: konflik.map((x) => x.kelas), aman: aman.map((x) => x.kelas) }
    }).filter((c) => c.konflik.length === 1 && c.aman.length >= 1)
    if (cands.length) console.log(key(t2), '->', cands.map((c) => `${c.nama}(${c.k}) bentrok:${c.konflik} aman:${c.aman}`).join(' ; '))
  }
}
