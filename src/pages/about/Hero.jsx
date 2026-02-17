import React from 'react';

const TechWelcomePage = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      
 
      <div className="relative z-10">
        
        {/* Navigation */}
  

        {/* Main Content */}
        <div className="container mx-auto max-w-7xl px-6 lg:px-12 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[85vh]">
            
            {/* Left Side - Text Content */}
            <div className="space-y-8">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#4795fe]/10 border border-[#4795fe]/30 rounded-full">
                <div className="w-2 h-2 bg-[#4795fe] rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-[#4795fe]">INNOVATION & TECHNOLOGY</span>
              </div>

              {/* Main Heading */}
              <div className="relative"
                  style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}>
                <h1 className="text-6xl lg:text-7xl xl:text-6xl font-black leading-[1.1] mb-6">
                  <span className="block text-white" >We Build Digital</span>
                  <span className="block text-[#4795fe]">Products</span>
                
                </h1>
                <div className="w-24 h-1.5 bg-[#4795fe] rounded-full"></div>
              </div>

              {/* Description */}
              <p className="text-xl text-gray-400 leading-relaxed max-w-lg" style={{
                fontFamily:"'inter',sans-serif"
              }}>
                Transforming ideas into powerful digital solutions. We create scalable applications, 
                stunning websites, and cutting-edge software that drives business growth.
              </p>

              {/* Features List */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#4795fe]/20 rounded flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#4795fe]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-300">Custom Web & Mobile Development</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#4795fe]/20 rounded flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#4795fe]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-300">Cloud Architecture & DevOps</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#4795fe]/20 rounded flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#4795fe]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-300">AI & Machine Learning Solutions</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <button className="group px-8 py-4 bg-[#4795fe] rounded-lg font-bold text-lg hover:bg-[#5fa5ff] transition-all hover:shadow-xl hover:shadow-[#4795fe]/40 flex items-center justify-center gap-2"
                style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}>
                  Start Your Project
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button className="px-8 py-4 border-2 border-white/20 rounded-lg font-bold text-lg hover:border-[#4795fe] hover:bg-[#4795fe]/10 transition-all"
                style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}>
                  View Portfolio
                </button>
              </div>

        
            </div>

            {/* Right Side - Image/Visual */}
            <div className="relative lg:h-[600px] flex items-center justify-center">
              
              {/* Main Image Container */}
              <div className="relative w-full h-full">
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-[#4795fe]/20 blur-[100px] rounded-full scale-75"></div>

                {/* Main Visual */}
                <div className="relative h-full rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#1a1a1a] to-black shadow-2xl">
                  
                  {/* Background Image */}
                  <img 
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80" 
                    alt="Technology Background"
                    className="w-full h-full object-cover opacity-40"
                  />

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#4795fe]/10 to-transparent"></div>

             




                </div>

              </div>

            </div>

          </div>
        </div>

      </div>

      <style jsx>{`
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
      `}</style>
    </div>
  );
};

export default TechWelcomePage;