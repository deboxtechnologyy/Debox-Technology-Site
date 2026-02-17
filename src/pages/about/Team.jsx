import React from 'react';

const TeamSection = () => {
  const teamMembers = [
    {
      name: 'Sarah Chen',
      role: 'Lead Developer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      bio: 'Full-stack engineer with a passion for building scalable solutions'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Design Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      bio: 'Creative visionary transforming ideas into stunning experiences'
    },
    {
      name: 'Aisha Patel',
      role: 'Product Manager',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop',
      bio: 'Strategic thinker driving product innovation and user success'
    },
    {
      name: 'James Liu',
      role: 'Tech Lead',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
      bio: 'Architecture specialist building the future of technology'
    }
  ];

  const founder = {
    name: 'Alexandra Knight',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=600&fit=crop',
    bio: 'Visionary entrepreneur with 15+ years of experience in tech innovation. Led multiple successful ventures and passionate about building products that make a difference.',
    quote: '"Innovation happens when we dare to challenge the status quo and push boundaries."'
  };

  const workProcess = [
    {
      number: '01',
      title: 'Discovery & Research',
      description: 'We dive deep into understanding your vision, challenges, and goals through comprehensive research and stakeholder interviews.',
      icon: '🔍',
      color: '#4795fe'
    },
    {
      number: '02',
      title: 'Strategy & Planning',
      description: 'Crafting a detailed roadmap with clear milestones, timelines, and success metrics aligned with your business objectives.',
      icon: '📋',
      color: '#4795fe'
    },
    {
      number: '03',
      title: 'Design & Prototype',
      description: 'Creating intuitive, stunning designs and interactive prototypes that bring your vision to life before development begins.',
      icon: '✨',
      color: '#4795fe'
    },
    {
      number: '04',
      title: 'Development & Launch',
      description: 'Building robust, scalable solutions with rigorous testing at every stage to ensure quality and performance.',
      icon: '⚡',
      color: '#4795fe'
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

        @keyframes draw-border {
          from { 
            stroke-dashoffset: 1000;
          }
          to { 
            stroke-dashoffset: 0;
          }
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
        
        .diagonal-split {
          clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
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

        .number-badge {
          background: linear-gradient(135deg, rgba(71, 149, 254, 0.2), rgba(71, 149, 254, 0.05));
          border: 2px solid rgba(71, 149, 254, 0.3);
          position: relative;
          overflow: hidden;
        }

        .number-badge::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(71, 149, 254, 0.4), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .step-card:hover .number-badge::after {
          opacity: 1;
        }
      `}</style>

      {/* Team Section - Asymmetric Grid */}
      <section className="relative py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#4795fe]/5 to-black"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="mb-20 animate-slide-up">
            <span className="text-[#4795fe] text-sm font-bold tracking-[0.4em] uppercase body-font mb-4 block">
              The Dream Team
            </span>
            <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 heading-font glow-text">
              Meet The Team
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-[#4795fe] to-transparent mb-8"></div>
            <p className="text-gray-400 text-xl max-w-2xl body-font leading-relaxed">
              Talented individuals united by innovation and excellence, pushing boundaries together.
            </p>
          </div>

          {/* Team Grid - Asymmetric Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {/* First member - Large */}
            <div className="lg:col-span-6 lg:row-span-2 bg-zinc-800 rounded-2xl overflow-hidden group animate-scale-in border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500">
              <div className="relative h-full">
                <img
                  src={teamMembers[0].image}
                  alt={teamMembers[0].name}
                  className="w-full h-full min-h-[500px] object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="w-16 h-1 bg-[#4795fe] mb-4"></div>
                  <h3 className="text-3xl font-bold text-white mb-2 heading-font">
                    {teamMembers[0].name}
                  </h3>
                  <p className="text-[#4795fe] text-sm font-bold uppercase tracking-wider body-font mb-4">
                    {teamMembers[0].role}
                  </p>
                  <p className="text-gray-300 body-font leading-relaxed">
                    {teamMembers[0].bio}
                  </p>
                </div>

                <div className="absolute top-6 right-6 w-16 h-16 border-2 border-[#4795fe] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>

            {/* Second member - Medium */}
            <div className="lg:col-span-6 bg-zinc-800 rounded-2xl overflow-hidden group animate-scale-in border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500" style={{ animationDelay: '0.1s' }}>
              <div className="flex h-full">
                <div className="w-1/2 relative overflow-hidden">
                  <img
                    src={teamMembers[1].image}
                    alt={teamMembers[1].name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="w-1/2 p-6 flex flex-col justify-center">
                  <div className="w-12 h-1 bg-[#4795fe] mb-4"></div>
                  <h3 className="text-2xl font-bold text-white mb-2 heading-font">
                    {teamMembers[1].name}
                  </h3>
                  <p className="text-[#4795fe] text-xs font-bold uppercase tracking-wider body-font mb-3">
                    {teamMembers[1].role}
                  </p>
                  <p className="text-gray-400 text-sm body-font leading-relaxed">
                    {teamMembers[1].bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Third member - Medium */}
            <div className="lg:col-span-3 bg-zinc-800 rounded-2xl overflow-hidden group animate-scale-in border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500" style={{ animationDelay: '0.2s' }}>
              <div className="relative h-full min-h-[300px]">
                <img
                  src={teamMembers[2].image}
                  alt={teamMembers[2].name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="w-12 h-1 bg-[#4795fe] mb-3"></div>
                  <h3 className="text-xl font-bold text-white mb-2 heading-font">
                    {teamMembers[2].name}
                  </h3>
                  <p className="text-[#4795fe] text-xs font-bold uppercase tracking-wider body-font mb-3">
                    {teamMembers[2].role}
                  </p>
                  <p className="text-gray-300 text-sm body-font leading-relaxed">
                    {teamMembers[2].bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Fourth member - Medium */}
            <div className="lg:col-span-3 bg-zinc-800 rounded-2xl overflow-hidden group animate-scale-in border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500" style={{ animationDelay: '0.3s' }}>
              <div className="relative h-full min-h-[300px]">
                <img
                  src={teamMembers[3].image}
                  alt={teamMembers[3].name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="w-12 h-1 bg-[#4795fe] mb-3"></div>
                  <h3 className="text-xl font-bold text-white mb-2 heading-font">
                    {teamMembers[3].name}
                  </h3>
                  <p className="text-[#4795fe] text-xs font-bold uppercase tracking-wider body-font mb-3">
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

      {/* How We Work - New Design with Vertical Cards */}
      <section className="relative py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#4795fe]/10 to-black"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#4795fe]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#4795fe]/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-20 animate-slide-up">
            <span className="text-[#4795fe] text-sm font-bold tracking-[0.4em] uppercase body-font mb-4 block">
              Our Methodology
            </span>
            <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 heading-font glow-text">
              How We Work
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent mx-auto mb-8"></div>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto body-font leading-relaxed">
              A proven process refined through years of experience, delivering exceptional results
            </p>
          </div>

          {/* Process Cards - 2 Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
            {workProcess.map((step, index) => (
              <div
                key={index}
                className="step-card bg-zinc-800 rounded-2xl p-8 border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500 group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-6">
                  {/* Icon and Number Badge */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#4795fe]/20 to-transparent border border-[#4795fe]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-4xl">{step.icon}</span>
                    </div>
                    <div className="number-badge w-20 h-10 rounded-lg flex items-center justify-center">
                      <span className="text-lg font-bold text-[#4795fe] heading-font relative z-10">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 heading-font group-hover:text-[#4795fe] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-base body-font leading-relaxed mb-4">
                      {step.description}
                    </p>
                    
                    {/* Progress indicator */}
                    <div className="h-1 w-0 bg-gradient-to-r from-[#4795fe] to-[#4795fe]/30 group-hover:w-full transition-all duration-700"></div>
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 border-t-2 border-r-2 border-[#4795fe]/0 group-hover:border-[#4795fe]/50 transition-all duration-500 rounded-tr-2xl"></div>
              </div>
            ))}
          </div>

          {/* Principles - Full Width Cards */}
          <div className="mt-32">
            <div className="text-center mb-16 animate-slide-up">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 heading-font glow-text">
                Core Principles
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent mx-auto mb-6"></div>
              <p className="text-gray-400 text-lg body-font max-w-2xl mx-auto">
                The values that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {principles.map((principle, index) => (
                <div
                  key={index}
                  className="bg-zinc-800 rounded-2xl p-8 group hover:scale-[1.02] transition-all duration-500 animate-scale-in border border-zinc-700 hover:border-[#4795fe]/50 relative overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Background glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#4795fe]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    {/* Number Badge */}
                    <div className="inline-flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-full border-2 border-[#4795fe] flex items-center justify-center">
                        <span className="text-[#4795fe] text-lg font-bold heading-font">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="h-px w-12 bg-gradient-to-r from-[#4795fe] to-transparent"></div>
                    </div>
                    
                    <h4 className="text-2xl md:text-3xl font-bold text-white mb-4 heading-font">
                      {principle.title}
                    </h4>
                    
                    <p className="text-gray-400 text-base body-font leading-relaxed">
                      {principle.description}
                    </p>

                    {/* Decorative corner */}
                    <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-[#4795fe]/0 group-hover:border-[#4795fe]/50 transition-all duration-500"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="relative py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#4795fe]/5 to-black"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#4795fe]/20 rounded-full blur-3xl animate-float"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-16 animate-slide-up">
            <span className="text-[#4795fe] text-sm font-bold tracking-[0.4em] uppercase body-font mb-4 block">
              Leadership
            </span>
            <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 heading-font glow-text">
              Meet Our Founder
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent mx-auto"></div>
          </div>

          {/* Founder Card */}
          <div className="bg-zinc-800 rounded-3xl overflow-hidden border border-zinc-700 hover:border-[#4795fe]/50 transition-all duration-500 animate-scale-in" style={{ animationDelay: '0.2s' }}>
            <div className="grid md:grid-cols-5 gap-0">
              {/* Image Side */}
              <div className="md:col-span-2 relative overflow-hidden">
                <div className="aspect-square md:aspect-auto md:h-full">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Geometric Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
                
                {/* Corner Accents */}
                <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-[#4795fe]"></div>
                <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-[#4795fe]"></div>
              </div>

              {/* Content Side */}
              <div className="md:col-span-3 p-10 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="mb-6">
                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-3 heading-font">
                    {founder.name}
                  </h3>
                  <p className="text-[#4795fe] text-lg font-semibold body-font uppercase tracking-wider">
                    {founder.role}
                  </p>
                </div>

                {/* Quote */}
                <div className="mb-8 pl-6 border-l-4 border-[#4795fe]">
                  <p className="text-2xl text-white italic body-font font-light leading-relaxed">
                    {founder.quote}
                  </p>
                </div>

                {/* Bio */}
                <p className="text-gray-300 text-lg body-font leading-relaxed mb-8">
                  {founder.bio}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 pt-6 border-t border-zinc-700">
                  <div>
                    <div className="text-3xl font-bold text-[#4795fe] heading-font mb-1">15+</div>
                    <div className="text-sm text-gray-400 body-font uppercase tracking-wider">Years Exp</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#4795fe] heading-font mb-1">50+</div>
                    <div className="text-sm text-gray-400 body-font uppercase tracking-wider">Projects</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#4795fe] heading-font mb-1">5</div>
                    <div className="text-sm text-gray-400 body-font uppercase tracking-wider">Companies</div>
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