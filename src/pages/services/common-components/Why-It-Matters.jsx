import React from 'react';
import { TrendingUp, Shield, Zap, ArrowRight, Check } from 'lucide-react';

const FeatureCard = ({ card, index }) => {
  const Icon = card.icon;
  
  return (
    <div
      className="group relative shadow-2xl shadow-black/50 overflow-hidden rounded-3xl p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(71,149,254,0.3)] bg-zinc-800"
    >
      {/* Gradient Border */}
      <div 
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(145deg, #4795fe 0%, transparent 100%)',
          padding: '2px',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude'
        }}
      ></div>

      {/* Top Border Accent */}
      <div 
        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent"
      ></div>
      
      {/* Icon Container */}
      <div className="mb-8 relative z-10">
        <div 
          className="w-15 h-15 rounded-2xl flex items-center justify-center "
          style={{ 
            backgroundColor: 'rgba(71, 149, 254, 0.1)',
            border: '1px solid rgba(71, 149, 254, 0.2)'
          }}
        >
          <Icon className="w-8 h-8 text-[#4795fe]" />
        </div>
      </div>

      {/* Content */}
      <div className="mb-6 relative z-10">
        <h3 
          className="text-3xl font-bold text-white mb-3 tracking-wide"
          style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
        >
          {card.title}
        </h3>
        <p 
          className="text-sm font-medium mb-4 text-[#4795fe]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {card.subtitle}
        </p>
        <p 
          className="text-gray-400 leading-relaxed text-base"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {card.description}
        </p>
      </div>

      {/* Features List */}
      <div className="space-y-3 mb-8 relative z-10">
        {card.features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div 
              className="mt-1 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border border-[#4795fe]/30"
              style={{ backgroundColor: 'rgba(71, 149, 254, 0.1)' }}
            >
              <Check className="w-3 h-3 text-[#4795fe]" />
            </div>
            <span 
              className="text-gray-300 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* Learn More Link */}
      <button 
        className="flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-4 relative z-10"
        style={{ 
          color: '#4795fe',
          fontFamily: "'Inter', sans-serif"
        }}
      >
        Learn More
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Decorative Glow Element */}
      <div 
        className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-20"
        style={{ backgroundColor: '#4795fe' }}
      ></div>
     
    </div>
  );
};

export default FeatureCard;