import { useState } from 'react';

const data = {
  'Bali, Indonesia': {
    tagline: 'Island of the Gods',
    hero: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=600&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80',
      'https://images.unsplash.com/photo-1604999333679-b86d54738315?w=600&q=80',
    ],
    description: 'Bali is a living postcard — a tropical paradise where lush volcanic mountains meet pristine beaches, ancient Hindu temples stand amid emerald rice terraces, and every sunset feels like it was painted just for you. A spiritual soul wrapped in natural beauty.',
    specialties: ['Tegallalang Rice Terraces', 'Uluwatu Temple Sunset', 'Traditional Kecak Dance', 'Ubud Monkey Forest', 'World-class surfing at Kuta', 'Balinese cuisine & spa'],
    itinerary: [
      { day: 1, title: 'Arrival & Seminyak', desc: 'Check into resort, explore Seminyak beach, sunset cocktails at Sky Garden.' },
      { day: 2, title: 'Ubud Culture Day', desc: 'Visit Monkey Forest, Tegallalang Rice Terraces, traditional Kecak dance performance.' },
      { day: 3, title: 'Temple Hopping', desc: 'Tanah Lot sunrise, Uluwatu cliffside temple, Jimbaran seafood dinner.' },
      { day: 4, title: 'Adventure & Spa', desc: 'ATV ride through jungle, white-water rafting, traditional Balinese massage.' },
      { day: 5, title: 'North Bali', desc: 'Lovina dolphin watching, Git Git waterfall, black sand beach.' },
      { day: 6, title: 'Free Day & Shopping', desc: 'Explore Seminyak boutiques, art market, final sunset at Potato Head Beach Club.' },
      { day: 7, title: 'Departure', desc: 'Morning yoga session, hotel checkout, transfer to Ngurah Rai Airport.' },
    ],
    facts: { bestTime: 'April – October', currency: 'IDR (Indonesian Rupiah)', language: 'Balinese / Indonesian', visa: 'Visa on Arrival (30 days)', capital: 'Denpasar' },
    color: '#ff006e',
  },
  'Paris, France': {
    tagline: 'The City of Light',
    hero: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80',
      'https://images.unsplash.com/photo-1543349689-9a4d426bee8e?w=600&q=80',
      'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=600&q=80',
    ],
    description: 'Paris has enchanted the world for centuries with its grand boulevards, world-class museums, exquisite cuisine, and an undeniable romance that permeates every cobblestone street. From the glittering Eiffel Tower to hidden Montmartre cafés, Paris is magic.',
    specialties: ['Eiffel Tower night lights', 'Louvre Museum & Mona Lisa', 'Seine River Cruise', 'Versailles Palace Gardens', 'Haute cuisine & patisseries', 'Champs-Élysées shopping'],
    itinerary: [
      { day: 1, title: 'Arrival & Champs-Élysées', desc: 'Settle into hotel, evening stroll along Champs-Élysées, Arc de Triomphe at sunset.' },
      { day: 2, title: 'Eiffel & Trocadéro', desc: 'Morning at Eiffel Tower, Champ de Mars picnic, Seine dinner cruise at night.' },
      { day: 3, title: 'Louvre & Le Marais', desc: 'Louvre Museum (Mona Lisa!), Notre Dame Cathedral, explore Le Marais quarter.' },
      { day: 4, title: 'Versailles Day Trip', desc: 'Full day at Palace of Versailles and its breathtaking formal gardens.' },
      { day: 5, title: 'Departure', desc: 'Montmartre breakfast, Sacré-Cœur visit, last croissant, transfer to CDG airport.' },
    ],
    facts: { bestTime: 'September – November', currency: 'Euro (€)', language: 'French', visa: 'Schengen Visa', capital: 'Paris' },
    color: '#8338ec',
  },
  'Tokyo, Japan': {
    tagline: 'Where Ancient Meets Future',
    hero: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=600&q=80',
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80',
    ],
    description: 'Tokyo is a city of dizzying contrasts — neon-lit skyscrapers tower over ancient shrines, bullet trains whiz past cherry blossom parks, and the world\'s finest sushi sits next to a vending machine selling everything imaginable. Tokyo is impossible to forget.',
    specialties: ['Shibuya Crossing at night', 'Senso-ji Temple Asakusa', 'Mt. Fuji day trip', 'Tsukiji fish market', 'Akihabara electronics', 'Harajuku fashion street'],
    itinerary: [
      { day: 1, title: 'Arrival & Shinjuku', desc: 'Check in, Shinjuku Gyoen garden, Tokyo Metropolitan Government Building viewpoint.' },
      { day: 2, title: 'Asakusa & Akihabara', desc: 'Senso-ji Temple, Nakamise street food, Akihabara electronics & anime district.' },
      { day: 3, title: 'Shibuya & Harajuku', desc: 'Shibuya Crossing, Harajuku Takeshita Street, Meiji Shrine, Omotesando shopping.' },
      { day: 4, title: 'Mt. Fuji Day Trip', desc: 'Early train to Kawaguchiko, Mt. Fuji views, Fuji Five Lakes, onsen hot spring.' },
      { day: 5, title: 'Tsukiji & Odaiba', desc: 'Sunrise at Tsukiji market, fresh sushi breakfast, teamLab digital art, Odaiba waterfront.' },
      { day: 6, title: 'Nikko Day Trip', desc: 'UNESCO World Heritage Tosho-gu Shrine, Kegon Falls, Nikko National Park.' },
      { day: 7, title: 'Ueno & Departure', desc: 'Ueno Park, Tokyo National Museum, last ramen, Narita Airport transfer.' },
      { day: 8, title: 'Departure', desc: 'Morning at Yanaka old town, souvenir shopping, transfer to airport.' },
    ],
    facts: { bestTime: 'March – May (Cherry Blossom)', currency: 'Japanese Yen (¥)', language: 'Japanese', visa: 'Visa on Arrival (eligible countries)', capital: 'Tokyo' },
    color: '#3a86ff',
  },
  'Santorini, Greece': {
    tagline: 'Sunsets That Stop Time',
    hero: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600&q=80',
      'https://images.unsplash.com/photo-1504512485720-7d83a16ee930?w=600&q=80',
      'https://images.unsplash.com/photo-1601581875039-e899893d520c?w=600&q=80',
    ],
    description: 'Perched on volcanic cliffs above the Aegean Sea, Santorini is the jewel of the Greek islands. Iconic blue-domed churches, whitewashed villages, volcanic beaches of red and black sand, and the most celebrated sunsets on Earth make this island utterly magical.',
    specialties: ['Oia village sunset', 'Caldera volcanic views', 'Unique red & black beaches', 'Ancient Akrotiri ruins', 'Santorini wine tours', 'Catamaran sailing'],
    itinerary: [
      { day: 1, title: 'Arrival in Fira', desc: 'Arrive at Santorini Airport, transfer to Fira, explore the caldera walkway at sunset.' },
      { day: 2, title: 'Oia & Caldera', desc: 'Morning hike Fira to Oia trail, blue domes photography, Oia sunset viewing point.' },
      { day: 3, title: 'Beaches & Akrotiri', desc: 'Red Beach, Perivolos black sand beach, Akrotiri Bronze Age ruins.' },
      { day: 4, title: 'Catamaran & Wine', desc: 'Full-day catamaran sailing around caldera, hot springs, Santo Winery dinner.' },
      { day: 5, title: 'Pyrgos & Departure', desc: 'Hike to Pyrgos village, Monastery viewpoint, last meze lunch, airport transfer.' },
      { day: 6, title: 'Departure', desc: 'Leisurely morning at Imerovigli, last caldera views, transfer to airport.' },
    ],
    facts: { bestTime: 'June – September', currency: 'Euro (€)', language: 'Greek', visa: 'Schengen Visa', capital: 'Fira (island capital)' },
    color: '#fb5607',
  },
  'Maldives': {
    tagline: 'Paradise Found in the Indian Ocean',
    hero: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80',
      'https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=600&q=80',
      'https://images.unsplash.com/photo-1540202404-1b927e27fa8b?w=600&q=80',
    ],
    description: 'The Maldives is 1,192 coral islands scattered like emeralds across the Indian Ocean. Crystal-clear turquoise lagoons, pristine white-sand beaches, vibrant coral reefs, and the world\'s most luxurious overwater bungalows make this a once-in-a-lifetime destination.',
    specialties: ['Overwater bungalow stays', 'Coral reef snorkeling & diving', 'Bioluminescent beach nights', 'Whale shark sightings', 'Underwater restaurants', 'Private island experiences'],
    itinerary: [
      { day: 1, title: 'Arrival & Resort', desc: 'Land in Malé, seaplane transfer to resort, welcome cocktail, sunset on your private deck.' },
      { day: 2, title: 'Snorkeling & Reef', desc: 'Morning house reef snorkeling, marine biology tour, glass-bottom boat at sunset.' },
      { day: 3, title: 'Diving Adventure', desc: 'PADI-certified dive to Maaya Thila reef, manta ray spotting, spa afternoon.' },
      { day: 4, title: 'Island Hopping', desc: 'Local Maldivian village visit, dolphin cruise, sandbank picnic, stargazing.' },
      { day: 5, title: 'Whale Shark Safari', desc: 'Early morning whale shark excursion at South Ari Atoll, underwater photography.' },
      { day: 6, title: 'Leisure & Farewell', desc: 'Morning kayaking, overwater breakfast, spa, sunset dhow cruise, gala dinner.' },
    ],
    facts: { bestTime: 'November – April', currency: 'Maldivian Rufiyaa (MVR)', language: 'Dhivehi', visa: 'Free on arrival (30 days)', capital: 'Malé' },
    color: '#ffbe0b',
  },
  'Swiss Alps': {
    tagline: 'Where the Sky Meets the Summit',
    hero: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80',
      'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=600&q=80',
    ],
    description: 'The Swiss Alps are nature\'s most dramatic masterpiece — jagged snow-capped peaks, emerald valley villages, pristine glacial lakes, and legendary engineering feats like the Glacier Express. Switzerland combines jaw-dropping scenery with unmatched precision and comfort.',
    specialties: ['Matterhorn views from Zermatt', 'Glacier Express train journey', 'Jungfraujoch — Top of Europe', 'Swiss cheese & fondue', 'Interlaken adventure sports', 'Lake Geneva & Lausanne'],
    itinerary: [
      { day: 1, title: 'Zurich Arrival', desc: 'Arrive Zurich, Old Town walk, Lake Zurich boat ride, Swiss fondue dinner.' },
      { day: 2, title: 'Zermatt & Matterhorn', desc: 'Train to Zermatt, Matterhorn Glacier Paradise cable car, sunset Matterhorn views.' },
      { day: 3, title: 'Glacier Express', desc: 'Iconic Glacier Express scenic train through Alps from Zermatt to St. Moritz.' },
      { day: 4, title: 'Interlaken Adventure', desc: 'Paragliding over Swiss Alps, Schilthorn cable car, Grindelwald glacier hike.' },
      { day: 5, title: 'Jungfraujoch', desc: 'Train to Jungfraujoch (3,454m), Top of Europe observatory, Ice Palace.' },
      { day: 6, title: 'Lucerne & Lake', desc: 'Chapel Bridge, Lion Monument, Lake Lucerne cruise, Swiss watch shopping.' },
      { day: 7, title: 'Lausanne & Geneva', desc: 'Olympic Museum, Lake Geneva, CERN visit, UN Palais des Nations.' },
      { day: 8, title: 'Bern & Departure', desc: 'Swiss capital Bern, Bear Park, Federal Palace, Zurich departure.' },
      { day: 9, title: 'Free Day', desc: 'Leisure, last mountain views, souvenir shopping, Geneva airport transfer.' },
      { day: 10, title: 'Departure', desc: 'Airport hotel checkout, international flight back home.' },
    ],
    facts: { bestTime: 'December – March (ski) / June – Sept (hike)', currency: 'Swiss Franc (CHF)', language: 'German / French / Italian', visa: 'Schengen Visa', capital: 'Bern' },
    color: '#06d6a0',
  },
};

