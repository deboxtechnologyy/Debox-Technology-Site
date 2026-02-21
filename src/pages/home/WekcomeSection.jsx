import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const canvasRef = useRef(null);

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

    const nodes = [];
    const nodeCount = 50;

    const initNodes = () => {
      nodes.length = 0;
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
        });
      }
    };
    initNodes();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((node, i) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        nodes.forEach((otherNode, j) => {
          if (i === j) return;
          const dx = node.x - otherNode.x;
          const dy = node.y - otherNode.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.6 * (1 - distance / 150)})`;
            ctx.lineWidth = 1.5;
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.stroke();
          }
        });

        ctx.beginPath();
        ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Inter:wght@300;400;500;600&display=swap');

        .about-page {
          position: relative;
          min-height: 100svh;
       
          background: #000;
          overflow: hidden;
          font-family: 'Orbitron', sans-serif;
        }

        .canvas-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }

        .content-wrapper {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1380px;
          margin: 0 auto;
          min-height: 100svh;
          display: flex;
          align-items: center;
          padding: clamp(80px, 10vw, 120px) clamp(16px, 5vw, 48px);
          box-sizing: border-box;
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: clamp(32px, 6vw, 48px);
          align-items: center;
          width: 100%;
        }

        @media (min-width: 1024px) {
          .grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* ── Text side ── */
        .text-side {
          display: flex;
          flex-direction: column;
          gap: clamp(20px, 4vw, 32px);
        }

        .badge {
          display: inline-block;
          padding: 8px 16px;
          background: rgba(71, 149, 254, 0.1);
          border: 1px solid rgba(71, 149, 254, 0.3);
          border-radius: 9999px;
          color: #4795fe;
          font-size: clamp(10px, 1.2vw, 13px);
          font-weight: 600;
          letter-spacing: 0.1em;
          width: fit-content;
        }

        .heading-block {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .heading {
          font-size: clamp(32px, 6vw, 64px);
          font-weight: 700;
          color: #fff;
          line-height: 1.15;
          margin: 0;
        }

        .heading .accent {
          color: #4795fe;
        }

        .divider {
          height: 4px;
          width: 96px;
          background: linear-gradient(to right, #fff, #4795fe);
          margin-top: clamp(12px, 2vw, 24px);
          border-radius: 2px;
        }

        .body-text {
          font-family: 'Inter', sans-serif;
          color: #d1d5db;
          font-size: clamp(15px, 1.6vw, 20px);
          line-height: 1.75;
          margin: 0;
        }

        .cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
        }

        .btn-primary {
          padding: clamp(12px, 2vw, 16px) clamp(24px, 4vw, 32px);
          background: #fff;
          color: #000;
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(12px, 1.2vw, 15px);
          font-weight: 600;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: opacity 0.2s;
          white-space: nowrap;
        }

        .btn-primary:hover { opacity: 0.85; }

        .btn-secondary {
          padding: clamp(12px, 2vw, 16px) clamp(24px, 4vw, 32px);
          background: transparent;
          color: #4795fe;
          font-family: 'Orbitron', sans-serif;
          font-size: clamp(12px, 1.2vw, 15px);
          font-weight: 600;
          border: 2px solid #4795fe;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          white-space: nowrap;
        }

        .btn-secondary:hover {
          background: #4795fe;
          color: #fff;
        }

        /* ── Image side ── */
        .image-side {
          position: relative;
        }

        /* On small screens image appears below text; on large it's beside */
        @media (max-width: 1023px) {
          .image-side {
            max-width: 560px;
            margin: 0 auto;
            width: 100%;
          }
        }

        .image-glow {
          position: absolute;
          inset: -4px;
          border-radius: 12px;
          opacity: 0.25;
          transition: opacity 1s;
          background: linear-gradient(135deg, #4795fe, transparent);
          filter: blur(12px);
          pointer-events: none;
        }

        .image-wrap:hover .image-glow { opacity: 0.45; }

        .image-wrap {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
        }

        .image-wrap img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 12px;
          object-fit: cover;
        }
      `}</style>

      <div className="about-page">
      

        <div className="content-wrapper">
          <div className="grid">

            {/* Text */}
            <div className="text-side">
              <span className="badge">ABOUT US</span>

              <div className="heading-block">
                <h1 className="heading">
                  Corporate &amp; <span className="accent">Trust-Focused</span>
                </h1>
                <div className="divider" />
              </div>

              <p className="body-text">
                We are a team of digital innovators passionate about transforming businesses through
                cutting-edge marketing strategies. Our mission is to blend creativity with technology
                to deliver exceptional results that drive sustainable growth.
              </p>

              <div className="cta-row">
                <Link to="/contact" style={{ textDecoration: 'none' }}>
                  <button className="btn-primary">Work With Us</button>
                </Link>
                <Link to="/about" style={{ textDecoration: 'none' }}>
                  <button className="btn-secondary">Our Story</button>
                </Link>
              </div>
      
          
            </div>

            {/* Image */}
            <div className="image-side">
              <div className="image-wrap">
        
                <img
                  src="/welcome/welcome1.svg"
                  alt="Debox Technology Team"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;