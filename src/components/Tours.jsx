import { useEffect, useRef, useState } from 'react';
import BookingModal from './BookingModal';
import DestinationModal from './DestinationModal';


const tours = [
  {
    id: 1, name: 'Bali Serenity Escape', location: 'Bali, Indonesia',
    price: '$1,299', duration: '7 Days', group: '12+',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    emoji: '🌴', tag: 'Best Seller', tagColor: '#ff006e',
    rating: 4.9, reviews: 284,
    highlights: ['Sunrise at Ubud', 'Temple hopping', 'Rice terraces'],
  },
  {
    id: 2, name: 'Paris Romantic Getaway', location: 'Paris, France',
    price: '$2,199', duration: '5 Days', group: '8+',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    emoji: '🗼', tag: 'Popular', tagColor: '#8338ec',
    rating: 4.8, reviews: 196,
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine cruise'],
  },
  {
    id: 3, name: 'Tokyo Culture Quest', location: 'Tokyo, Japan',
    price: '$1,899', duration: '8 Days', group: '15+',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    emoji: '🏯', tag: 'New', tagColor: '#3a86ff',
    rating: 4.9, reviews: 312,
    highlights: ['Shibuya Crossing', 'Mt. Fuji', 'Traditional tea'],
  },
  {
    id: 4, name: 'Swiss Alpine Trek', location: 'Swiss Alps',
    price: '$3,499', duration: '10 Days', group: '10+',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    emoji: '⛰️', tag: 'Adventure', tagColor: '#06d6a0',
    rating: 4.7, reviews: 148,
    highlights: ['Zermatt village', 'Glacier Express', 'Cheese fondue'],
  },
  {
    id: 5, name: 'Maldives Luxury Dive', location: 'Maldives',
    price: '$4,799', duration: '6 Days', group: '6+',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    emoji: '🐬', tag: 'Luxury', tagColor: '#ffbe0b',
    rating: 5.0, reviews: 89,
    highlights: ['Overwater bungalow', 'Coral reef diving', 'Sunset dhow'],
  },
  {
    id: 6, name: 'Santorini Odyssey', location: 'Santorini, Greece',
    price: '$2,699', duration: '6 Days', group: '10+',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
    emoji: '🏛️', tag: 'Scenic', tagColor: '#fb5607',
    rating: 4.8, reviews: 221,
    highlights: ['Oia sunset', 'Volcanic beaches', 'Wine tasting'],
  },
];

