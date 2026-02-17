import React from 'react';

const StorySection = () => {
  return (
    <section className="py-24 bg-[#050507] relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4795ff]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* --- LEFT SIDE: TEXT CONTENT --- */}
            <div className="space-y-8">
              <h2 className="text-6xl md:text-7xl font-bold leading-tight text-white font-serif">
                Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4795ff] to-[#529fff] font-serif">Journey</span>
              </h2>
              
              <p className="text-gray-400 text-lg leading-relaxed">
                Founded with a vision to revolutionize the digital landscape, Debox Technology has grown from a small startup to a leading technology solutions provider. Our journey has been driven by passion, innovation, and an unwavering commitment to excellence.
              </p>
              
              <p className="text-gray-400 text-lg leading-relaxed">
                Today, we serve clients across the globe, delivering cutting-edge web development, SEO optimization, and comprehensive IT solutions that drive real business results.
              </p>

              {/* Button (Optional) */}
              <div>
                <button className="px-8 py-3 bg-gradient-to-r from-[#4795ff] to-[#529fff]  text-white font-semibold shadow-lg shadow-[#4795ff]/20 hover:shadow-[#4795ff]/40 transition-all duration-300 transform hover:-translate-y-1">
                  Learn More About Us
                </button>
              </div>
            </div>

            {/* --- RIGHT SIDE: IMAGE + FLOATING STATS --- */}
            <div className="relative group">
              
              {/* Main Image Container with Gradient Border */}
              <div className="relative  p-1 bg-gradient-to-br from-[#4795ff]/30 to-transparent">
                <img 
                  src="https://i.pinimg.com/1200x/7e/49/5d/7e495d9eb118799338c5622ad84410b0.jpg" 
                  alt="Debox Team Meeting" 
                  className=" w-full h-[550px] object-cover shadow-2xl relative z-10"
                />
                
                {/* Overlay Gradient on Image for better contrast if needed */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#050507]/50 to-transparent z-20 pointer-events-none"></div>
              </div>

              {/* Floating Stats Card (Glassmorphism) */}
              <div className="absolute -bottom-8 -left-4 md:-left-8 z-30 w-[80%] md:w-[70%]">
                <div className="bg-gray-900/80 backdrop-blur-md border border-white/10  p-1 shadow-2xl">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="text-center p-1">
                      <div className="text-2xl font-bold text-[#4795ff] mb-1">2015</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Founded</div>
                    </div>
                    <div className="text-center p-1 border-l border-white/10">
                      <div className="text-2xl font-bold text-[#529fff] mb-1">50+</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Experts</div>
                    </div>
                    <div className="text-center p-1">
                      <div className="text-2xl font-bold text-[#4795ff] mb-1">30+</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Countries</div>
                    </div>
                    <div className="text-center p-1 border-l border-white/10">
                      <div className="text-2xl font-bold text-[#529fff] mb-1">98%</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wider">Success</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;