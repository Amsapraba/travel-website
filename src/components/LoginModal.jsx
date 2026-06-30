import { useState, useEffect } from 'react';

// ── User store (localStorage) ─────────────────────────────────────────────────
const USERS_KEY = 'nova_users';
const REMEMBER_KEY = 'nova_remember_me';

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; }
  catch { return {}; }
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function LoginModal({ onClose, onLogin }) {
  const [mode, setMode]     = useState('login');   // 'login' | 'signup'
  const [form, setForm]     = useState({ username: '', email: '', password: '' });
  const [remember, setRemember] = useState(false);
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  // Load remembered user
  useEffect(() => {
    const saved = localStorage.getItem(REMEMBER_KEY);
    if (saved) {
      const { username, remember: isRemembered } = JSON.parse(saved);
      if (isRemembered) {
        setForm(prev => ({ ...prev, username }));
        setRemember(true);
      }
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { username, email, password } = form;
    if (!username || !password) { setError('Username and password are required.'); return; }
    if (password.length < 6)   { setError('Password must be at least 6 characters.'); return; }

    const users = getUsers();

    if (mode === 'signup') {
      if (!email) { setError('Email is required for registration.'); return; }
      if (users[username]) { setError('Username already taken. Try another!'); return; }

      setLoading(true);
      await new Promise(r => setTimeout(r, 1000));

      users[username] = { email, passwordHash: btoa(password), createdAt: new Date().toISOString() };
      saveUsers(users);

      // Handle remember me
      if (remember) {
        localStorage.setItem(REMEMBER_KEY, JSON.stringify({ username, remember: true }));
      } else {
        localStorage.removeItem(REMEMBER_KEY);
      }

      setLoading(false);
      onLogin(username, email, 'new');
      onClose();

    } else {
      const user = users[username];
      if (!user) { setError("No account found. Please sign up first!"); return; }
      if (btoa(password) !== user.passwordHash) { setError('Incorrect password.'); return; }

      setLoading(true);
      await new Promise(r => setTimeout(r, 800));

      // Handle remember me
      if (remember) {
        localStorage.setItem(REMEMBER_KEY, JSON.stringify({ username, remember: true }));
      } else {
        localStorage.removeItem(REMEMBER_KEY);
      }

      setLoading(false);
      onLogin(username, user.email, 'returning');
      onClose();
    }
  };

  return (
    <div
      id="login-modal-overlay"
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 2000, padding: '20px',
        animation: 'scale-in 0.3s ease',
        colorScheme: 'dark',
      }}
    >
      <div
        id="login-modal"
        style={{
          background: 'linear-gradient(135deg, rgba(10,10,18,0.98), rgba(20,8,40,0.98))',
          border: '1px solid rgba(131,56,236,0.4)',
          borderRadius: '24px', padding: '40px',
          width: '100%', maxWidth: '440px',
          position: 'relative',
          boxShadow: '0 0 80px rgba(131,56,236,0.25), 0 0 160px rgba(255,0,110,0.1)',
          animation: 'scale-in 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        }}
      >
        {/* Close */}
        <button id="modal-close-btn" onClick={onClose} style={{ position:'absolute',top:16,right:16,background:'rgba(255,255,255,0.08)',border:'none',color:'rgba(240,240,255,0.6)',borderRadius:'50%',width:36,height:36,cursor:'pointer',fontSize:'16px',display:'flex',alignItems:'center',justifyContent:'center',transition:'all 0.2s' }}
          onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,0,110,0.2)';e.currentTarget.style.color='#ff6b9d';}}
          onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.08)';e.currentTarget.style.color='rgba(240,240,255,0.6)';}}
        >✕</button>

        {/* Heading */}
        <div style={{ textAlign:'center',marginBottom:'24px' }}>
          <div style={{ width:64,height:64,margin:'0 auto 16px',background:'linear-gradient(135deg,#ff006e,#8338ec)',borderRadius:'20px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'28px',animation:'pulse-glow 2s infinite' }}>✈️</div>
          <h2 style={{ fontFamily:"'Outfit',sans-serif",fontWeight:800,fontSize:'26px',background:'linear-gradient(135deg,#ff006e,#8338ec,#3a86ff)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text' }}>
            {mode === 'login' ? 'Welcome Back!' : 'Join Nova ✨'}
          </h2>
          <p style={{ color:'rgba(240,240,255,0.85)',fontSize:'14px',marginTop:'4px' }}>
            {mode === 'login' ? 'Sign in to explore the world' : 'Create your free account today'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div style={{ display:'flex',background:'rgba(255,255,255,0.05)',borderRadius:'50px',padding:'4px',marginBottom:'24px' }}>
          {['login','signup'].map(m => (
            <button key={m} id={`${m}-tab`}
              onClick={() => { setMode(m); setError(''); setForm({ username: remember ? form.username : '', email:'',password:'' }); }}
              style={{ flex:1,padding:'10px',border:'none',borderRadius:'50px',fontFamily:"'Outfit',sans-serif",fontWeight:600,fontSize:'14px',cursor:'pointer',transition:'all 0.3s ease',background:mode===m?'linear-gradient(135deg,#ff006e,#8338ec)':'transparent',color:mode===m?'white':'rgba(160,160,192,0.7)' }}
            >{m === 'login' ? 'Sign In' : 'Sign Up'}</button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display:'flex',flexDirection:'column',gap:'16px' }}>
          <InputField id="username-input" label="Username" type="text" placeholder="Choose a username" value={form.username} onChange={v=>setForm(f=>({...f,username:v}))} icon="👤" />

          {mode === 'signup' && (
            <InputField id="email-input" label="Email Address" type="email" placeholder="contact@novavoyages.com" value={form.email} onChange={v=>setForm(f=>({...f,email:v}))} icon="📧" />
          )}

          <InputField id="password-input" label="Password" type="password" placeholder="Min 6 characters" value={form.password} onChange={v=>setForm(f=>({...f,password:v}))} icon="🔒" />

          {/* Remember Me */}
          <div style={{ display:'flex',alignItems:'center',gap:'8px',paddingLeft:'4px' }}>
            <input 
              type="checkbox" 
              id="remember-me" 
              checked={remember} 
              onChange={e=>setRemember(e.target.checked)}
              style={{ cursor:'pointer',accentColor:'#8338ec' }}
            />
            <label htmlFor="remember-me" style={{ color:'rgba(240,240,255,0.7)',fontSize:'13px',cursor:'pointer',userSelect:'none' }}>Remember Me</label>
          </div>

          {error && (
            <div style={{ background:'rgba(255,0,110,0.15)',border:'1px solid rgba(255,0,110,0.4)',borderRadius:'12px',padding:'10px 14px',color:'#ff6b9d',fontSize:'13px' }}>
              ⚠️ {error}
            </div>
          )}

          <button id="submit-auth-btn" type="submit" disabled={loading}
            style={{ background:loading?'rgba(131,56,236,0.3)':'linear-gradient(135deg,#ff006e,#8338ec,#3a86ff)',backgroundSize:'200% 200%',border:'none',color:'white',fontFamily:"'Outfit',sans-serif",fontWeight:700,fontSize:'16px',padding:'14px',borderRadius:'14px',cursor:loading?'not-allowed':'pointer',transition:'all 0.3s ease',animation:loading?'none':'gradient-shift 3s ease infinite',marginTop:'4px' }}
          >
            {loading ? (
              <span style={{ display:'flex',alignItems:'center',justifyContent:'center',gap:'8px' }}>
                <span style={{ width:16,height:16,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'white',borderRadius:'50%',animation:'spin-slow 0.8s linear infinite',display:'inline-block' }}/>
                {mode === 'login' ? 'Signing In...' : 'Creating Account...'}
              </span>
            ) : (mode === 'login' ? '🚀 Sign In' : '✨ Create My Account')}
          </button>
        </form>

        <p style={{ textAlign:'center',color:'rgba(160,160,192,0.6)',fontSize:'13px',marginTop:'20px' }}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => { setMode(mode==='login'?'signup':'login'); setError(''); }}
            style={{ background:'none',border:'none',color:'#c084fc',cursor:'pointer',fontFamily:"'Outfit',sans-serif",fontSize:'13px',fontWeight:600,textDecoration:'underline' }}
          >{mode==='login' ? 'Sign up here' : 'Sign in here'}</button>
        </p>

        <div style={{ marginTop:'16px',background:'rgba(58,134,255,0.1)',border:'1px solid rgba(58,134,255,0.3)',borderRadius:'12px',padding:'12px',fontSize:'12px',color:'rgba(160,200,255,0.8)',textAlign:'center' }}>
          📧 Support: <span style={{ fontWeight:600 }}>support@novavoyages.com</span>
        </div>
      </div>
    </div>
  );
}

function InputField({ id, label, type, placeholder, value, onChange, icon }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={{ color:'#c084fc',fontSize:'13px',fontWeight:600,marginBottom:'6px',display:'block' }}>{label}</label>
      <div style={{ display:'flex',alignItems:'center',background:'rgba(10,10,15,0.6)',border:`1px solid ${focused?'rgba(131,56,236,0.8)':'rgba(131,56,236,0.3)'}`,borderRadius:'12px',overflow:'hidden',transition:'all 0.3s ease',boxShadow:focused?'0 0 20px rgba(131,56,236,0.2)':'none' }}>
        <span style={{ padding:'0 12px',fontSize:'16px',color:'rgba(255,255,255,0.6)' }}>{icon}</span>
        <input id={id} type={type} placeholder={placeholder} value={value}
          onChange={e=>onChange(e.target.value)}
          onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
          style={{ 
            flex:1,background:'transparent',border:'none',outline:'none',color:'#ffffff',fontFamily:"'Outfit',sans-serif",fontSize:'15px',padding:'12px 12px 12px 0',
            WebkitTextFillColor: '#ffffff',
          }}
        />
      </div>
    </div>
  );
}
