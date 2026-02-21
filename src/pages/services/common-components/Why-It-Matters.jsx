import React from 'react';
import { TrendingUp, Shield, Zap, ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
const FeatureCard = ({ card, index }) => {
  const Icon = card.icon;

  return (
    <div
      className="group relative shadow-2xl shadow-black/50 overflow-hidden rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-10 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(71,149,254,0.3)] bg-zinc-800 w-full"
    >
      {/* Gradient Border */}
      <div
        className="absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(145deg, #4795fe 0%, transparent 100%)',
          padding: '2px',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude'
        }}
      />

      {/* Top Border Accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#4795fe] to-transparent" />

      {/* Icon Container */}
      <div className="mb-5 sm:mb-7 md:mb-8 relative z-10">
        <div
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center"
          style={{
            backgroundColor: 'rgba(71, 149, 254, 0.1)',
            border: '1px solid rgba(71, 149, 254, 0.2)'
          }}
        >
          <Icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#4795fe]" />
        </div>
      </div>

      {/* Content */}
      <div className="mb-5 sm:mb-6 relative z-10">
        <h3
          className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 sm:mb-3 tracking-wide"
          style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
        >
          {card.title}
        </h3>
        <p
          className="text-xs sm:text-sm font-medium mb-3 sm:mb-4 text-[#4795fe]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {card.subtitle}
        </p>
        <p
          className="text-gray-400 leading-relaxed text-sm sm:text-base"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {card.description}
        </p>
      </div>

      {/* Features List */}
      <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8 relative z-10">
        {card.features.map((feature, idx) => (
          <div key={idx} className="flex items-start gap-2 sm:gap-3">
            <div
              className="mt-0.5 sm:mt-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center flex-shrink-0 border border-[#4795fe]/30"
              style={{ backgroundColor: 'rgba(71, 149, 254, 0.1)' }}
            >
              <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#4795fe]" />
            </div>
            <span
              className="text-gray-300 text-xs sm:text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* Learn More Link */}
      <Link to="/contact">
      <button
        className="flex items-center gap-2 text-xs sm:text-sm font-semibold transition-all duration-300 group-hover:gap-4 relative z-10"
        style={{
          color: '#4795fe',
          fontFamily: "'Inter', sans-serif"
        }}
      >
        Reach to us
        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </button>
      </Link>

      {/* Decorative Glow */}
      <div
        className="absolute -bottom-10 -right-10 w-32 h-32 sm:w-40 sm:h-40 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-20"
        style={{ backgroundColor: '#4795fe' }}
      />
    </div>
  );
};

export default FeatureCard;