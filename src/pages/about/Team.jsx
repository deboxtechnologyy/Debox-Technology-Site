import React, { useEffect } from 'react';

const TeamSection = () => {
  const teamMembers = [
    {
      name: 'Neha Jha',
      role: 'Lead Developer',
      image: 'https://i.pinimg.com/736x/ca/8b/bb/ca8bbb8771bdd2f60b6098b6e1497a39.jpg',
      bio: 'Full-stack engineer with a passion for building scalable solutions',
      hero: true,
    },
    {
      name: 'Aman Singh',
      role: 'Business Development',
      image: 'https://i.pinimg.com/1200x/2f/60/f2/2f60f2c75f607e6a1b6b2beff4bcf565.jpg',
      bio: 'Driving growth and building strong client relationships across industries',
    },
    {
      name: 'Somya Singh',
      role: 'React Developer',
      image: 'https://i.pinimg.com/736x/45/9b/3f/459b3f203b55e26088e6ec747e15ea07.jpg',
      bio: 'Building intuitive and performant React interfaces with a keen eye for detail',
    },
    {
      name: 'Amisha',
      role: 'React Developer',
      image: 'https://i.pinimg.com/736x/e5/9c/14/e59c1493e407456088bd456159d97ee7.jpg',
      bio: 'Crafting seamless and dynamic React applications with precision',
    },
    {
      name: 'Divakar',
      role: 'Graphic Designer',
      image: 'https://i.pinimg.com/736x/c3/ee/a2/c3eea2f9f5a1bb44374d81d7b830aca1.jpg',
      bio: 'Visual storyteller transforming ideas into stunning graphic experiences',
    },
  ];

  const founder = {
    name: 'Sovind Mishra',
    role: 'Founder & CEO',
    image: '/about/sovind2.jpg',
    bio: 'Sovind Mishra, the visionary Founder and CEO of Debox Technology, leads the company with unwavering passion for innovation, digital excellence, and sustainable growth. Under his leadership, Debox has successfully executed numerous campaigns in SEO, SMO, website design, and brand strategy, helping businesses amplify their online presence.',
    quote: '"Innovation happens when we dare to challenge the status quo and push boundaries."',
  };

  const workProcess = [
    { number: '01', title: 'Discovery & Research', icon: '🔍', description: 'We dive deep into understanding your vision, challenges, and goals through comprehensive research and stakeholder interviews.' },
    { number: '02', title: 'Strategy & Planning', icon: '📋', description: 'Crafting a detailed roadmap with clear milestones, timelines, and success metrics aligned with your business objectives.' },
    { number: '03', title: 'Design & Prototype', icon: '✨', description: 'Creating intuitive, stunning designs and interactive prototypes that bring your vision to life before development begins.' },
    { number: '04', title: 'Development & Launch', icon: '⚡', description: 'Building robust, scalable solutions with rigorous testing at every stage to ensure quality and performance.' },
  ];

  const principles = [
    { title: 'Agile & Adaptive', description: 'We embrace change and iterate quickly based on feedback and data.' },
    { title: 'Collaborative', description: 'Your input shapes every decision. We work as an extension of your team.' },
    { title: 'Quality First', description: 'Excellence is non-negotiable. Every detail matters in our delivery.' },
    { title: 'Transparent', description: 'Clear communication and regular updates keep you in the loop always.' },
  ];

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-black min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Inter:wght@300;400;500;600&display=swap');

        .hf { font-family: 'Orbitron', sans-serif; }
        .bf { font-family: 'Inter', sans-serif; }

        /* TEAM GRID */
        .team-grid {
          display: grid;
          gap: 12px;
          grid-template-columns: 1fr;
        }
        @media (min-width: 640px) {
          .team-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 1024px) {
          .team-grid { grid-template-columns: repeat(12, 1fr); }
          .card-hero { grid-column: span 6; grid-row: span 2; }
          .card-sm   { grid-column: span 3; }
        }

        /* CARD */
        .team-card {
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #27272a;
          background: #18181b;
          position: relative;
          transition: border-color .35s;
        }
        .team-card:hover { border-color: rgba(71,149,254,.5); }
        .card-hero { min-height: 320px; }
        @media (min-width: 1024px) { .card-hero { min-height: 480px; } }
        .card-sm { min-height: 350px; }
        .card-img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: top;
          position: absolute; inset: 0;
          transition: transform .6s;
        }
        .team-card:hover .card-img { transform: scale(1.07); }
        .card-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,.92) 0%, rgba(0,0,0,.3) 50%, transparent 100%);
        }
        .card-body { position: absolute; bottom: 0; left: 0; right: 0; padding: 1.2rem 1.4rem; }
        .card-bar { width: 36px; height: 3px; background: #4795fe; margin-bottom: .6rem; }
        .card-name { font-size: 1.05rem; font-weight: 700; color: #fff; margin-bottom: .2rem; }
        .card-hero .card-name { font-size: 1.3rem; }
        .card-role { color: #4795fe; font-size: .62rem; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; margin-bottom: .35rem; }
        .card-bio { color: #d1d5db; font-size: .78rem; line-height: 1.5; }

        /* PROCESS */
        .process-grid {
          display: grid; gap: 1rem; grid-template-columns: 1fr;
        }
        @media (min-width: 768px) { .process-grid { grid-template-columns: 1fr 1fr; } }

        .step-card {
          background: #18181b; border: 1px solid #27272a;
          border-radius: 14px; padding: 1.3rem 1.4rem;
          transition: border-color .3s; position: relative; overflow: hidden;
        }
        .step-card:hover { border-color: rgba(71,149,254,.4); }
        .step-card::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(71,149,254,.04), transparent);
          opacity: 0; transition: opacity .4s;
        }
        .step-card:hover::after { opacity: 1; }
        .step-top { display: flex; align-items: center; gap: 10px; margin-bottom: .8rem; }
        .step-icon {
          font-size: 16px; width: 34px; height: 34px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(71,149,254,.1); border-radius: 8px; flex-shrink: 0;
        }
        .step-num { color: #4795fe; font-size: .62rem; font-weight: 700; letter-spacing: .15em; }
        .step-title { font-size: .88rem; font-weight: 700; color: #fff; margin-bottom: .45rem; }
        .step-title-hover:hover { color: #4795fe; }
        .step-desc { color: #9ca3af; font-size: .78rem; line-height: 1.6; }
        .step-line {
          height: 2px; background: linear-gradient(90deg, #4795fe, transparent);
          width: 0; transition: width .55s; margin-top: .9rem;
        }
        .step-card:hover .step-line { width: 55%; }

        /* PRINCIPLES */
        .principles-grid {
          display: grid; gap: 1rem; grid-template-columns: 1fr;
        }
        @media (min-width: 640px) { .principles-grid { grid-template-columns: 1fr 1fr; } }

        .principle-card {
          background: #18181b; border: 1px solid #27272a;
          border-radius: 14px; padding: 1.2rem 1.4rem;
          transition: transform .3s, border-color .3s;
        }
        .principle-card:hover { transform: translateY(-2px); border-color: rgba(71,149,254,.4); }
        .pnum-wrap { display: flex; align-items: center; gap: 10px; margin-bottom: .7rem; }
        .pnum {
          width: 32px; height: 32px; border-radius: 50%;
          border: 2px solid #4795fe; display: flex; align-items: center; justify-content: center;
          color: #4795fe; font-size: .62rem; font-weight: 700; flex-shrink: 0;
        }
        .pdash { width: 26px; height: 1px; background: linear-gradient(90deg, #4795fe, transparent); }
        .principle-title { font-size: .85rem; font-weight: 700; color: #fff; margin-bottom: .3rem; }
        .principle-desc { color: #9ca3af; font-size: .78rem; line-height: 1.5; }

        /* FOUNDER */
        .founder-card { background: #18181b; border: 1px solid #27272a; border-radius: 16px; overflow: hidden; }
        .founder-grid { display: grid; grid-template-columns: 1fr; }
        @media (min-width: 768px) { .founder-grid { grid-template-columns: 2fr 3fr; } }
        .founder-img-wrap { position: relative; aspect-ratio: 1/1; overflow: hidden; }
        @media (min-width: 768px) { .founder-img-wrap { aspect-ratio: unset; min-height: 50px; } }
        .founder-img-wrap img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
        .founder-img-wrap::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(to right, transparent 60%, #18181b); opacity: .8;
        }
        .f-corner { position: absolute; width: 38px; height: 38px; border-color: #4795fe; border-style: solid; z-index: 1; }
        .f-tl { top: 14px; left: 14px; border-width: 2px 0 0 2px; }
        .f-br { bottom: 14px; right: 14px; border-width: 0 2px 2px 0; }
        .founder-content { padding: 1.8rem 1.6rem; display: flex; flex-direction: column; justify-content: center; }
        @media (min-width: 1024px) { .founder-content { padding: 2.2rem 2.8rem; } }
        .founder-name { font-size: clamp(1.3rem, 3vw, 2rem); font-weight: 900; color: #fff; margin-bottom: .2rem; }
        .founder-role { color: #4795fe; font-size: .68rem; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; margin-bottom: .9rem; }
        .founder-quote { border-left: 3px solid #4795fe; padding-left: 1rem; margin-bottom: .9rem; font-style: italic; color: #e5e7eb; font-size: .9rem; line-height: 1.6; }
        .founder-bio { color: #9ca3af; font-size: .82rem; line-height: 1.7; margin-bottom: 1.2rem; }
        .stats-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; padding-top: 1rem; border-top: 1px solid #27272a; }
        .stat-val { font-size: 1.5rem; font-weight: 700; color: #4795fe; }
        .stat-label { font-size: .62rem; color: #6b7280; text-transform: uppercase; letter-spacing: .1em; margin-top: 2px; }
      `}</style>

      {/* ===== TEAM ===== */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <span className="text-[#4795fe] text-xs font-bold tracking-[.4em] uppercase bf mb-3 block">The Dream Team</span>
            <h2 className="hf text-[clamp(1.6rem,4vw,2.8rem)] font-black text-white mb-3 leading-tight">Meet the Team</h2>
            <div className="w-20 h-[3px] bg-gradient-to-r from-[#4795fe] to-transparent mb-4" />
            <p className="bf text-gray-400 text-sm sm:text-base max-w-lg leading-relaxed">Talented individuals united by innovation and excellence.</p>
          </div>

          <div className="team-grid">
            {teamMembers.map((m, i) => (
              <div key={m.name} className={`team-card ${i === 0 ? 'card-hero' : 'card-sm'}`}>
                <img src={m.image} alt={m.name} className="card-img" />
                <div className="card-overlay" />
                <div className="card-body bf">
                  <div className="card-bar" />
                  <div className={`card-name hf ${i === 0 ? 'text-[1.3rem]' : ''}`}>{m.name}</div>
                  <div className="card-role">{m.role}</div>
                  <div className="card-bio">{m.bio}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

   

      {/* ===== FOUNDER ===== */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-[#4795fe] text-xs font-bold tracking-[.4em] uppercase bf mb-3 block">Leadership</span>
            <h2 className="hf text-[clamp(1.6rem,4vw,2.8rem)] font-black text-white mb-3 leading-tight">Meet Our Founder</h2>
            <div className="w-24 h-[3px] bg-gradient-to-r from-transparent via-[#4795fe] to-transparent mx-auto" />
          </div>

          <div className="founder-card">
            <div className="founder-grid">
              <div className="founder-img-wrap">
                <img src={founder.image} alt={founder.name} />
                <div className="f-corner f-tl" />
                <div className="f-corner f-br" />
              </div>
              <div className="founder-content bf">
                <div className="founder-name hf">{founder.name}</div>
                <div className="founder-role">{founder.role}</div>
                <blockquote className="founder-quote">{founder.quote}</blockquote>
                <p className="founder-bio">{founder.bio}</p>
                <div className="stats-row">
                  <div><div className="stat-val hf">7+</div><div className="stat-label">Years Exp</div></div>
                  <div><div className="stat-val hf">300+</div><div className="stat-label">Projects</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

         {/* ===== HOW WE WORK ===== */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-[#4795fe] text-xs font-bold tracking-[.4em] uppercase bf mb-3 block">Our Methodology</span>
            <h2 className="hf text-[clamp(1.6rem,4vw,2.8rem)] font-black text-white mb-3 leading-tight">How We Work</h2>
            <div className="w-24 h-[3px] bg-gradient-to-r from-transparent via-[#4795fe] to-transparent mx-auto mb-4" />
            <p className="bf text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">A proven process refined through years of delivering exceptional results</p>
          </div>

          <div className="process-grid mb-12">
            {workProcess.map((step) => (
              <div key={step.number} className="step-card bf">
                <div className="step-top">
                  <div className="step-icon">{step.icon}</div>
                  <span className="step-num hf">{step.number}</span>
                </div>
                <div className="step-title hf">{step.title}</div>
                <div className="step-desc">{step.description}</div>
                <div className="step-line" />
              </div>
            ))}
          </div>

          {/* Principles */}
          <div className="text-center mb-8">
            <h3 className="hf text-[clamp(1.2rem,2.5vw,1.8rem)] font-black text-white mb-3">Core Principles</h3>
            <div className="w-16 h-[3px] bg-gradient-to-r from-transparent via-[#4795fe] to-transparent mx-auto" />
          </div>
          <div className="principles-grid">
            {principles.map((p, i) => (
              <div key={p.title} className="principle-card bf">
                <div className="pnum-wrap">
                  <div className="pnum hf">{String(i + 1).padStart(2, '0')}</div>
                  <div className="pdash" />
                </div>
                <div className="principle-title hf">{p.title}</div>
                <div className="principle-desc">{p.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamSection;