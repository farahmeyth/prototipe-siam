import React, { useState } from 'react'

const GROUPS = [
  {
    title: 'Akademik',
    open: true,
    items: ['KRS', 'KHS', 'Presensi Kuliah', 'Jadwal Kuliah', 'Jadwal Ujian', 'Rekap Kehadiran', 'Rekap Hasil Studi', 'Tugas Akhir', 'SKPI', 'Lulusan & Wisuda'],
  },
  { title: 'Registrasi', items: ['Info Registrasi', 'Bantuan Keuangan', 'Bantuan Kesehatan', 'Survey KTM'] },
  { title: 'Aplikasi', items: ['Riwayat Sertifikasi', 'Cuti', 'Permohonan Mundur', 'Pendaftaran Fasttrack', 'Perpustakaan', 'Penggunaan Lab', 'Cek Kesehatan'] },
  { title: 'Kemahasiswaan', items: ['Beasiswa', 'Prestasi', 'Aktivitas', 'Daftar KKN/PkM/MMD', 'KKN/PkM/MMD'] },
]

export default function Sidebar({ onClose }) {
  const [open, setOpen] = useState(() => Object.fromEntries(GROUPS.map((g) => [g.title, !!g.open])))
  const stop = (e) => e.preventDefault()

  return (
    <aside className="layout-menu menu-vertical">
      <div className="app-brand">
        <a href="#" className="app-brand-link" onClick={stop}>
          <i className="fa-solid fa-graduation-cap app-brand-icon text-primary" />
          <span className="app-brand-text fw-bold ms-3">SIAM UB</span>
        </a>
        <a
          href="#"
          className="layout-menu-toggle ms-auto"
          onClick={(e) => {
            stop(e)
            onClose()
          }}
        >
          <i className="fa-regular fa-circle-dot" />
        </a>
      </div>
      <ul className="menu-inner py-1">
        <li className="menu-header small">
          <span className="menu-header-text text-primary fw-bolder">
            <i className="fa-solid fa-graduation-cap" /> SIAM Mahasiswa
          </span>
        </li>
        <li className="menu-header small"><div className="menu-header-text">Dashboard</div></li>
        <li className="menu-item">
          <a href="#" className="menu-link" onClick={stop}>
            <i className="menu-icon fa-solid fa-table-cells-large" />
            <div className="menu-title text-truncate">Dashboard</div>
          </a>
        </li>
        <li className="menu-header small"><div className="menu-header-text">Biodata</div></li>
        <li className="menu-item">
          <a href="#" className="menu-link" onClick={stop}>
            <i className="menu-icon fa-solid fa-circle-user" />
            <div className="menu-title text-truncate">Biodata</div>
          </a>
        </li>
        <li className="menu-item">
          <a href="#" className="menu-link" onClick={stop}>
            <i className="menu-icon fa-solid fa-id-card" />
            <div className="menu-title text-truncate">e-KTM</div>
          </a>
        </li>
        <li className="menu-header small"><div className="menu-header-text">SIAM MENU</div></li>
        {GROUPS.map((g) => (
          <li className={`menu-item has-sub ${open[g.title] ? 'open' : ''}`} key={g.title}>
            <a
              href="#"
              className="menu-link menu-toggle"
              onClick={(e) => {
                stop(e)
                setOpen((o) => ({ ...o, [g.title]: !o[g.title] }))
              }}
            >
              <i className="menu-icon fa-solid fa-graduation-cap" />
              <div className="menu-title text-truncate">{g.title}</div>
              <i className={`menu-chevron fa-solid fa-chevron-${open[g.title] ? 'down' : 'right'}`} />
            </a>
            {open[g.title] && (
              <ul className="menu-sub">
                {g.items.map((it) => (
                  <li className={`menu-item ${it === 'KRS' ? 'active' : ''}`} key={it}>
                    <a href="#" className="menu-link" onClick={stop}>
                      <i className="menu-icon fa-solid fa-cube" />
                      <div className="menu-title text-truncate">{it}</div>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
        <li className="menu-header small"><div className="menu-header-text">Info Tambahan</div></li>
        <li className="menu-item">
          <a href="#" className="menu-link" onClick={stop}>
            <i className="menu-icon fa-solid fa-circle-info" />
            <div className="menu-title text-truncate">Panduan</div>
          </a>
        </li>
      </ul>
    </aside>
  )
}