export default function Tours({ isLoggedIn, onLoginClick }) {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedTour, setSelectedTour] = useState(null);
  const [selectedDestDetails, setSelectedDestDetails] = useState(null);
  const filters = ['All', 'Best Seller', 'Popular', 'Adventure', 'Luxury'];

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

  // Re-apply visible class whenever filter changes (new cards won't have it)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (sectionRef.current) {
        sectionRef.current.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
          setTimeout(() => el.classList.add('visible'), i * 80);
        });
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [activeFilter]);

  const filteredTours = activeFilter === 'All'
    ? tours
    : tours.filter(t => t.tag === activeFilter);

  return (
    <section id="tours" ref={sectionRef} style={{
      padding: '100px 0',
      background: 'linear-gradient(180deg, #0a0a0f 0%, #0a0f20 50%, #0a0a0f 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '30%', right: '-5%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(58,134,255,0.08) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none',
      }}/>

      <div className="container">
        {/* Header */}
        <div className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-tag">✈️ Featured Tours</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, color: '#f0f0ff', marginBottom: '16px' }}>
            Handpicked{' '}
            <span className="nova-gradient-text">Experiences</span>
          </h2>
          <p style={{ color: 'rgba(160,160,192,0.7)', fontSize: '17px', maxWidth: '560px', margin: '0 auto' }}>
            Expertly designed tour packages that blend adventure, culture, and luxury for unforgettable memories.
          </p>
        </div>

        {/* Filters */}
        <div className="animate-on-scroll" style={{
          display: 'flex', flexWrap: 'wrap', gap: '10px',
          justifyContent: 'center', marginBottom: '40px',
        }}>
          {filters.map(f => (
            <button
              key={f}
              id={`filter-${f.toLowerCase().replace(' ', '-')}`}
              onClick={() => setActiveFilter(f)}
              style={{
                background: activeFilter === f
                  ? 'linear-gradient(135deg, #ff006e, #8338ec)'
                  : 'rgba(255,255,255,0.05)',
                border: `1px solid ${activeFilter === f ? 'transparent' : 'rgba(131,56,236,0.3)'}`,
                color: activeFilter === f ? 'white' : 'rgba(160,160,192,0.8)',
                borderRadius: '30px',
                padding: '8px 20px',
                fontSize: '14px', fontWeight: 600,
                cursor: 'pointer',
                fontFamily: "'Outfit', sans-serif",
                transition: 'all 0.3s ease',
              }}
            >{f}</button>
          ))}
        </div>

        {/* Tours Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '28px',
        }}>
          {filteredTours.map((tour, i) => (
            <TourCard
              key={tour.id}
              tour={tour}
              index={i}
              isLoggedIn={isLoggedIn}
              onLoginClick={onLoginClick}
              onBook={setSelectedTour}
              onViewDetails={(destName) => setSelectedDestDetails({ name: destName, tag: tour.tag })}
            />
          ))}
        </div>
      </div>

      {selectedTour && (
        <BookingModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      )}

      {selectedDestDetails && (
        <DestinationModal destination={selectedDestDetails} onClose={() => setSelectedDestDetails(null)} />
      )}
    </section>
  );
}

function TourCard({ tour, index, isLoggedIn, onLoginClick, onBook, onViewDetails }) {
  const handleBook = (e) => {
    e.stopPropagation();
    if (!isLoggedIn) { onLoginClick(); return; }
    onBook(tour);
  };

  return (
    <div
      className="glass-card animate-on-scroll tour-card-interactive"
      id={`tour-card-${tour.id}`}
      onClick={() => onViewDetails(tour.location)}
      style={{
        padding: 0, overflow: 'hidden',
        transitionDelay: `${index * 0.08}s`,
        cursor: 'pointer',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        position: 'relative',
      }}
    >
      {/* Click Hint Overlay */}
      <div className="click-hint" style={{
        position: 'absolute', inset: 0,
        background: 'rgba(131,56,236,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: 0, transition: 'opacity 0.3s ease',
        zIndex: 5, pointerEvents: 'none',
      }}>
        <span style={{ 
          background: 'rgba(10,10,15,0.8)', padding: '8px 16px', 
          borderRadius: '30px', color: '#c084fc', fontSize: '12px', 
          fontWeight: 700, border: '1px solid rgba(131,56,236,0.3)' 
        }}>✨ View Details</span>
      </div>
      {/* Card Header */}
      <div style={{
        height: '200px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <img 
          src={tour.image} 
          alt={tour.name} 
          style={{ 
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.6s cubic-bezier(0.33, 1, 0.68, 1)',
          }}
          className="tour-image"
        />
        
        {/* Overlay Gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, transparent 40%, rgba(10,10,15,0.9) 100%)',
        }}/>

        {/* Tag */}
        <div className="image-tag-badge" style={{ left: 14, right: 'auto', background: tour.tagColor, boxShadow: `0 4px 12px ${tour.tagColor}60` }}>
          {tour.tag}
        </div>

        {/* Price Badge */}
        <div className="image-tag-badge" style={{ 
          background: 'rgba(10,10,15,0.9)', 
          border: '1px solid rgba(131,56,236,0.4)', 
          color: '#c084fc',
          fontSize: '14px', fontWeight: 800 
        }}>
          {tour.price}
        </div>
      </div>

      {/* Card Body */}
      <div style={{ padding: '20px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#f0f0ff', marginBottom: '6px' }}>
          {tour.name}
        </h3>
        <p style={{ color: 'rgba(160,160,192,0.6)', fontSize: '13px', marginBottom: '14px' }}>
          📍 {tour.location}
        </p>

        {/* Highlights */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          {tour.highlights.map(h => (
            <span key={h} style={{
              background: 'rgba(131,56,236,0.1)',
              border: '1px solid rgba(131,56,236,0.2)',
              color: 'rgba(192,132,252,0.8)',
              fontSize: '11px', padding: '3px 10px',
              borderRadius: '15px',
            }}>{h}</span>
          ))}
        </div>

        {/* Meta */}
        <div style={{
          display: 'flex', gap: '16px',
          borderTop: '1px solid rgba(131,56,236,0.15)',
          paddingTop: '14px', marginBottom: '14px',
        }}>
          {[
            { icon: '⏱️', val: tour.duration },
            { icon: '👥', val: tour.group },
            { icon: '⭐', val: `${tour.rating} (${tour.reviews})` },
          ].map(m => (
            <div key={m.icon} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ fontSize: '13px' }}>{m.icon}</span>
              <span style={{ color: 'rgba(160,160,192,0.7)', fontSize: '12px', fontWeight: 500 }}>{m.val}</span>
            </div>
          ))}
        </div>

        {/* Book Button */}
        <button
          id={`book-tour-${tour.id}`}
          onClick={handleBook}
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, #ff006e, #8338ec)',
            border: 'none',
            color: 'white',
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700,
            fontSize: '15px',
            padding: '12px',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.4s ease',
            backgroundSize: '200% 200%',
            animation: 'gradient-shift 3s ease infinite',
          }}
        >
          {isLoggedIn ? '🎒 Book Now' : '🔐 Login to Book'}
        </button>
        <style>{`
          .tour-card-interactive:hover {
            transform: translateY(-10px) scale(1.02);
            box-shadow: 0 20px 40px rgba(131,56,236,0.2) !important;
          }
          .tour-card-interactive:hover .click-hint {
            opacity: 1 !important;
          }
          .tour-card-interactive:hover .tour-image {
            transform: scale(1.1);
          }
        `}</style>
      </div>
    </div>
  );
}
