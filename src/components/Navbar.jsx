import React from 'react'

export default function Navbar({ onToggle }) {
  return (
    <nav className="layout-navbar navbar-detached navbar align-items-center">
      <div className="layout-menu-toggle navbar-nav d-xl-none me-3">
        <a
          className="nav-link px-0"
          href="#"
          onClick={(e) => {
            e.preventDefault()
            onToggle()
          }}
        >
          <i className="fa-solid fa-bars" />
        </a>
      </div>
      <ul className="navbar-nav flex-row align-items-center ms-auto">
        <li className="nav-item me-2">
          <a href="#" className="btn-theme rounded-pill" aria-label="Toggle theme (light)" onClick={(e) => e.preventDefault()}>
            <i className="fa-regular fa-sun" />
          </a>
        </li>
        <li className="nav-item">
          <div className="avatar-circle" aria-hidden="true">
            <i className="fa-solid fa-user" />
          </div>
        </li>
      </ul>
    </nav>
  )
}
