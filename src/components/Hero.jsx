import { useEffect, useRef } from 'react';

export default function Hero({ isLoggedIn, user, onLoginClick }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    const particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        color: ['#ff006e', '#8338ec', '#3a86ff', '#ffbe0b', '#fb5607'][Math.floor(Math.random() * 5)],
        opacity: Math.random() * 0.7 + 0.3,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.pulse += 0.02;
        const currentOpacity = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.round(currentOpacity * 255).toString(16).padStart(2, '0');
        ctx.fill();

        // Glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Connect nearby particles
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(131, 56, 236, ${0.15 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  const destinations = ['Bali 🌴', 'Paris 🗼', 'Tokyo 🏯', 'Santorini 🏛️', 'Maldives 🐬'];

  return (
    <section id="home" style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      background: 'radial-gradient(ellipse at 20% 50%, rgba(131,56,236,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(255,0,110,0.12) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(58,134,255,0.1) 0%, transparent 50%), linear-gradient(135deg, #0a0a0f 0%, #1a0a2e 50%, #0a1628 100%)',
    }}>
      {/* Particle Canvas */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }} />

      {/* Decorative Orbs */}
      <div style={{
        position: 'absolute', top: '10%', right: '5%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(131,56,236,0.25) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite',
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', bottom: '10%', left: '5%',
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(255,0,110,0.2) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite 2s',
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', top: '40%', right: '15%',
        width: 200, height: 200,
        background: 'radial-gradient(circle, rgba(58,134,255,0.2) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 10s ease-in-out infinite 4s',
        pointerEvents: 'none',
      }}/>

      {/* Morphing Shape */}
      <div style={{
        position: 'absolute', top: '50%', right: '-5%',
        transform: 'translateY(-50%)',
        width: 500, height: 500,
        background: 'linear-gradient(135deg, rgba(131,56,236,0.15), rgba(255,0,110,0.1))',
        animation: 'morph 8s ease-in-out infinite',
        pointerEvents: 'none', zIndex: 0,
      }}/>

      <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '100px', paddingBottom: '80px' }}>
        <div className="row align-items-center" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px' }}>

          {/* Left Content */}
          <div style={{ flex: '1 1 500px', animation: 'slide-in-left 0.8s ease both' }}>
            <div className="section-tag" style={{ marginBottom: '20px' }}>
              ✨ {isLoggedIn ? `Welcome back, ${user}!` : 'Discover the World'}
            </div>

            <h1 style={{
              fontSize: 'clamp(40px, 6vw, 76px)',
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: '24px',
              letterSpacing: '-2px',
            }}>
              <span style={{ color: '#f0f0ff' }}>Explore the </span>
              <span className="nova-gradient-text">World's </span>
              <br/>
              <span style={{ color: '#f0f0ff' }}>Most </span>
              <span style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: '1.1em',
                animation: 'neon-pulse 2s ease-in-out infinite',
                color: '#c084fc',
                WebkitTextFillColor: '#c084fc',
                background: 'none',
              }}>Beautiful</span>
              <br/>
              <span className="nova-gradient-text">Destinations</span>
            </h1>

            <p style={{
              fontSize: '18px',
              color: 'rgba(160,160,192,0.9)',
              maxWidth: '500px',
              marginBottom: '36px',
              lineHeight: 1.7,
            }}>
              Embark on extraordinary journeys crafted with passion. From hidden temples to crystalline shores — your dream adventure begins here.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '48px' }}>
              <button
                id="explore-btn"
                className="nova-btn"
                onClick={() => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ fontSize: '16px', padding: '14px 36px' }}
              >
                🌍 Explore Now
              </button>
              {!isLoggedIn && (
                <button
                  id="hero-login-btn"
                  onClick={onLoginClick}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(131,56,236,0.5)',
                    color: '#c084fc',
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 600,
                    fontSize: '16px',
                    padding: '14px 36px',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(131,56,236,0.15)';
                    e.currentTarget.style.borderColor = '#8338ec';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = 'rgba(131,56,236,0.5)';
                  }}
                >
                  Sign In →
                </button>
              )}
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {[
                { num: '150+', label: 'Destinations' },
                { num: '50K+', label: 'Happy Travelers' },
                { num: '4.9★', label: 'Rating' },
              ].map(stat => (
                <div key={stat.label} style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '28px', fontWeight: 800,
                    background: 'linear-gradient(135deg, #ff006e, #8338ec)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>{stat.num}</div>
                  <div style={{ color: 'rgba(160,160,192,0.7)', fontSize: '13px', fontWeight: 500, marginTop: '2px' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div style={{ flex: '1 1 400px', animation: 'slide-in-right 0.8s ease 0.3s both' }}>
            <div style={{ position: 'relative', maxWidth: '500px', margin: '0 auto' }}>

              {/* Main Card */}
              <div className="glass-card" style={{
                padding: '30px',
                background: 'rgba(131,56,236,0.08)',
                border: '1px solid rgba(131,56,236,0.3)',
                animation: 'float 6s ease-in-out infinite',
              }}>
                <div style={{
                  height: '280px',
                  background: 'linear-gradient(135deg, rgba(255,0,110,0.3), rgba(131,56,236,0.3), rgba(58,134,255,0.3))',
                  borderRadius: '16px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '80px',
                  marginBottom: '20px',
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  🌏
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(255,0,110,0.2), transparent)',
                  }}/>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#f0f0ff', marginBottom: '8px' }}>
                  🗺️ Your Next Adventure Awaits
                </h3>
                <p style={{ color: 'rgba(160,160,192,0.7)', fontSize: '14px' }}>
                  Curated experiences across 6 continents
                </p>

                {/* Destination Pills */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
                  {destinations.map((d, i) => (
                    <span key={d} style={{
                      background: `rgba(${i % 2 === 0 ? '131,56,236' : '255,0,110'}, 0.15)`,
                      border: `1px solid rgba(${i % 2 === 0 ? '131,56,236' : '255,0,110'}, 0.35)`,
                      color: i % 2 === 0 ? '#c084fc' : '#ff6b9d',
                      padding: '6px 14px',
                      borderRadius: '30px',
                      fontSize: '12px', fontWeight: 600,
                      animation: `slide-in-up 0.5s ease ${i * 0.1}s both`,
                    }}>{d}</span>
                  ))}
                </div>
              </div>

              {/* Floating Badges */}
              <div style={{
                position: 'absolute', top: -20, left: -20,
                background: 'linear-gradient(135deg, #ff006e, #fb5607)',
                borderRadius: '16px', padding: '12px 16px',
                boxShadow: '0 10px 30px rgba(255,0,110,0.4)',
                animation: 'float 5s ease-in-out infinite 1s',
              }}>
                <div style={{ fontSize: '20px', marginBottom: '2px' }}>🏆</div>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '12px' }}>Top Rated</div>
              </div>

              <div style={{
                position: 'absolute', bottom: 20, right: -20,
                background: 'linear-gradient(135deg, #3a86ff, #8338ec)',
                borderRadius: '16px', padding: '12px 16px',
                boxShadow: '0 10px 30px rgba(58,134,255,0.4)',
                animation: 'float 7s ease-in-out infinite 3s',
              }}>
                <div style={{ fontSize: '20px', marginBottom: '2px' }}>🌟</div>
                <div style={{ color: 'white', fontWeight: 700, fontSize: '12px' }}>4.9 Stars</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{
        position: 'absolute', bottom: 30, left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        animation: 'float 2s ease-in-out infinite',
      }}>
        <span style={{ color: 'rgba(160,160,192,0.5)', fontSize: '12px', letterSpacing: '2px' }}>SCROLL</span>
        <div style={{
          width: 24, height: 40,
          border: '2px solid rgba(131,56,236,0.5)',
          borderRadius: '12px',
          display: 'flex', justifyContent: 'center',
          paddingTop: '6px',
        }}>
          <div style={{
            width: 4, height: 8,
            background: '#8338ec',
            borderRadius: '2px',
            animation: 'float 1.5s ease-in-out infinite',
          }}/>
        </div>
      </div>
    </section>
  );
}
