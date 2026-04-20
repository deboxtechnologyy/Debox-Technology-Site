import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState('next');
  const intervalRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      name: "Neha jha",
      role: "CEO",
      company: "TechStart Inc.",
      content: "This product has completely transformed how we operate. The team's dedication to excellence is evident in every detail. We've experienced unprecedented growth.",
      image: "https://i.pinimg.com/1200x/25/17/76/2517764b35181d0b1cd662aafc287cce.jpg",
    },
    {
      id: 2,
      name: "Aarushi Singh",
      role: "Product Director",
      company: "InnovateCo",
      content: "Outstanding service and support. They went above and beyond to ensure our success. The attention to detail is remarkable and the results speak for themselves.",
      image: "https://i.pinimg.com/736x/f8/c2/50/f8c250cee69761cb73cfb21b52b9747b.jpg",
    },
    {
      id: 3,
      name: "Amisha Aryani",
      role: "Founder",
      company: "StartupLabs",
      content: "The results speak for themselves. We've seen incredible growth since partnering with this amazing team. Absolutely phenomenal experience from start to finish.",
      image: "https://i.pinimg.com/736x/64/f6/e0/64f6e077e81bc5532ac901c82aa1ee13.jpg",
    },
    {
      id: 4,
      name: "Somya Singh",
      role: "CTO",
      company: "FutureTech",
      content: "Innovative solutions that actually work. Their expertise and professionalism have been invaluable to our success story. Highly recommended to anyone.",
      image: "https://i.pinimg.com/736x/45/9b/3f/459b3f203b55e26088e6ec747e15ea07.jpg",
    },
  ];

  const goTo = (newIndex, dir = 'next') => {
    if (isAnimating) return;
    setDirection(dir);
    setIsAnimating(true);
    setTimeout(() => {
      setActiveIndex(newIndex);
      setIsAnimating(false);
    }, 350);
  };

  const nextSlide = () => {
    goTo((activeIndex + 1) % testimonials.length, 'next');
  };

  const prevSlide = () => {
    goTo((activeIndex - 1 + testimonials.length) % testimonials.length, 'prev');
  };

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setDirection('next');
        setIsAnimating(true);
        setTimeout(() => {
          setActiveIndex(prev => (prev + 1) % testimonials.length);
          setIsAnimating(false);
        }, 350);
      }, 4000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPaused, testimonials.length]);

  const current = testimonials[activeIndex];

  return (
    <div
      style={{
        background: '#000',
        color: '#fff',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        padding: 'clamp(40px, 8vh, 80px) clamp(16px, 5vw, 48px)',
        position: 'relative',
        boxSizing: 'border-box',
        /* ✅ FIX: prevents sliding card from expanding page width */
        overflow: 'hidden',
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>

        {/* Main Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(32px, 6vw, 64px)',
            alignItems: 'center',
          }}
        >

          {/* Left — Title & Controls */}
          <div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 'clamp(0.65rem, 1.2vw, 0.8rem)',
                fontWeight: '600',
                letterSpacing: '0.2em',
                color: '#4795fe',
                marginBottom: 'clamp(10px, 2vh, 16px)',
                textTransform: 'uppercase',
              }}
            >
              WHAT THEY SAY
            </div>

            <h2
              style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
                fontSize: 'clamp(2.2rem, 6vw, 4rem)',
                fontWeight: '700',
                lineHeight: 1.1,
                margin: '0 0 clamp(24px, 5vh, 48px) 0',
              }}
            >
              CLIENT
              <br />
              <span style={{ color: '#4795fe' }}>STORIES</span>
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: 'clamp(16px, 3vh, 24px)' }}>
              <button
                onClick={prevSlide}
                style={{
                  width: 'clamp(40px, 6vw, 48px)',
                  height: 'clamp(40px, 6vw, 48px)',
                  borderRadius: '50%',
                  border: '1px solid #3f3f46',
                  background: 'transparent',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'border-color 0.3s, background 0.3s',
                  flexShrink: 0,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#4795fe'; e.currentTarget.style.background = 'rgba(71,149,254,0.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#3f3f46'; e.currentTarget.style.background = 'transparent'; }}
                aria-label="Previous testimonial"
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={nextSlide}
                style={{
                  width: 'clamp(40px, 6vw, 48px)',
                  height: 'clamp(40px, 6vw, 48px)',
                  borderRadius: '50%',
                  border: '1px solid #3f3f46',
                  background: 'transparent',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'border-color 0.3s, background 0.3s',
                  flexShrink: 0,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#4795fe'; e.currentTarget.style.background = 'rgba(71,149,254,0.08)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#3f3f46'; e.currentTarget.style.background = 'transparent'; }}
                aria-label="Next testimonial"
              >
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <div
                style={{
                  marginLeft: '8px',
                  fontSize: '0.65rem',
                  color: isPaused ? '#9ca3af' : '#4795fe',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'color 0.3s',
                }}
              >
                {isPaused ? 'Paused' : 'Auto'}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index, index > activeIndex ? 'next' : 'prev')}
                  aria-label={`Go to testimonial ${index + 1}`}
                  style={{
                    height: '4px',
                    width: index === activeIndex ? '40px' : '24px',
                    borderRadius: '9999px',
                    background: index === activeIndex ? '#4795fe' : '#27272a',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'width 0.4s ease, background 0.4s ease',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right — Testimonial Card */}
          {/* ✅ FIX: overflow hidden here clips the sliding card within its column */}
          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'clamp(14px, 2.5vw, 20px)' }}>
            <div
              style={{
                position: 'relative',
                background: '#18181b',
                borderRadius: 'clamp(14px, 2.5vw, 20px)',
                padding: 'clamp(24px, 5vw, 48px)',
                border: '1px solid #27272a',
                boxShadow: '0 8px 48px rgba(0,0,0,0.6), 0 0 0 1px rgba(71,149,254,0.06)',
                overflow: 'hidden',
                opacity: isAnimating ? 0 : 1,
                transform: isAnimating
                  ? `translateX(${direction === 'next' ? '32px' : '-32px'})`
                  : 'translateX(0)',
                transition: 'opacity 0.35s ease, transform 0.35s ease',
              }}
            >
              <div style={{
                fontSize: 'clamp(3rem, 8vw, 5rem)',
                lineHeight: 1,
                color: 'rgba(71,149,254,0.2)',
                fontFamily: 'Georgia, serif',
                marginBottom: 'clamp(8px, 1.5vh, 16px)',
                userSelect: 'none',
              }}>
                "
              </div>

              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 'clamp(1rem, 2.2vw, 1.5rem)',
                  lineHeight: 1.7,
                  color: '#e4e4e7',
                  margin: '0 0 clamp(20px, 4vh, 40px) 0',
                }}
              >
                {current.content}
              </p>

              <div style={{ borderTop: '1px solid #27272a', paddingTop: 'clamp(16px, 3vh, 28px)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(12px, 2vw, 20px)' }}>
                  <img
                    src={current.image}
                    alt={current.name}
                    style={{
                      width: 'clamp(48px, 8vw, 64px)',
                      height: 'clamp(48px, 8vw, 64px)',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      flexShrink: 0,
                      boxShadow: '0 0 0 2px rgba(71,149,254,0.4)',
                    }}
                  />
                  <div>
                    <h4
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 'clamp(0.9rem, 1.8vw, 1.15rem)',
                        fontWeight: '600',
                        margin: '0 0 2px 0',
                        color: '#fff',
                      }}
                    >
                      {current.name}
                    </h4>
                    <p style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 'clamp(0.75rem, 1.2vw, 0.875rem)',
                      color: '#4795fe',
                      margin: '0 0 2px 0',
                    }}>
                      {current.role}
                    </p>
                    <p style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: 'clamp(0.7rem, 1.1vw, 0.8rem)',
                      color: '#71717a',
                      margin: 0,
                    }}>
                      {current.company}
                    </p>
                  </div>
                </div>
              </div>

              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: '#27272a',
                borderRadius: '0 0 20px 20px',
                overflow: 'hidden',
              }}>
                <div
                  key={activeIndex}
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #4795fe, rgba(71,149,254,0.5))',
                    borderRadius: 'inherit',
                    animation: isPaused ? 'none' : 'timerBar 4s linear forwards',
                  }}
                />
              </div>
            </div>

            <div style={{
              position: 'absolute',
              bottom: '-20px',
              right: '-20px',
              width: 'clamp(80px, 15vw, 140px)',
              height: 'clamp(80px, 15vw, 140px)',
              borderRadius: '50%',
              background: '#4795fe',
              filter: 'blur(60px)',
              opacity: 0.15,
              zIndex: -1,
              pointerEvents: 'none',
            }} />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '8px',
            marginTop: 'clamp(24px, 4vh, 40px)',
          }}
          className="mobile-dots"
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index, index > activeIndex ? 'next' : 'prev')}
              aria-label={`Testimonial ${index + 1}`}
              style={{
                width: index === activeIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '9999px',
                background: index === activeIndex ? '#4795fe' : '#3f3f46',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'width 0.4s ease, background 0.4s ease',
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes timerBar {
          from { width: 0%; }
          to { width: 100%; }
        }
        @media (min-width: 640px) {
          .mobile-dots { display: none !important; }
        }
        * { -webkit-text-size-adjust: 100%; }
        button { touch-action: manipulation; }
      `}</style>
    </div>
  );
}