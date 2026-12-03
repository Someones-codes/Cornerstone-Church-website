import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../../assets/images/logo.png'
import navLinks from '../../data/navLinks'
import siteInfo from '../../data/siteInfo'
import useScrolled from '../../hooks/useScrolled'
import './Navbar.css'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const scrolled = useScrolled(20)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  // Pressing Escape closes the mobile menu (keyboard accessibility)
  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className={scrolled ? 'navbar scrolled' : 'navbar'}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="" width="44" height="44" />
          <span>{siteInfo.name}</span>
        </Link>

        <button
          className={isMenuOpen ? 'navbar-toggle open' : 'navbar-toggle'}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={isMenuOpen ? 'navbar-links open' : 'navbar-links'}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.id}
              to={link.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                [link.cta ? 'nav-cta' : '', isActive ? 'active' : ''].join(' ').trim()
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
