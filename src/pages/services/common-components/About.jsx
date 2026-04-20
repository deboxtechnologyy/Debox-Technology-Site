import React, { useState, useEffect } from 'react';

export const AboutSection = ({ sections, interval = 5000 }) => {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [direction, setDirection] = useState('next');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">

      {/* Subtle Grid Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Badge */}
        <div className={`flex justify-center mb-6 sm:mb-8 lg:mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
        }`}>
          <div className="inline-flex items-center gap-3 px-5 py-2.5 sm:px-6 sm:py-3 bg-zinc-900/80 backdrop-blur-2xl border border-[#4795fe]/30 rounded-full shadow-lg shadow-[#4795fe]/10">
            <span className="text-xs sm:text-sm font-bold tracking-wider" style={{ fontFamily: "'Inter', sans-serif" }}>
              ABOUT US
            </span>
          </div>
        </div>

        {/* Main Grid */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start transition-all duration-1000 delay-400 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>

          {/* LEFT: Image */}
          <div className="relative order-2 lg:order-1">
            <div className="lg:sticky lg:top-8">
              <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-[4/4] rounded-2xl sm:rounded-3xl overflow-hidden group">

                {/* Images */}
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

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8">
                  <div className="mb-3 sm:mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-4 sm:py-1.5 bg-[#4795fe]/20 backdrop-blur-md border border-[#4795fe]/40 rounded-full mb-2 sm:mb-3">
                      <span className="text-xs font-bold text-[#4795fe]" style={{ fontFamily: "'Inter', sans-serif" }}>
                        0{activeSection + 1}
                      </span>
                    </div>
                    <h3
                      className="text-xl sm:text-2xl lg:text-3xl font-black text-white mb-2"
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
          <div className="order-1 lg:order-2 space-y-4 sm:space-y-6">

            {/* Animated Content Card */}
            <div className="relative min-h-[380px] sm:min-h-[420px] lg:min-h-[500px]">
              {sections.map((section, index) => {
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
                    <div className="bg-zinc-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 shadow-black shadow-2xl h-full relative overflow-hidden group transition-all duration-500">

                      {/* Decorative */}
                      <div className="absolute top-0 right-0 w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-bl from-[#4795fe]/5 to-transparent rounded-bl-full"></div>
                      <div className="absolute -bottom-10 -left-10 w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-tr from-[#4795fe]/5 to-transparent rounded-tr-full"></div>

                      <div className="relative z-10">
                        {/* Title */}
                        <h2
                          className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 sm:mb-6 leading-tight"
                          style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                        >
                          {section.title}
                        </h2>

                        {/* Description */}
                        <p
                          className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8"
                          style={{ fontFamily: "'Inter', sans-serif" }}
                        >
                          {section.description}
                        </p>

                        {/* Divider */}
                        <div className="h-px bg-gradient-to-r from-[#4795fe]/50 via-[#4795fe]/20 to-transparent mb-6 sm:mb-8"></div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-3 gap-3 sm:gap-6">
                          {[
                            { value: '300+', label: 'Projects' },
                            { value: '25+', label: 'States' },
                            { value: '24/7', label: 'Support' },
                          ].map((stat, i) => (
                            <div key={i}>
                              <div
                                className="text-2xl sm:text-3xl font-black text-[#4795fe] mb-1"
                                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                              >
                                {stat.value}
                              </div>
                              <div
                                className="text-xs text-gray-400 uppercase tracking-wider"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                              >
                                {stat.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Bar */}
            <div className="flex items-center justify-between bg-zinc-800 border border-zinc-900 rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-2xl shadow-black">
              <div className="flex gap-1.5 sm:gap-2 flex-wrap">
                {sections.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleSectionChange(index)}
                    className={`transition-all duration-500 rounded-full ${
                      activeSection === index
                        ? 'w-8 sm:w-12 h-2.5 sm:h-3 bg-white'
                        : 'w-2.5 sm:w-3 h-2.5 sm:h-3 bg-zinc-700 hover:bg-zinc-600 hover:w-5 sm:hover:w-6'
                    }`}
                    aria-label={`Go to section ${index + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                <button
                  onClick={() => handleSectionChange((activeSection - 1 + sections.length) % sections.length)}
                  className="p-1.5 sm:p-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg sm:rounded-xl transition-all duration-300"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => handleSectionChange((activeSection + 1) % sections.length)}
                  className="p-1.5 sm:p-2 bg-[#4795fe] hover:bg-[#3d82e5] border border-[#4795fe] rounded-lg transition-all duration-300"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;