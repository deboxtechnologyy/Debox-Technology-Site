import React, { useState } from 'react';

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO",
      company: "TechStart Inc.",
      content: "This product has completely transformed how we operate. The team's dedication to excellence is evident in every detail. We've experienced unprecedented growth.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Product Director",
      company: "InnovateCo",
      content: "Outstanding service and support. They went above and beyond to ensure our success. The attention to detail is remarkable and the results speak for themselves.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Founder",
      company: "StartupLabs",
      content: "The results speak for themselves. We've seen incredible growth since partnering with this amazing team. Absolutely phenomenal experience from start to finish.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop",
    },
    {
      id: 4,
      name: "David Park",
      role: "CTO",
      company: "FutureTech",
      content: "Innovative solutions that actually work. Their expertise and professionalism have been invaluable to our success story. Highly recommended to anyone.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop",
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-black text-white min-h-screen flex items-center px-6 py-16 relative">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Main Content Grid */}
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          {/* Left Section - Title & Navigation */}
          <div className="md:col-span-4">
            <div className="mb-12">
              <div 
                className="text-sm font-semibold mb-4 tracking-widest"
                style={{ 
                  fontFamily: 'Inter, sans-serif',
                  color: '#4795fe'
                }}
              >
                WHAT THEY SAY
              </div>
              <h2 
                className="text-5xl md:text-6xl font-bold leading-tight"
                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
              >
                CLIENT
                <br />
                <span style={{ color: '#4795fe' }}>STORIES</span>
              </h2>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full border border-zinc-700  flex items-center justify-center hover:border-[#4795fe] transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center hover:border-[#4795fe] transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Progress Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    index === activeIndex ? 'w-12 bg-[#4795fe]' : 'w-8 bg-zinc-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Section - Testimonial Content */}
          <div className="md:col-span-8">
            <div className="relative">
              {/* Quote Mark */}
       

              {/* Content */}
              <div className="relative z-10 bg-zinc-800 rounded-2xl p-8 md:p-12 border border-zinc-800/50">
                <p 
                  className="text-2xl md:text-3xl leading-relaxed mb-10 text-gray-200"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {testimonials[activeIndex].content}
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-5 pt-8 border-t border-zinc-800">
                  <img
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-[#4795fe]/50"
                  />
                  <div>
                    <h4 
                      className="text-xl font-semibold mb-1"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {testimonials[activeIndex].name}
                    </h4>
                    <p 
                      className="text-sm"
                      style={{ 
                        fontFamily: 'Inter, sans-serif',
                        color: '#4795fe'
                      }}
                    >
                      {testimonials[activeIndex].role}
                    </p>
                    <p 
                      className="text-sm text-gray-500"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {testimonials[activeIndex].company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decorative Element */}
              <div 
                className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full blur-3xl opacity-20 -z-10"
                style={{ backgroundColor: '#4795fe' }}
              ></div>
            </div>
          </div>
        </div>

 
      </div>
    </div>
  );
}