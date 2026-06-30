import { useState, useEffect } from 'react';

export default function Navbar({ isLoggedIn, user, onLoginClick, onLogout, onNewsletterClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Tours', href: '#tours' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
    { label: '📰 Newsletter', href: '#', isNewsletter: true },
  ];

  return (
    <nav
      id="main-navbar"
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        padding: scrolled ? '8px 0' : '16px 0',
        background: scrolled
          ? 'rgba(10, 10, 15, 0.95)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(131,56,236,0.2)' : 'none',
        transition: 'all 0.4s ease',
        boxShadow: scrolled ? '0 4px 30px rgba(131,56,236,0.1)' : 'none',
      }}
    >
      <div className="container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        padding: '0 12px',
      }}>
        {/* Logo */}
        <a href="#home" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 40, height: 40,
            background: 'linear-gradient(135deg, #ff006e, #8338ec)',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px',
            animation: 'pulse-glow 2s ease-in-out infinite',
            flexShrink: 0,
          }}>✈️</div>
          <span style={{
            fontFamily: "'Dancing Script', cursive",
            fontSize: 'clamp(18px, 4vw, 26px)',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #ff006e, #8338ec, #3a86ff)',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'gradient-shift 3s ease infinite',
            whiteSpace: 'nowrap',
          }}>
            Nova <span className="d-none d-sm-inline">Voyages</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          listStyle: 'none', margin: 0, padding: 0,
        }} className="d-none d-lg-flex">
          {navLinks.map(link => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={link.isNewsletter ? (e) => { e.preventDefault(); onNewsletterClick(); } : undefined}
                style={{
                  color: link.isNewsletter ? '#c084fc' : 'rgba(240,240,255,0.8)',
                  textDecoration: 'none',
                  fontWeight: link.isNewsletter ? 700 : 500,
                  fontSize: '15px',
                  padding: '8px 16px',
                  borderRadius: '30px',
                  transition: 'all 0.3s ease',
                  background: link.isNewsletter ? 'rgba(131,56,236,0.1)' : 'transparent',
                  border: link.isNewsletter ? '1px solid rgba(131,56,236,0.3)' : 'none',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#c084fc';
                  e.currentTarget.style.background = 'rgba(131,56,236,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = link.isNewsletter ? '#c084fc' : 'rgba(240,240,255,0.8)';
                  e.currentTarget.style.background = link.isNewsletter ? 'rgba(131,56,236,0.1)' : 'transparent';
                }}
              >{link.label}</a>
            </li>
          ))}
        </ul>

        {/* Auth Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {isLoggedIn ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                background: 'rgba(131,56,236,0.15)',
                border: '1px solid rgba(131,56,236,0.3)',
                borderRadius: '50px',
                padding: '6px 16px',
              }}>
                <div style={{
                  width: 28, height: 28,
                  background: 'linear-gradient(135deg, #ff006e, #8338ec)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '13px', fontWeight: 700,
                }}>{user?.charAt(0).toUpperCase()}</div>
                <span className="d-none d-md-inline" style={{ 
                  color: '#c084fc', 
                  fontWeight: 600, 
                  fontSize: '14px',
                  maxWidth: '80px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>{user}</span>
              </div>
              <button
                id="logout-btn"
                onClick={onLogout}
                style={{
                  background: 'rgba(255,0,110,0.15)',
                  border: '1px solid rgba(255,0,110,0.4)',
                  color: '#ff6b9d',
                  borderRadius: '50px',
                  padding: '8px 12px',
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 600,
                  fontSize: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,0,110,0.3)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,0,110,0.15)'}
              >Logout</button>
            </div>
          ) : (
            <button
              id="login-btn"
              onClick={onLoginClick}
              className="nova-btn"
              style={{ fontSize: '14px', padding: '10px 24px' }}
            >Login / Sign Up</button>
          )}

          {/* Hamburger */}
          <button
            id="hamburger-btn"
            className="d-lg-none"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'rgba(131,56,236,0.2)',
              border: '1px solid rgba(131,56,236,0.4)',
              color: '#c084fc',
              borderRadius: '10px',
              padding: '8px',
              cursor: 'pointer',
              fontSize: '18px',
              lineHeight: 1,
            }}
          >{menuOpen ? '✕' : '☰'}</button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(10,10,20,0.97)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(131,56,236,0.2)',
          padding: '20px',
          animation: 'slide-in-up 0.3s ease',
        }}>
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                color: 'rgba(240,240,255,0.8)',
                textDecoration: 'none',
                fontWeight: 500,
                padding: '12px 16px',
                borderRadius: '12px',
                marginBottom: '4px',
                transition: 'all 0.3s ease',
                borderLeft: '3px solid transparent',
              }}
              onMouseEnter={e => {
                e.target.style.background = 'rgba(131,56,236,0.15)';
                e.target.style.borderLeftColor = '#8338ec';
              }}
              onMouseLeave={e => {
                e.target.style.background = 'transparent';
                e.target.style.borderLeftColor = 'transparent';
              }}
            >{link.label}</a>
          ))}
        </div>
      )}
    </nav>
  );
}
