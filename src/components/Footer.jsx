import { useState } from 'react';
import { sendNewsletterEmail } from '../services/emailService';

export default function Footer() {
  const [subEmail, setSubEmail] = useState('');
  const [subState, setSubState] = useState('idle'); // 'idle' | 'loading' | 'done'

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!subEmail || !subEmail.includes('@')) return;
    setSubState('loading');
    sendNewsletterEmail(subEmail); // non-blocking — won't break UI
    await new Promise(r => setTimeout(r, 1000));
    setSubState('done');
    setSubEmail('');
    setTimeout(() => setSubState('idle'), 5000);
  };

  const links = {
    Company: ['About Us', 'Our Team', 'Careers', 'Press', 'Community'],
    Destinations: ['Bali', 'Paris', 'Tokyo', 'Maldives', 'Switzerland'],
    Support: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms', 'Affiliate Program'],
  };

  return (
    <footer style={{
      background: 'linear-gradient(180deg, #0a0a0f 0%, #060608 100%)',
      borderTop: '1px solid rgba(131,56,236,0.15)',
      paddingTop: '60px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Top Glow Line */}
      <div style={{
        position: 'absolute', top: 0, left: '20%', right: '20%',
        height: 1,
        background: 'linear-gradient(90deg, transparent, #8338ec, #ff006e, #3a86ff, transparent)',
        opacity: 0.6,
      }}/>

      {/* Background Orb */}
      <div style={{
        position: 'absolute', bottom: '-10%', left: '50%',
        transform: 'translateX(-50%)',
        width: 600, height: 300,
        background: 'radial-gradient(ellipse, rgba(131,56,236,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <div className="container">
        {/* Newsletter Banner */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(131,56,236,0.15), rgba(255,0,110,0.1))',
          border: '1px solid rgba(131,56,236,0.25)',
          borderRadius: '20px',
          padding: '32px 40px',
          marginBottom: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px',
        }}>
          <div>
            <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#f0f0ff', marginBottom: '6px' }}>
              ✉️ Stay Inspired — Get Travel Deals
            </h3>
            <p style={{ color: 'rgba(160,160,192,0.7)', fontSize: '14px' }}>
              Subscribe for exclusive deals, destination guides, and hidden gems delivered weekly.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {subState === 'done' ? (
              <div style={{
                background: 'rgba(6,214,160,0.15)',
                border: '1px solid rgba(6,214,160,0.4)',
                borderRadius: '30px', padding: '12px 24px',
                color: '#06d6a0', fontWeight: 600, fontSize: '14px',
                display: 'flex', alignItems: 'center', gap: '8px',
                animation: 'scale-in 0.4s ease',
              }}>
                ✅ You're subscribed! Welcome to the journey.
              </div>
            ) : (
              <>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="your@email.com"
                  value={subEmail}
                  onChange={e => setSubEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSubscribe(e)}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(131,56,236,0.3)',
                    borderRadius: '30px', color: '#f0f0ff',
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: '14px', padding: '12px 20px',
                    outline: 'none', minWidth: '220px',
                  }}
                />
                <button
                  id="newsletter-subscribe-btn"
                  className="nova-btn"
                  onClick={handleSubscribe}
                  disabled={subState === 'loading'}
                  style={{ fontSize: '14px', padding: '12px 24px', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  {subState === 'loading' ? (
                    <>
                      <span style={{ width:14,height:14,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'white',borderRadius:'50%',animation:'spin-slow 0.8s linear infinite',display:'inline-block' }}/>
                      Subscribing...
                    </>
                  ) : 'Subscribe Now 🚀'}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Footer Links */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '40px',
          marginBottom: '48px',
        }} className="footer-grid">
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: 44, height: 44,
                background: 'linear-gradient(135deg, #ff006e, #8338ec)',
                borderRadius: '12px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '22px',
                animation: 'pulse-glow 3s ease-in-out infinite',
              }}>✈️</div>
              <span style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: '24px', fontWeight: 700,
                background: 'linear-gradient(135deg, #ff006e, #8338ec, #3a86ff)',
                backgroundSize: '200% 200%',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'gradient-shift 3s ease infinite',
              }}>Nova Voyages</span>
            </div>
            <p style={{ color: 'rgba(160,160,192,0.65)', fontSize: '14px', lineHeight: 1.7, marginBottom: '20px', maxWidth: '240px' }}>
              Your gateway to the world's most extraordinary destinations. Travel with passion, explore with purpose.
            </p>
            {/* Socials */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {['📘', '📸', '🐦', '▶️'].map((icon, i) => (
                <button
                  key={i}
                  id={`social-btn-${i}`}
                  style={{
                    width: 36, height: 36,
                    background: 'rgba(131,56,236,0.15)',
                    border: '1px solid rgba(131,56,236,0.3)',
                    borderRadius: '10px',
                    fontSize: '16px',
                    cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(131,56,236,0.35)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(131,56,236,0.15)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >{icon}</button>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#f0f0ff', marginBottom: '16px', letterSpacing: '0.5px' }}>
                {title.toUpperCase()}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {items.map(item => {
                  let href = "#";
                  let onClick = null;

                  if (title === 'Destinations') {
                    onClick = (e) => {
                      e.preventDefault();
                      window.dispatchEvent(new CustomEvent('open-destination', { detail: item }));
                    };
                  } else if (item === 'About Us') {
                    href = "#about";
                    onClick = (e) => {
                      e.preventDefault();
                      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                    };
                  } else if (item === 'Contact Us') {
                    href = "#contact";
                    onClick = (e) => {
                      e.preventDefault();
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    };
                  }

                  return (
                    <li key={item} style={{ marginBottom: '10px' }}>
                      <a
                        href={href}
                        onClick={onClick}
                        style={{
                          color: 'rgba(160,160,192,0.6)',
                          textDecoration: 'none',
                          fontSize: '14px',
                          transition: 'all 0.3s ease',
                          display: 'inline-block',
                        }}
                        onMouseEnter={e => {
                          e.target.style.color = '#c084fc';
                          e.target.style.transform = 'translateX(4px)';
                        }}
                        onMouseLeave={e => {
                          e.target.style.color = 'rgba(160,160,192,0.6)';
                          e.target.style.transform = 'translateX(0)';
                        }}
                      >{item}</a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(131,56,236,0.1)',
          paddingTop: '24px',
          paddingBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <p style={{ color: 'rgba(160,160,192,0.5)', fontSize: '13px' }}>
            © 2025 Nova Voyages. All rights reserved. Made with 💜 for dreamers & explorers.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {['Privacy', 'Terms', 'Cookies'].map(t => (
              <a key={t} href="#" style={{
                color: 'rgba(160,160,192,0.5)',
                fontSize: '13px', textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
                onMouseEnter={e => e.target.style.color = '#c084fc'}
                onMouseLeave={e => e.target.style.color = 'rgba(160,160,192,0.5)'}
              >{t}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
