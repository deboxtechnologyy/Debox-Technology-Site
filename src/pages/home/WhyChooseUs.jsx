import React, { useState } from 'react';
import { Zap, Users, Shield } from 'lucide-react';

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
  ];

  return (
    <div
      style={{
        minHeight: '100svh',
        background: '#000',
        padding: 'clamp(40px, 8vh, 80px) clamp(16px, 4vw, 32px)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: '1200px', width: '100%', margin: '0 auto', position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(32px, 6vh, 64px)' }}>
          <h2
            style={{
              fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              fontSize: 'clamp(1.8rem, 6vw, 3.75rem)',
              fontWeight: '700',
              color: 'white',
              marginBottom: 'clamp(8px, 1.5vh, 16px)',
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
            }}
          >
            Why We{' '}
            <span style={{ color: '#4795fe' }}>Stand Out</span>
          </h2>
          <p style={{
            fontSize: 'clamp(0.95rem, 2vw, 1.25rem)',
            color: '#9ca3af',
            margin: 0,
          }}>
            Experience excellence in every interaction
          </p>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: 'clamp(16px, 3vw, 32px)',
            justifyItems: 'center',
          }}
        >
          {cards.map((card, index) => (
            <div
              key={index}
              style={{
                width: '100%',
                maxWidth: '500px',
                height: 'clamp(320px, 50vh, 384px)',
                perspective: '1500px',
                cursor: 'pointer',
              }}
              onClick={() => handleCardFlip(index)}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  transformStyle: 'preserve-3d',
                  transform: flippedCards[index] ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  transition: 'transform 0.7s cubic-bezier(0.23, 1, 0.32, 1)',
                }}
              >
                {/* Front of Card */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 'clamp(12px, 2vw, 16px)',
                    background: '#27272a',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    boxShadow: '0 0 0 1px rgba(71,149,254,0.08), 0 8px 32px rgba(0,0,0,0.6), 0 2px 8px rgba(71,149,254,0.07)',
                    overflow: 'hidden',
                  }}
                >
                  {/* Top accent line */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 'clamp(16px, 4%, 32px)',
                    right: 'clamp(16px, 4%, 32px)',
                    height: '2px',
                    background: '#619be7',
                    opacity: 0.4,
                    borderRadius: '9999px',
                  }} />

                  <div style={{
                    height: '100%',
                    padding: 'clamp(24px, 5%, 40px) clamp(20px, 5%, 32px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'center',
                    boxSizing: 'border-box',
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'clamp(12px, 2.5vh, 20px)', flex: 1, justifyContent: 'center' }}>
                      <div style={{
                        width: 'clamp(64px, 10vw, 80px)',
                        height: 'clamp(64px, 10vw, 80px)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(71,149,254,0.04)',
                        boxShadow: '0 0 0 1px rgba(71,149,254,0.18)',
                        flexShrink: 0,
                      }}>
                        <card.icon
                          style={{
                            width: 'clamp(28px, 4vw, 36px)',
                            height: 'clamp(28px, 4vw, 36px)',
                            color: '#ffffff',
                          }}
                          strokeWidth={1.5}
                        />
                      </div>

                      <h3 style={{
                        fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
                        fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                        fontWeight: '700',
                        color: '#4b96f9',
                        margin: 0,
                      }}>
                        {card.title}
                      </h3>

                      <p style={{
                        color: '#f3f4f6',
                        fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)',
                        lineHeight: 1.6,
                        margin: 0,
                      }}>
                        {card.frontDescription}
                      </p>
                    </div>

                    <div style={{
                      paddingTop: 'clamp(12px, 2vh, 16px)',
                      borderTop: '1px solid #3f3f46',
                      width: '100%',
                      textAlign: 'center',
                    }}>
                      <span style={{
                        color: '#4795fe',
                        fontSize: 'clamp(0.6rem, 1.2vw, 0.75rem)',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        animation: 'pulse 2s ease-in-out infinite',
                      }}>
                        ↓ &nbsp; Click to explore &nbsp; ↓
                      </span>
                    </div>
                  </div>
                </div>

                {/* Back of Card */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 'clamp(12px, 2vw, 16px)',
                    background: '#27272a',
                    border: '1px solid #3f3f46',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    boxShadow: '0 0 0 1px rgba(71,149,254,0.08), 0 8px 32px rgba(0,0,0,0.6), 0 2px 8px rgba(71,149,254,0.07)',
                    overflow: 'hidden',
                  }}
                >
                  {/* Top accent line */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 'clamp(16px, 4%, 32px)',
                    right: 'clamp(16px, 4%, 32px)',
                    height: '2px',
                    background: '#4795fe',
                    opacity: 0.9,
                    borderRadius: '9999px',
                  }} />

                  <div style={{
                    height: '100%',
                    padding: 'clamp(24px, 5%, 40px) clamp(20px, 5%, 32px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'center',
                    boxSizing: 'border-box',
                  }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'clamp(12px, 2.5vh, 20px)', flex: 1, justifyContent: 'center' }}>
                      <div style={{
                        width: 'clamp(52px, 8vw, 64px)',
                        height: 'clamp(52px, 8vw, 64px)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(71,149,254,0.08)',
                        boxShadow: '0 0 0 1px rgba(71,149,254,0.18)',
                        flexShrink: 0,
                      }}>
                        <card.icon
                          style={{
                            width: 'clamp(22px, 3.5vw, 28px)',
                            height: 'clamp(22px, 3.5vw, 28px)',
                            color: '#4795fe',
                          }}
                          strokeWidth={1.5}
                        />
                      </div>

                      <h3 style={{
                        fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
                        fontSize: 'clamp(0.95rem, 2.2vw, 1.25rem)',
                        fontWeight: '700',
                        color: '#4795fe',
                        margin: 0,
                      }}>
                        {card.title}
                      </h3>

                      <p style={{
                        color: '#f3f4f6',
                        fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)',
                        lineHeight: 1.6,
                        margin: 0,
                      }}>
                        {card.backContent}
                      </p>
                    </div>

                    <div style={{
                      paddingTop: 'clamp(12px, 2vh, 16px)',
                      borderTop: '1px solid #3f3f46',
                      width: '100%',
                      textAlign: 'center',
                    }}>
                      <span style={{
                        color: '#4795fe',
                        fontSize: 'clamp(0.6rem, 1.2vw, 0.75rem)',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        animation: 'pulse 2s ease-in-out infinite',
                      }}>
                        ↑ &nbsp; Click to return &nbsp; ↑
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        /* On very small screens, disable 3D flip and use a simpler toggle */
        @media (max-width: 360px) {
          * { -webkit-tap-highlight-color: transparent; }
        }

        /* Prevent text size inflation on iOS */
        * { -webkit-text-size-adjust: 100%; }
      `}</style>
    </div>
  );
};

export default WhyChooseUs;