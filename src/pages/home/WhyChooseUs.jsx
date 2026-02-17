import React, { useState } from 'react';
import { Zap, Users, Shield, Target } from 'lucide-react';

const WhyChooseUs = () => {
  const [flippedCards, setFlippedCards] = useState({});

  const handleCardFlip = (index) => {
    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const cards = [
    {
      title: "Innovation First",
      icon: Zap,
      frontDescription: "Cutting-edge solutions that push boundaries",
      backContent: "We leverage the latest technologies and methodologies to deliver innovative solutions that keep you ahead of the competition."
    },
    {
      title: "Expert Team",
      icon: Users,
      frontDescription: "Skilled professionals dedicated to your success",
      backContent: "Our team of industry veterans brings decades of combined experience to ensure your project exceeds expectations."
    },
    {
      title: "24/7 Support",
      icon: Shield,
      frontDescription: "Always here when you need us most",
      backContent: "Round-the-clock assistance means you're never alone. Our support team is ready to help you anytime, anywhere."
    },
    {
      title: "Proven Results",
      icon: Target,
      frontDescription: "Track record of delivering excellence",
      backContent: "With 500+ successful projects and 98% client satisfaction, our results speak for themselves."
    }
  ];

  return (
    <div className="min-h-screen bg-black py-20 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 
            className="text-6xl font-bold mb-4 bg-white text-transparent bg-clip-text"
            style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
          >
            Why We{' '}
            <span className='text-[#4795fe]'>Stand Out</span>
          </h2>
          <p className="text-xl text-gray-400 font-['Inter']">
            Experience excellence in every interaction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="perspective-1000 h-96"
              onClick={() => handleCardFlip(index)}
            >
              <div
                className={`relative w-full h-full transition-all duration-700 preserve-3d cursor-pointer ${
                  flippedCards[index] ? 'rotate-y-180' : ''
                }`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front of Card */}
                <div
                  className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden bg-zinc-800 backdrop-blur-md shadow-lg shadow-black"
                  style={{
                    border: '2px solid transparent',
                    backgroundClip: 'padding-box',
                    backfaceVisibility: 'hidden',
                    transform: 'translateZ(0)'
                  }}
                >
                  <div className="relative h-full p-8 flex flex-col items-center justify-center text-center">
                    <card.icon className="w-16 h-16 text-[#4795fe] mb-6" strokeWidth={1.5} />
                    
                    <h3
                      className="text-3xl font-bold mb-4 bg-[#4795fe] text-transparent bg-clip-text"
                      style={{
                        fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"
                      }}
                    >
                      {card.title}
                    </h3>
                    
                    <p className="text-gray-300 font-['Inter'] text-base leading-relaxed mb-6">
                      {card.frontDescription}
                    </p>
                    
                    <div className="mt-auto flex items-center gap-2 text-blue-400 text-sm font-['Inter'] animate-pulse">
                      <span>Click to explore</span>
                      <span className="text-lg">→</span>
                    </div>
                  </div>
                </div>

                {/* Back of Card */}
                <div
                  className="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden bg-zinc-800 backdrop-blur-md"
                  style={{
                    border: '2px solid transparent',
                    backgroundClip: 'padding-box',
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  <div className="relative h-full p-8 flex flex-col items-center justify-center text-center">
                    <card.icon className="w-12 h-12 text-[#4795fe] mb-4" strokeWidth={1.5} />
                    
                    <h3
                      className="text-2xl font-bold mb-6 bg-[#4795fe] text-transparent bg-clip-text"
                      style={{
                        fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"
                      }}
                    >
                      {card.title}
                    </h3>
                    
                    <p className="text-gray-300 font-['Inter'] text-base leading-relaxed">
                      {card.backContent}
                    </p>
                    
                    <div className="mt-auto flex items-center gap-2 text-[#4795fe] text-sm font-['Inter'] animate-pulse">
                      <span className="text-lg">←</span>
                      <span>Click to return</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1500px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
};

export default WhyChooseUs;