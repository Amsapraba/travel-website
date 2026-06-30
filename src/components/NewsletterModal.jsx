import { useState } from 'react';

const articles = [
  {
    id: 1, place: 'Bali, Indonesia',
    tag: 'Trending', tagColor: '#ff006e',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    title: 'Bali: The Island of Gods Awaits You',
    paragraphs: [
      'Bali is a living postcard — a tropical paradise where lush volcanic mountains meet pristine beaches, ancient Hindu temples stand amid emerald rice terraces, and every sunset feels like it was painted just for you. From the spiritual soul of Ubud to the cliffside majesty of Uluwatu, the island offers an experience that transcends mere travel.',
      'Whether you are seeking a deep spiritual retreat, a world-class surfing adventure, or simply a luxurious escape in a private villa, Bali delivers with unparalleled hospitality. The island\'s unique blend of Hindu traditions and modern amenities makes it one of the most beloved destinations for explorers and dreamers alike.'
    ],
    facts: ['Best time: April – October', 'Currency: Rupiah (IDR)', 'Language: Indonesian', 'Famous for: Ubud, Temples'],
    readTime: '4 min read',
  },
  {
    id: 2, place: 'Tokyo, Japan',
    tag: 'Must Visit', tagColor: '#8338ec',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    title: 'Tokyo: Where Ancient Meets the Future',
    paragraphs: [
      'Tokyo is a city of dizzying contrasts — neon-lit skyscrapers tower over ancient shrines, bullet trains whiz past cherry blossom parks, and the world\'s finest sushi sits next to a vending machine selling everything imaginable. It is a megacity that managed to keep its soul intact through centuries of rapid evolution.',
      'From the fashion-forward streets of Harajuku to the electronics wonderland of Akihabara, every district in Tokyo has its own distinct personality. Visitors can spend a morning at a serene tea ceremony and an evening in a high-tech robot cafe, all while experiencing some of the most polite and welcoming hospitality on the planet.'
    ],
    facts: ['Best time: Mar – May', 'Currency: Yen (JPY)', 'Language: Japanese', 'Famous for: Shibuya, Fuji'],
    readTime: '5 min read',
  },
  {
    id: 3, place: 'Santorini, Greece',
    tag: 'Romantic', tagColor: '#3a86ff',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
    title: 'Santorini: Sunsets That Stop Time',
    paragraphs: [
      'Perched on volcanic cliffs above the Aegean Sea, Santorini is the jewel of the Greek islands. The iconic blue-domed churches, white-washed villages, and breathtaking caldera views make it one of the most photographed places on Earth. Every corner of Oia and Fira tells a story of volcanic transformation and Mediterranean beauty.',
      'Beyond the iconic vistas, Santorini offers unique volcanic beaches with red and black sand, world-class wineries producing crisp Assyrtiko wines, and ancient ruins at Akrotiri that date back to the Bronze Age. It is a place where time slows down, especially when the sun dips below the horizon, painting the sky in shades of gold and purple.'
    ],
    facts: ['Best time: June – Sept', 'Currency: Euro (EUR)', 'Language: Greek', 'Famous for: Oia, Wine'],
    readTime: '3 min read',
  },
  {
    id: 4, place: 'Paris, France',
    tag: 'Classic', tagColor: '#fb5607',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    title: 'Paris: The City of Light & Love',
    paragraphs: [
      'Paris has enchanted visitors for centuries with its grand boulevards, world-class museums, and legendary cuisine. It is a city where every street corner feels like a film set and every café has a story to tell. From the glittering heights of the Eiffel Tower to the artistic cobblestones of Montmartre, Paris is an eternal destination.',
      'Whether you are admiring the Mona Lisa at the Louvre, strolling along the banks of the Seine at dusk, or indulging in a fresh croissant from a neighborhood boulangerie, the city offers a "joie de vivre" that is impossible to find anywhere else. It is a center of fashion, art, and history that continues to define global culture.'
    ],
    facts: ['Best time: Sept – Nov', 'Currency: Euro (EUR)', 'Language: French', 'Famous for: Louvre, Eiffel'],
    readTime: '4 min read',
  },
  {
    id: 5, place: 'Maldives',
    tag: 'Luxury', tagColor: '#ffbe0b',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    title: 'Maldives: Paradise in the Indian Ocean',
    paragraphs: [
      'The Maldives is an archipelago of over 1,000 coral islands, home to some of the world\'s most luxurious overwater bungalows and underwater restaurants. Crystal-clear turquoise lagoons, vibrant coral reefs, and pristine white sand beaches make this the ultimate bucket-list destination for honeymooners and marine life lovers.',
      'Life in the Maldives revolves around the ocean. You can wake up and dive directly from your deck into a garden of coral, snorkel with whale sharks and manta rays, or enjoy a private dinner on a deserted sandbank. It is a place where modern luxury meets the raw, untouched beauty of nature in its purest form.'
    ],
    facts: ['Best time: Nov – April', 'Currency: Rufiyaa (MVR)', 'Language: Dhivehi', 'Famous for: Bungalows, Reefs'],
    readTime: '3 min read',
  },
  {
    id: 6, place: 'Swiss Alps',
    tag: 'Adventure', tagColor: '#06d6a0',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    title: 'Swiss Alps: Where Sky Meets Summit',
    paragraphs: [
      'The Swiss Alps are nature\'s most dramatic masterpiece — jagged snow-capped peaks, emerald valley villages, and pristine glacial lakes. Whether you are riding the legendary Glacier Express or standing atop the Jungfraujoch, the sheer scale of the mountains is enough to leave anyone breathless.',
      'During the winter, the Alps become a world-class playground for skiers and snowboarders, while the summer months reveal a network of hiking trails through wildflower meadows and past grazing cattle with their iconic bells. It is a destination that combines rugged adventure with the legendary precision and comfort of Swiss hospitality.'
    ],
    facts: ['Best time: Dec–Mar / June–Sept', 'Currency: Swiss Franc (CHF)', 'Language: German/French', 'Famous for: Matterhorn, Ski'],
    readTime: '5 min read',
  },
];

