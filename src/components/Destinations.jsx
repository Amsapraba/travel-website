import { useEffect, useRef, useState } from 'react';
import DestinationModal from './DestinationModal';


const destinations = [
  { name: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', tours: '12 Tours', tag: 'Paradise', color: '#ff006e' },
  { name: 'Paris, France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80', tours: '8 Tours', tag: 'Romance', color: '#8338ec' },
  { name: 'Tokyo, Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', tours: '15 Tours', tag: 'Culture', color: '#3a86ff' },
  { name: 'Santorini, Greece', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80', tours: '10 Tours', tag: 'Scenic', color: '#fb5607' },
  { name: 'Maldives', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80', tours: '6 Tours', tag: 'Luxury', color: '#ffbe0b' },
  { name: 'Swiss Alps', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', tours: '9 Tours', tag: 'Adventure', color: '#06d6a0' },
];

export default function Destinations() {
  const sectionRef = useRef(null);
  const [selectedDest, setSelectedDest] = useState(null);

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

  useEffect(() => {
    const handleOpenDest = (e) => {
      const name = e.detail;
      let searchName = name.toLowerCase();
      if (searchName === 'switzerland') searchName = 'swiss';
      const found = destinations.find(d => d.name.toLowerCase().includes(searchName));
      if (found) {
        setSelectedDest(found);
        const section = document.getElementById('destinations');
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('open-destination', handleOpenDest);
    return () => window.removeEventListener('open-destination', handleOpenDest);
  }, []);

  return (
    <section id="destinations" ref={sectionRef} style={{
      padding: '100px 0',
      position: 'relative',
      background: 'linear-gradient(180deg, #0a0a0f 0%, #0f0a1e 50%, #0a0a0f 100%)',
      overflow: 'hidden',
    }}>
      {/* Background Decoration */}
      <div style={{
        position: 'absolute', top: '20%', left: '-10%',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(131,56,236,0.08) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }}/>

      <div className="container">
        {/* Header */}
        <div className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="section-tag">🗺️ Destinations</span>
          <h2 style={{
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 800,
            color: '#f0f0ff',
            marginBottom: '16px',
          }}>
            Where Would You Like{' '}
            <span className="nova-gradient-text">To Go?</span>
          </h2>
          <p style={{ color: 'rgba(160,160,192,0.7)', fontSize: '17px', maxWidth: '560px', margin: '0 auto' }}>
            From tropical paradise to mountain peaks, discover the world's most breathtaking destinations curated just for you.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {destinations.map((dest, i) => (
            <div
              key={dest.name}
              className="glass-card animate-on-scroll"
              id={`dest-card-${i}`}
              onClick={() => setSelectedDest(dest)}
              style={{
                padding: '0',
                overflow: 'hidden',
                cursor: 'pointer',
                position: 'relative',
                transitionDelay: `${i * 0.05}s`,
              }}
            >
              {/* Card Visual */}
              <div style={{
                height: '220px',
                position: 'relative',
                overflow: 'hidden',
              }}>
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  style={{ 
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 0.6s cubic-bezier(0.33, 1, 0.68, 1)',
                  }}
                  className="dest-image"
                />
                
                {/* Overlay Gradient */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to bottom, transparent 50%, rgba(10,10,15,0.8) 100%)',
                }}/>

                {/* Tag Badge */}
                <div className="image-tag-badge" style={{ background: dest.color, boxShadow: `0 4px 12px ${dest.color}50` }}>
                  {dest.tag}
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#f0f0ff', marginBottom: '8px' }}>
                  {dest.name}
                </h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ color: 'rgba(160,160,192,0.7)', fontSize: '14px' }}>
                    📍 {dest.tours}
                  </span>
                  <button style={{
                    background: `${dest.color}20`,
                    border: `1px solid ${dest.color}50`,
                    color: dest.color,
                    borderRadius: '20px',
                    padding: '6px 16px',
                    fontSize: '13px', fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: "'Outfit', sans-serif",
                    transition: 'all 0.3s ease',
                    pointerEvents: 'none',
                  }}>
                    View Details →
                  </button>
                </div>
              </div>

              {/* Hover Glow */}
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(135deg, ${dest.color}05, transparent)`,
                opacity: 0,
                transition: 'opacity 0.3s ease',
                borderRadius: '20px',
                pointerEvents: 'none',
              }} className="card-glow"/>
            </div>
          ))}
        </div>

      </div>

      {selectedDest && (
        <DestinationModal destination={selectedDest} onClose={() => setSelectedDest(null)} />
      )}

      <style>{`
        .glass-card:hover .dest-image {
          transform: scale(1.1);
        }
      `}</style>
    </section>
  );
}
