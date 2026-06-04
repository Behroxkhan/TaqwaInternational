import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, BookOpen, X } from 'lucide-react'

const Navbar = ({ openModal }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Courses', path: '/courses' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <>
      {/* Outer container — 116px tall, centers the inner card */}
      <div style={{
        width: '100%',
        height: '116px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 80px',
        background: 'white',
        //borderBottom: '1px solid var(--clr-gray-200, #E5E7EB)',
        position: 'relative',
        zIndex: 100,
      }}
        className="navbar-outer"
      >
        {/* Inner header card — 1280px max, 78px tall, rounded with border */}
        <header style={{
          width: '100%',
          maxWidth: '1280px',
          height: '78px',
          background: 'var(--clr-white)',
          borderRadius: '16px',
          border: '1px solid var(--clr-gray-200, #E5E7EB)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 2rem',
        }}
          className="navbar-card"
        >
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600, fontSize: '1.125rem', color: 'var(--clr-gray-900)' }}>
            <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--clr-teal-500), var(--clr-teal-700))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
              <BookOpen size={16} />
            </div>
            <span>Noor Academy</span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="nav-links-desktop" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.path}
                className={`nav-item ${location.pathname === link.path ? 'active' : ''}`}
              >{link.label}</Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="nav-actions-desktop" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button className="btn btn-primary" onClick={openModal}>Start Free Trial</button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="menu-icon"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--clr-gray-600)', padding: '0.25rem' }}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </header>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(17,24,39,0.4)', backdropFilter: 'blur(4px)',
          zIndex: 200,
        }} onClick={() => setMenuOpen(false)}>
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'absolute', top: 0, right: 0, bottom: 0, width: 'min(280px, 85vw)',
              background: 'var(--clr-white)', boxShadow: '-4px 0 20px rgba(0,0,0,0.15)',
              display: 'flex', flexDirection: 'column', padding: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <span style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--clr-gray-900)' }}>Menu</span>
              <button onClick={() => setMenuOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--clr-gray-600)' }}>
                <X size={22} />
              </button>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1 }}>
              {navLinks.map(link => (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    textDecoration: 'none',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    fontWeight: 500,
                    color: location.pathname === link.path ? 'var(--clr-teal-600)' : 'var(--clr-gray-700)',
                    background: location.pathname === link.path ? 'var(--clr-teal-50)' : 'transparent',
                    display: 'block',
                    fontSize: '1rem',
                    transition: 'all 0.15s',
                  }}
                >{link.label}</Link>
              ))}
            </nav>

            <button
              className="btn btn-primary btn-lg"
              onClick={() => { openModal(); setMenuOpen(false); }}
              style={{ width: '100%', marginTop: '1.5rem' }}
            >
              Start Free Trial
            </button>
          </div>
        </div>
      )}

      <style>{`
        .nav-item {
          text-decoration: none;
          color: var(--clr-gray-600);
          font-weight: 500;
          border-bottom: 2px solid transparent;
          padding-bottom: 0.25rem;
          transition: all 0.2s ease;
          white-space: nowrap;
          font-size: 0.95rem;
        }
        .nav-item:hover {
          color: var(--clr-teal-600);
          border-bottom-color: rgba(13, 148, 136, 0.4);
        }
        .nav-item.active {
          color: var(--clr-teal-600);
          font-weight: 600;
          border-bottom-color: var(--clr-teal-600);
        }
        .nav-item:active {
          color: var(--clr-teal-800);
          border-bottom-color: var(--clr-teal-800);
        }

        @media (max-width: 768px) {
          .nav-links-desktop,
          .nav-actions-desktop { display: none !important; }
          .menu-icon { display: block !important; }
          .navbar-outer {
            height: auto !important;
            padding: 12px 16px !important;
          }
          .navbar-card {
            height: 56px !important;
            padding: 0 1rem !important;
            border-radius: 12px !important;
          }
        }
      `}</style>
    </>
  )
}

export default Navbar
