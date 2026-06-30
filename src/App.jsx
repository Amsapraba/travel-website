import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Tours from './components/Tours';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import NewsletterModal from './components/NewsletterModal';

export default function App() {
  const [isLoggedIn, setIsLoggedIn]     = useState(false);
  const [user, setUser]                 = useState(null);     // { username, email }
  const [showLogin, setShowLogin]       = useState(false);
  const [welcomeInfo, setWelcomeInfo]   = useState(null);    // { username, isNew }
  const [showNewsletter, setShowNewsletter] = useState(false);

  const handleLogin = (username, email, loginType) => {
    setUser({ username, email });
    setIsLoggedIn(true);
    setWelcomeInfo({ username, isNew: loginType === 'new' });
    setTimeout(() => setWelcomeInfo(null), 4000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  // Scroll-based animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div id="app-root" style={{ minHeight: '100vh', background: '#0a0a0f' }}>
      {/* Navbar */}
      <Navbar
        isLoggedIn={isLoggedIn}
        user={user?.username}
        onLoginClick={() => setShowLogin(true)}
        onLogout={handleLogout}
        onNewsletterClick={() => setShowNewsletter(true)}
      />

      {/* Login Modal */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLogin={handleLogin}
        />
      )}

      {showNewsletter && (
        <NewsletterModal onClose={() => setShowNewsletter(false)} />
      )}

      {/* Welcome Toast */}
      {welcomeInfo && (
        <div
          id="welcome-toast"
          style={{
            position: 'fixed', top: '80px', right: '20px',
            zIndex: 1500,
            background: 'linear-gradient(135deg, rgba(18,18,26,0.97), rgba(26,10,46,0.97))',
            border: '1px solid rgba(131,56,236,0.5)',
            borderRadius: '20px', padding: '20px 24px',
            boxShadow: '0 20px 60px rgba(131,56,236,0.35), 0 0 0 1px rgba(131,56,236,0.1)',
            animation: 'slide-in-right 0.5s cubic-bezier(0.34,1.56,0.64,1)',
            minWidth: '300px', maxWidth: '340px',
          }}
        >
          <div style={{ display:'flex', alignItems:'center', gap:'14px' }}>
            <div style={{
              width:48, height:48, flexShrink:0,
              background: welcomeInfo.isNew
                ? 'linear-gradient(135deg,#ffbe0b,#fb5607)'
                : 'linear-gradient(135deg,#ff006e,#8338ec)',
              borderRadius:'14px',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'22px', animation:'pulse-glow 1.5s ease-in-out infinite',
            }}>{welcomeInfo.isNew ? '🎊' : '✈️'}</div>
            <div>
              <div style={{ color:'#f0f0ff', fontWeight:800, fontSize:'16px', marginBottom:'3px' }}>
                {welcomeInfo.isNew ? `Welcome aboard, ${welcomeInfo.username}!` : `Welcome back, ${welcomeInfo.username}!`}
              </div>
              <div style={{ color:'rgba(160,160,192,0.75)', fontSize:'13px' }}>
                {welcomeInfo.isNew ? '🎉 Your account has been created!' : '🌍 Ready for your next adventure?'}
              </div>
            </div>
          </div>
          <div style={{ height:3, marginTop:'14px', borderRadius:'2px', background:'rgba(131,56,236,0.15)', overflow:'hidden' }}>
            <div style={{ height:'100%', background:'linear-gradient(90deg,#ff006e,#8338ec)', animation:'progress-shrink 4s linear forwards' }}/>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main>
        <Hero
          isLoggedIn={isLoggedIn}
          user={user?.username}
          onLoginClick={() => setShowLogin(true)}
        />
        <Destinations />
        <Tours
          isLoggedIn={isLoggedIn}
          onLoginClick={() => setShowLogin(true)}
        />
        <About />
        <Contact />
      </main>

      <Footer />

      {/* Scroll to Top Button */}
      <ScrollTopBtn />
    </div>
  );
}

function ScrollTopBtn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      id="scroll-top-btn"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        position: 'fixed', bottom: '30px', right: '30px',
        width: 48, height: 48,
        background: 'linear-gradient(135deg, #ff006e, #8338ec)',
        border: 'none',
        borderRadius: '50%',
        color: 'white',
        fontSize: '20px',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 10px 30px rgba(131,56,236,0.4)',
        zIndex: 1000,
        animation: 'scale-in 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        transition: 'transform 0.3s ease',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1) translateY(-3px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1) translateY(0)'}
    >↑</button>
  );
}
