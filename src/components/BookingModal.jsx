import { useState } from 'react';

const STEPS = ['Details', 'Payment', 'Confirm'];

function downloadReceipt(booking, payment) {
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <title>Booking Receipt — Nova Voyages</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; background:#f8f4ff; margin:0; padding:30px; }
    .card { max-width:600px; margin:0 auto; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 8px 30px rgba(131,56,236,0.15); }
    .header { background:linear-gradient(135deg,#ff006e,#8338ec,#3a86ff); color:white; padding:30px; text-align:center; }
    .header h1 { margin:0 0 4px; font-size:26px; }
    .header p { margin:0; opacity:0.85; font-size:14px; }
    .badge { display:inline-block; background:rgba(255,255,255,0.25); border-radius:30px; padding:4px 16px; font-size:13px; margin-top:10px; }
    .body { padding:28px; }
    .row { display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px solid #f0eaff; font-size:15px; }
    .row:last-child { border:none; }
    .label { color:#8338ec; font-weight:600; }
    .value { color:#333; font-weight:500; text-align:right; }
    .total { background:#f8f4ff; border-radius:12px; padding:16px 20px; margin-top:16px; display:flex; justify-content:space-between; align-items:center; }
    .total-label { font-size:16px; font-weight:700; color:#8338ec; }
    .total-amount { font-size:24px; font-weight:800; color:#ff006e; }
    .footer { text-align:center; padding:20px; background:#0a0a0f; color:#c084fc; font-size:13px; }
    .booking-id { font-size:12px; color:#aaa; margin-top:10px; }
    @media print { body { padding:0; } }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div style="font-size:36px;">✈️</div>
      <h1>Nova Voyages</h1>
      <p>Booking Confirmation Receipt</p>
      <div class="badge">✅ Payment ${payment.method === 'cod' ? 'Pending (COD)' : 'Successful'}</div>
    </div>
    <div class="body">
      <div class="row"><span class="label">👤 Passenger Name</span><span class="value">${booking.name}</span></div>
      <div class="row"><span class="label">📧 Email</span><span class="value">${booking.email}</span></div>
      <div class="row"><span class="label">📞 Phone</span><span class="value">${booking.phone}</span></div>
      <div class="row"><span class="label">🌍 Destination</span><span class="value">${booking.destination}</span></div>
      <div class="row"><span class="label">📅 Travel Date</span><span class="value">${booking.date}</span></div>
      <div class="row"><span class="label">👥 Travelers</span><span class="value">${booking.travelers} Person(s)</span></div>
      <div class="row"><span class="label">💳 Payment</span><span class="value">${payment.method === 'debit' ? 'Debit Card ****' + payment.cardLast4 : payment.method === 'qr' ? 'UPI / QR Payment' : 'Cash on Delivery'}</span></div>
      <div class="row"><span class="label">🕐 Booked On</span><span class="value">${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</span></div>
      <div class="total">
        <span class="total-label">Total Amount Paid</span>
        <span class="total-amount">${booking.price}</span>
      </div>
      <p class="booking-id">Booking ID: ET-${Date.now().toString().slice(-8).toUpperCase()}</p>
    </div>
    <div class="footer">Thank you for choosing Nova Voyages! 💜 Have an incredible journey.</div>
  </div>
  <script>window.onload=()=>window.print();</script>
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank');
}

export default function BookingModal({ tour, onClose }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', travelers: '1' });
  const [payMethod, setPayMethod] = useState('debit');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});

  const f = v => setForm(p => ({ ...p, ...v }));
  const c = v => setCard(p => ({ ...p, ...v }));

  const validateStep0 = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.email.includes('@')) e.email = 'Valid email required';
    if (!form.phone.match(/\d{7,}/)) e.phone = 'Valid phone required';
    if (!form.date) e.date = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = async () => {
    if (step === 0 && !validateStep0()) return;
    if (step === 1) {
      setLoading(true);
      await new Promise(r => setTimeout(r, 1600));
      setLoading(false);
      setDone(true);
    }
    setStep(s => Math.min(s + 1, 2));
  };

  const inputSt = (err) => ({
    width: '100%', background: 'rgba(10,10,15,0.6)',
    border: `1px solid ${err ? '#ff006e' : 'rgba(131,56,236,0.3)'}`,
    borderRadius: '12px', color: '#ffffff',
    fontFamily: "'Outfit',sans-serif", fontSize: '14px',
    padding: '11px 14px', outline: 'none', boxSizing: 'border-box',
    transition: 'border 0.3s',
    WebkitTextFillColor: '#ffffff',
  });

  const label = t => <label style={{ color: 'rgba(192,132,252,0.8)', fontSize: '12px', fontWeight: 600, display: 'block', marginBottom: 5 }}>{t}</label>;

  const cardLast4 = card.number.replace(/\s/g, '').slice(-4) || '0000';

  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{ position:'fixed',inset:0,background:'rgba(0,0,0,0.88)',backdropFilter:'blur(12px)',zIndex:2000,display:'flex',alignItems:'center',justifyContent:'center',padding:16,animation:'scale-in 0.3s ease',colorScheme:'dark' }}>
      <div style={{ background:'linear-gradient(135deg,rgba(10,10,18,0.98),rgba(20,8,40,0.98))',border:'1px solid rgba(131,56,236,0.4)',borderRadius:24,padding:32,width:'100%',maxWidth:500,maxHeight:'90vh',overflowY:'auto',position:'relative',boxShadow:'0 0 80px rgba(131,56,236,0.25)' }}>

        {/* Close */}
        <button onClick={onClose} style={{ position:'absolute',top:14,right:14,background:'rgba(255,255,255,0.08)',border:'none',color:'rgba(240,240,255,0.6)',borderRadius:'50%',width:34,height:34,cursor:'pointer',fontSize:15 }}>✕</button>

        {/* Tour info */}
        <div style={{ display:'flex',alignItems:'center',gap:12,marginBottom:20 }}>
          <div style={{ width:50,height:50,background:'linear-gradient(135deg,#ff006e,#8338ec)',borderRadius:14,display:'flex',alignItems:'center',justifyContent:'center',fontSize:24 }}>{tour.emoji}</div>
          <div>
            <div style={{ color:'#f0f0ff',fontWeight:700,fontSize:16 }}>{tour.name}</div>
            <div style={{ color:'#c084fc',fontSize:13 }}>📍 {tour.location} &nbsp;|&nbsp; 💰 {tour.price}</div>
          </div>
        </div>

        {/* Stepper */}
        <div style={{ display:'flex',alignItems:'center',marginBottom:24,gap:0 }}>
          {STEPS.map((s,i) => (
            <div key={s} style={{ display:'flex',alignItems:'center',flex:1 }}>
              <div style={{ display:'flex',flexDirection:'column',alignItems:'center',flex:1 }}>
                <div style={{ width:28,height:28,borderRadius:'50%',background:i<=step?'linear-gradient(135deg,#ff006e,#8338ec)':'rgba(131,56,236,0.15)',border:`2px solid ${i<=step?'transparent':'rgba(131,56,236,0.3)'}`,display:'flex',alignItems:'center',justifyContent:'center',color:'white',fontSize:12,fontWeight:700 }}>{i<step?'✓':i+1}</div>
                <div style={{ color:i===step?'#c084fc':'rgba(160,160,192,0.5)',fontSize:11,marginTop:4,fontWeight:600 }}>{s}</div>
              </div>
              {i<2 && <div style={{ height:2,flex:1,background:i<step?'linear-gradient(90deg,#ff006e,#8338ec)':'rgba(131,56,236,0.2)',marginBottom:18 }}/>}
            </div>
          ))}
        </div>

        {/* Step 0 — Details */}
        {step === 0 && (
          <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
              <div>{label('FULL NAME')}<input style={inputSt(errors.name)} placeholder="John Doe" value={form.name} onChange={e=>f({name:e.target.value})} />{errors.name&&<span style={{color:'#ff6b9d',fontSize:11}}>{errors.name}</span>}</div>
              <div>{label('EMAIL')}<input type="email" style={inputSt(errors.email)} placeholder="you@email.com" value={form.email} onChange={e=>f({email:e.target.value})} />{errors.email&&<span style={{color:'#ff6b9d',fontSize:11}}>{errors.email}</span>}</div>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
              <div>{label('PHONE')}<input style={inputSt(errors.phone)} placeholder="+91 9999 999999" value={form.phone} onChange={e=>f({phone:e.target.value})} />{errors.phone&&<span style={{color:'#ff6b9d',fontSize:11}}>{errors.phone}</span>}</div>
              <div>{label('TRAVELERS')}<select style={{...inputSt(false),cursor:'pointer'}} value={form.travelers} onChange={e=>f({travelers:e.target.value})}>{[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n} Person{n>1?'s':''}</option>)}</select></div>
            </div>
            <div>{label('TRAVEL DATE')}<input type="date" style={inputSt(errors.date)} value={form.date} onChange={e=>f({date:e.target.value})} min={new Date().toISOString().split('T')[0]} />{errors.date&&<span style={{color:'#ff6b9d',fontSize:11}}>{errors.date}</span>}</div>
          </div>
        )}

        {/* Step 1 — Payment */}
        {step === 1 && (
          <div>
            {/* Payment method tabs */}
            <div style={{ display:'flex',gap:10,marginBottom:20 }}>
              {[['debit','💳 Debit Card'],['qr','📱 QR / UPI'],['cod','📦 Cash on Delivery']].map(([key,label])=>(
                <button key={key} onClick={()=>setPayMethod(key)} style={{ flex:1,padding:'10px 6px',border:`1px solid ${payMethod===key?'#8338ec':'rgba(131,56,236,0.25)'}`,borderRadius:12,background:payMethod===key?'rgba(131,56,236,0.2)':'transparent',color:payMethod===key?'#c084fc':'rgba(160,160,192,0.7)',fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:12,cursor:'pointer',transition:'all 0.3s' }}>{label}</button>
              ))}
            </div>

            {/* Debit Card */}
            {payMethod === 'debit' && (
              <div style={{ display:'flex',flexDirection:'column',gap:12 }}>
                <div style={{ background:'linear-gradient(135deg,#ff006e,#8338ec,#3a86ff)',borderRadius:16,padding:'20px 22px',color:'white',marginBottom:8,position:'relative',overflow:'hidden' }}>
                  <div style={{ fontSize:22,marginBottom:12 }}>💳</div>
                  <div style={{ fontFamily:'monospace',fontSize:17,letterSpacing:3,marginBottom:10 }}>{card.number||'•••• •••• •••• ••••'}</div>
                  <div style={{ display:'flex',justifyContent:'space-between',fontSize:13 }}>
                    <div><div style={{opacity:0.7,fontSize:10}}>CARD HOLDER</div><div>{card.name||'YOUR NAME'}</div></div>
                    <div><div style={{opacity:0.7,fontSize:10}}>EXPIRES</div><div>{card.expiry||'MM/YY'}</div></div>
                  </div>
                </div>
                <div>{label('CARD NUMBER')}<input style={inputSt()} placeholder="4111 1111 1111 1111" maxLength={19} value={card.number} onChange={e=>c({number:e.target.value.replace(/[^\d]/g,'').replace(/(.{4})/g,'$1 ').trim()})} /></div>
                <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10 }}>
                  <div style={{ gridColumn:'1/3' }}>{label('NAME ON CARD')}<input style={inputSt()} placeholder="John Doe" value={card.name} onChange={e=>c({name:e.target.value})} /></div>
                  <div>{label('EXPIRY')}<input style={inputSt()} placeholder="MM/YY" maxLength={5} value={card.expiry} onChange={e=>c({expiry:e.target.value.replace(/[^\d/]/g,'').replace(/^(\d{2})(\d)/,'$1/$2')})} /></div>
                </div>
                <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:10 }}>
                  <div>{label('CVV')}<input type="password" style={inputSt()} placeholder="•••" maxLength={4} value={card.cvv} onChange={e=>c({cvv:e.target.value.replace(/\D/g,'')})} /></div>
                </div>
              </div>
            )}

            {/* QR */}
            {payMethod === 'qr' && (
              <div style={{ textAlign:'center',padding:'20px 0' }}>
                <div style={{ width:180,height:180,margin:'0 auto 16px',background:'white',borderRadius:16,padding:12,display:'flex',alignItems:'center',justifyContent:'center' }}>
                  <svg viewBox="0 0 80 80" width="156" height="156">
                    {[[0,0],[0,2],[0,4],[2,0],[4,0],[4,2],[4,4],[10,0],[10,2],[10,4],[12,0],[14,0],[14,2],[14,4],[0,10],[0,12],[0,14],[2,14],[4,14],[4,12],[4,10],[7,3],[7,7],[3,7],[5,5],[6,6],[8,8],[9,9],[11,5],[13,7],[6,11],[8,12],[10,11],[12,13],[11,14],[13,12]].map(([x,y],i)=>(
                      <rect key={i} x={x*5.5} y={y*5.5} width={5} height={5} fill="#1a1a2e"/>
                    ))}
                    <rect x="30" y="30" width="20" height="20" rx="2" fill="#ff006e"/>
                    <text x="40" y="43" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">✈</text>
                  </svg>
                </div>
                <div style={{ color:'#f0f0ff',fontWeight:700,fontSize:16,marginBottom:6 }}>Scan to Pay</div>
                <div style={{ color:'rgba(160,160,192,0.7)',fontSize:13,marginBottom:12 }}>UPI ID: nova@ybl</div>
                <div style={{ background:'rgba(131,56,236,0.1)',border:'1px solid rgba(131,56,236,0.3)',borderRadius:10,padding:'10px 16px',display:'inline-block',color:'#c084fc',fontSize:14,fontWeight:700 }}>Amount: {tour.price}</div>
                <p style={{ color:'rgba(160,160,192,0.5)',fontSize:12,marginTop:12 }}>After scanning, click "Confirm Payment" below</p>
              </div>
            )}

            {/* COD */}
            {payMethod === 'cod' && (
              <div style={{ textAlign:'center',padding:'20px 0' }}>
                <div style={{ fontSize:60,marginBottom:16 }}>📦</div>
                <h3 style={{ color:'#f0f0ff',fontWeight:700,fontSize:18,marginBottom:8 }}>Cash on Delivery</h3>
                <p style={{ color:'rgba(160,160,192,0.7)',fontSize:14,maxWidth:300,margin:'0 auto 16px',lineHeight:1.6 }}>Pay the full amount of <strong style={{color:'#c084fc'}}>{tour.price}</strong> to our travel agent when they contact you before departure.</p>
                <div style={{ background:'rgba(6,214,160,0.1)',border:'1px solid rgba(6,214,160,0.3)',borderRadius:12,padding:'12px 16px',color:'#06d6a0',fontSize:13 }}>✅ No online payment needed — easy & safe!</div>
              </div>
            )}
          </div>
        )}

        {/* Step 2 — Success */}
        {step === 2 && (
          <div style={{ textAlign:'center',padding:'10px 0' }}>
            <div style={{ fontSize:60,marginBottom:12,animation:'float 3s ease-in-out infinite' }}>🎊</div>
            <h3 style={{ color:'#f0f0ff',fontWeight:800,fontSize:22,marginBottom:8 }}>Booking Confirmed!</h3>
            <p style={{ color:'rgba(160,160,192,0.7)',fontSize:14,marginBottom:20 }}>
              Your trip to <strong style={{color:'#c084fc'}}>{tour.location}</strong> is booked for{' '}
              <strong style={{color:'#c084fc'}}>{form.travelers} person(s)</strong> on{' '}
              <strong style={{color:'#c084fc'}}>{form.date}</strong>.
            </p>
            <div style={{ background:'rgba(131,56,236,0.08)',border:'1px solid rgba(131,56,236,0.2)',borderRadius:14,padding:'16px 20px',textAlign:'left',marginBottom:20 }}>
              {[['Passenger',form.name],['Email',form.email],['Phone',form.phone],['Payment',payMethod==='debit'?`Debit ****${cardLast4}`:payMethod==='qr'?'UPI / QR':'Cash on Delivery'],['Total',tour.price]].map(([k,v])=>(
                <div key={k} style={{ display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:'1px solid rgba(131,56,236,0.1)',fontSize:13 }}>
                  <span style={{color:'rgba(160,160,192,0.6)',fontWeight:600}}>{k}</span>
                  <span style={{color:'#f0f0ff',fontWeight:500}}>{v}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => downloadReceipt({ ...form, destination: tour.location, price: tour.price }, { method: payMethod, cardLast4 })}
              style={{ width:'100%',background:'linear-gradient(135deg,#ff006e,#8338ec)',border:'none',color:'white',fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:16,padding:'14px',borderRadius:14,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:10 }}
            >⬇️ Download Receipt (PDF)</button>
            <button onClick={onClose} style={{ width:'100%',marginTop:10,background:'transparent',border:'1px solid rgba(131,56,236,0.3)',color:'rgba(160,160,192,0.7)',fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:14,padding:'11px',borderRadius:14,cursor:'pointer' }}>Close</button>
          </div>
        )}

        {/* Footer buttons */}
        {step < 2 && (
          <div style={{ marginTop:24,display:'flex',gap:10 }}>
            {step > 0 && <button onClick={()=>setStep(s=>s-1)} style={{ flex:1,background:'transparent',border:'1px solid rgba(131,56,236,0.3)',color:'rgba(160,160,192,0.7)',fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:14,padding:'12px',borderRadius:14,cursor:'pointer' }}>← Back</button>}
            <button onClick={handleNext} disabled={loading} style={{ flex:2,background:loading?'rgba(131,56,236,0.3)':'linear-gradient(135deg,#ff006e,#8338ec)',border:'none',color:'white',fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:15,padding:'12px',borderRadius:14,cursor:loading?'not-allowed':'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:8 }}>
              {loading?<><span style={{width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'white',borderRadius:'50%',animation:'spin-slow 0.8s linear infinite',display:'inline-block'}}/>Processing...</>:step===1?'✅ Confirm Payment':'Next →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
