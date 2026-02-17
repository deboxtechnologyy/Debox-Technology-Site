import React, { useState, useRef } from 'react';

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
      icon: "💻",
      features: ["React & Next.js", "Responsive Design", "SEO Optimized"]
    },
    {
      id: 2,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications designed to engage users and drive business growth.",
      icon: "📱",
      features: ["iOS & Android", "React Native", "Push Notifications"]
    },
    {
      id: 3,
      title: "UI/UX Design",
      description: "Intuitive and beautiful interfaces that put users first, combining aesthetics with functionality.",
      icon: "🎨",
      features: ["Figma Design", "User Research", "Prototyping"]
    },
    {
      id: 4,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and services to power your digital transformation journey.",
      icon: "☁️",
      features: ["AWS & Azure", "Auto Scaling", "24/7 Monitoring"]
    },
    {
      id: 5,
      title: "AI Integration",
      description: "Leverage artificial intelligence to automate processes and gain valuable insights from your data.",
      icon: "🤖",
      features: ["Machine Learning", "NLP & ChatBots", "Data Analytics"]
    },
    {
      id: 6,
      title: "Consulting",
      description: "Strategic technology consulting to help you make informed decisions and achieve your goals.",
      icon: "💡",
      features: ["Tech Strategy", "Digital Transform", "Code Review"]
    }
  ];

  const ServiceCard = ({ service, index }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    return (
      <div
        ref={cardRef}
        className="group relative"
        style={{
          animation: `slideInUp 0.8s ease-out ${index * 0.15}s backwards`,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
      >
        {/* Glow Effect on Hover */}
        {/* <div 
          className={`absolute -inset-0.5 bg-[#4795fe] rounded-3xl blur-lg transition-opacity duration-500 ${isHovered ? 'opacity-30' : 'opacity-0'}`}
        ></div> */}

        {/* Main Card */}
        <div className={`relative h-full bg-zinc-900 border-2 rounded-3xl overflow-hidden transition-all duration-500 ${isHovered ? 'border-[#4795fe]' : 'border-zinc-800'}`}>
          
          {/* Spotlight Effect Following Mouse */}
          {isHovered && (
            <div
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                background: `radial-gradient(circle 200px at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 255, 255, 0.5), transparent)`,
              }}
            ></div>
          )}

          {/* Content Container */}
          <div className="relative p-8 h-full flex flex-col">
            
            {/* Icon Section */}
            <div className="mb-6 relative">
         
              {/* Animated Ring */}
              {/* <div className={`absolute inset-0 w-20 h-20 rounded-2xl border-2 border-[#4795fe] transition-all duration-700 ${isHovered ? 'scale-125 opacity-0' : 'scale-100 opacity-0'}`}></div> */}
            </div>

            {/* Text Content */}
            <div className="flex-1">
              <h3 
                className={`text-2xl font-bold mb-3 transition-colors duration-300 ${isHovered ? 'text-[#4795fe]' : 'text-white'}`}
                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
              >
                {service.title}
              </h3>

              <p 
                className="text-gray-400 leading-relaxed mb-6 text-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {service.description}
              </p>

              {/* Features - Always Visible but Styled Differently */}
              <div className="space-y-2.5">
                {service.features.map((feature, idx) => (
                  <div 
                    key={idx}
                    className={`flex items-center gap-3 transition-all duration-300 ${isHovered ? 'translate-x-2' : ''}`}
                    style={{
                      transitionDelay: isHovered ? `${idx * 50}ms` : '0ms'
                    }}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${isHovered ? 'bg-[#4795fe] scale-150' : 'bg-zinc-600'}`}></div>
                    <span 
                      className={`text-sm transition-colors duration-300 ${isHovered ? 'text-gray-300' : 'text-gray-500'}`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action */}
            <div className="mt-6 pt-6 border-t border-zinc-800">
              <div className={`flex items-center gap-2 text-sm font-semibold transition-all duration-300 ${isHovered ? 'text-[#4795fe] translate-x-2' : 'text-gray-500'}`}>
                <span style={{ fontFamily: "'Inter', sans-serif" }}>Learn More</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>

            {/* Diagonal Line Accent */}
            <div className={`absolute top-0 right-0 w-32 h-32 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              <div className="absolute top-0 right-0 w-full h-0.5 bg-gradient-to-l from-[#4795fe] to-transparent origin-right rotate-45"></div>
            </div>
          </div>

          {/* Bottom Border Highlight */}
          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-[#4795fe] transition-all duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <div className="h-full w-full bg-gradient-to-r from-transparent via-[#4795fe] to-transparent animate-shimmer"></div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="relative bg-black py-24 px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Radial Gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4795fe]/5 rounded-full blur-3xl"></div>
        
        {/* Animated Lines */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#4795fe] to-transparent"></div>
          <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-[#4795fe] to-transparent"></div>
          <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-[#4795fe] to-transparent"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 bg-[#4795fe]/10 border border-[#4795fe]/30 rounded-full backdrop-blur-sm">

            <span 
              className="text-[#4795fe] text-xs font-bold tracking-widest uppercase"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Our Services
            </span>
          </div>

          {/* Title */}
          <h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
            style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
          >
            <span className="text-white">Elevate Your</span>
            <br />
            <span className="relative inline-block">
              <span className="text-[#4795fe]">Digital Presence</span>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent"></div>
            </span>
          </h2>

          {/* Subtitle */}
          <p 
            className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Innovative solutions engineered to transform your vision into reality
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -100% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .animate-shimmer {
          background-size: 200% 100%;
          animation: shimmer 3s linear infinite;
        }
      `}</style>
    </section>
  );
}