import { useState } from 'react'
import { nav, brand } from '../data/content.js'

export default function Header({ onNavigate }) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setDrawerOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <a
            href="#about"
            className="brand"
            onClick={(e) => handleNavClick(e, 'about')}
          >
            <img src="/images/logo.png" alt={brand.name} className="brand-logo" />
          </a>

          <nav className="nav-desktop">
            {nav.map((item) => (
              <a
                key={item.id}
                className="navlink"
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="hamburger-btn"
            aria-label="メニューを開く"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5B8348" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      <div className={`drawer-overlay ${drawerOpen ? 'is-open' : ''}`} onClick={() => setDrawerOpen(false)} />
      <div className={`drawer-panel ${drawerOpen ? 'is-open' : ''}`}>
        <div className="drawer-close-row">
          <button
            type="button"
            className="drawer-close-btn"
            aria-label="メニューを閉じる"
            onClick={() => setDrawerOpen(false)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5B8348" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {nav.map((item) => (
          <a
            key={item.id}
            className="drawer-link"
            href={`#${item.id}`}
            onClick={(e) => handleNavClick(e, item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  )
}
