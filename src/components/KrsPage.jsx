import React, { useMemo, useRef, useState } from 'react'
import Swal from 'sweetalert2'
import Notify from 'simple-notify'
import { DATASETS, HARI, MAHASISWA } from '../data/matkul.js'
import { bentrok, bentrokDengan, jam, keyOf, progressClass } from '../logic.js'

const toast = (title, status) => new Notify({ title, status })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const jadwalTeks = (kelas) => kelas.sesi.map((s) => `${s.hari}, ${s.mulai} - ${s.selesai}`).join('; ')

const STATS = [
  ['primary', 'sksMaks', 'SKS Maksimum'],
  ['success', 'semester', 'Semester'],
  ['info', 'ipLulus', 'IP Lulus'],
  ['danger', 'sksLulus', 'SKS Lulus'],
  ['warning', 'ipBeban', 'IP Beban'],
  ['secondary', 'sksBeban', 'SKS Beban'],
]

// Prototipe rancangan perbaikan (hasil co-design). Perbedaan dari replika kondisi awal:
//  1. pencarian dengan kode atau nama, disertai saran berbentuk dropdown;
//  2. satu kelas ditampilkan dalam satu baris (semua jadwal sesinya dalam satu baris);
//  3. kolom Jadwal (hari dan jam) pada KRS, di antara kolom Kelas dan SKS;
//  4. setelah berhasil menambah, tampilan kembali ke KRS dan baris yang baru ditambahkan disorot;
//  5. kelas yang bentrok ditandai merah ("Bentrok dengan ..."), tombol Tambah nonaktif,
//     tanpa kotak saran kelas lain.
// VERSI FINAL (cabang final-he2): menerapkan tiga temuan Heuristic Evaluation putaran 2 (HE2-01 sampai HE2-03)
// setelah seluruh pengujian selesai. Versi yang diuji pada partisipan ada pada tag v1-diuji.
//  6. HE2-01: pada baris kelas yang bentrok dengan tepat satu item KRS ada tombol "Ganti [mata kuliah yang bentrok]"
//     yang menghapus item itu dan menambahkan kelas ini dalam satu langkah (dengan konfirmasi yang menyebut keduanya);
//     item KRS yang bentrok juga disorot pada ringkasan "Sudah di KRS Anda". Tanpa rekomendasi kelas;
//  7. HE2-02: ringkasan mata kuliah yang sudah ada di KRS ditampilkan di atas tabel penawaran;
//  8. HE2-03: teks konfirmasi menambah menyebut mata kuliah, kelas, dan jadwal, dengan tombol Tambahkan / Batal.
export default function KrsPage() {
  // Prototipe dipakai pada evaluasi pembanding, jadi dataset bawaannya "pembanding"; ?set=awal untuk pemeriksaan.
  const setName = new URLSearchParams(window.location.search).get('set') === 'awal' ? 'awal' : 'pembanding'
  const kelasList = useMemo(
    () =>
      DATASETS[setName].map((k) => ({
        ...k,
        key: keyOf(k),
        // sesi diurutkan menurut hari dan jam supaya tampil kronologis
        sesi: [...k.sesi].sort((a, b) => HARI.indexOf(a.hari) - HARI.indexOf(b.hari) || a.mulai.localeCompare(b.mulai)),
      })),
    [setName],
  )
  const daftarMk = useMemo(() => {
    const m = new Map()
    kelasList.forEach((k) => {
      if (!m.has(k.kode)) m.set(k.kode, { kode: k.kode, nama: k.nama })
    })
    return [...m.values()]
  }, [kelasList])

  const [krs, setKrs] = useState([])
  const [peserta, setPeserta] = useState(() => Object.fromEntries(kelasList.map((k) => [k.key, k.total])))
  const [showSelect, setShowSelect] = useState(false)
  const [filter, setFilter] = useState({ hari: 'x', lintas: '0', kode: '' })
  const [pilihKode, setPilihKode] = useState(null) // kode MK yang dipilih dari saran
  const [saranBuka, setSaranBuka] = useState(false)
  const [aktif, setAktif] = useState(0)
  const [tawar, setTawar] = useState([])
  const [loading, setLoading] = useState(false)
  const [sorot, setSorot] = useState([]) // key item KRS yang bentrok dengan baris yang sedang ditunjuk
  const [baru, setBaru] = useState(null) // key kelas yang baru ditambahkan (baris disorot pada KRS)

  const krsRef = useRef(krs)
  krsRef.current = krs
  const pesertaRef = useRef(peserta)
  pesertaRef.current = peserta

  const jmlSks = krs.reduce((a, k) => a + k.sks, 0)

  // ---- saran berbentuk dropdown: muncul saat mengetik kode atau nama
  const saran = useMemo(() => {
    const q = filter.kode.trim().toLowerCase()
    if (!q || pilihKode) return []
    return daftarMk.filter((m) => m.kode.toLowerCase().includes(q) || m.nama.toLowerCase().includes(q)).slice(0, 8)
  }, [filter.kode, pilihKode, daftarMk])
  const saranTampil = saranBuka && filter.kode.trim() !== '' && !pilihKode

  const ubahKode = (v) => {
    setFilter({ ...filter, kode: v })
    setPilihKode(null)
    setSaranBuka(true)
    setAktif(0)
  }
  const pilihSaran = (m) => {
    setFilter({ ...filter, kode: `${m.kode} - ${m.nama}` })
    setPilihKode(m.kode)
    setSaranBuka(false)
  }
  const onKeyDownKode = (e) => {
    if (!saranTampil) {
      if (e.key === 'Enter') getKrsTawar()
      return
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); setAktif((aktif + 1) % Math.max(saran.length, 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAktif((aktif - 1 + saran.length) % Math.max(saran.length, 1)) }
    else if (e.key === 'Enter') { e.preventDefault(); if (saran[aktif]) pilihSaran(saran[aktif]) }
    else if (e.key === 'Escape') setSaranBuka(false)
  }

  // ---- pencarian: kode atau nama; satu kelas = satu baris
  const cari = (f, kodeDipilih) => {
    if (f.lintas !== '0') return []
    const q = f.kode.trim().toLowerCase()
    return kelasList.filter((k) => {
      if (kodeDipilih) {
        if (k.kode !== kodeDipilih) return false
      } else if (q && !(k.kode.toLowerCase().includes(q) || k.nama.toLowerCase().includes(q))) {
        return false
      }
      if (f.hari !== 'x' && !k.sesi.some((s) => s.hari === HARI[Number(f.hari) - 1])) return false
      return true
    })
  }

  // Setiap kali kartu pencarian dibuka, pencarian dimulai dari kosong (tanpa sisa pencarian sebelumnya).
  const bukaPenawaran = () => {
    setFilter({ hari: 'x', lintas: '0', kode: '' })
    setPilihKode(null)
    setSaranBuka(false)
    setAktif(0)
    setTawar([])
    setShowSelect(true)
  }

  const getKrsTawar = async () => {
    setSaranBuka(false)
    setLoading(true)
    await sleep(600)
    setTawar(cari(filter, pilihKode))
    setLoading(false)
  }

  // item KRS yang bentrok dengan salah satu kelas yang sedang ditampilkan (HE2-01)
  const bentrokKeys = new Set(tawar.flatMap((kelas) => bentrokDengan(kelas, krs).map((k) => k.key)))

  const onTambah = async (kelas) => {
    const res = await Swal.fire({
      title: 'Tambahkan MK - ' + kelas.nama + ' (Kelas ' + kelas.kelas + ') ke KRS?',
      text: jadwalTeks(kelas),
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonText: 'Tambahkan',
      cancelButtonText: 'Batal',
    })
    if (!res.isConfirmed) return
    setLoading(true)
    await sleep(700)
    const terpilih = krsRef.current
    const total = terpilih.reduce((a, k) => a + k.sks, 0)
    const gagal =
      terpilih.some((k) => k.kode === kelas.kode) ||
      pesertaRef.current[kelas.key] >= kelas.max ||
      total + kelas.sks > MAHASISWA.sksMaks ||
      bentrok(kelas, terpilih)
    if (gagal) {
      toast('MK Gagal Ditambahkan di KRS', 'error')
      setLoading(false)
      return
    }
    setKrs([...terpilih, kelas])
    setPeserta({ ...pesertaRef.current, [kelas.key]: pesertaRef.current[kelas.key] + 1 })
    toast('MK Berhasil Ditambahkan di KRS', 'success')
    setBaru(kelas.key) // baris baru disorot
    setLoading(false)
    setShowSelect(false) // kembali ke KRS
  }

  // HE2-01: mengganti kelas yang bentrok dengan kelas ini dalam satu langkah (hapus yang lama, tambah yang baru).
  const onGanti = async (kelas, lama) => {
    const res = await Swal.fire({
      title: 'Ganti ' + lama.nama + ' (Kelas ' + lama.kelas + ') dengan ' + kelas.nama + ' (Kelas ' + kelas.kelas + ')?',
      text: lama.nama + ' (Kelas ' + lama.kelas + ') akan dihapus dari KRS. ' + kelas.nama + ' (Kelas ' + kelas.kelas + ') ditambahkan: ' + jadwalTeks(kelas),
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonText: 'Ganti',
      cancelButtonText: 'Batal',
    })
    if (!res.isConfirmed) return
    setLoading(true)
    await sleep(700)
    const sisa = krsRef.current.filter((k) => k.key !== lama.key)
    const total = sisa.reduce((a, k) => a + k.sks, 0)
    const gagal =
      sisa.some((k) => k.kode === kelas.kode) ||
      pesertaRef.current[kelas.key] >= kelas.max ||
      total + kelas.sks > MAHASISWA.sksMaks ||
      bentrok(kelas, sisa)
    if (gagal) {
      toast('MK Gagal Diganti di KRS', 'error') // KRS tidak berubah
      setLoading(false)
      return
    }
    setKrs([...sisa, kelas])
    setPeserta({
      ...pesertaRef.current,
      [lama.key]: pesertaRef.current[lama.key] - 1,
      [kelas.key]: pesertaRef.current[kelas.key] + 1,
    })
    toast('MK Berhasil Diganti di KRS', 'success')
    setBaru(kelas.key)
    setLoading(false)
    setShowSelect(false)
  }

  const onHapus = async (kelas) => {
    const res = await Swal.fire({
      title: 'Anda Yakin Menghapus MK - ' + kelas.nama + ' pada KRS anda?',
      showCancelButton: true,
      reverseButtons: true,
      confirmButtonColor: '#f65050',
      confirmButtonText: 'Hapus',
    })
    if (!res.isConfirmed) return
    await sleep(500)
    setKrs(krsRef.current.filter((k) => k.key !== kelas.key))
    setPeserta({ ...pesertaRef.current, [kelas.key]: pesertaRef.current[kelas.key] - 1 })
    toast('KRS Berhasil Dihapus', 'success')
    setBaru(null)
  }

  return (
    <div id="app">
      <div className="row breadcrumbs-top mb-5">
        <div className="col-12">
          <h4 className="content-header-title float-start mb-0">Kartu Rencana Studi</h4>
        </div>
      </div>

      <div className="card h-100 mb-5">
        <div className="card-body d-flex align-items-end">
          <div className="w-100">
            <div className="row gy-3">
              {STATS.map(([warna, kunci, label]) => (
                <div className="col-md-2 col-6" key={kunci}>
                  <div className="d-flex align-items-center">
                    <div className={`badge rounded bg-label-${warna} me-4 p-2`}>
                      <i className="fa-regular fa-circle-check icon-lg" />
                    </div>
                    <div className="card-info">
                      <h5 className="mb-0">{MAHASISWA[kunci]}</h5>
                      <small>{label}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {!showSelect && (
        <div className="card mb-5">
          <div className="card-header d-flex justify-content-between">
            <h5 className="card-title mb-0 d-none d-lg-block">Rencana Studi Tahun Akademik {MAHASISWA.tahunAkademik}</h5>
            <div className="col-auto" style={{ paddingRight: 5 }}>
              <button className="btn btn-info btn-sm" onClick={() => toast('Fitur unduh tidak tersedia pada prototipe penelitian', 'warning')}>
                Download
              </button>{' '}
              <button className="btn btn-label-primary btn-sm" onClick={bukaPenawaran}>
                <i className="fa-regular fa-square-plus me-1" /> Tambah KRS
              </button>
            </div>
          </div>
          <div className="card-body">
            <div className="alert alert-success mb-0" role="alert">
              Masa pengisian KRS dibuka sampai dengan {MAHASISWA.akhirKrs}
            </div>
          </div>
          <div className="table-responsive card-body">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Nama MK</th>
                  <th>Kode MK</th>
                  <th>Program Studi</th>
                  <th className="text-center">Kelas</th>
                  <th>Jadwal</th>
                  <th className="text-center">SKS</th>
                  <th className="text-center">Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {krs.map((k) => (
                  <tr key={k.key} className={k.key === baru ? 'krs-baru' : ''}>
                    <td className="fw-bold">{k.nama}</td>
                    <td>{k.kode}</td>
                    <td>{k.prodi}</td>
                    <td className="text-center">{k.kelas}</td>
                    <td>
                      {k.sesi.map((s, i) => (
                        <div key={i}>{s.hari}, {jam(s.mulai)} - {jam(s.selesai)}</div>
                      ))}
                    </td>
                    <td className="text-center">{k.sks.toFixed(2)}</td>
                    <td className="text-center">Belum Disetujui</td>
                    <td className="text-center" style={{ width: 150 }}>
                      <button className="btn btn-danger btn-sm w-100 w-lg-auto" onClick={() => onHapus(k)}>
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={5} className="text-end">Total SKS</th>
                  <th className="text-center">{jmlSks}</th>
                  <th colSpan={2} />
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="card-footer">
            <div className="list-group">
              <h5>Catatan PA :</h5> Mahasiswa, Anda memiliki IPK lulus 3.50 dengan SKSK 110.
            </div>
          </div>
        </div>
      )}

      {showSelect && (
        <div className="card mb-5 card-fade-in position-relative">
          {loading && (
            <div className="card-overlay">
              <div className="siam-spinner" role="status" aria-label="Memuat" />
            </div>
          )}
          <div className="card-header">
            <div className="w-100">
              <div className="row justify-content-center">
                <div className="col">
                  <h5 className="card-title">Pilih Rencana Studi Anda</h5>
                </div>
                <div className="col-auto">
                  <button className="btn btn-icon btn-sm btn-label-danger" onClick={() => setShowSelect(false)} aria-label="Tutup">
                    <i className="fa-solid fa-xmark" />
                  </button>
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-md-8">
                  <div className="row mb-3">
                    <label className="col-sm-3 col-form-label">Hari</label>
                    <div className="col-sm-9">
                      <select className="form-select" value={filter.hari} onChange={(e) => setFilter({ ...filter, hari: e.target.value })}>
                        <option value="x">Semua Hari</option>
                        {HARI.map((h, i) => (
                          <option value={i + 1} key={h}>{h}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <label className="col-sm-3 col-form-label">Lintas Program Studi</label>
                    <div className="col-sm-9">
                      <select className="form-select" value={filter.lintas} onChange={(e) => setFilter({ ...filter, lintas: e.target.value })}>
                        <option value="0">Non Lintas</option>
                        <option value="1">Lintas Prodi dalam Fakultas</option>
                        <option value="2">Lintas Antar Fakultas (Merdeka Belajar)</option>
                      </select>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <label className="col-sm-3 col-form-label">Kode atau Nama MK</label>
                    <div className="col-sm-9">
                      <div className="saran-wrap">
                        <input
                          name="kode_mk"
                          className="form-control"
                          type="text"
                          autoComplete="off"
                          placeholder="Kode atau Nama Mata Kuliah"
                          value={filter.kode}
                          onChange={(e) => ubahKode(e.target.value)}
                          onFocus={() => setSaranBuka(true)}
                          onBlur={() => setSaranBuka(false)}
                          onKeyDown={onKeyDownKode}
                          role="combobox"
                          aria-expanded={saranTampil}
                          aria-controls="daftar-saran"
                        />
                        {saranTampil && (
                          <ul className="saran-list" id="daftar-saran" role="listbox">
                            {saran.length === 0 && <li className="saran-kosong">Tidak ada mata kuliah yang cocok</li>}
                            {saran.map((m, i) => (
                              <li
                                key={m.kode}
                                role="option"
                                aria-selected={i === aktif}
                                className={`saran-item ${i === aktif ? 'aktif' : ''}`}
                                onMouseDown={(e) => { e.preventDefault(); pilihSaran(m) }}
                                onMouseEnter={() => setAktif(i)}
                              >
                                {m.kode} - {m.nama}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row justify-content-end">
                    <div className="col-sm-9">
                      <button className="btn btn-primary" onClick={() => getKrsTawar()}>Cari Jadwal</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="list-group" />
          <div className="card-body pb-0">
            <div className="ringkas-krs">
              <strong>Sudah di KRS Anda:</strong>
              {krs.length === 0 ? (
                <span> belum ada mata kuliah</span>
              ) : (
                <ul>
                  {krs.map((k) => (
                    <li key={k.key} className={sorot.includes(k.key) ? 'krs-sorot' : bentrokKeys.has(k.key) ? 'krs-bentrok' : ''}>
                      {k.nama} (Kelas {k.kelas}) - {jadwalTeks(k)}
                      {bentrokKeys.has(k.key) && <span className="lencana-bentrok">bentrok dengan kelas di bawah</span>}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="table-responsive card-body">
            <table className="table table-bordered table-striped table-sm">
              <thead className="table-light">
                <tr>
                  <th>Nama Mata Kuliah</th>
                  <th>Kode MK</th>
                  <th>Program Studi / Kelas</th>
                  <th>Lokasi &amp; Jadwal</th>
                  <th>SKS</th>
                  <th>Peserta</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {tawar.map((kelas) => {
                  const total = peserta[kelas.key]
                  const persen = ((total / kelas.max) * 100).toFixed(0) + '%'
                  const lawan = bentrokDengan(kelas, krs)
                  const adaBentrok = lawan.length > 0
                  return (
                    <tr
                      key={kelas.key}
                      className={adaBentrok ? 'baris-bentrok' : ''}
                      onMouseEnter={() => adaBentrok && setSorot(lawan.map((k) => k.key))}
                      onMouseLeave={() => setSorot([])}
                    >
                      <td>
                        <div className="fw-bold">{kelas.nama}</div>
                        {adaBentrok && (
                          <div className="ket-bentrok">
                            Bentrok dengan {lawan.map((k) => `${k.nama} (${k.kelas})`).join(', ')}
                          </div>
                        )}
                      </td>
                      <td>{kelas.kode}</td>
                      <td>
                        <div>Program Studi: {kelas.prodi}</div>
                        <div>Kelas: {kelas.kelas}</div>
                      </td>
                      <td>
                        {kelas.sesi.map((s, i) => (
                          <div className="sesi-blok" key={i}>
                            <div>{s.ruang}</div>
                            <div>{s.hari}, {s.mulai} - {s.selesai}</div>
                          </div>
                        ))}
                      </td>
                      <td className="text-center"><div><strong>{kelas.sks} SKS</strong></div></td>
                      <td className="text-center">
                        {total}/{kelas.max}
                        <div className="progress">
                          <div className={`progress-bar ${progressClass(total, kelas.max)}`} role="progressbar" style={{ width: persen }} />
                        </div>
                      </td>
                      <td className="text-center">
                        <button className="btn btn-primary btn-sm" disabled={adaBentrok} onClick={() => onTambah(kelas)}>
                          <i className="fa fa-plus me-1" />Tambah
                        </button>
                        {lawan.length === 1 && (
                          <div className="mt-1">
                            <button className="btn btn-sm btn-ganti" onClick={() => onGanti(kelas, lawan[0])}>
                              <i className="fa fa-right-left me-1" />Ganti {lawan[0].nama} ({lawan[0].kelas})
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
                {tawar.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-muted py-3">
                      Tidak ada Jadwal Mata Kuliah yang Ditawarkan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