export default function DestinationModal({ destination, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [imgError, setImgError] = useState({});
  const d = data[destination?.name];
  if (!d) return null;

  const tabs = ['overview', 'itinerary', 'facts'];

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{ position:'fixed',inset:0,background:'rgba(0,0,0,0.9)',backdropFilter:'blur(14px)',zIndex:2000,overflowY:'auto',animation:'scale-in 0.3s ease' }}
    >
      <div style={{ maxWidth:900,margin:'20px auto',borderRadius:24,overflow:'hidden',background:'linear-gradient(180deg,rgba(18,18,26,0.99),rgba(10,10,15,0.99))',border:'1px solid rgba(131,56,236,0.3)',boxShadow:'0 0 100px rgba(131,56,236,0.2)' }}>

        {/* Hero Image */}
        <div style={{ position:'relative',height:320,overflow:'hidden' }}>
          <img
            src={d.hero}
            alt={destination.name}
            style={{ width:'100%',height:'100%',objectFit:'cover' }}
            onError={e => { e.target.style.display='none'; }}
          />
          <div style={{ position:'absolute',inset:0,background:'linear-gradient(to bottom, transparent 40%, rgba(10,10,15,0.95) 100%)' }}/>

          {/* Close */}
          <button onClick={onClose} style={{ position:'absolute',top:16,right:16,background:'rgba(0,0,0,0.6)',border:'1px solid rgba(255,255,255,0.2)',color:'white',borderRadius:'50%',width:40,height:40,fontSize:18,cursor:'pointer',backdropFilter:'blur(8px)' }}>✕</button>

          {/* Title overlay */}
          <div style={{ position:'absolute',bottom:24,left:28 }}>
            <div style={{ background:d.color,color:'white',fontSize:11,fontWeight:700,padding:'4px 12px',borderRadius:20,display:'inline-block',marginBottom:8,letterSpacing:'0.5px' }}>{destination.tag}</div>
            <h2 style={{ color:'white',fontSize:'clamp(22px,4vw,36px)',fontWeight:800,margin:'0 0 4px',textShadow:'0 2px 10px rgba(0,0,0,0.5)' }}>{destination.name}</h2>
            <p style={{ color:'rgba(255,255,255,0.8)',fontSize:15,margin:0,fontStyle:'italic' }}>{d.tagline}</p>
          </div>
        </div>

        {/* Gallery Strip */}
        <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:4,height:130 }}>
          {d.gallery.map((src,i) => (
            <div key={i} style={{ overflow:'hidden',background:'rgba(131,56,236,0.1)' }}>
              <img src={src} alt="" style={{ width:'100%',height:'100%',objectFit:'cover',transition:'transform 0.4s ease' }}
                onMouseEnter={e=>e.target.style.transform='scale(1.08)'}
                onMouseLeave={e=>e.target.style.transform='scale(1)'}
                onError={e=>e.target.style.display='none'}
              />
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ padding:'0 28px' }}>
          <div style={{ display:'flex',gap:4,borderBottom:'1px solid rgba(131,56,236,0.2)',marginTop:4 }}>
            {tabs.map(t => (
              <button key={t} onClick={()=>setActiveTab(t)}
                style={{ padding:'14px 20px',background:'none',border:'none',color:activeTab===t?d.color:'rgba(160,160,192,0.6)',fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:14,cursor:'pointer',borderBottom:`2px solid ${activeTab===t?d.color:'transparent'}`,textTransform:'capitalize',transition:'all 0.3s',marginBottom:-1 }}
              >{t === 'facts' ? '📋 Quick Facts' : t === 'itinerary' ? '🗺️ Itinerary' : '✨ Overview'}</button>
            ))}
          </div>

          <div style={{ padding:'24px 0 32px' }}>

            {/* Overview */}
            {activeTab === 'overview' && (
              <div>
                <p style={{ color:'rgba(200,200,230,0.85)',fontSize:16,lineHeight:1.8,marginBottom:24 }}>{d.description}</p>
                <h4 style={{ color:d.color,fontSize:13,fontWeight:700,letterSpacing:'1px',marginBottom:14 }}>🌟 HIGHLIGHTS & SPECIALTIES</h4>
                <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:10 }}>
                  {d.specialties.map(s => (
                    <div key={s} style={{ background:'rgba(131,56,236,0.08)',border:`1px solid ${d.color}30`,borderRadius:12,padding:'10px 14px',color:'rgba(240,240,255,0.85)',fontSize:14,display:'flex',alignItems:'center',gap:8 }}>
                      <span style={{ color:d.color,fontSize:16 }}>✦</span>{s}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Itinerary */}
            {activeTab === 'itinerary' && (
              <div style={{ display:'flex',flexDirection:'column',gap:0 }}>
                <p style={{ color:'rgba(160,160,192,0.6)',fontSize:13,marginBottom:20 }}>Sample {d.itinerary.length}-day suggested itinerary</p>
                {d.itinerary.map((item,i) => (
                  <div key={i} style={{ display:'flex',gap:16,paddingBottom:20,position:'relative' }}>
                    {/* Timeline */}
                    <div style={{ display:'flex',flexDirection:'column',alignItems:'center',flexShrink:0 }}>
                      <div style={{ width:36,height:36,borderRadius:'50%',background:`linear-gradient(135deg,${d.color},#8338ec)`,display:'flex',alignItems:'center',justifyContent:'center',color:'white',fontWeight:700,fontSize:13,flexShrink:0 }}>{item.day}</div>
                      {i < d.itinerary.length-1 && <div style={{ width:2,flex:1,background:`linear-gradient(${d.color}60,transparent)`,marginTop:4,minHeight:20 }}/>}
                    </div>
                    <div style={{ paddingTop:6 }}>
                      <div style={{ color:'#f0f0ff',fontWeight:700,fontSize:15,marginBottom:4 }}>{item.title}</div>
                      <div style={{ color:'rgba(160,160,192,0.75)',fontSize:14,lineHeight:1.6 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Facts */}
            {activeTab === 'facts' && (
              <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:14 }}>
                {Object.entries({ '🗓️ Best Time': d.facts.bestTime, '💰 Currency': d.facts.currency, '🗣️ Language': d.facts.language, '🛂 Visa': d.facts.visa, '🏛️ Capital': d.facts.capital }).map(([k,v]) => (
                  <div key={k} style={{ background:'rgba(131,56,236,0.08)',border:`1px solid ${d.color}30`,borderRadius:14,padding:'16px 18px' }}>
                    <div style={{ color:d.color,fontSize:12,fontWeight:700,letterSpacing:'0.5px',marginBottom:6 }}>{k}</div>
                    <div style={{ color:'#f0f0ff',fontSize:15,fontWeight:600 }}>{v}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer CTA */}
        <div style={{ padding:'0 28px 28px',display:'flex',gap:12 }}>
          <a href="#tours" onClick={onClose} style={{ flex:1,background:`linear-gradient(135deg,${d.color},#8338ec)`,border:'none',color:'white',fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:15,padding:'13px',borderRadius:14,cursor:'pointer',textAlign:'center',textDecoration:'none',display:'block' }}>🎒 Book a Tour</a>
          <button onClick={onClose} style={{ flex:1,background:'transparent',border:'1px solid rgba(131,56,236,0.3)',color:'rgba(160,160,192,0.7)',fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:14,padding:'13px',borderRadius:14,cursor:'pointer' }}>← Back to Destinations</button>
        </div>
      </div>
    </div>
  );
}
