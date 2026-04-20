import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const TechWelcomePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 xl:px-12">

        {/* Main Content */}
        <div className="mx-auto max-w-7xl py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center min-h-[90vh] lg:min-h-[85vh]">

            {/* Left Side - Text Content */}
            <div className="space-y-5 sm:space-y-6 lg:space-y-8 order-2 lg:order-1">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-[#4795fe]/10 border border-[#4795fe]/30 rounded-full">
                <div className="w-2 h-2 bg-[#4795fe] rounded-full animate-pulse flex-shrink-0"></div>
                <span className="text-[10px] sm:text-xs lg:text-sm font-semibold text-[#4795fe] whitespace-nowrap tracking-wider">
                  INNOVATION & TECHNOLOGY
                </span>
              </div>

              {/* Main Heading */}
              <div
                className="relative"
                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
              >
                <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-black leading-[1.1] mb-3 sm:mb-5">
                  <span className="block text-white">We Build Digital</span>
                  <span className="block text-[#4795fe]">Products</span>
                </h1>
                <div className="w-16 sm:w-20 lg:w-24 h-1 sm:h-1.5 bg-[#4795fe] rounded-full"></div>
              </div>

              {/* Description */}
              <p
                className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-400 leading-relaxed max-w-xs sm:max-w-md lg:max-w-lg"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Transforming ideas into powerful digital solutions. We create scalable applications,
                stunning websites, and cutting-edge software that drives business growth.
              </p>

              {/* Features List */}
              <div className="space-y-2.5 sm:space-y-3 lg:space-y-4 pt-1 sm:pt-2 lg:pt-4">
                {[
                  'Custom Web & Mobile Development',
                  'Website Maintenance and Graphic Solution',
                  'Google Listing & Ads Solutions',
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#4795fe]/20 rounded flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#4795fe]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-xs sm:text-sm lg:text-base text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col min-[400px]:flex-row gap-3 sm:gap-4 pt-3 sm:pt-5 lg:pt-6">
                <Link to="/contact" className="w-full min-[400px]:w-auto">
                  <button
                    className="group w-full min-[400px]:w-auto px-5 sm:px-7 lg:px-8 py-3 sm:py-3.5 lg:py-4 bg-[#4795fe] rounded-lg font-bold text-sm sm:text-base lg:text-lg hover:bg-[#5fa5ff] transition-all hover:shadow-xl hover:shadow-[#4795fe]/40 flex items-center justify-center gap-2 whitespace-nowrap"
                    style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                  >
                    Start Your Project
                    <svg
                      className="w-4 h-4 sm:w-4.5 sm:h-4.5 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </Link>

                {/* <Link to="/portfolio" className="w-full min-[400px]:w-auto">
                  <button
                    className="w-full min-[400px]:w-auto px-5 sm:px-7 lg:px-8 py-3 sm:py-3.5 lg:py-4 border-2 border-white/20 rounded-lg font-bold text-sm sm:text-base lg:text-lg hover:border-[#4795fe] hover:bg-[#4795fe]/10 transition-all whitespace-nowrap"
                    style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                  >
                    View Portfolio
                  </button>
                </Link> */}
              </div>
            </div>

            {/* Right Side - Image/Visual */}
            <div className="relative order-1 lg:order-2 flex items-center justify-center">
              <div
                className="relative w-full"
                style={{
                  height: 'clamp(220px, 45vw, 600px)',
                }}
              >
                {/* Main Visual */}
                <div className="relative h-full overflow-hidden rounded-xl lg:rounded-none">
                  <img
                    src="/about/about.png"
                    alt="Technology Background"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 6s ease-in-out infinite;
        }

        /* Ensure image section stays proportional on all screens */
        @media (max-width: 350px) {
          h1 {
            font-size: 1.75rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default TechWelcomePage;