import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    name: 'Sophia Williams',
    role: 'Travel Blogger',
    text: 'Nova Voyages made my Bali dream a reality! Every detail was perfection — from the sunrise at Ubud to the private villa. Truly magical and unforgettable!',
    emoji: '🌺',
    stars: 5,
  },
  {
    name: 'James Mitchell',
    role: 'Adventure Enthusiast',
    text: 'The Swiss Alps trek was life-changing. Professional guides, breathtaking scenery, and a group of amazing people. Already planning my next trip with Nova!',
    emoji: '⛰️',
    stars: 5,
  },
  {
    name: 'Yuki Tanaka',
    role: 'Culture Seeker',
    text: 'Japan was absolutely incredible. The local experiences they arranged were authentic and unique. I felt like a local, not just a tourist. 10/10 would recommend!',
    emoji: '🏯',
    stars: 5,
  },
  {
    name: 'Aria Patel',
    role: 'Luxury Traveler',
    text: 'The Maldives package was pure luxury. Overwater bungalow, pristine reefs, and impeccable service. Worth every penny and more. Nova delivers excellence!',
    emoji: '🐬',
    stars: 5,
  },
];

const features = [
  { icon: '🏆', title: 'Award Winning', desc: 'Recognized globally for excellence in travel experiences' },
  { icon: '🛡️', title: 'Safe & Secure', desc: 'Full insurance coverage and 24/7 emergency support' },
  { icon: '💎', title: 'Curated Luxury', desc: 'Handpicked hotels, guides, and experiences worldwide' },
  { icon: '🌱', title: 'Eco-Conscious', desc: 'Sustainable travel practices that protect our planet' },
  { icon: '📱', title: 'Digital Concierge', desc: 'Manage your entire trip from our sleek app' },
  { icon: '🔄', title: 'Flexible Booking', desc: 'Free cancellation up to 48 hours before departure' },
];

export default function About() {
  const sectionRef = useRef(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 100);
          });
        }
      }),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* About Section */}
      <section id="about" ref={sectionRef} style={{
        padding: '100px 0',
        background: 'linear-gradient(180deg, #0a0a0f 0%, #150a1e 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: '50%', right: '-5%',
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(255,0,110,0.06) 0%, transparent 70%)',
          borderRadius: '50%', transform: 'translateY(-50%)', pointerEvents: 'none',
        }}/>

        <div className="container">
          <div className="about-flex-container">
            {/* Left */}
            <div className="animate-on-scroll" style={{ flex: '1 1 480px' }}>
              <span className="section-tag">🌟 About Us</span>
              <h2 style={{ fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, color: '#f0f0ff', marginBottom: '20px', lineHeight: 1.2 }}>
                We Are{' '}
                <span className="nova-gradient-text">Nova Voyages</span>
                <br/>
                Your Dream Partner
              </h2>
              <p style={{ color: 'rgba(160,160,192,0.75)', fontSize: '16px', lineHeight: 1.8, marginBottom: '24px' }}>
                Founded with a passion for extraordinary experiences, we've been crafting dream vacations for over a decade. Our team of seasoned explorers and travel experts ensure every journey is nothing short of magical.
              </p>
              <p style={{ color: 'rgba(160,160,192,0.75)', fontSize: '16px', lineHeight: 1.8, marginBottom: '36px' }}>
                From hidden gems to iconic landmarks, we blend authentic local culture with modern luxury, creating memories that last a lifetime.
              </p>

              {/* Stats Row */}
              <div className="about-stats-grid">
                {[
                  { num: '10+', label: 'Years Experience' },
                  { num: '50K+', label: 'Happy Travelers' },
                  { num: '150+', label: 'Destinations' },
                ].map(s => (
                  <div key={s.label} className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
                    <div style={{
                      fontSize: '28px', fontWeight: 900,
                      background: 'linear-gradient(135deg, #ff006e, #8338ec)',
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}>{s.num}</div>
                    <div style={{ color: 'rgba(160,160,192,0.6)', fontSize: '12px', marginTop: '4px' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Features */}
            <div style={{ flex: '1 1 400px' }}>
              <div className="about-features-grid">
                {features.map((f, i) => (
                  <div
                    key={f.title}
                    className="glass-card animate-on-scroll"
                    style={{
                      padding: '20px',
                      transitionDelay: `${i * 0.1}s`,
                    }}
                  >
                    <div style={{ fontSize: '28px', marginBottom: '10px' }}>{f.icon}</div>
                    <h4 style={{ fontSize: '15px', fontWeight: 700, color: '#f0f0ff', marginBottom: '6px' }}>{f.title}</h4>
                    <p style={{ color: 'rgba(160,160,192,0.6)', fontSize: '12px', lineHeight: 1.5 }}>{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{
        padding: '100px 0',
        background: 'linear-gradient(180deg, #150a1e 0%, #0a0a0f 100%)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div className="container">
          <div className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="section-tag">💬 Testimonials</span>
            <h2 style={{ fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, color: '#f0f0ff', marginBottom: '16px' }}>
              What Travelers{' '}
              <span className="nova-gradient-text">Are Saying</span>
            </h2>
          </div>

          {/* Testimonial Carousel */}
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div
              className="glass-card animate-on-scroll"
              style={{ padding: '40px', textAlign: 'center', minHeight: '250px' }}
            >
              <div style={{ fontSize: '48px', marginBottom: '16px', animation: 'float 4s ease-in-out infinite' }}>
                {testimonials[activeTestimonial].emoji}
              </div>

              {/* Stars */}
              <div style={{ marginBottom: '16px' }}>
                {'⭐'.repeat(testimonials[activeTestimonial].stars)}
              </div>

              <p style={{
                color: 'rgba(220,220,255,0.85)',
                fontSize: '17px',
                lineHeight: 1.8,
                fontStyle: 'italic',
                marginBottom: '24px',
              }}>
                "{testimonials[activeTestimonial].text}"
              </p>

              <div>
                <div style={{ fontWeight: 700, color: '#f0f0ff', fontSize: '16px' }}>
                  {testimonials[activeTestimonial].name}
                </div>
                <div style={{ color: 'rgba(192,132,252,0.7)', fontSize: '13px' }}>
                  {testimonials[activeTestimonial].role}
                </div>
              </div>

              {/* Dots */}
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '24px' }}>
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    id={`testimonial-dot-${i}`}
                    onClick={() => setActiveTestimonial(i)}
                    style={{
                      width: i === activeTestimonial ? 24 : 8,
                      height: 8,
                      borderRadius: '4px',
                      background: i === activeTestimonial
                        ? 'linear-gradient(135deg, #ff006e, #8338ec)'
                        : 'rgba(131,56,236,0.3)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      padding: 0,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
