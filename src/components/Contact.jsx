import { useEffect, useRef, useState } from 'react';
import { sendEnquiryEmail } from '../services/emailService';

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', destination: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 120);
          });
        }
      }),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Fire email notification (non-blocking — won't break UI even if not configured)
    sendEnquiryEmail({
      name: form.name,
      email: form.email,
      destination: form.destination,
      message: form.message,
    });
    await new Promise(r => setTimeout(r, 1200));
    setSending(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', destination: '', message: '' });
    }, 5000);
  };

  const inputStyle = (focused = false) => ({
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: `1px solid ${focused ? 'rgba(131,56,236,0.7)' : 'rgba(131,56,236,0.2)'}`,
    borderRadius: '12px',
    color: '#f0f0ff',
    fontFamily: "'Outfit', sans-serif",
    fontSize: '15px',
    padding: '13px 16px',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxShadow: focused ? '0 0 20px rgba(131,56,236,0.15)' : 'none',
  });

  return (
    <section id="contact" ref={sectionRef} style={{
      padding: '100px 0',
      background: 'linear-gradient(180deg, #0a0a0f 0%, #0f0a1e 50%, #0a0a0f 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Orbs */}
      <div style={{
        position: 'absolute', bottom: '10%', right: '-5%',
        width: 350, height: 350,
        background: 'radial-gradient(circle, rgba(131,56,236,0.1) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', top: '10%', left: '-5%',
        width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(255,0,110,0.08) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }}/>

      <div className="container">
        {/* Header */}
        <div className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-tag">📩 Get In Touch</span>
          <h2 style={{ fontSize: 'clamp(30px, 4vw, 48px)', fontWeight: 800, color: '#f0f0ff', marginBottom: '16px' }}>
            Plan Your{' '}
            <span className="nova-gradient-text">Dream Trip</span>
          </h2>
          <p style={{ color: 'rgba(160,160,192,0.7)', fontSize: '17px', maxWidth: '500px', margin: '0 auto' }}>
            Let our travel experts craft the perfect itinerary tailored just for you.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          {/* Contact Info */}
          <div className="animate-on-scroll" style={{ flex: '0 1 320px' }}>
            {[
              { icon: '📞', label: 'Phone', value: '+1 (800) 555-TRAVEL', color: '#ff006e' },
              { icon: '📧', label: 'Email', value: 'hello@novavoyages.com', color: '#8338ec' },
              { icon: '📍', label: 'Office', value: '123 Dream Street, NYC 10001', color: '#3a86ff' },
              { icon: '⏰', label: 'Hours', value: 'Mon–Fri: 9AM – 8PM EST', color: '#fb5607' },
            ].map((item, i) => (
              <div
                key={item.label}
                className="glass-card animate-on-scroll"
                style={{
                  padding: '20px',
                  marginBottom: '16px',
                  display: 'flex', alignItems: 'center', gap: '16px',
                  transitionDelay: `${i * 0.1}s`,
                }}
              >
                <div style={{
                  width: 48, height: 48, flexShrink: 0,
                  background: `${item.color}20`,
                  border: `1px solid ${item.color}40`,
                  borderRadius: '14px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '22px',
                }}>{item.icon}</div>
                <div>
                  <div style={{ color: 'rgba(160,160,192,0.6)', fontSize: '12px', fontWeight: 600, marginBottom: '3px', letterSpacing: '0.5px' }}>
                    {item.label.toUpperCase()}
                  </div>
                  <div style={{ color: '#f0f0ff', fontSize: '15px', fontWeight: 500 }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="glass-card animate-on-scroll" style={{ flex: '1 1 400px', padding: '36px' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 0', animation: 'scale-in 0.5s ease' }}>
                <div style={{ fontSize: '64px', marginBottom: '16px', animation: 'float 3s ease-in-out infinite' }}>✈️</div>
                <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#f0f0ff', marginBottom: '10px' }}>
                  Message Sent!
                </h3>
                <p style={{ color: 'rgba(160,160,192,0.7)', fontSize: '15px' }}>
                  Our travel experts will reach out within 24 hours to plan your dream adventure!
                </p>
                <div style={{ marginTop: '20px', color: '#06d6a0', fontSize: '14px', fontWeight: 600 }}>
                  ✅ We'll be in touch soon!
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#f0f0ff', marginBottom: '24px' }}>
                  Send Us a Message ✨
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(192,132,252,0.8)', fontSize: '12px', fontWeight: 600, marginBottom: '6px', letterSpacing: '0.5px' }}>
                      YOUR NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      required
                      style={inputStyle()}
                      onFocus={e => Object.assign(e.target.style, inputStyle(true))}
                      onBlur={e => Object.assign(e.target.style, inputStyle(false))}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', color: 'rgba(192,132,252,0.8)', fontSize: '12px', fontWeight: 600, marginBottom: '6px', letterSpacing: '0.5px' }}>
                      EMAIL ADDRESS
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="john@email.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      required
                      style={inputStyle()}
                      onFocus={e => Object.assign(e.target.style, inputStyle(true))}
                      onBlur={e => Object.assign(e.target.style, inputStyle(false))}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'rgba(192,132,252,0.8)', fontSize: '12px', fontWeight: 600, marginBottom: '6px', letterSpacing: '0.5px' }}>
                    DREAM DESTINATION
                  </label>
                  <input
                    id="contact-destination"
                    type="text"
                    placeholder="e.g. Bali, Tokyo, Santorini..."
                    value={form.destination}
                    onChange={e => setForm(f => ({ ...f, destination: e.target.value }))}
                    style={inputStyle()}
                    onFocus={e => Object.assign(e.target.style, inputStyle(true))}
                    onBlur={e => Object.assign(e.target.style, inputStyle(false))}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', color: 'rgba(192,132,252,0.8)', fontSize: '12px', fontWeight: 600, marginBottom: '6px', letterSpacing: '0.5px' }}>
                    YOUR MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell us about your dream trip..."
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    rows={4}
                    style={{ ...inputStyle(), resize: 'vertical', minHeight: '100px' }}
                    onFocus={e => Object.assign(e.target.style, inputStyle(true))}
                    onBlur={e => Object.assign(e.target.style, inputStyle(false))}
                  />
                </div>

                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={sending}
                  className="nova-btn"
                  style={{
                    width: '100%', fontSize: '16px', padding: '14px',
                    borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    opacity: sending ? 0.7 : 1,
                  }}
                >
                  {sending ? (
                    <>
                      <span style={{
                        width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)',
                        borderTopColor: 'white', borderRadius: '50%',
                        animation: 'spin-slow 0.8s linear infinite',
                      }}/>
                      Sending...
                    </>
                  ) : '🚀 Send Message'}
                </button>
          </form>
        )}
      </div>
    </div>

    {/* Map Section */}
    <div className="animate-on-scroll" style={{ marginTop: '60px' }}>
      <div style={{
        width: '100%',
        height: '400px',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid rgba(131,56,236,0.3)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
        position: 'relative',
      }}>
        <iframe
          title="Nova Voyages Office Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.422199126135!2d-73.98731968459418!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480293%3A0x748ba5ef515da151!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1625576123456!5m2!1sen!2sus&style=feature:all|element:all|saturation:-100|invert_lightness:true|lightness:-20"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
          allowFullScreen=""
          loading="lazy"
        />
        {/* Overlay to catch clicks and keep the dark vibe */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(10,10,15,0.2) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}/>
      </div>
    </div>
  </div>
</section>
  );
}
