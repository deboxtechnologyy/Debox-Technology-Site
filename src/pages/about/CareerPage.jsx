import React, { useState, useEffect } from 'react';
import { Send, Upload, CheckCircle, AlertCircle, Loader, Users, Monitor, Shield, Star, MapPin } from 'lucide-react';

const roleMap = {
  web:     ['Frontend Developer','Backend Developer','Full Stack Developer','WordPress Developer'],
  seo:     ['On-Page SEO Specialist','Off-Page SEO Specialist','SEO Content Writer'],
  sales:   ['IT Sales Executive','Business Development Manager'],
  graphic: ['UI/UX Designer','Social Media Designer','Motion Graphics Designer'],
  support: ['Technical Support Executive','Client Success Manager','Chat Support Agent'],
};

const departments = [
  { value: 'web',     label: 'Web Development' },
  { value: 'seo',     label: 'SEO' },
  { value: 'sales',   label: 'IT Sales' },
  { value: 'graphic', label: 'Graphic Design' },
];

const perks = [
  { icon: Users,   text: 'Collaborative & inclusive culture' },
  { icon: Monitor, text: 'Remote-friendly with flexible hours' },
  { icon: Star,    text: 'Growth-focused with learning budget' },
  { icon: Shield,  text: 'Health insurance & great benefits' },
];

const INP = {
  width: '100%', padding: '9px 13px', background: '#18181b',
  border: '1px solid #27272a', borderRadius: '8px',
  color: '#f4f4f5', fontSize: '13.5px', outline: 'none',
  fontFamily: "'Inter', sans-serif", appearance: 'none', WebkitAppearance: 'none',
};

const FLabel = ({ children, optional }) => (
  <label style={{ display:'block', fontSize:'12px', color:'#a1a1aa', marginBottom:'5px', fontFamily:"'Inter', sans-serif" }}>
    {children}
    {!optional && <span style={{ color:'#4795FE', marginLeft:'2px' }}>*</span>}
    {optional  && <span style={{ fontSize:'11px', color:'#52525b', marginLeft:'4px' }}>(optional)</span>}
  </label>
);

const SecLabel = ({ children }) => (
  <div style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'11px', fontWeight:600,
    color:'#52525b', textTransform:'uppercase', letterSpacing:'0.08em', margin:'1.4rem 0 10px',
    fontFamily:"'Inter', sans-serif" }}>
    {children}
    <span style={{ flex:1, height:'1px', background:'#27272a' }} />
  </div>
);

