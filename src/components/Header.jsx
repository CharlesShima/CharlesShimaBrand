import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useContent } from '../lib/content'
import { NAV } from './nav'
import Diamond from './Diamond'

export default function Header() {
  const { settings } = useContent()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`site-header${isHome ? ' is-home' : ''}`}>
      <div className="site-header__bar">
        <Link to="/" className="site-header__logo" aria-label={`${settings.siteName}, home`}>
          <img src={settings.logoUrl} alt={settings.siteName} width="220" height="40" />
        </Link>
        <nav className="site-header__nav" aria-label="Main">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/speaking#invite" className="site-header__cta">
          Invite Charles to speak <Diamond />
        </Link>
        <button
          type="button"
          className="site-header__menu-button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="site-header__menu-text">Menu</span>
          <span className="site-header__menu-icon" aria-hidden="true">
            <span /><span /><span />
          </span>
        </button>
      </div>
      {open && (
        <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu__top">
            <Link to="/" className="mobile-menu__logo" aria-label={`${settings.siteName}, home`}>
              <img src={settings.logoUrl} alt={settings.siteName} width="220" height="40" />
            </Link>
            <button type="button" className="mobile-menu__close" aria-label="Close menu" onClick={() => setOpen(false)}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                <span>{item.label}</span>
                <small>{item.hint}</small>
              </NavLink>
            ))}
          </nav>
          <Link to="/speaking#invite" className="mobile-menu__cta">Invite Charles to speak</Link>
          <a className="mobile-menu__email" href="mailto:hello@shimacharles.ca">hello@shimacharles.ca</a>
        </div>
      )}
    </header>
  )
}
