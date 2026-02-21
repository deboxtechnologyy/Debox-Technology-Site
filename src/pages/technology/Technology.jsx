import React, { useState, useEffect, useRef } from 'react';

export default function TechnologyPage() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const cardRefs = useRef({});

  const technologies = [
    {
      category: "Frontend",
      accent: "#4795fe",
      icon: "◈",
      items: [
        { name: "Next.js", description: "Full-stack React framework for production", level: 90, icon: "▲" },
        { name: "React.js", description: "Interactive UI component library", level: 95, icon: "⬡" },
        { name: "Tailwind CSS", description: "Utility-first CSS framework", level: 98, icon: "✦" },
        { name: "TypeScript", description: "Type-safe JavaScript at scale", level: 92, icon: "⬡" },
        { name: "HTML / CSS", description: "Web structure & styling foundation", level: 99, icon: "◉" },
        { name: "Vue.js", description: "Progressive JavaScript framework", level: 82, icon: "◇" },
      ]
    },
    {
      category: "Backend",
      accent: "#4795fe",
      icon: "◉",
      items: [
        { name: "PHP", description: "Server-side scripting language", level: 88, icon: "◈" },
        { name: "Node.js", description: "JavaScript runtime environment", level: 90, icon: "◉" },
        { name: "Express.js", description: "Minimal Node.js web framework", level: 87, icon: "▷" },
        { name: "Python", description: "Versatile server-side language", level: 84, icon: "⬡" },
        { name: "PostgreSQL", description: "Advanced relational database", level: 80, icon: "◫" },
        { name: "MongoDB", description: "NoSQL document database", level: 83, icon: "◈" },
      ]
    },
    {
      category: "Graphic Design",
      accent: "#4795fe",
      icon: "✦",
      items: [
        { name: "Figma", description: "Collaborative UI/UX design tool", level: 94, icon: "◈" },
        { name: "Photoshop", description: "Professional photo editing suite", level: 91, icon: "✦" },
        { name: "Illustrator", description: "Vector graphics & illustration", level: 89, icon: "◉" },
        { name: "Adobe InDesign", description: "Page layout & publishing tool", level: 85, icon: "◇" },
        { name: "Adobe XD", description: "UI/UX prototyping platform", level: 87, icon: "▷" },
        { name: "Canva", description: "Visual content creation tool", level: 96, icon: "◫" },
      ]
    },
    {
      category: "Video Editing",
      accent: "#4795fe",
      icon: "▶",
      items: [
        { name: "Premiere Pro", description: "Professional video editing suite", level: 92, icon: "▷" },
        { name: "After Effects", description: "Motion graphics & VFX platform", level: 88, icon: "◉" },
        { name: "Motion Graphics", description: "Animated visual communication", level: 85, icon: "✦" },
        { name: "DaVinci Resolve", description: "Color grading & editing tool", level: 78, icon: "◈" },
        { name: "Final Cut Pro", description: "Apple professional video editor", level: 80, icon: "◇" },
        { name: "Audition", description: "Professional audio editing suite", level: 75, icon: "◫" },
      ]
    },
    {
      category: "Tools & Platforms",
      accent: "#4795fe",
      icon: "◫",
      items: [
        { name: "Shopify", description: "E-commerce platform & store builder", level: 93, icon: "◈" },
        { name: "WordPress", description: "CMS & website building platform", level: 97, icon: "◉" },
        { name: "Salesforce", description: "CRM & business cloud platform", level: 82, icon: "✦" },
        { name: "GitHub", description: "Code version control & collaboration", level: 95, icon: "◇" },
        { name: "Docker", description: "Container platform for deployment", level: 80, icon: "▷" },
        { name: "AWS", description: "Cloud computing infrastructure", level: 85, icon: "◫" },
      ]
    }
  ];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handle3DMove = (e, cardKey) => {
    const card = cardRefs.current[cardKey];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px) scale(1.03)`;
  };

  const handleMouseLeave = (cardKey) => {
    const card = cardRefs.current[cardKey];
    if (card) {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)';
    }
    setHoveredCard(null);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

        * { box-sizing: border-box; }

        .font-title {
          font-family: 'Orbitron', 'Rajdhani', 'Exo 2', sans-serif;
        }

        .font-inter {
          font-family: 'Inter', sans-serif;
        }

        .tech-card {
          transition: transform 0.15s ease, box-shadow 0.3s ease;
          transform-style: preserve-3d;
          will-change: transform;
          background-color: #27272a;
        }

        .tech-card:hover {
          box-shadow: 0 30px 80px rgba(0,0,0,0.8), 0 0 40px rgba(71, 149, 254, 0.2);
        }

        .card-inner {
          transform-style: preserve-3d;
        }

        .shimmer-bar {
          position: relative;
          overflow: hidden;
          background: rgba(255,255,255,0.06);
          border-radius: 2px;
        }

        .shimmer-bar::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.12) 50%, transparent 100%);
          animation: shimmer 2s linear infinite;
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .fill-bar {
          height: 100%;
          border-radius: 2px;
          transition: width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          z-index: 1;
        }

        @keyframes grid-drift {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }

        .grid-bg {
          background-image:
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: grid-drift 30s linear infinite;
        }

        .section-line {
          width: 3px;
          border-radius: 2px;
          flex-shrink: 0;
          align-self: stretch;
        }

        .icon-wrap {
          transform: translateZ(30px);
        }

        .glow-border {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }

        .tech-card:hover .glow-border {
          opacity: 1;
        }
      `}</style>

      {/* Grid background */}
      <div className="grid-bg fixed inset-0 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 ">

        {/* Technology Sections */}
        {technologies.map((tech, sIdx) => (
          <div key={sIdx} className="mb-28">

            {/* Section Header */}
            <div className="flex items-stretch gap-4 mb-10">
              <div className="section-line" style={{ background: tech.accent }} />
              <div>
                <p
                  className="font-inter mb-2 uppercase tracking-widest text-xs"
                  style={{ color: tech.accent }}
                >
                  {tech.icon}&nbsp;&nbsp;{String(sIdx + 1).padStart(2, '0')}
                </p>
                <h2
                  className="font-title font-black text-4xl md:text-6xl text-white leading-none"
                >
                  {tech.category}
                </h2>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {tech.items.map((item, iIdx) => {
                const cardKey = `${sIdx}-${iIdx}`;
                const isHovered = hoveredCard === cardKey;

                return (
                  <div
                    key={iIdx}
                    ref={el => cardRefs.current[cardKey] = el}
                    className="tech-card rounded-2xl cursor-pointer relative"
                    style={{ border: `1px solid rgba(255,255,255,0.07)` }}
                    onMouseMove={(e) => handle3DMove(e, cardKey)}
                    onMouseEnter={() => setHoveredCard(cardKey)}
                    onMouseLeave={() => handleMouseLeave(cardKey)}
                  >
                    {/* Hover glow border */}
                    <div
                      className="glow-border rounded-2xl"
                      style={{ boxShadow: `inset 0 0 0 1px ${tech.accent}50` }}
                    />

                    <div className="card-inner p-7">

                      {/* Top row: icon + level badge */}
                      <div className="flex items-start justify-between mb-5">
                        <div
                          className="icon-wrap w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                          style={{
                            background: `linear-gradient(135deg, ${tech.accent}22, ${tech.accent}0a)`,
                            border: `1px solid ${tech.accent}30`,
                            color: tech.accent,
                          }}
                        >
                          {item.icon}
                        </div>
                        <div
                          className="font-title text-xs px-2.5 py-1 rounded-full font-bold"
                          style={{
                            background: `${tech.accent}18`,
                            color: tech.accent,
                            border: `1px solid ${tech.accent}28`,
                          }}
                        >
                          {item.level}%
                        </div>
                      </div>

                      {/* Name */}
                      <h3 className="font-title font-bold text-xl text-white mb-2 leading-tight">
                        {item.name}
                      </h3>

                      {/* Description */}
                      <p className="font-inter text-sm text-gray-400 leading-relaxed mb-6 font-light">
                        {item.description}
                      </p>

                      {/* Progress bar */}
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="font-inter text-gray-600 uppercase tracking-wider text-xs">
                            Proficiency
                          </span>
                          <span
                            className="font-title text-xs font-bold"
                            style={{ color: tech.accent }}
                          >
                            {item.level >= 90 ? 'EXPERT' : item.level >= 80 ? 'ADVANCED' : 'SKILLED'}
                          </span>
                        </div>
                        <div className="shimmer-bar h-1">
                          <div
                            className="fill-bar"
                            style={{
                              width: isHovered ? `${item.level}%` : '0%',
                              background: `linear-gradient(90deg, ${tech.accent}80, ${tech.accent})`,
                              boxShadow: `0 0 10px ${tech.accent}80`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Stats row */}
                      <div
                        className="grid grid-cols-3 gap-3 mt-6 pt-5"
                        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                      >
                        {[
                          { val: `${Math.floor(item.level / 10)}+`, label: 'Projects' },
                          { val: `${Math.floor(item.level / 25)}yr`, label: 'Experience' },
                          { val: 'A+', label: 'Grade' },
                        ].map((stat, si) => (
                          <div key={si} className="text-center">
                            <div
                              className="font-title text-base font-bold mb-1"
                              style={{ color: tech.accent }}
                            >
                              {stat.val}
                            </div>
                            <div className="font-inter text-xs text-gray-600 uppercase tracking-wider">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

      
      </div>
    </div>
  );
}