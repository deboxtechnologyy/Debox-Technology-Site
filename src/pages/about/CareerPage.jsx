import React, { useState, useEffect } from 'react';
import { Search, MapPin, Briefcase, Clock, ChevronRight, Users, Code, Headphones, BarChart, Shield, Database, Laptop, X, Upload, CheckCircle, AlertCircle, Loader } from 'lucide-react';

export default function CareerPage() {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null); // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    resume: null,
    coverLetter: ''
  });

  const departments = [
    { id: 'all', name: 'All Positions', icon: Briefcase, count: 6 },
    { id: 'web-dev', name: 'Web Development', icon: Code, count: 3 },
    { id: 'mobile-dev', name: 'Mobile Development', icon: Laptop, count: 1 },
    { id: 'data', name: 'Data & Analytics', icon: BarChart, count: 1 },
    { id: 'sales', name: 'IT Sales', icon: Users, count: 1 },
    { id: 'support', name: 'IT Support', icon: Headphones, count: 0 },
    { id: 'security', name: 'Cybersecurity', icon: Shield, count: 0 },
  ];

  const jobs = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      department: 'web-dev',
      location: 'Noida, UP',
      type: 'Full-time',
      experience: '2+ years',
      description: 'Build scalable web applications using modern frameworks and technologies.',
      skills: ['React', 'Node.js', 'TypeScript', 'AWS']
    },
    {
      id: 2,
      title: 'Frontend Developer',
      department: 'web-dev',
      location: 'Noida, UP',
      type: 'Full-time',
      experience: '1+ years',
      description: 'Create beautiful and responsive user interfaces with modern web technologies.',
      skills: ['React', 'Vue.js', 'Tailwind CSS', 'JavaScript']
    },
    {
      id: 3,
      title: 'Backend Developer',
      department: 'web-dev',
      location: 'Noida, UP',
      type: 'Full-time',
      experience: '2+ years',
      description: 'Design and implement robust server-side applications and APIs.',
      skills: ['NodeJs', 'Django', 'PostgreSQL']
    },
    {
      id: 6,
      title: 'React Native Developer',
      department: 'mobile-dev',
      location: 'Noida, UP',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Build cross-platform mobile applications using React Native.',
      skills: ['React Native', 'JavaScript', 'API Integration']
    },
    {
      id: 7,
      title: 'Data Analyst',
      department: 'data',
      location: 'Noida, UP',
      type: 'Full-time',
      experience: '2+ years',
      description: 'Transform data into actionable insights for business decisions.',
      skills: ['SQL', 'Python', 'Tableau', 'Excel']
    },
    {
      id: 9,
      title: 'IT Sales Executive',
      department: 'sales',
      location: 'Noida, UP',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Drive revenue growth by selling enterprise IT solutions.',
      skills: ['B2B Sales', 'CRM', 'Negotiation', 'Client Relations']
    },
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesDepartment = selectedDepartment === 'all' || job.department === selectedDepartment;
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDepartment && matchesSearch;
  });

  const openModal = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
    setSubmitStatus(null);
    setErrorMessage('');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
    setSubmitStatus(null);
    setErrorMessage('');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      resume: null,
      coverLetter: ''
    });
    document.body.style.overflow = 'unset';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({ ...prev, resume: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('loading');
    setErrorMessage('');

    try {
      // Build FormData for multipart/form-data (supports file upload)
      const payload = new FormData();
      payload.append('jobId', selectedJob.id);
      payload.append('jobTitle', selectedJob.title);
      payload.append('fullName', formData.fullName);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone);
      payload.append('experience', formData.experience);
      payload.append('coverLetter', formData.coverLetter);
      if (formData.resume) {
        payload.append('resume', formData.resume);
      }

      // ─── Replace the URL below with your actual API endpoint ───
      const response = await fetch('https://deboxtechnology.com/career_apply.php', {
        method: 'POST',
        body: payload,
        // Do NOT set Content-Type header manually; browser sets it with the boundary
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Server error: ${response.status}`);
      }

      // const data = await response.json(); // Use if you need response data
      setSubmitStatus('success');

      // Auto-close after 2.5 seconds on success
      setTimeout(() => closeModal(), 2500);

    } catch (err) {
      // If you want to test without a real API, comment out the fetch above
      // and uncomment the next two lines:
      // setSubmitStatus('success');
      // return;

      setSubmitStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // ─── Inline styles for custom font import ───
  const fontStyle = `
    @import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@400;700&family=Exo+2:wght@400;700&display=swap");
    .dept-scroll::-webkit-scrollbar { width: 4px; height: 4px; }
    .dept-scroll::-webkit-scrollbar-track { background: #27272a; }
    .dept-scroll::-webkit-scrollbar-thumb { background: #4795FE; border-radius: 2px; }
    .modal-scroll::-webkit-scrollbar { width: 4px; }
    .modal-scroll::-webkit-scrollbar-track { background: #27272a; }
    .modal-scroll::-webkit-scrollbar-thumb { background: #4795FE; border-radius: 2px; }
  `;

  const headingFont = { fontFamily: "'Orbitron', 'Exo 2', sans-serif" };

  return (
    <div className="min-h-screen bg-black text-gray-100">
      <style>{fontStyle}</style>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="relative max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search positions..."
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-800 border border-zinc-700 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4795FE] focus:border-transparent text-sm"
          />
        </div>
      </div>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:grid lg:grid-cols-4 gap-6 lg:gap-8">

          {/* ── Sidebar – Departments ── */}
          {/* Mobile: horizontal scrollable row; Desktop: sticky vertical list */}
          <div className="lg:col-span-1">
            {/* Mobile label */}
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 lg:hidden">Departments</p>

            {/* Mobile: horizontal scroll */}
            <div className="flex lg:hidden gap-2 overflow-x-auto pb-2 dept-scroll">
              {departments.map((dept) => {
                const Icon = dept.icon;
                const active = selectedDepartment === dept.id;
                return (
                  <button
                    key={dept.id}
                    onClick={() => setSelectedDepartment(dept.id)}
                    className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all border ${active
                      ? 'bg-gradient-to-r from-[#4795FE] to-[#529FFF] text-white border-transparent shadow-lg shadow-[#4795FE]/30'
                      : 'bg-zinc-800 text-gray-300 border-zinc-700 hover:border-[#4795FE]'
                      }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="whitespace-nowrap">{dept.name}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${active ? 'bg-white/20' : 'bg-zinc-700'}`}>
                      {dept.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop: vertical sticky sidebar */}
            <div className="hidden lg:block bg-zinc-800 p-5 border border-zinc-700 sticky top-24">
              <h3 className="text-sm font-semibold mb-4 text-gray-100 uppercase tracking-widest">Departments</h3>
              <div className="space-y-2">
                {departments.map((dept) => {
                  const Icon = dept.icon;
                  const active = selectedDepartment === dept.id;
                  return (
                    <button
                      key={dept.id}
                      onClick={() => setSelectedDepartment(dept.id)}
                      className={`w-full flex items-center justify-between p-3 transition-all border ${active
                        ? 'bg-gradient-to-r from-[#4795FE] to-[#529FFF] text-white border-transparent shadow-lg shadow-[#4795FE]/20'
                        : 'bg-zinc-900 text-gray-300 border-zinc-700 hover:border-[#4795FE]'
                        }`}
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm font-medium truncate">{dept.name}</span>
                      </div>
                      <span className={`ml-2 flex-shrink-0 text-xs px-2 py-0.5 ${active ? 'bg-white/20' : 'bg-zinc-700'}`}>
                        {dept.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Job Listings ── */}
          <div className="lg:col-span-3">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-100" style={headingFont}>
                {filteredJobs.length} {filteredJobs.length === 1 ? 'Position' : 'Positions'} Available
              </h3>
            </div>

            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-zinc-800 p-4 sm:p-6 border border-zinc-700 hover:border-[#4795FE] transition-all group"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <h4
                        className="text-base sm:text-xl font-semibold text-gray-100 mb-2 group-hover:text-[#4795FE] transition-colors leading-snug"
                        style={headingFont}
                      >
                        {job.title}
                      </h4>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-gray-400">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{job.type}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{job.experience}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => openModal(job)}
                      className="flex-shrink-0 p-2 sm:p-2.5 bg-gradient-to-r from-[#4795FE] to-[#529FFF] text-white hover:shadow-lg hover:shadow-[#4795FE]/40 transition-all"
                      aria-label={`Apply for ${job.title}`}
                    >
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>

                  <p className="text-gray-300 text-sm mb-3">{job.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 text-xs font-medium bg-zinc-900 text-[#529FFF] border border-zinc-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {filteredJobs.length === 0 && (
                <div className="text-center py-16">
                  <Database className="w-14 h-14 mx-auto text-zinc-700 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-400 mb-2">No positions found</h3>
                  <p className="text-gray-500 text-sm">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Application Modal ── */}
      {isModalOpen && selectedJob && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(4px)', zIndex: 9999,
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
          }}
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div style={{
            background: '#27272a', border: '1px solid #3f3f46',
            width: '100%', maxWidth: '640px',
            maxHeight: '92vh', overflowY: 'auto',
            borderRadius: '16px 16px 0 0',
            display: 'flex', flexDirection: 'column',
          }} className="modal-scroll">

            {/* Modal Header */}
            <div style={{
              position: 'sticky', top: 0, background: '#27272a',
              borderBottom: '1px solid #3f3f46',
              padding: '16px 16px 14px',
              display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
              zIndex: 10, flexShrink: 0,
            }}>
              <div style={{ flex: 1, minWidth: 0, paddingRight: '12px' }}>
                <h3 style={{ ...headingFont, fontSize: '16px', fontWeight: 700, color: '#f4f4f5', lineHeight: 1.3, margin: 0 }}>
                  Apply for {selectedJob.title}
                </h3>
                <p style={{ color: '#a1a1aa', fontSize: '13px', marginTop: '4px' }}>
                  {selectedJob.location} • {selectedJob.type}
                </p>
              </div>
              <button
                onClick={closeModal}
                style={{ flexShrink: 0, padding: '6px', borderRadius: '50%', background: 'transparent', border: 'none', cursor: 'pointer', color: '#a1a1aa' }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Success State */}
            {submitStatus === 'success' && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 24px', textAlign: 'center' }}>
                <CheckCircle size={64} color="#4ade80" style={{ marginBottom: '16px' }} />
                <h4 style={{ ...headingFont, fontSize: '20px', color: '#f4f4f5', margin: '0 0 8px' }}>Application Submitted!</h4>
                <p style={{ color: '#a1a1aa', fontSize: '14px' }}>We'll review your application and get back to you soon.</p>
              </div>
            )}

            {/* Form */}
            {submitStatus !== 'success' && (
              <div style={{ padding: '20px 16px 24px' }}>
                <form onSubmit={handleSubmit}>

                  {/* Error Banner */}
                  {submitStatus === 'error' && (
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '12px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', fontSize: '13px', borderRadius: '6px', marginBottom: '16px' }}>
                      <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '1px' }} />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Full Name */}
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                      Full Name <span style={{ color: '#4795FE' }}>*</span>
                    </label>
                    <input
                      type="text" name="fullName" required
                      value={formData.fullName} onChange={handleInputChange}
                      disabled={submitStatus === 'loading'}
                      placeholder="John Doe"
                      style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', background: '#18181b', border: '1px solid #3f3f46', color: '#f4f4f5', fontSize: '14px', outline: 'none', borderRadius: '2px', opacity: submitStatus === 'loading' ? 0.5 : 1 }}
                      onFocus={e => e.target.style.borderColor = '#4795FE'}
                      onBlur={e => e.target.style.borderColor = '#3f3f46'}
                    />
                  </div>

                  {/* Email */}
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                      Email Address <span style={{ color: '#4795FE' }}>*</span>
                    </label>
                    <input
                      type="email" name="email" required
                      value={formData.email} onChange={handleInputChange}
                      disabled={submitStatus === 'loading'}
                      placeholder="you@example.com"
                      style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', background: '#18181b', border: '1px solid #3f3f46', color: '#f4f4f5', fontSize: '14px', outline: 'none', borderRadius: '2px', opacity: submitStatus === 'loading' ? 0.5 : 1 }}
                      onFocus={e => e.target.style.borderColor = '#4795FE'}
                      onBlur={e => e.target.style.borderColor = '#3f3f46'}
                    />
                  </div>

                  {/* Phone */}
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                      Phone Number <span style={{ color: '#4795FE' }}>*</span>
                    </label>
                    <input
                      type="tel" name="phone" required
                      value={formData.phone} onChange={handleInputChange}
                      disabled={submitStatus === 'loading'}
                      placeholder="+91 XXXXX XXXXX"
                      style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', background: '#18181b', border: '1px solid #3f3f46', color: '#f4f4f5', fontSize: '14px', outline: 'none', borderRadius: '2px', opacity: submitStatus === 'loading' ? 0.5 : 1 }}
                      onFocus={e => e.target.style.borderColor = '#4795FE'}
                      onBlur={e => e.target.style.borderColor = '#3f3f46'}
                    />
                  </div>

                  {/* Experience */}
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                      Years of Experience <span style={{ color: '#4795FE' }}>*</span>
                    </label>
                    <select
                      name="experience" required
                      value={formData.experience} onChange={handleInputChange}
                      disabled={submitStatus === 'loading'}
                      style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', background: '#18181b', border: '1px solid #3f3f46', color: formData.experience ? '#f4f4f5' : '#71717a', fontSize: '14px', outline: 'none', borderRadius: '2px', appearance: 'none', opacity: submitStatus === 'loading' ? 0.5 : 1 }}
                      onFocus={e => e.target.style.borderColor = '#4795FE'}
                      onBlur={e => e.target.style.borderColor = '#3f3f46'}
                    >
                      <option value="">Select experience</option>
                      <option value="0-1">0–1 years</option>
                      <option value="1-2">1–2 years</option>
                      <option value="2-5">2–5 years</option>
                      <option value="5-10">5–10 years</option>
                      <option value="10+">10+ years</option>
                    </select>
                  </div>

                  {/* Resume Upload */}
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                      Upload Resume <span style={{ color: '#4795FE' }}>*</span>
                    </label>
                    <input type="file" id="resume" name="resume" required onChange={handleFileChange} accept=".pdf,.doc,.docx" style={{ display: 'none' }} disabled={submitStatus === 'loading'} />
                    <label htmlFor="resume" style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      width: '100%', boxSizing: 'border-box', padding: '10px 14px',
                      background: '#18181b', border: '1px solid #3f3f46',
                      color: '#71717a', fontSize: '14px', cursor: 'pointer', borderRadius: '2px',
                      opacity: submitStatus === 'loading' ? 0.5 : 1,
                      pointerEvents: submitStatus === 'loading' ? 'none' : 'auto',
                    }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                        <Upload size={16} style={{ flexShrink: 0 }} />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {formData.resume ? formData.resume.name : 'Choose file (PDF, DOC, DOCX)'}
                        </span>
                      </span>
                      {formData.resume && (
                        <span style={{ flexShrink: 0, marginLeft: '8px', fontSize: '12px', color: '#4795FE' }}>
                          {(formData.resume.size / 1024).toFixed(0)} KB
                        </span>
                      )}
                    </label>
                  </div>

                  {/* Cover Letter */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
                      Cover Letter <span style={{ color: '#52525b' }}>(Optional)</span>
                    </label>
                    <textarea
                      name="coverLetter" rows={4}
                      value={formData.coverLetter} onChange={handleInputChange}
                      disabled={submitStatus === 'loading'}
                      placeholder="Tell us why you're a great fit for this position..."
                      style={{ width: '100%', boxSizing: 'border-box', padding: '10px 14px', background: '#18181b', border: '1px solid #3f3f46', color: '#f4f4f5', fontSize: '14px', outline: 'none', resize: 'none', borderRadius: '2px', fontFamily: 'inherit', opacity: submitStatus === 'loading' ? 0.5 : 1 }}
                      onFocus={e => e.target.style.borderColor = '#4795FE'}
                      onBlur={e => e.target.style.borderColor = '#3f3f46'}
                    />
                  </div>

                  {/* Buttons */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <button
                      type="submit"
                      disabled={submitStatus === 'loading'}
                      style={{ width: '100%', padding: '13px', background: 'linear-gradient(to right, #4795FE, #529FFF)', color: '#fff', fontSize: '14px', fontWeight: 700, border: 'none', cursor: submitStatus === 'loading' ? 'not-allowed' : 'pointer', opacity: submitStatus === 'loading' ? 0.7 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', borderRadius: '2px' }}
                    >
                      {submitStatus === 'loading' ? (
                        <><Loader size={16} className="animate-spin" />Submitting...</>
                      ) : 'Submit Application'}
                    </button>
                    <button
                      type="button" onClick={closeModal}
                      disabled={submitStatus === 'loading'}
                      style={{ width: '100%', padding: '12px', background: '#18181b', color: '#a1a1aa', fontSize: '14px', fontWeight: 600, border: '1px solid #3f3f46', cursor: 'pointer', opacity: submitStatus === 'loading' ? 0.5 : 1, borderRadius: '2px' }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}