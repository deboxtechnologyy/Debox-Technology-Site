import React from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
function PricingCard({ plan, isHovered, onHover, onLeave }) {
  const Icon = plan.icon;

  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`relative bg-zinc-800 rounded-2xl overflow-hidden shadow-black shadow-2xl transition-all duration-500 
      ${isHovered ? 'transform scale-105 shadow-2xl' : 'shadow-2xl'}
      ${plan.popular ? 'ring-2 ring-[#4795fe]' : ''} 
     w-full max-w-sm sm:max-w-sm md:max-w-2xl lg:max-w-xl mx-auto`}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <div className="absolute top-0 right-0 bg-[#4795fe] text-white text-[10px] sm:text-xs md:text-sm font-bold px-3 sm:px-4 md:px-5 py-1 rounded-bl-lg"
        style={
          {
            fontFamily:'"inter",sans-serif'
          }
        }>
          {plan.badge || 'POPULAR'}
        </div>
      )}

      {/* Main Card Content */}
      <div className="p-5 sm:p-6 md:p-8 lg:p-10">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-4 sm:mb-5 md:mb-6">
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white leading-tight"
          style={
            {
              fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"
            }
          }>
            {plan.name}
          </h3>
          <div
            className={`p-2 sm:p-3 md:p-3 lg:p-4 rounded-xl transition-all duration-300 ${
              isHovered ? 'bg-blue-900/40' : 'bg-blue-900/30'
            }`}
          >
            <Icon className="w-5 h-5 sm:w-5 md:w-6 lg:w-7 text-[#4795fe]" />
          </div>
        </div>

        {/* Price Section */}
        <div className="mb-5 sm:mb-6 md:mb-7 lg:mb-8">
          <div className="flex items-baseline flex-wrap">
            <span className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-white"
            style={{
              fontFamily: "'inter, sans-serif"
             }
            }>
              ₹{plan.price*100}
            </span>
            <span className="text-gray-400 ml-2 text-sm sm:text-base md:text-lg">
              {plan.period || 'Monthly'}
            </span>
          </div>
        </div>

        {/* Features Section */}
        <div className="space-y-2 sm:space-y-3 md:space-y-3 lg:space-y-4 mb-5 sm:mb-6 md:mb-7 lg:mb-8">
          {plan.features.map((feature, idx) => (
            <div key={idx} className="flex items-start text-left">
              <div
                className={`flex-shrink-0 w-4 h-6 sm:w-4 md:w-6 lg:w-6 rounded-full flex items-center justify-center mt-0.5 mr-3 transition-all duration-300 ${
                  isHovered ? 'bg-[#4795fe]' : 'bg-blue-900/30'
                }`}
              >
                <Check className="w-3 h-3 sm:w-3 md:w-4 lg:w-4 text-blue-300" />
              </div>
              <span className="text-gray-300 text-xs sm:text-sm md:text-sm lg:text-base leading-relaxed"
              style={{
                fontFamily: "'inter', sans-serif"
              }}>
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Link to="/contact">
        <button
          onClick={plan.onButtonClick}
          className={`w-full py-3 sm:py-3 md:py-4 lg:py-5 rounded-xl font-semibold text-white text-sm sm:text-sm md:text-base lg:text-base transition-all duration-300 ${
            plan.popular
              ? 'bg-[#4795fe] shadow-lg'
              : isHovered
              ? 'bg-[#4795fe] shadow-lg'
              : 'bg-transparent border-2 border-[#4795fe]'
          }`}

          style={{
            fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"
          }}
        >
          {plan.buttonText || 'GET STARTED'}
        </button>
        </Link>
      </div>

      {/* Hover Border Effect */}
      <div
        className={`absolute inset-0 border-2 rounded-2xl pointer-events-none transition-opacity duration-300 ${
          isHovered ? 'border-[#4795fe] opacity-100' : 'border-transparent opacity-0'
        }`}
      />
    </div>
  );
}

export default PricingCard;