export default function CareerPage() {
  const [form, setForm] = useState({
    department:'', role:'', fullName:'', email:'', phone:'', experience:'', coverLetter:'', resume:null,
  });
  const [status, setStatus] = useState(null);
  const [errMsg, setErrMsg] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    // Inject Google Fonts
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@700;800&family=Inter:wght@400;500;600;700&family=Rajdhani:wght@600;700&family=Exo+2:wght@600;800&display=swap';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleDept = e => setForm(p => ({ ...p, department: e.target.value, role: '' }));

  const validate = () => {
    const { department, role, fullName, email, phone, experience, resume } = form;
    if (!department || !role || !fullName || !email || !phone || !experience || !resume)
      return 'Please fill in all required fields and upload your resume.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return 'Please enter a valid email address.';
    return null;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const err = validate();
    if (err) { setErrMsg(err); setStatus('error'); return; }
    setStatus('loading'); setErrMsg('');
    const fd = new FormData();
    Object.entries(form).forEach(([k,v]) => { if (v) fd.append(k, v); });
    try {
      const res = await fetch('https://deboxtechnology.com/career_apply.php', { method:'POST', body:fd });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      setStatus('success');
    } catch(err) {
      setStatus('error');
      setErrMsg(err.message || 'Something went wrong. Please try again.');
    }
  };

  const PerksList = () => (
    <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
      {perks.map(({ icon: Icon, text }) => (
        <div key={text} style={{ display:'flex', alignItems:'center', gap:'10px' }}>
          <div style={{ width:'32px', height:'32px', borderRadius:'8px',
            background:'rgba(71,149,254,.1)', display:'flex', alignItems:'center',
            justifyContent:'center', flexShrink:0 }}>
            <Icon size={15} color="#4795FE" />
          </div>
          <span style={{ fontSize:'13px', color:'#d4d4d8', fontFamily:"'Inter', sans-serif" }}>{text}</span>
        </div>
      ))}
    </div>
  );

  if (status === 'success') return (
    <div style={{ display:'flex', flexWrap:'wrap', minHeight:'100vh', background:'#09090b' }}>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}`}</style>

      {/* Left panel */}
      <div className="lp" style={{ width:'42%', minWidth:'260px', position:'relative',
        display:'flex', flexDirection:'column', justifyContent:'flex-end',
        padding:'2.5rem 2rem', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0,
          backgroundImage:`url('https://images.pexels.com/photos/5833272/pexels-photo-5833272.jpeg')`,
          backgroundSize:'cover', backgroundPosition:'center', opacity:0.82 }} />
        <div style={{ position:'absolute', inset:0,
          background:'linear-gradient(to top,#09090b 35%,transparent 80%)' }} />
        <div style={{ position:'relative', zIndex:2 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'6px',
            background:'rgba(71,149,254,.12)', border:'1px solid rgba(71,149,254,.28)',
            color:'#4795FE', fontSize:'11px', fontWeight:700, letterSpacing:'0.08em',
            textTransform:'uppercase', padding:'5px 13px', borderRadius:'100px', marginBottom:'14px',
            fontFamily:"'Inter', sans-serif" }}>
            <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#4795FE',
              animation:'blink 1.8s ease-in-out infinite' }} />
            We're hiring
          </div>
          <h1 style={{ color:'#f4f4f5', fontSize:'28px', fontWeight:800, lineHeight:1.2,
            marginBottom:'10px', fontFamily:"'Orbitron', 'Exo 2', sans-serif" }}>
            Build the future<br />with <span style={{ color:'#4795FE' }}>Debox</span>
          </h1>
          <p style={{ color:'#a1a1aa', fontSize:'13.5px', lineHeight:1.65, marginBottom:'1.5rem',
            fontFamily:"'Inter', sans-serif" }}>
            We're a passionate team crafting digital products for tomorrow. Join us and do the best work of your career.
          </p>
          <PerksList />
          <div style={{ display:'flex', alignItems:'center', gap:'5px', marginTop:'1.5rem' }}>
            <MapPin size={13} color="#71717a" />
            <span style={{ fontSize:'12px', color:'#71717a', fontFamily:"'Inter', sans-serif" }}>
              Noida, UP · On-site & Remote
            </span>
          </div>
        </div>
      </div>

      {/* Success message */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center',
        justifyContent:'center', padding:'2rem', textAlign:'center' }}>
        <div style={{ width:'72px', height:'72px', borderRadius:'50%',
          background:'rgba(74,222,128,.1)', border:'1.5px solid rgba(74,222,128,.3)',
          display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'16px' }}>
          <CheckCircle size={32} color="#4ade80" />
        </div>
        <h2 style={{ color:'#f4f4f5', fontSize:'22px', fontWeight:700, marginBottom:'8px',
          fontFamily:"'Orbitron', sans-serif" }}>
          Application submitted!
        </h2>
        <p style={{ color:'#71717a', fontSize:'14px', lineHeight:1.65, maxWidth:'300px',
          fontFamily:"'Inter', sans-serif" }}>
          Thank you! We'll review your profile and reach out within 3–5 working days.
        </p>
      </div>
    </div>
  );

  return (
    <div style={{ display:'flex', flexWrap:'wrap', minHeight:'100vh', background:'#09090b' }}>
      <style>{`
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}
        @keyframes spin{to{transform:rotate(360deg)}}
        .fi:focus{border-color:#4795FE!important;box-shadow:0 0 0 3px rgba(71,149,254,.1)!important}
        .fz:hover{border-color:#4795FE!important;background:#0f1520!important}
        @media(max-width:700px){
          .lp{width:100%!important;min-height:240px!important}
          .g2{grid-template-columns:1fr!important}
        }
      `}</style>

      {/* LEFT PANEL */}
      <div className="lp" style={{ width:'42%', minWidth:'260px', position:'relative',
        display:'flex', flexDirection:'column', justifyContent:'flex-end',
        padding:'2.5rem 2rem', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0,
          backgroundImage:`url('https://images.pexels.com/photos/5833272/pexels-photo-5833272.jpeg')`,
          backgroundSize:'cover', backgroundPosition:'center', opacity:0.82 }} />
        <div style={{ position:'absolute', inset:0,
          background:'linear-gradient(to top,#09090b 35%,transparent 80%)' }} />
        <div style={{ position:'relative', zIndex:2 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:'6px',
            background:'rgba(71,149,254,.12)', border:'1px solid rgba(71,149,254,.28)',
            color:'#4795FE', fontSize:'11px', fontWeight:700, letterSpacing:'0.08em',
            textTransform:'uppercase', padding:'5px 13px', borderRadius:'100px', marginBottom:'14px',
            fontFamily:"'Inter', sans-serif" }}>
            <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#4795FE',
              animation:'blink 1.8s ease-in-out infinite' }} />
            We're hiring
          </div>
          <h1 style={{ color:'#f4f4f5', fontSize:'28px', fontWeight:800, lineHeight:1.2,
            marginBottom:'10px', fontFamily:"'Orbitron', 'Exo 2', sans-serif" }}>
            Build the future<br />with <span style={{ color:'#4795FE' }}>Debox</span>
          </h1>
          <p style={{ color:'#a1a1aa', fontSize:'13.5px', lineHeight:1.65, marginBottom:'1.5rem',
            fontFamily:"'Inter', sans-serif" }}>
            We're a passionate team crafting digital products for tomorrow. Join us and do the best work of your career.
          </p>
          <PerksList />
          <div style={{ display:'flex', alignItems:'center', gap:'5px', marginTop:'1.5rem' }}>
            <MapPin size={13} color="#71717a" />
            <span style={{ fontSize:'12px', color:'#71717a', fontFamily:"'Inter', sans-serif" }}>
              Noida, UP · On-site & Remote
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div style={{ flex:1, minWidth:'300px', padding:'2.5rem 2rem', overflowY:'auto',
        display:'flex', flexDirection:'column', justifyContent:'center' }}>
        <div style={{ maxWidth:'520px', width:'100%', margin:'0 auto' }}>
          <div style={{ marginBottom:'1.6rem' }}>
            <h2 style={{ color:'#f4f4f5', fontSize:'20px', fontWeight:700, marginBottom:'4px',
              fontFamily:"'Orbitron', sans-serif" }}>Apply now</h2>
            <p style={{ color:'#71717a', fontSize:'13px', fontFamily:"'Inter', sans-serif" }}>
              Fields marked <span style={{ color:'#4795FE' }}>*</span> are required
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <SecLabel>Position</SecLabel>
            <div className="g2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'4px' }}>
              <div>
                <FLabel>Department</FLabel>
                <select className="fi" style={INP} value={form.department} onChange={handleDept}>
                  <option value="">Select department</option>
                  {departments.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                </select>
              </div>
              <div>
                <FLabel>
                  Role
                  {form.department && (
                    <span style={{ fontSize:'11px', color:'#52525b', marginLeft:'4px' }}>
                      ({roleMap[form.department].length})
                    </span>
                  )}
                </FLabel>
                <select className="fi" style={{ ...INP, opacity: form.department ? 1 : 0.45 }}
                  value={form.role} onChange={e => set('role', e.target.value)} disabled={!form.department}>
                  <option value="">{form.department ? 'Choose a role' : 'Select dept first'}</option>
                  {(roleMap[form.department] || []).map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>

            <SecLabel>Personal info</SecLabel>
            <div className="g2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'12px' }}>
              <div>
                <FLabel>Full name</FLabel>
                <input className="fi" style={INP} type="text" placeholder="Your Name"
                  value={form.fullName} onChange={e => set('fullName', e.target.value)} />
              </div>
              <div>
                <FLabel>Email</FLabel>
                <input className="fi" style={INP} type="email" placeholder="you@example.com"
                  value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
            </div>
            <div className="g2" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'4px' }}>
              <div>
                <FLabel>Phone</FLabel>
                <input className="fi" style={INP} type="tel" placeholder="+91 XXXXX XXXXX"
                  value={form.phone} onChange={e => set('phone', e.target.value)} />
              </div>
              <div>
                <FLabel>Experience</FLabel>
                <select className="fi" style={INP} value={form.experience} onChange={e => set('experience', e.target.value)}>
                  <option value="">Select</option>
                  {['0–1 years','1–2 years','2–5 years','5–10 years','10+ years'].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>

            <SecLabel>Documents</SecLabel>
            <label className="fz" htmlFor="resumeFile" style={{
              display:'block', border:'1.5px dashed #27272a', borderRadius:'10px',
              padding:'20px', textAlign:'center', cursor:'pointer',
              background:'#111113', marginBottom:'14px', transition:'border-color .2s,background .2s',
            }}>
              <input id="resumeFile" type="file" accept=".pdf,.doc,.docx" style={{ display:'none' }}
                onChange={e => set('resume', e.target.files[0] || null)} />
              <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:'#1e1e22',
                display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 8px' }}>
                <Upload size={18} color="#4795FE" />
              </div>
              {form.resume ? (
                <>
                  <p style={{ fontSize:'13px', color:'#4795FE', fontWeight:600,
                    fontFamily:"'Inter', sans-serif" }}>{form.resume.name}</p>
                  <p style={{ fontSize:'11px', color:'#52525b', marginTop:'2px',
                    fontFamily:"'Inter', sans-serif" }}>
                    {(form.resume.size / 1024).toFixed(0)} KB · click to change
                  </p>
                </>
              ) : (
                <>
                  <p style={{ fontSize:'13px', color:'#a1a1aa', marginBottom:'2px',
                    fontFamily:"'Inter', sans-serif" }}>Click to upload your resume</p>
                  <p style={{ fontSize:'11px', color:'#52525b', fontFamily:"'Inter', sans-serif" }}>
                    PDF, DOC, DOCX — max 5 MB
                  </p>
                </>
              )}
            </label>

            <div style={{ marginBottom:'16px' }}>
              <FLabel optional>Cover letter</FLabel>
              <textarea className="fi" style={{ ...INP, resize:'vertical', lineHeight:'1.55' }}
                rows={3} placeholder="Tell us why you're the right fit…"
                value={form.coverLetter} onChange={e => set('coverLetter', e.target.value)} />
            </div>

            {status === 'error' && (
              <div style={{ display:'flex', alignItems:'flex-start', gap:'8px', padding:'10px 13px',
                background:'rgba(239,68,68,.08)', border:'1px solid rgba(239,68,68,.2)',
                borderRadius:'8px', color:'#f87171', fontSize:'12.5px', marginBottom:'12px',
                fontFamily:"'Inter', sans-serif" }}>
                <AlertCircle size={15} style={{ flexShrink:0, marginTop:'1px' }} />
                {errMsg}
              </div>
            )}

            <button type="submit" disabled={status === 'loading'} style={{
              width:'100%', padding:'12px', background:'#4795FE', color:'#fff',
              fontSize:'14px', fontWeight:600, border:'none', borderRadius:'10px',
              cursor: status === 'loading' ? 'not-allowed' : 'pointer',
              opacity: status === 'loading' ? 0.6 : 1,
              display:'flex', alignItems:'center', justifyContent:'center', gap:'8px',
              transition:'opacity .15s', fontFamily:"'Inter', sans-serif",
            }}>
              {status === 'loading'
                ? <><Loader size={16} style={{ animation:'spin 1s linear infinite' }} /> Submitting…</>
                : <><Send size={15} /> Submit application</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}