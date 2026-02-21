import React,{useEffect} from 'react';

const TeamSection = () => {
  const teamMembers = [
    {
      name: 'Neha Jha',
      role: 'Lead Developer',
      image: 'https://i.pinimg.com/736x/ca/8b/bb/ca8bbb8771bdd2f60b6098b6e1497a39.jpg',
      bio: 'Full-stack engineer with a passion for building scalable solutions'
    },
    {
      name: 'Aman Singh',
      role: 'Business Development Executive',
      image: 'https://i.pinimg.com/1200x/2f/60/f2/2f60f2c75f607e6a1b6b2beff4bcf565.jpg',
      bio: 'Driving growth and building strong client relationships across industries'
    },
    {
      name: 'Amisha',
      role: 'React Developer',
      image: 'https://i.pinimg.com/736x/74/60/ff/7460ff20f74b3a4ba3c521462b2d4074.jpg',
      bio: 'Crafting seamless and dynamic React applications with precision'
    },
    {
      name: 'Divakar',
      role: 'Graphic Designer',
      image: 'https://i.pinimg.com/736x/c3/ee/a2/c3eea2f9f5a1bb44374d81d7b830aca1.jpg',
      bio: 'Visual storyteller transforming ideas into stunning graphic experiences'
    }
  ];

  const founder = {
    name: 'Sovind Mishra',
    role: 'Founder & CEO',
    image: '/about/sovind.jpeg',
    bio: 'Sovind Mishra, the visionary Founder and CEO of Debox Technology, leads the company with unwavering passion for innovation, digital excellence, and sustainable growth. With a strong foundation in the evolving digital marketing landscape, he has transformed Debox Technology into a top-tier agency known for delivering impactful and result-driven solutions. Under his leadership, Debox has successfully executed numerous campaigns in SEO, SMO, website design, and brand strategy, helping businesses across industries amplify their online presence.',
    quote: '"Innovation happens when we dare to challenge the status quo and push boundaries."'
  };

  const workProcess = [
    {
      number: '01',
      title: 'Discovery & Research',
      description: 'We dive deep into understanding your vision, challenges, and goals through comprehensive research and stakeholder interviews.',
      icon: '🔍',
    },
    {
      number: '02',
      title: 'Strategy & Planning',
      description: 'Crafting a detailed roadmap with clear milestones, timelines, and success metrics aligned with your business objectives.',
      icon: '📋',
    },
    {
      number: '03',
      title: 'Design & Prototype',
      description: 'Creating intuitive, stunning designs and interactive prototypes that bring your vision to life before development begins.',
      icon: '✨',
    },
    {
      number: '04',
      title: 'Development & Launch',
      description: 'Building robust, scalable solutions with rigorous testing at every stage to ensure quality and performance.',
      icon: '⚡',
    }
  ];

  const principles = [
    {
      title: 'Agile & Adaptive',
      description: 'We embrace change and iterate quickly based on feedback and data.'
    },
    {
      title: 'Collaborative',
      description: 'Your input shapes every decision. We work as an extension of your team.'
    },
    {
      title: 'Quality First',
      description: 'Excellence is non-negotiable. Every detail matters in our delivery.'
    },
    {
      title: 'Transparent',
      description: 'Clear communication and regular updates keep you in the loop always.'
    }
  ];
   useEffect(() => {
        window.scrollTo(0, 0);
      }, []);

  return (
    <div className="bg-black min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;900&family=Rajdhani:wght@400;500;600;700&family=Exo+2:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes slide-up {
          from { 
            opacity: 0;
            transform: translateY(40px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes scale-in {
          from { 
            opacity: 0;
            transform: scale(0.9);
          }
          to { 
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }

        .heading-font {
          font-family: 'Orbitron', 'Rajdhani', 'Exo 2', sans-serif;
        }
        
        .body-font {
          font-family: 'Inter', sans-serif;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .animate-scale-in {
          animation: scale-in 0.6s ease-out forwards;
        }
        
        .glow-text {
          text-shadow: 0 0 30px rgba(71, 149, 254, 0.5), 0 0 60px rgba(71, 149, 254, 0.3);
        }

        .glow-box {
          box-shadow: 0 0 30px rgba(71, 149, 254, 0.2), inset 0 0 30px rgba(71, 149, 254, 0.05);
        }

        .glow-box:hover {
          box-shadow: 0 0 50px rgba(71, 149, 254, 0.4), inset 0 0 50px rgba(71, 149, 254, 0.1);
        }
        
        .shimmer-line {
          background: linear-gradient(90deg, transparent, rgba(71, 149, 254, 0.8), transparent);
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }

        .step-card {
          position: relative;
          overflow: hidden;
        }

        .step-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(71, 149, 254, 0.1), transparent);
          transition: left 0.5s ease;
        }

        .step-card:hover::before {
          left: 100%;
        }

        /* ---- RESPONSIVE TEAM GRID ---- */

        /* Mobile: stack everything */
        .team-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        /* Tablet: 2 columns */
        @media (min-width: 640px) {
          .team-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* Desktop: asymmetric 12-col layout */
        @media (min-width: 1024px) {
          .team-grid {
            grid-template-columns: repeat(12, 1fr);
          }
          .team-card-large {
            grid-column: span 6;
            grid-row: span 2;
          }
          .team-card-wide {
            grid-column: span 6;
          }
          .team-card-medium {
            grid-column: span 3;
          }
        }

        /* Second card layout: portrait on mobile, side-by-side on sm+ */
        .card-inner-wide {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        @media (min-width: 640px) {
          .card-inner-wide {
            flex-direction: row;
          }
        }

        .card-img-wide {
          width: 100%;
          height: 220px;
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
        }

        @media (min-width: 640px) {
          .card-img-wide {
            width: 50%;
            height: auto;
          }
        }

        .card-text-wide {
          width: 100%;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        @media (min-width: 640px) {
          .card-text-wide {
            width: 50%;
            padding: 1.5rem;
          }
        }

        /* Founder section responsive */
        .founder-grid {
          display: grid;
          grid-template-columns: 1fr;
        }

        @media (min-width: 768px) {
          .founder-grid {
            grid-template-columns: 2fr 3fr;
          }
        }

        /* Founder image: square on mobile, full height on md+ */
        .founder-img-wrap {
          position: relative;
          overflow: hidden;
          aspect-ratio: 1 / 1;
        }

        @media (min-width: 768px) {
          .founder-img-wrap {
            aspect-ratio: unset;
            height: 100%;
            min-height: 480px;
          }
        }

        /* Stats grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        /* Process cards */
        .process-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .process-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* Principles grid */
        .principles-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }

        @media (min-width: 640px) {
          .principles-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* Section padding */
        .section-pad {
          padding: 4rem 1rem;
        }

        @media (min-width: 640px) {
          .section-pad {
            padding: 5rem 2rem;
          }
        }

        @media (min-width: 1024px) {
          .section-pad {
            padding: 8rem 3rem;
          }
        }

        /* Heading sizes */
        .heading-xl {
          font-size: clamp(2.2rem, 6vw, 5rem);
          line-height: 1.05;
        }

        .heading-lg {
          font-size: clamp(1.8rem, 4.5vw, 3.5rem);
          line-height: 1.1;
        }

        .heading-md {
          font-size: clamp(1.4rem, 3vw, 2.5rem);
        }

        /* Card min height override for mobile */
        .team-card-min-h {
          min-height: 280px;
        }

        @media (min-width: 640px) {
          .team-card-min-h {
            min-height: 320px;
          }
        }

        /* Large card min height */
        .team-card-large-min-h {
          min-height: 400px;
        }

        @media (min-width: 1024px) {
          .team-card-large-min-h {
            min-height: 560px;
          }
        }

        /* Founder content padding */
        .founder-content-pad {
          padding: 2rem 1.5rem;
        }

        @media (min-width: 768px) {
          .founder-content-pad {
            padding: 2.5rem 3rem;
          }
        }

        @media (min-width: 1024px) {
          .founder-content-pad {
            padding: 3rem 4rem;
          }
        }
      `}</style>


      {/* ===== TEAM SECTION ===== */}
      <section className="relative section-pad overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#4795fe]/5 to-black pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="mb-12 md:mb-20 animate-slide-up">
            <span className="text-[#4795fe] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase body-font mb-4 block">
              The Dream Team
            </span>
            <h2 className="heading-xl font-bold text-white mb-6 heading-font">
              Meet The Team
            </h2>
            <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-[#4795fe] to-transparent mb-6 sm:mb-8"></div>
            <p className="text-gray-400 text-base sm:text-xl max-w-2xl body-font leading-relaxed">
              Talented individuals united by innovation and excellence, pushing boundaries together.
            </p>
          </div>

          {/* Team Grid */}
          <div className="team-grid">
            {/* Card 1 — Large */}
            <div className="team-card-large bg-zinc-800 rounded-2xl overflow-hidden group animate-scale-in border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500">
              <div className="relative team-card-large-min-h h-full">
                <img
                  src={teamMembers[0].image}
                  alt={teamMembers[0].name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 absolute inset-0"
                  style={{ minHeight: '100%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                  <div className="w-12 sm:w-16 h-1 bg-[#4795fe] mb-3 sm:mb-4"></div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2 heading-font">
                    {teamMembers[0].name}
                  </h3>
                  <p className="text-[#4795fe] text-xs font-bold uppercase tracking-wider body-font mb-2 sm:mb-4">
                    {teamMembers[0].role}
                  </p>
                  <p className="text-gray-300 text-sm sm:text-base body-font leading-relaxed">
                    {teamMembers[0].bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 — Wide (side-by-side) */}
            <div className="team-card-wide bg-zinc-800 rounded-2xl overflow-hidden group animate-scale-in border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500" style={{ animationDelay: '0.1s' }}>
              <div className="card-inner-wide">
                <div className="card-img-wide">
                  <img
                    src={teamMembers[1].image}
                    alt={teamMembers[1].name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="card-text-wide">
                  <div className="w-10 sm:w-12 h-1 bg-[#4795fe] mb-3 sm:mb-4"></div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2 heading-font">
                    {teamMembers[1].name}
                  </h3>
                  <p className="text-[#4795fe] text-xs font-bold uppercase tracking-wider body-font mb-2 sm:mb-3">
                    {teamMembers[1].role}
                  </p>
                  <p className="text-gray-400 text-sm body-font leading-relaxed">
                    {teamMembers[1].bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="team-card-medium bg-zinc-800 rounded-2xl overflow-hidden group animate-scale-in border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500" style={{ animationDelay: '0.2s' }}>
              <div className="relative team-card-min-h h-full">
                <img
                  src={teamMembers[2].image}
                  alt={teamMembers[2].name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 absolute inset-0"
                  style={{ minHeight: '100%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <div className="w-10 sm:w-12 h-1 bg-[#4795fe] mb-2 sm:mb-3"></div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2 heading-font">
                    {teamMembers[2].name}
                  </h3>
                  <p className="text-[#4795fe] text-xs font-bold uppercase tracking-wider body-font mb-2 sm:mb-3">
                    {teamMembers[2].role}
                  </p>
                  <p className="text-gray-300 text-sm body-font leading-relaxed">
                    {teamMembers[2].bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="team-card-medium bg-zinc-800 rounded-2xl overflow-hidden group animate-scale-in border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500" style={{ animationDelay: '0.3s' }}>
              <div className="relative team-card-min-h h-full">
                <img
                  src={teamMembers[3].image}
                  alt={teamMembers[3].name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 absolute inset-0"
                  style={{ minHeight: '100%' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <div className="w-10 sm:w-12 h-1 bg-[#4795fe] mb-2 sm:mb-3"></div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1 sm:mb-2 heading-font">
                    {teamMembers[3].name}
                  </h3>
                  <p className="text-[#4795fe] text-xs font-bold uppercase tracking-wider body-font mb-2 sm:mb-3">
                    {teamMembers[3].role}
                  </p>
                  <p className="text-gray-300 text-sm body-font leading-relaxed">
                    {teamMembers[3].bio}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW WE WORK ===== */}
      <section className="relative section-pad overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-12 md:mb-20 animate-slide-up">
            <span className="text-[#4795fe] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase body-font mb-4 block">
              Our Methodology
            </span>
            <h2 className="heading-xl font-bold text-white mb-6 heading-font">
              How We Work
            </h2>
            <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent mx-auto mb-6 sm:mb-8"></div>
            <p className="text-gray-400 text-base sm:text-xl max-w-3xl mx-auto body-font leading-relaxed">
              A proven process refined through years of experience, delivering exceptional results
            </p>
          </div>

          {/* Process Cards */}
          <div className="process-grid mb-16 sm:mb-20">
            {workProcess.map((step, index) => (
              <div
                key={index}
                className="step-card bg-zinc-800 rounded-2xl p-6 sm:p-8 border border-zinc-700 transition-all duration-500 group animate-scale-in relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{step.icon}</span>
                      <span className="text-[#4795fe] text-xs font-bold heading-font tracking-widest">{step.number}</span>
                    </div>
                    <h3 className="heading-md font-bold text-white mb-3 sm:mb-4 heading-font group-hover:text-[#4795fe] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-base body-font leading-relaxed mb-4">
                      {step.description}
                    </p>
                    <div className="h-1 w-0 bg-gradient-to-r from-[#4795fe] to-[#4795fe]/30 group-hover:w-full transition-all duration-700"></div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-16 sm:w-24 h-16 sm:h-24 border-t-2 border-r-2 border-[#4795fe]/0 group-hover:border-[#4795fe]/50 transition-all duration-500 rounded-tr-2xl"></div>
              </div>
            ))}
          </div>

          {/* Core Principles */}
          <div className="mt-16 sm:mt-24">
            <div className="text-center mb-10 sm:mb-16 animate-slide-up">
              <h3 className="heading-lg font-bold text-white mb-4 sm:mb-6 heading-font">
                Core Principles
              </h3>
              <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent mx-auto mb-4 sm:mb-6"></div>
              <p className="text-gray-400 text-base sm:text-lg body-font max-w-2xl mx-auto">
                The values that guide everything we do
              </p>
            </div>

            <div className="principles-grid">
              {principles.map((principle, index) => (
                <div
                  key={index}
                  className="bg-zinc-800 rounded-2xl p-6 sm:p-8 group hover:scale-[1.02] transition-all duration-500 animate-scale-in relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#4795fe]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-3 mb-4 sm:mb-6">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-[#4795fe] flex items-center justify-center">
                        <span className="text-[#4795fe] text-sm sm:text-lg font-bold heading-font">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-[#4795fe] to-transparent"></div>
                    </div>
                    <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 heading-font">
                      {principle.title}
                    </h4>
                    <p className="text-gray-400 text-sm sm:text-base body-font leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOUNDER SECTION ===== */}
      <section className="relative section-pad overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-16 animate-slide-up">
            <span className="text-[#4795fe] text-xs sm:text-sm font-bold tracking-[0.4em] uppercase body-font mb-4 block">
              Leadership
            </span>
            <h2 className="heading-xl font-bold text-white mb-6 heading-font">
              Meet Our Founder
            </h2>
            <div className="w-24 sm:w-32 h-1 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent mx-auto"></div>
          </div>

          {/* Founder Card */}
          <div className="bg-zinc-800 rounded-3xl overflow-hidden transition-all duration-500 animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="founder-grid">
              {/* Image */}
              <div className="founder-img-wrap">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-black to-transparent"></div>
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-12 h-12 sm:w-16 sm:h-16 border-t-2 border-l-2 border-[#4795fe]"></div>
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-16 sm:h-16 border-b-2 border-r-2 border-[#4795fe]"></div>
              </div>

              {/* Content */}
              <div className="founder-content-pad flex flex-col justify-center">
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3 heading-font">
                    {founder.name}
                  </h3>
                  <p className="text-[#4795fe] text-base sm:text-lg font-semibold body-font uppercase tracking-wider">
                    {founder.role}
                  </p>
                </div>

                <div className="mb-6 sm:mb-8 pl-4 sm:pl-6 border-l-4 border-[#4795fe]">
                  <p className="text-lg sm:text-2xl text-white italic body-font font-light leading-relaxed">
                    {founder.quote}
                  </p>
                </div>

                <p className="text-gray-300 text-sm sm:text-base md:text-lg body-font leading-relaxed mb-6 sm:mb-8">
                  {founder.bio}
                </p>

                <div className="stats-grid pt-4 sm:pt-6 border-t border-zinc-700">
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#4795fe] heading-font mb-1">15+</div>
                    <div className="text-xs sm:text-sm text-gray-400 body-font uppercase tracking-wider">Years Exp</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#4795fe] heading-font mb-1">50+</div>
                    <div className="text-xs sm:text-sm text-gray-400 body-font uppercase tracking-wider">Projects</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-[#4795fe] heading-font mb-1">5</div>
                    <div className="text-xs sm:text-sm text-gray-400 body-font uppercase tracking-wider">Companies</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamSection;