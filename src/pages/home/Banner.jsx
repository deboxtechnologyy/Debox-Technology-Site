import React, { memo, useRef, useEffect, useState } from 'react';
import {Link} from 'react-router-dom';

const AnimatedButton = memo(({ children, variant = 'outline' }) => {
  const [isHovered, setIsHovered] = useState(false);

  const baseStyles = {
    fontFamily: "'Rajdhani', sans-serif",
    padding: 'clamp(10px, 2vw, 14px) clamp(20px, 4vw, 44px)',
    fontSize: 'clamp(0.75rem, 2vw, 1rem)',
    fontWeight: '700',
    letterSpacing: '0.15em',
    cursor: 'pointer',
    transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
    border: 'none',
    outline: 'none',
    position: 'relative',
    overflow: 'hidden',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
  };

  const outlineStyles = {
    ...baseStyles,
    background: isHovered ? 'rgba(71, 149, 254, 0.15)' : 'transparent',
    color: 'white',
    border: '1px solid rgba(71, 149, 254, 0.7)',
    textShadow: '0 0 12px rgba(71, 149, 254, 0.7)',
    transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
  };

  const solidStyles = {
    ...baseStyles,
    background: isHovered ? 'rgba(71, 149, 254, 0.85)' : '#4795fe',
    color: 'white',
    border: '1px solid rgba(71, 149, 254, 0.5)',
    transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
  };

  return (
    <button
      style={variant === 'outline' ? outlineStyles : solidStyles}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </button>
  );
});

AnimatedButton.displayName = 'AnimatedButton';

const FloatingParticle = ({ style }) => (
  <div
    style={{
      position: 'absolute',
      borderRadius: '50%',
      background: 'rgba(71, 149, 254, 0.6)',
      boxShadow: '0 0 6px rgba(71, 149, 254, 0.8)',
      animation: 'floatUp linear infinite',
      ...style,
    }}
  />
);

export default function EarthAnimation() {
  const canvasRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const getNodeCount = () => {
      const w = window.innerWidth;
      if (w < 480) return 30;
      if (w < 768) return 45;
      return 70;
    };

    let nodes = [];
    const buildNodes = () => {
      nodes = [];
      const count = getNodeCount();
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 1.5,
          hue: 215,
        });
      }
    };
    buildNodes();

    const handleResize = () => {
      resizeCanvas();
      buildNodes();
    };
    window.addEventListener('resize', handleResize);

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.005;

      nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        nodes.forEach((otherNode, j) => {
          if (i >= j) return;
          const dx = node.x - otherNode.x;
          const dy = node.y - otherNode.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 160) {
            const opacity = 0.55 * (1 - distance / 160);
            const gradient = ctx.createLinearGradient(node.x, node.y, otherNode.x, otherNode.y);
            gradient.addColorStop(0, `hsla(${node.hue}, 90%, 75%, ${opacity})`);
            gradient.addColorStop(1, `hsla(${otherNode.hue}, 90%, 75%, ${opacity})`);

            ctx.beginPath();
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1;
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.stroke();
          }
        });

        const pulse = 0.7 + 0.3 * Math.sin(time * 3 + i);
        const grd = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 3);
        grd.addColorStop(0, `hsla(${node.hue}, 100%, 85%, ${0.9 * pulse})`);
        grd.addColorStop(1, `hsla(${node.hue}, 100%, 70%, 0)`);

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${node.hue}, 100%, 90%, ${0.95 * pulse})`;
        ctx.fill();
      });

      const scanY = ((time * 60) % (canvas.height + 40)) - 20;
      const scanGrad = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
      scanGrad.addColorStop(0, 'rgba(71, 149, 254, 0)');
      scanGrad.addColorStop(0.5, 'rgba(71, 149, 254, 0.04)');
      scanGrad.addColorStop(1, 'rgba(71, 149, 254, 0)');
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 20, canvas.width, 40);

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const particles = Array.from({ length: 18 }, (_, i) => ({
    left: `${5 + i * 5.5}%`,
    width: `${2 + (i % 3)}px`,
    height: `${2 + (i % 3)}px`,
    animationDuration: `${6 + (i % 5) * 2}s`,
    animationDelay: `${(i * 0.7) % 6}s`,
    bottom: `-10px`,
    opacity: 0.5 + (i % 3) * 0.15,
  }));

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        background: '#000000',
        minHeight: '100svh',
        minHeight: '100dvh',
      }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://www.waterplea.com/codepen/sky.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
          mixBlendMode: 'lighten',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 45%, transparent 30%, rgba(0, 0, 0, 0.85) 100%)',
        }}
      />

      {/* Ambient glow blobs */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          width: 'clamp(280px, 50vw, 600px)',
          height: 'clamp(280px, 50vw, 600px)',
          borderRadius: '50%',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -58%)',
          animation: 'pulse 6s ease-in-out infinite',
        }}
      />
      <div
        className="absolute pointer-events-none z-0"
        style={{
          width: 'clamp(180px, 30vw, 400px)',
          height: 'clamp(180px, 30vw, 400px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(71, 149, 254, 0.08) 0%, transparent 70%)',
          top: '30%',
          left: '20%',
          animation: 'pulse 8s ease-in-out infinite reverse',
        }}
      />
      <div
        className="absolute pointer-events-none z-0"
        style={{
          width: 'clamp(150px, 25vw, 350px)',
          height: 'clamp(150px, 25vw, 350px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(71, 149, 254, 0.07) 0%, transparent 70%)',
          top: '40%',
          right: '15%',
          animation: 'pulse 7s ease-in-out infinite 2s',
        }}
      />

      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
      />

      {/* Floating particles — fewer on small screens via CSS */}
      {particles.map((style, i) => (
        <FloatingParticle
          key={i}
          style={{
            ...style,
            display: i > 9 ? undefined : undefined, // keep all, CSS hides extras
          }}
        />
      ))}

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      {/* Text Content */}
      <div
        className="absolute inset-0 z-50 flex flex-col items-center justify-center"
        style={{
          padding: 'clamp(16px, 4vw, 48px)',
          boxSizing: 'border-box',
          paddingTop: 'clamp(80px, 15vh, 160px)',
          paddingBottom: 'clamp(40px, 8vh, 80px)',
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: 'clamp(0.6rem, 1.5vw, 0.78rem)',
            letterSpacing: 'clamp(0.15em, 2vw, 0.45em)',
            color: 'rgba(71, 149, 254, 0.85)',
            textTransform: 'uppercase',
            marginBottom: 'clamp(12px, 2.5vh, 20px)',
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
            transition: 'all 0.8s ease 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(6px, 1.5vw, 12px)',
            textAlign: 'center',
          }}
        >
          <span style={{ width: 'clamp(15px, 3vw, 30px)', height: '1px', background: 'rgba(71,149,254,0.5)', display: 'inline-block', flexShrink: 0 }} />
          <span>DIGITAL INNOVATION PARTNER</span>
          <span style={{ width: 'clamp(15px, 3vw, 30px)', height: '1px', background: 'rgba(71,149,254,0.5)', display: 'inline-block', flexShrink: 0 }} />
        </div>

        {/* Heading */}
        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: 'clamp(1.8rem, 7vw, 5rem)',
            fontWeight: '800',
            letterSpacing: 'clamp(0.02em, 1vw, 0.06em)',
            color: 'white',
            marginBottom: 'clamp(6px, 1.5vh, 10px)',
            lineHeight: 1.1,
            textAlign: 'center',
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease 0.4s',
            wordBreak: 'break-word',
          }}
        >
          DEBOX{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #4795fe 0%, rgba(71,149,254,0.85) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            TECHNOLOGY
          </span>
        </h1>

        {/* Divider */}
        <div
          style={{
            width: 'clamp(50px, 8vw, 80px)',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #4795fe, transparent)',
            margin: 'clamp(12px, 2.5vh, 18px) auto',
            opacity: mounted ? 1 : 0,
            transition: 'all 0.8s ease 0.55s',
          }}
        />

        {/* Tagline */}
        <p
          style={{
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: 'clamp(0.85rem, 2.5vw, 1.3rem)',
            letterSpacing: 'clamp(0.1em, 1.5vw, 0.3em)',
            color: 'rgba(200, 230, 255, 0.85)',
            textAlign: 'center',
            textShadow: '0 0 20px rgba(71, 149, 254, 0.3)',
            lineHeight: 1.7,
            maxWidth: 'min(520px, 90vw)',
            marginBottom: '0',
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease 0.65s',
          }}
        >
          Where Strategy Meets
          <br />
          <span
            style={{
              background: 'linear-gradient(90deg, rgba(71,149,254,0.9), #4795fe)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: '700',
            }}
          >
            Digital Success
          </span>
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'clamp(10px, 2vw, 18px)',
            marginTop: 'clamp(24px, 5vh, 40px)',
            justifyContent: 'center',
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease 0.8s',
          }}
        >
          <Link to ="/portfolio" style={{ textDecoration: 'none' }}>
          <AnimatedButton variant="outline">Explore Portfolio</AnimatedButton></Link>
          <Link to="/contact" style={{ textDecoration: 'none' }}>
          <AnimatedButton variant="solid">Contact Us</AnimatedButton></Link>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 'clamp(20px, 5vw, 48px)',
            marginTop: 'clamp(32px, 6vh, 56px)',
            opacity: mounted ? 0.75 : 0,
            transition: 'all 0.8s ease 1s',
          }}
        >
          {[
            { value: '50+', label: 'Projects' },
            { value: '3+', label: 'Years' },
            { value: '98%', label: 'Satisfaction' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontSize: 'clamp(1rem, 3vw, 1.4rem)',
                  fontWeight: '700',
                  color: '#4795fe',
                  lineHeight: 1,
                  textShadow: '0 0 15px rgba(71, 149, 254, 0.5)',
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "'Rajdhani', sans-serif",
                  fontSize: 'clamp(0.6rem, 1.2vw, 0.7rem)',
                  letterSpacing: '0.2em',
                  color: 'rgba(180, 210, 240, 0.6)',
                  marginTop: '4px',
                  textTransform: 'uppercase',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;800&family=Rajdhani:wght@400;600;700&family=Exo+2:wght@400;700&display=swap');

        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -58%) scale(1); opacity: 1; }
          50% { transform: translate(-50%, -58%) scale(1.12); opacity: 0.7; }
        }

        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-100vh) scale(0.5); opacity: 0; }
        }

        /* Hide excess particles on small screens */
        @media (max-width: 480px) {
          [data-particle-index] { display: none; }
        }

        /* Landscape mobile: reduce top padding */
        @media (max-height: 500px) and (orientation: landscape) {
          .hero-content {
            paddingTop: 20px !important;
            paddingBottom: 20px !important;
          }
        }
      `}</style>
    </div>
  );
}