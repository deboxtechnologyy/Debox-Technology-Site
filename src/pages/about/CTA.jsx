import React from 'react';

const CTA = () => {
  return (
    <section className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden">
      {/* --- Background Effects --- */}
      
      {/* Radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#4795ff]/10 via-transparent to-transparent"></div>
      
      {/* Animated grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4795ff08_1px,transparent_1px),linear-gradient(to_bottom,#4795ff08_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      
      {/* Floating gradient orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#4795ff]/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#529fff]/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* --- Main Content --- */}
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        
        {/* Centered Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#4795ff]/10 to-[#529fff]/10 border border-[#4795ff]/20 text-sm font-medium text-[#4795ff] mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4795ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4795ff]"></span>
            </span>
            Let's Build Something Amazing
          </div>

          <h2 className="text-4xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
            Turn Your Vision Into
            <br />
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4795ff] via-[#529fff] to-[#4795ff] font-serif">
                Digital Reality
              </span>
            <div 
                className="h-px w-92 mt-5 text-center ml-25 justify-center" 
                style={{
                  background: 'linear-gradient(to right, transparent, #529FFF, transparent)'
                }}
              ></div>
            </span>
          </h2>

          <p className="text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl mx-auto">
            Partner with us to create exceptional digital experiences. We combine cutting-edge technology with creative excellence to deliver results that matter.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-[#4795ff] to-[#529fff] text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(71,149,255,0.6)]">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative z-10 flex items-center justify-center gap-2">
                Start Your Project
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </span>
            </button>
            
            <button className="group px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-[#4795ff]/50 text-white font-semibold rounded-full transition-all duration-300">
              <span className="flex items-center justify-center gap-2">
                Schedule a Call
                <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                </svg>
              </span>
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {[1,2,3,4,5].map((i) => (
                  <div 
                    key={i} 
                    className="w-10 h-10 rounded-full border-2 border-[#050505] flex items-center justify-center text-xs font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, rgba(71, 149, 254, ${0.4 + i * 0.1}), rgba(82, 159, 255, ${0.3 + i * 0.1}))`
                    }}
                  >
                    {i === 3 && '😊'}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className="text-white font-semibold">500+ Happy Clients</p>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map((star) => (
                    <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
              </div>
            </div>
            <div className="h-8 w-px bg-white/10 hidden sm:block"></div>
            <div className="text-center sm:text-left">
              <p className="text-white font-semibold">100% Success Rate</p>
              <p className="text-xs">On-time delivery guaranteed</p>
            </div>
          </div>
        </div>

        {/* --- Feature Cards Grid --- */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          
          {/* Card 1 */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#4795ff]/50 transition-all duration-300 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4795ff]/0 to-[#4795ff]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4795ff]/20 to-[#529fff]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-[#4795ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Lightning Fast</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Blazing fast performance with optimized code and modern architecture.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#4795ff]/50 transition-all duration-300 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4795ff]/0 to-[#4795ff]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4795ff]/20 to-[#529fff]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-[#529fff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Bank-Level Security</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Enterprise-grade security to protect your data and users.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-[#4795ff]/50 transition-all duration-300 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4795ff]/0 to-[#4795ff]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4795ff]/20 to-[#529fff]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-[#4795ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-400 leading-relaxed">Round-the-clock support to keep your business running smoothly.</p>
            </div>
          </div>

        </div>


      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </section>
  );
};

export default CTA;