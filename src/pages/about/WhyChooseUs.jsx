import React, { useState } from 'react';

const WhyChooseUs = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const features = [
    {
      id: 1,
      icon: "💻",
      title: "WEB DEVELOPMENT",
      description:
        "We build fast, responsive, and scalable websites using modern technologies. Our focus is clean UI, smooth UX, and performance-driven development.",
    },
    {
      id: 2,
      icon: "🔍",
      title: "SEO OPTIMIZATION",
      description:
        "Rank higher on search engines with our proven SEO strategies. From on-page SEO to technical optimization, we help your business get noticed.",
    },
    {
      id: 3,
      icon: "📈",
      title: "DIGITAL MARKETING",
      description:
        "Grow your brand online with data-driven digital marketing. We create campaigns that boost engagement, traffic, and conversions.",
    },
    {
      id: 4,
      icon: "🎯",
      title: "GOOGLE ADS",
      description:
        "Maximize ROI with targeted Google Ads campaigns. We manage keywords, creatives, and budgets to bring you quality leads.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-stone-100 p-8 md:p-16 lg:p-24"
  >
<style jsx>{`
 @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap');
`}</style>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Hero Image */}
          <div className="relative group">
            {/* <div className="absolute -inset-1 bg-gradient-to-r from-[#529fff] via-[#253548] to-[#529fff] rounded-lg blur-xl opacity-20 group-hover:opacity-30 transition duration-700"></div> */}
            <div className="relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10"></div>
              <img
                src="https://i.pinimg.com/1200x/5a/ae/3d/5aae3d8f6fa290abed6d7699c8634ccc.jpg"
                alt="Digital Agency Team"
                className="w-full h-[600px] object-contain transform group-hover:scale-105 transition duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                <p className="text-stone-400 text-xs tracking-[0.3em] mb-3  "
                >
                  DIGITAL SOLUTIONS
                </p>
                <h2 className="text-2xl md:text-3xl lg:text-4xl leading-tight mb-2 "
                 style={{ fontFamily: "'Orbitron', 'Exo 2', sans-serif" }}>
                  WE BUILD & SCALE YOUR
                  <span className="font-normal text-[#529fff]"> ONLINE PRESENCE.</span>
                </h2>
                <p className="text-stone-300 text-miduim leading-relaxed max-w-md font-light">
                  From powerful websites to result-driven marketing strategies,
                  we help businesses grow, convert, and succeed in the digital world.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Feature Cards */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.id}
                  className="relative group cursor-pointer"
                  onMouseEnter={() => setHoveredCard(feature.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: 'fadeInUp 0.6s ease-out forwards',
                    opacity: 0,
                  }}
                >
                  <div
                    className={`
                    relative overflow-hidden
                    bg-gradient-to-br from-zinc-800 to-zinc-800
                 
                    p-6 h-full
                    transition-all duration-500 ease-out
                    ${
                      hoveredCard === feature.id
                        ? 'border-[#529fff]/50 -translate-y-1'
                        : 'hover:border-zinc-600/70'
                    }
                  `}
                  >
                    {/* Background Effect */}
                    <div
                      className={`
                      absolute inset-0 bg-gradient-to-br from-[#529fff]/5 to-transparent
                      transition-opacity duration-500
                      ${hoveredCard === feature.id ? 'opacity-100' : 'opacity-0'}
                    `}
                    ></div>

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Icon */}
                    

                      {/* Title */}
                      <h3 className="text-xs tracking-[0.2em] font-medium mb-3 text-[#529fff] font-serif"
                      style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}>
                        {feature.title}
                      </h3>

                      {/* Description */}
                      <p className="text-stone-300 text-sm leading-relaxed font-light mb-4">
                        {feature.description}
                      </p>

                      {/* View More Link */}
                      <button className="group/btn flex items-center gap-2 text-xs tracking-wider text-stone-400 hover:text-[#529fff] transition-colors duration-300">
                        <span>VIEW MORE</span>
                        <span className="transform transition-transform duration-300 group-hover/btn:translate-x-1">
                          →
                        </span>
                      </button>
                    </div>

                    {/* Corner Accent */}
                    <div
                      className={`
                      absolute top-0 right-0 w-20 h-20 
                      bg-gradient-to-bl from-[#529fff]/10 to-transparent
                      transition-opacity duration-500
                      ${hoveredCard === feature.id ? 'opacity-100' : 'opacity-0'}
                    `}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 pt-8 ">
              <button className="w-full group/cta relative overflow-hidden bg-slate-800/50 hover:bg-slate-800 border border-slate-700 px-8 py-4 text-sm tracking-[0.2em] font-medium text-white transition-all duration-300 hover:border-slate-500">
                <span className="relative z-10">VIEW ALL SERVICES</span>
                {/* <div className="absolute inset-0 opacity-0 group-hover/cta:opacity-100 transition-opacity duration-300"></div> */}
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default WhyChooseUs;
