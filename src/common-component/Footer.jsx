import React from 'react';

const Footer = () => {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `linear-gradient(#4795fe 1px, transparent 1px), linear-gradient(90deg, #4795fe 1px, transparent 1px)`,
               backgroundSize: '50px 50px'
             }}>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto py-20 lg:py-28">
        
        {/* Top Section - Large Brand Statement */}
        <div className="mb-24">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
            {/* Left - Brand */}
            <div className="lg:w-1/2">
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-6 -mt-8 -ml-10">
                  <div className="relative w-55 h-35">
                   <img src="/logo/footer-logo.png" alt="Logo" className="w-full h-full object-contain" />
                  </div>
               
                </div>
                
                <p 
                  className="text-2xl lg:text-3xl text-gray-300 leading-relaxed max-w-xl -mt-11"
                  style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"  }}
                >
                  Building the future of digital innovation, one solution at a time.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-gray-400 hover:text-[#4795fe] transition-colors cursor-pointer">
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-900 rounded-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span style={{ fontFamily: "'inter', sans-serif" }}>hello@yourbrand.com</span>
                </div>
                
                <div className="flex items-center gap-3 text-gray-400 hover:text-[#4795fe] transition-colors cursor-pointer">
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-900 rounded-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <span style={{ fontFamily: "'Poppins', sans-serif" }}>+1 (555) 123-4567</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <button className="group relative px-8 py-4 bg-[#4795fe] font-bold overflow-hidden transition-transform hover:scale-105">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#4795fe] to-[#2563eb]"></div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white/10"></div>
                  <span className="relative text-lg" style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}>
                    START FREE TRIAL
                  </span>
                </button>
                
                <button className="px-8 py-4 border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-all">
                  <span className="text-lg" style={{fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}>
                    LEARN MORE
                  </span>
                </button>
              </div>
            </div>

            {/* Right - Quick Links in Cards */}
            <div className="lg:w-1/2 grid grid-cols-2 gap-6">
              {[
                { title: 'PRODUCT', links: ['Features', 'Pricing', 'Enterprise', 'Updates'] },
                { title: 'COMPANY', links: ['About', 'Careers', 'Press', 'Contact'] },
                { title: 'RESOURCES', links: ['Docs', 'Blog', 'Support', 'API'] },
                { title: 'LEGAL', links: ['Privacy', 'Terms', 'Security', 'Cookies'] }
              ].map((section, idx) => (
                <div 
                  key={idx}
                  className="p-6 bg-zinc-800  transition-all group"
                >
                  <h3 
                    className="text-[#4795fe] text-sm font-black mb-4 tracking-widest"
                    style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"  }}
                  >
                    {section.title}
                  </h3>
                  <ul className="space-y-2">
                    {section.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        <a 
                          href="#" 
                          className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group/link"
                          style={{ fontFamily: "'inter', sans-serif" }}
                        >
                          <span className="w-0 group-hover/link:w-1 h-1 bg-[#4795fe] transition-all"></span>
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mb-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#4795fe]/10 to-transparent blur-3xl"></div>
          <div className="relative border-t border-b border-gray-800 py-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 
                  className="text-4xl lg:text-5xl font-black mb-3"
                  style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                >
                  STAY IN THE LOOP
                </h3>
                <p 
                  className="text-gray-400 text-lg"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Get the latest updates, insights, and exclusive offers
                </p>
              </div>
              
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 px-6 py-4 bg-gray-900 border-2 border-gray-800 focus:border-[#4795fe] outline-none transition-colors text-white"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                />
                <button className="px-8 py-4 bg-[#4795fe] font-black hover:bg-[#2563eb] transition-colors">
                  <span style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"  }}>SUBSCRIBE</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 pt-8 border-t border-gray-800">
          {/* Social Links - Minimalist Style */}
          <div className="flex gap-3">
            {[
              // Twitter
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>,
              // LinkedIn  
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>,
              // GitHub
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>,
              // Instagram
              <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>,
              // Dribbble
              <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm8.2 6.773c1.442 1.761 2.35 3.987 2.474 6.416-.377-.08-4.132-.842-7.887-.366-.081-.198-.162-.398-.254-.597-.234-.566-.487-1.132-.753-1.684 4.006-1.634 5.827-3.992 6.42-4.769zM12 2.248c2.753 0 5.263 1.051 7.155 2.769-.511.693-2.144 2.862-6.009 4.301C11.427 6.453 9.598 3.881 9.221 3.378c.912-.215 1.852-.33 2.779-.33zm-4.163.964c.372.488 2.181 3.067 3.91 6.004C7.677 10.717 3.913 10.642 3.47 10.63c.541-3.336 2.656-6.119 5.367-7.418zM2.244 12.014v-.365c.432.01 5.283.076 9.407-1.316.304.593.592 1.194.86 1.797-.12.035-.243.073-.362.111-4.264 1.378-6.532 5.155-7.094 6.091C3.415 16.542 2.244 14.422 2.244 12.014zm9.764 9.738c-2.39 0-4.585-.868-6.287-2.301.437-.915 2.219-4.213 6.943-5.852.024-.01.047-.018.071-.027.865 2.245 1.222 4.128 1.331 4.652-1.331.843-2.901 1.328-4.058 1.528zm6.095-2.043c-.074-.437-.397-2.207-1.175-4.412 3.441-.55 6.459.351 6.834.474-.486 2.908-2.243 5.383-5.659 6.938z"/>
            ].map((path, idx) => (
              <a 
                key={idx}
                href="#" 
                className="w-12 h-12 flex items-center justify-center border-2 border-gray-800 hover:border-[#4795fe] hover:bg-[#4795fe] transition-all group"
              >
                <svg className="w-5 h-5 text-gray-400 group-hover:text-black transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  {path}
                </svg>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center lg:text-left">
            <p 
              className="text-gray-500 text-sm"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              © 2024 YOURBRAND. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-6 mt-2 justify-center lg:justify-start">
              <a href="#" className="text-xs text-gray-600 hover:text-[#4795fe] transition-colors">Privacy Policy</a>
              <a href="#" className="text-xs text-gray-600 hover:text-[#4795fe] transition-colors">Terms of Service</a>
              <a href="#" className="text-xs text-gray-600 hover:text-[#4795fe] transition-colors">Cookies</a>
            </div>
          </div>

          {/* Badge */}
          <div className="flex items-center gap-2 px-4 py-2 border border-gray-800">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-400" style={{ fontFamily: "'Poppins', sans-serif" }}>
              All systems operational
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poppins:wght@300;400;500;600;700&display=swap');
      `}</style>
    </footer>
  );
};

export default Footer;