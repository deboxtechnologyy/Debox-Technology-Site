import React, { useState, useEffect, useRef } from 'react';

// --- 1. Custom Hook for Counting Numbers ---
const useCountUp = (end, duration = 2000, delay = 0) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Smooth ease-out quart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) window.requestAnimationFrame(step);
      else setCount(end);
    };

    const timeoutId = setTimeout(() => window.requestAnimationFrame(step), delay);
    return () => clearTimeout(timeoutId);
  }, [isVisible, end, duration, delay]);

  return { count, ref };
};

// --- 2. Mock Data ---
const stats = [
  { number: 150, label: "Projects Completed", suffix: "+", icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" },
  { number: 98, label: "Client Satisfaction", suffix: "%", icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { number: 12, label: "Years Experience", suffix: "", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { number: 24, label: "Active Team Members", suffix: "/7", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
];

// --- 3. Main Component ---
const StatsSection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-black">
      
      {/* --- Background Atmosphere --- */}
      
      {/* 1. Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none"></div>

      {/* 2. Ambient Glow (Using #529fff) */}
      {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#529fff]/10 rounded-full blur-[100px] pointer-events-none"></div> */}

      {/* --- UPDATED CONTAINER: Added max-w-7xl explicitly --- */}
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* --- Section Header --- */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight" style={{ fontFamily: "'Orbitron', 'Exo 2', sans-serif" }}>
            Driven by <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#529fff] to-white">Excellence</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg" style={
            {
              fontFamily:"'inter',sans-serif"
            }
          }>
            We focus on quality and precision. Here is the impact we've made so far.
          </p>
        </div>

        {/* --- Stats Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Sub-Component: The Premium Card ---
const StatCard = ({ stat, index }) => {
  const { count, ref } = useCountUp(stat.number, 2000, index * 200);

  return (
    // The outer wrapper handles the gradient border effect using #529fff
    <div 
      ref={ref}
      className="group relative p-[1px]  bg-gradient-to-b from-[#529fff]/30 to-transparent opacity-80 hover:opacity-100 transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(82,159,255,0.3)]"
    >
      {/* The inner card is the glass panel */}
      <div className="relative h-full bg-zinc-800 backdrop-blur-xl  p-8 border border-white/5 transition-all duration-300 group-hover:bg-[#0f0f12]">
        
        <div className="flex flex-col items-center text-center">
          
          {/* Icon Container with Glow */}
          <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
            {/* Glow effect behind icon */}
            {/* <div className="absolute inset-0 bg-[#529fff]/20 rounded-full blur-lg group-hover:bg-[#529fff]/30 transition-colors duration-500"></div> */}
            
            {/* Rotating border for icon */}
            <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
            
            {/* The Icon itself */}
            <div className="w-12 h-12 rounded-full bg-[#0a0a0c] border border-white/10 flex items-center justify-center text-gray-300 group-hover:text-[#529fff] group-hover:border-[#529fff]/50 group-hover:scale-110 transition-all duration-300 z-10 shadow-lg">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d={stat.icon} />
              </svg>
            </div>
          </div>

          {/* Animated Number */}
          <div className="mb-2 relative">
            <h3 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#529fff] to-white group-hover:from-white group-hover:to-[#529fff] transition-all duration-500 tracking-tight">
              {count}
              <span className="text-2xl md:text-3xl align-top text-white">{stat.suffix}</span>
            </h3>
          </div>

          {/* Label with underline decoration */}
          <div className="relative">
            <p className="text-gray-400 font-medium group-hover:text-white transition-colors duration-300 uppercase tracking-wider text-xs">
              {stat.label}
            </p>
            {/* Decorative underline that grows on hover using #529fff */}
            <div className="h-[2px] w-0 group-hover:w-8 mx-auto mt-2 bg-[#529fff] rounded-full transition-all duration-500 shadow-[0_0_10px_#529fff]"></div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default StatsSection;