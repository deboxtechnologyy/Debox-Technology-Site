import React from "react";
import { Zap, Shield, Code, Gauge, Users, Check } from "lucide-react";
import { Link } from "react-router-dom";
const iconMap = {
  Zap,
  Shield,
  Code,
  Gauge,
  Users,
  Check
};

const KeypointsCard = ({ 
  keypoints, 
  title = "Features",
  subtitle = "",
  primaryButtonText = "Get Started",
  secondaryButtonText = "View Documentation",
  onPrimaryClick,
  onSecondaryClick
}) => {
  return (
    <div className="max-w-7xl mx-auto w-full bg-black  px-4 sm:px-6 lg:px-8 rounded-3xl">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        
        {/* Left Side - Header */}
        <div className="lg:col-span-4 lg:top-10 lg:self-start">
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 text-white"
            style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
          >
            {title}
          </h1>
          <p 
            className="text-gray-400 text-lg mb-8 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {subtitle}
          </p>

          {/* Buttons on left side */}
          <div className="space-y-4 hidden lg:block">
            <div>
            <Link to="/contact">
            <button 
              onClick={onPrimaryClick}
              className="w-full px-6 py-4 bg-[#4795fe] hover:bg-[#5ba5ff] rounded-xl font-bold text-base text-white transition-all duration-300"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              {primaryButtonText}
            </button>
            </Link>
            </div>
            <Link to="/about">
            <button 
              onClick={onSecondaryClick}
              className="w-full px-6 py-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-bold text-base text-white transition-all duration-300"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              {secondaryButtonText}
            </button>
            </Link>
          </div>
        </div>

        {/* Right Side - Features List */}
        <div className="lg:col-span-8">
          <div className="space-y-6">
            {keypoints.map((point, index) => {
              const Icon = iconMap[point.icon];
              
              return (
                <div
                  key={index}
                  className="group relative"
                >
                  {/* Connecting line */}
                  {index !== keypoints.length - 1 && (
                    <div className="absolute left-7 top-16 bottom-0 w-px bg-zinc-800 group-hover:bg-[#4795fe]/30 transition-colors duration-300"></div>
                  )}
                  
                  <div className="relative flex gap-6 bg-zinc-800/30 hover:bg-zinc-800/60 border-l-4 border-transparent hover:border-[#4795fe] rounded-r-2xl p-6 transition-all duration-300">
                    
                    {/* Icon */}
                    <div className="flex-shrink-0 relative z-10">
                      <div className="w-14 h-14 rounded-xl bg-black border-2 border-zinc-700 group-hover:border-[#4795fe] flex items-center justify-center transition-all duration-300">
                        <Icon className="w-7 h-7 text-white group-hover:text-[#4795fe] transition-colors duration-300" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1">
                      <h3 
                        className="text-2xl sm:text-3xl font-bold mb-2 text-white"
                        style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                      >
                        {point.title}
                      </h3>
                      <p 
                        className="text-gray-400 text-base sm:text-lg leading-relaxed"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {point.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10 lg:hidden">
            <div>
            <Link to="/contact">
            <button 
              onClick={onPrimaryClick}
              className="px-6 py-4 bg-[#4795fe] hover:bg-[#5ba5ff] rounded-xl font-bold text-base text-white transition-all duration-300"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              {primaryButtonText}
            </button>
            </Link>
            </div>
            
              <Link to="/about">
            <button 
              onClick={onSecondaryClick}
              className="px-6 py-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-bold text-base text-white transition-all duration-300"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              {secondaryButtonText}
            </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeypointsCard;