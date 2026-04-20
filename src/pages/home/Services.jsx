import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
const services = [
  {
    id: "website-development",
    title: "Web Development",
    description: "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
    icon: "💻",
    features: ["React & Next.js", "Responsive Design", "SEO Optimized"]
  },
 {
  id: "website-maintenance",
  title: "Website Maintenance",
  description: "Ongoing website support and optimization services to ensure your site remains secure, up-to-date, and performing at its best.",
  icon: "🛠️",
  features: ["Regular Updates", "Security Monitoring", "Performance Optimization"]
},
  {
  id: "seo-optimization",
  title: "SEO Optimization",
  description: "Data-driven SEO strategies designed to improve search rankings, increase organic traffic, and boost online visibility.",
  icon: "📈",
  features: ["Keyword Research", "On-Page Optimization", "Technical SEO"]
}
];

function ServiceCard({ service, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className="service-card-wrapper"
      style={{ animation: `slideInUp 0.8s ease-out ${index * 0.15}s backwards` }}
    >
      {/* Card */}
      <div style={{
        position: 'relative',
        height: '100%',
        backgroundColor: '#18181b',
        border: `2px solid ${isHovered ? '#4795fe' : '#27272a'}`,
        borderRadius: '1.5rem',
        overflow: 'hidden',
        transition: 'border-color 0.5s ease',
      }}>

        {/* Spotlight */}
        {isHovered && (
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3,
            background: `radial-gradient(circle 200px at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.5), transparent)`,
          }} />
        )}

        {/* Content */}
        <div style={{
          padding: 'clamp(1.25rem, 3vw, 2rem)',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
        }}>

          <div style={{ flex: 1 }}>
            <h3 style={{
              fontFamily: "'Orbitron', 'Rajdhani', sans-serif",
              fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
              fontWeight: 700,
              color: isHovered ? '#4795fe' : '#ffffff',
              marginBottom: '0.75rem',
              transition: 'color 0.3s ease',
            }}>
              {service.title}
            </h3>

            <p style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(0.8rem, 1.2vw, 0.875rem)',
              color: '#9ca3af',
              lineHeight: 1.7,
              marginBottom: '1.5rem',
            }}>
              {service.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {service.features.map((feature, idx) => (
                <div key={idx} style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
                  transition: `transform 0.3s ease ${idx * 50}ms`,
                }}>
                  <div style={{
                    width: 6, height: 6, borderRadius: '50%', flexShrink: 0,
                    backgroundColor: isHovered ? '#4795fe' : '#52525b',
                    transform: isHovered ? 'scale(1.5)' : 'scale(1)',
                    transition: 'all 0.3s ease',
                  }} />
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 'clamp(0.75rem, 1.1vw, 0.875rem)',
                    color: isHovered ? '#d1d5db' : '#6b7280',
                    transition: 'color 0.3s ease',
                  }}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Action */}
          <Link to={`/services/${service.id}`} style={{ textDecoration: 'none' }}>
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #27272a' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              fontSize: '0.875rem', fontWeight: 600,
              color: isHovered ? '#4795fe' : '#6b7280',
              transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
              transition: 'all 0.3s ease',
            }}>
              <span style={{ fontFamily: 'Inter, sans-serif' }}>Learn More</span>
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                style={{ transform: isHovered ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 0.3s ease' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
          </Link>

          {/* Diagonal Accent */}
          <div style={{
            position: 'absolute', top: 0, right: 0, width: 128, height: 128,
            opacity: isHovered ? 1 : 0, transition: 'opacity 0.5s ease', pointerEvents: 'none',
          }}>
            <div style={{
              position: 'absolute', top: 0, right: 0, width: '100%', height: 2,
              background: 'linear-gradient(to left, #4795fe, transparent)',
              transformOrigin: 'right', transform: 'rotate(45deg)',
            }} />
          </div>
        </div>

        {/* Bottom shimmer bar */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 4,
          opacity: isHovered ? 1 : 0, transition: 'opacity 0.5s ease',
          background: 'linear-gradient(to right, transparent, #4795fe, transparent)',
        }} />
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section style={{
      position: 'relative',
      backgroundColor: '#000',
      padding: 'clamp(3rem, 6vw, 6rem) clamp(1rem, 5vw, 2rem)',
      overflow: 'hidden',
    }}>

      {/* Background Glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 'clamp(280px, 60vw, 800px)', height: 'clamp(280px, 60vw, 800px)',
        background: 'rgba(71,149,254,0.05)', borderRadius: '50%',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 6vw, 5rem)' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            marginBottom: '1.5rem', padding: '0.5rem 1.25rem',
            background: 'rgba(71,149,254,0.1)', border: '1px solid rgba(71,149,254,0.3)',
            borderRadius: 9999,
          }}>
            <span style={{
              color: '#4795fe', fontSize: '0.7rem', fontWeight: 700,
              letterSpacing: '0.15em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif',
            }}>
              Our Services
            </span>
          </div>

          <h2 style={{
            fontFamily: "'Orbitron', 'Rajdhani', sans-serif",
            fontSize: 'clamp(1.75rem, 6vw, 5rem)',
            fontWeight: 700, lineHeight: 1.15,
            marginBottom: '1.25rem',
            color: '#fff',
          }}>
            <span style={{ color: '#fff' }}>Elevate Your</span>
            <br />
            <span style={{ position: 'relative', display: 'inline-block', marginTop: 4 }}>
              <span style={{ color: '#4795fe' }}>Digital Presence</span>
              <div style={{
                position: 'absolute', bottom: -6, left: 0, right: 0, height: 3,
                background: 'linear-gradient(to right, transparent, #4795fe, transparent)',
              }} />
            </span>
          </h2>

          <p style={{
            fontFamily: 'Inter, sans-serif',
            color: '#9ca3af', fontSize: 'clamp(0.875rem, 2vw, 1.125rem)',
            maxWidth: 600, margin: '0 auto', lineHeight: 1.7,
          }}>
            Innovative solutions engineered to transform your vision into reality
          </p>
        </div>

        {/* Cards Grid — responsive via CSS class */}
        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Card wrapper: stretch to fill grid cell height */
        .service-card-wrapper {
          display: flex;
          flex-direction: column;
        }
        .service-card-wrapper > div {
          flex: 1;
        }

        /* Grid: mobile-first stacked, then side-by-side */
        .services-grid {
          display: grid;
          gap: clamp(1rem, 2.5vw, 2rem);
          grid-template-columns: 1fr;             /* mobile: 1 column */
        }

        /* Tablet: 2 columns (middle card spans full on 3-item list) */
        @media (min-width: 540px) and (max-width: 899px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          /* Make last odd card full width */
          .services-grid .service-card-wrapper:last-child:nth-child(odd) {
            grid-column: 1 / -1;
          }
        }

        /* Desktop: 3 columns */
        @media (min-width: 900px) {
          .services-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}