export default function NewsletterModal({ onClose }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <div
      id="newsletter-modal-overlay"
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.92)',
        backdropFilter: 'blur(16px)',
        zIndex: 2000,
        overflow: 'auto',
        padding: '20px',
        animation: 'scale-in 0.3s ease',
      }}
    >
      <div style={{
        maxWidth: '900px', margin: '0 auto',
        paddingTop: '20px', paddingBottom: '60px',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div>
            <span className="section-tag">📰 Nova Voyages Newsletter</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 36px)', fontWeight: 800, color: '#f0f0ff', margin: '12px 0 8px' }}>
              Destination <span className="nova-gradient-text">Spotlights</span>
            </h2>
            <p style={{ color: 'rgba(160,160,192,0.7)', fontSize: '16px' }}>
              Deep dives and expert insights into the world's most beautiful escapes.
            </p>
          </div>
          <button onClick={onClose} style={{ background:'rgba(255,255,255,0.08)', border:'none', color:'white', borderRadius:'50%', width:48, height:48, fontSize:20, cursor:'pointer', transition:'all 0.3s' }} onMouseEnter={e=>e.currentTarget.style.background='rgba(255,0,110,0.3)'} onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.08)'}>✕</button>
        </div>

        {/* Articles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {articles.map(a => (
            <div
              key={a.id}
              className="glass-card"
              style={{ padding: '0', overflow:'hidden', cursor: 'pointer', transition: 'all 0.4s ease' }}
              onClick={() => setExpanded(expanded === a.id ? null : a.id)}
            >
              <div style={{ display:'flex', flexDirection: window.innerWidth < 600 ? 'column' : 'row' }}>
                {/* Article Image */}
                <div style={{ width: window.innerWidth < 600 ? '100%' : '260px', height: '220px', flexShrink: 0, position:'relative' }}>
                  <img src={a.image} alt={a.place} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                  <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, transparent, rgba(18,18,26,0.6))' }} />
                  <div style={{ position:'absolute', top:12, left:12, background:a.tagColor, color:'white', fontSize:10, fontWeight:800, padding:'4px 10px', borderRadius:20 }}>{a.tag}</div>
                </div>

                {/* Article Info */}
                <div style={{ padding: '28px', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <span style={{ color: 'rgba(160,160,192,0.6)', fontSize: '12px', fontWeight:600 }}>📍 {a.place}</span>
                    <span style={{ width:4, height:4, background:'rgba(131,56,236,0.5)', borderRadius:'50%' }} />
                    <span style={{ color: 'rgba(160,160,192,0.6)', fontSize: '12px' }}>⏱ {a.readTime}</span>
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#f0f0ff', marginBottom: '12px' }}>{a.title}</h3>
                  <p style={{ color: 'rgba(160,160,192,0.8)', fontSize: '14px', lineHeight: 1.6, margin:0 }}>
                    {expanded === a.id ? a.paragraphs[0] : a.paragraphs[0].substring(0, 150) + '...'}
                  </p>
                  
                  <div style={{ marginTop:16, display:'flex', alignItems:'center', gap:8, color:a.tagColor, fontSize:13, fontWeight:700 }}>
                    {expanded === a.id ? 'Show Less' : 'Read Full Spotlight'}
                    <span style={{ transform: expanded === a.id ? 'rotate(180deg)' : 'rotate(0deg)', transition:'transform 0.3s' }}>▼</span>
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {expanded === a.id && (
                <div style={{
                  padding: '0 28px 32px',
                  animation: 'slide-in-up 0.4s ease',
                }}>
                  {/* Second Paragraph */}
                  <p style={{ color: 'rgba(160,160,192,0.8)', fontSize: '14px', lineHeight: 1.8, marginBottom: '28px', borderLeft: `3px solid ${a.tagColor}`, paddingLeft: '16px' }}>
                    {a.paragraphs[1]}
                  </p>

                  <p style={{ color: a.tagColor, fontSize: '12px', fontWeight: 800, marginBottom: '14px', letterSpacing: '1px' }}>
                    🗺️ DESTINATION QUICK FACTS
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' }}>
                    {a.facts.map(f => (
                      <div key={f} style={{
                        background: 'rgba(131,56,236,0.08)',
                        border: `1px solid ${a.tagColor}30`,
                        borderRadius: '12px', padding: '12px 16px',
                        color: 'rgba(240,240,255,0.9)', fontSize: '13px',
                        display: 'flex', alignItems: 'center', gap: '8px',
                      }}>
                        <span style={{ color: a.tagColor, fontSize:16 }}>✦</span> {f}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
