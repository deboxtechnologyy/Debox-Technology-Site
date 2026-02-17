import React, { useState } from 'react';

export default function TechnologyPage() {
  const [activeCard, setActiveCard] = useState(null);
  const [isHovering, setIsHovering] = useState(false);

  const technologies = [
    {
      category: "Frontend",
      gradient: "from-[#4795fe] via-[#4795fe] to-[#4795fe]",
      items: [
        { name: "React", description: "Building interactive user interfaces", level: 95, color: "#4795fe" },
        { name: "Next.js", description: "Full-stack React framework", level: 90, color: "#fff" },
        { name: "Tailwind CSS", description: "Utility-first CSS framework", level: 98, color: "#4795fe" },
        { name: "TypeScript", description: "Type-safe JavaScript", level: 92, color: "#ffffff" }
      ]
    },
    {
      category: "Backend",
      gradient: "from-[#4795fe] via-[#4795fe] to-[#4795fe]",
      items: [
        { name: "Node.js", description: "JavaScript runtime environment", level: 88, color: "#4795fe" },
        { name: "Python", description: "Versatile programming language", level: 94, color: "#ffffff" },
        { name: "GraphQL", description: "Query language for APIs", level: 85, color: "#4795fe" },
        { name: "PostgreSQL", description: "Relational database system", level: 89, color: "#ffffff" }
      ]
    },
    {
      category: "DevOps",
      gradient: "from-[#4795fe] via-[#4795fe] to-[#4795fe]",
      items: [
        { name: "Docker", description: "Containerization platform", level: 91, color: "#4795fe" },
        { name: "Kubernetes", description: "Container orchestration", level: 82, color: "#ffffff" },
        { name: "AWS", description: "Cloud computing services", level: 87, color: "#4795fe" },
        { name: "GitHub Actions", description: "CI/CD automation", level: 93, color: "#ffffff" }
      ]
    },
    {
      category: "AI & ML",
      gradient: "from-[#4795fe] via-[#4795fe] to-[#4795fe]",
      items: [
        { name: "TensorFlow", description: "Machine learning framework", level: 80, color: "#4795fe" },
        { name: "PyTorch", description: "Deep learning library", level: 84, color: "#ffffff" },
        { name: "OpenAI", description: "AI language models", level: 96, color: "#4795fe" },
        { name: "LangChain", description: "LLM application framework", level: 88, color: "#ffffff" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Advanced Styles & Fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');
          
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
          }
          
          @keyframes pulse-glow {
            0%, 100% { opacity: 0.5; filter: blur(40px); }
            50% { opacity: 0.8; filter: blur(50px); }
          }
          
          @keyframes scan-line {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100vh); }
          }
          
          @keyframes data-stream {
            0% { transform: translateY(-100%); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateY(100vh); opacity: 0; }
          }
          
          @keyframes glitch {
            0%, 100% { transform: translate(0); }
            20% { transform: translate(-2px, 2px); }
            40% { transform: translate(-2px, -2px); }
            60% { transform: translate(2px, 2px); }
            80% { transform: translate(2px, -2px); }
          }
          
          @keyframes glow-pulse {
            0%, 100% { 
              box-shadow: 0 0 15px rgba(71, 149, 254, 0.6);
            }
            50% { 
              box-shadow: 0 0 25px rgba(71, 149, 254, 1);
            }
          }
          
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
          
          .animate-pulse-glow {
            animation: pulse-glow 4s ease-in-out infinite;
          }
          
          .data-stream {
            animation: data-stream 3s linear infinite;
          }
          
          .tech-card {
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }
          
          .tech-card:hover {
            transform: translateY(-8px) scale(1.02);
          }
          
          .holographic-border {
            position: relative;
            background: linear-gradient(45deg, transparent, rgba(71, 149, 254, 0.3), transparent);
            background-size: 200% 200%;
          }
          
          @keyframes holographic {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          .text-glitch {
            position: relative;
          }
          
          .text-glitch:hover::before,
          .text-glitch:hover::after {
            content: attr(data-text);
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
          }
          
          .text-glitch:hover::before {
            animation: glitch 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite;
            color: #4795fe;
            z-index: -1;
          }
          
          .text-glitch:hover::after {
            animation: glitch 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) reverse both infinite;
            color: #00ffff;
            z-index: -2;
          }
          
          .grid-bg {
            background-image: 
              linear-gradient(rgba(71, 149, 254, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(71, 149, 254, 0.05) 1px, transparent 1px);
            background-size: 50px 50px;
            animation: grid-scroll 20s linear infinite;
          }
          
          @keyframes grid-scroll {
            0% { background-position: 0 0; }
            100% { background-position: 50px 50px; }
          }
        `}
      </style>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <div className="relative overflow-hidden min-h-screen flex items-center">
          <div className="container max-w-7xl mx-auto px-6 py-32">
            <div className="max-w-6xl">
              <div className="inline-block mb-6 px-4 py-2 border border-[#4795fe] rounded-full backdrop-blur-sm">
                <span 
                  className="text-sm tracking-widest text-[#4795fe] uppercase"
                  style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                >
                  System Status: Operational
                </span>
              </div>
              
              <h1 
                className="text-7xl md:text-9xl font-black mb-8 leading-none text-glitch"
                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
              >
                <span className="bg-gradient-to-r from-white via-[#4795fe] to-[#4795fe] bg-clip-text text-transparent">
                  TECH
                </span>
                <br />
                <span className="text-white">
                  STACK
                </span>
              </h1>
              
              <div className="flex items-center gap-4 mb-8">
                <p 
                  className="text-2xl md:text-3xl text-gray-300 max-w-3xl"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Next-generation tools engineered for <span className="text-[#4795fe] font-semibold">maximum performance</span> and <span className="text-[#4795fe] font-semibold">infinite scalability</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Categories */}
        <div className="container max-w-7xl mx-auto px-6 py-24">
          {technologies.map((tech, idx) => (
            <div key={idx} className="mb-32">
              <div className="flex items-center gap-6 mb-12">
                <div>
                  <h2 
                    className="text-5xl md:text-7xl font-black mb-2"
                    style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                  >
                    <span className={`bg-gradient-to-r ${tech.gradient} bg-clip-text text-transparent`}>
                      {tech.category}
                    </span>
                  </h2>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {tech.items.map((item, itemIdx) => (
                  <div 
                    key={itemIdx}
                    className="tech-card group relative"
                    onMouseEnter={() => {
                      setActiveCard(`${idx}-${itemIdx}`);
                      setIsHovering(true);
                    }}
                    onMouseLeave={() => {
                      setActiveCard(null);
                      setIsHovering(false);
                    }}
                  >
                    <div className="relative h-full bg-zinc-900 shadow shadow-black shadow-lg backdrop-blur-xl overflow-hidden">
                      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${tech.gradient}`} style={{ opacity: 0.05 }}></div>
                      
                      <div className="relative p-8">
                        <div className="mb-6">
                          <div className="flex items-center justify-between mb-3">
                            <h3 
                              className="text-3xl font-bold text-white"
                              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                            >
                              {item.name}
                            </h3>
                          </div>
                          <p 
                            className="text-sm text-gray-400 leading-relaxed"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {item.description}
                          </p>
                        </div>

                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span 
                              className="text-xs text-gray-500 uppercase tracking-wider"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              Proficiency
                            </span>
                            <span 
                              className="text-xs font-bold"
                              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif", color: item.color }}
                            >
                              {item.level}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full rounded-full transition-all duration-1000 ease-out"
                              style={{ 
                                width: activeCard === `${idx}-${itemIdx}` ? `${item.level}%` : '0%',
                                backgroundColor: item.color,
                                boxShadow: `0 0 10px ${item.color}`
                              }}
                            ></div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2 mt-6 pt-6 border-t border-gray-800">
                          <div className="text-center">
                            <div 
                              className="text-xl font-bold text-[#4795fe] mb-1"
                              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                            >
                              {Math.floor(item.level / 10)}+
                            </div>
                            <div 
                              className="text-xs text-gray-500"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              Projects
                            </div>
                          </div>
                          <div className="text-center">
                            <div 
                              className="text-xl font-bold text-[#4795fe] mb-1"
                              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                            >
                              {Math.floor(item.level / 5)}
                            </div>
                            <div 
                              className="text-xs text-gray-500"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              Years
                            </div>
                          </div>
                          <div className="text-center">
                            <div 
                              className="text-xl font-bold text-[#4795fe] mb-1"
                              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                            >
                              A+
                            </div>
                            <div 
                              className="text-xs text-gray-500"
                              style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                              Grade
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#4795fe] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}