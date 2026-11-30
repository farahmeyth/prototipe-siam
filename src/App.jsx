import React, { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import KrsPage from './components/KrsPage.jsx'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className={`layout-wrapper layout-navbar-fixed layout-menu-fixed ${menuOpen ? 'layout-menu-expanded' : ''}`}>
      <Sidebar onClose={() => setMenuOpen(false)} />
      <div className="layout-page">
        <Navbar onToggle={() => setMenuOpen((v) => !v)} />
        <div className="content-wrapper">
          <div className="container-xxl flex-grow-1 container-p-y">
            <KrsPage />
          </div>
          <footer className="content-footer footer">
            <div className="container-xxl">
              <div className="footer-container d-flex align-items-center justify-content-between py-4">
                <p className="mb-0">
                  Copyright &copy; 2026 | <b className="text-primary">Universitas Brawijaya</b>
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>
      <div className="layout-overlay" onClick={() => setMenuOpen(false)} />
    </div>
  )
}
