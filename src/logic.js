const toMin = (t) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

export const keyOf = (k) => `${k.kode}|${k.kelas}`

export const overlap = (a, b) =>
  a.hari === b.hari && toMin(a.mulai) < toMin(b.selesai) && toMin(b.mulai) < toMin(a.selesai)

export const bentrok = (kelasBaru, kelasTerpilih) =>
  kelasTerpilih.some((k) => kelasBaru.sesi.some((s1) => k.sesi.some((s2) => overlap(s1, s2))))

// Kelas pada KRS yang jadwalnya bentrok dengan kelas baru (mata kuliah yang sama tidak dihitung bentrok;
// kasus "sudah diambil" tetap ditangani sebagai kegagalan umum seperti pada SIAM).
export const bentrokDengan = (kelasBaru, kelasTerpilih) =>
  kelasTerpilih.filter(
    (k) => k.kode !== kelasBaru.kode && kelasBaru.sesi.some((s1) => k.sesi.some((s2) => overlap(s1, s2))),
  )

export const jam = (t) => t.slice(0, 5)

// Ambang warna bar kuota sama dengan SIAM: >=80% merah, >=50% kuning, selain itu hijau.
export const progressClass = (total, max) => {
  const percent = (total / max) * 100
  if (percent >= 80) return 'bg-danger'
  if (percent >= 50) return 'bg-warning'
  return 'bg-success'
}
