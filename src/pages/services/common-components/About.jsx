import React, { useState, useEffect } from 'react';

export const AboutSection = ({ sections, interval = 5000 }) => {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [direction, setDirection] = useState('next');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Auto-rotate with direction tracking
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection('next');
      setActiveSection((prev) => (prev + 1) % sections.length);
    }, interval);
    return () => clearInterval(timer);
  }, [sections.length, interval]);

  const handleSectionChange = (index) => {
    setDirection(index > activeSection ? 'next' : 'prev');
    setActiveSection(index);
  };

  const currentSection = sections[activeSection];
  const IconComponent = currentSection.icon;

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
      
        
        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        
        {/* Top Badge */}
        <div className={`flex justify-center mb-8 sm:mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
        }`}>
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-zinc-900/80 backdrop-blur-2xl border border-[#4795fe]/30 rounded-full shadow-lg shadow-[#4795fe]/10">
   
            <span className="text-sm font-bold tracking-wider" style={{ fontFamily: "'Inter', sans-serif" }}>
              ABOUT US
            </span>
          </div>
        </div>

        {/* Main Container */}
        <div className="max-w-7xl mx-auto">
          
        

          {/* Content Section */}
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}>
            
            {/* LEFT: Image with Overlay */}
            <div className="relative order-2 lg:order-1">
              <div className="sticky top-8">
                <div className="relative aspect-[4/4] rounded-3xl overflow-hidden group">
                  {/* Image */}
                  <div className="absolute inset-0">
                    {sections.map((section, index) => (
                      <img
                        key={index}
                        src={section.image}
                        alt={section.imageAlt}
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                          activeSection === index
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 scale-110'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                  
                  {/* Blue Glow Overlay */}
                  {/* <div className="absolute inset-0 bg-gradient-to-br from-[#4795fe]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div> */}


                  {/* Bottom Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="mb-4">
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#4795fe]/20 backdrop-blur-md border border-[#4795fe]/40 rounded-full mb-3">
                        <span className="text-xs font-bold text-[#4795fe]" style={{ fontFamily: "'Inter', sans-serif" }}>
                          0{activeSection + 1}
                        </span>
                      </div>
                      <h3 
                        className="text-3xl font-black text-white mb-2"
                        style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                      >
                        {currentSection.title}
                      </h3>
                    </div>

                    {/* Progress Bar */}
                    <div className="relative h-1 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#4795fe] to-white rounded-full transition-all duration-300"
                        style={{ width: `${((activeSection + 1) / sections.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Content Cards */}
            <div className="order-1 lg:order-2 space-y-6">
              {/* Main Content Card */}
              <div className="relative min-h-[500px]">
                {sections.map((section, index) => {
                  const SectionIcon = section.icon;
                  return (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-all duration-700 ${
                        activeSection === index
                          ? 'opacity-100 translate-x-0 z-10'
                          : direction === 'next'
                          ? 'opacity-0 translate-x-12 z-0'
                          : 'opacity-0 -translate-x-12 z-0'
                      }`}
                    >
                      <div className="bg-zinc-800  rounded-3xl p-8 sm:p-10 shadow-black shadow-2xl h-full relative overflow-hidden group transition-all duration-500">
                        
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#4795fe]/ to-transparent rounded-bl-full"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-tr from-[#4795fe]/5 to-transparent rounded-tr-full"></div>

                        <div className="relative z-10">
                          {/* Icon */}
                          <div className="mb-6">
                            {/* <div className="inline-flex p-4 bg-gradient-to-br from-[#4795fe]/20 to-[#4795fe]/5 border border-[#4795fe]/30 rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300"> */}
                              {/* <SectionIcon className="w-8 h-8 text-[#4795fe]" /> */}
                            {/* </div> */}
                          </div>

                          {/* Title */}
                          <h2 
                            className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight"
                            style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                          >
                            {section.title}
                          </h2>

                          {/* Description */}
                          <p 
                            className="text-gray-300 text-lg leading-relaxed mb-8"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {section.description}
                          </p>

                          {/* Divider */}
                          <div className="h-px bg-gradient-to-r from-[#4795fe]/50 via-[#4795fe]/20 to-transparent mb-8"></div>

                          {/* Stats Grid */}
                          <div className="grid grid-cols-3 gap-6">
                            <div>
                              <div 
                                className="text-3xl font-black text-[#4795fe] mb-1"
                                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                              >
                                500+
                              </div>
                              <div 
                                className="text-xs text-gray-400 uppercase tracking-wider"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                Projects
                              </div>
                            </div>
                            <div>
                              <div 
                                className="text-3xl font-black text-[#4795fe] mb-1"
                                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                              >
                                50+
                              </div>
                              <div 
                                className="text-xs text-gray-400 uppercase tracking-wider"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                Countries
                              </div>
                            </div>
                            <div>
                              <div 
                                className="text-3xl font-black text-[#4795fe] mb-1"
                                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                              >
                                24/7
                              </div>
                              <div 
                                className="text-xs text-gray-400 uppercase tracking-wider"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                Support
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Navigation Dots */}
              <div className="flex items-center justify-between bg-zinc-800 backdrop-blur-xl border border-zinc-900 rounded-3xl p-4 shadow-3xl shadow-black">
                <div className="flex gap-2">
                  {sections.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handleSectionChange(index)}
                      className={`transition-all duration-500 rounded-full ${
                        activeSection === index
                          ? 'w-12 h-3 bg-[#ffffff] '
                          : 'w-3 h-3 bg-zinc-700 hover:bg-zinc-600 hover:w-6'
                      }`}
                      aria-label={`Go to section ${index + 1}`}
                    />
                  ))}
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleSectionChange((activeSection - 1 + sections.length) % sections.length)}
                    className="p-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700  rounded-xl transition-all duration-300"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleSectionChange((activeSection + 1) % sections.length)}
                    className="p-2 bg-[#4795fe] hover:bg-[#3d82e5] border border-[#4795fe] rounded-lg transition-all duration-300 "
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-20 transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <button className="group relative px-8 py-4 bg-gradient-to-r from-[#4795fe] to-[#3d82e5] rounded-full font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105"
            style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
          >
            <span className="relative z-10">Let's Build the Future Together</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </button>
        </div>

      </div>
    </div>
  );
};
































