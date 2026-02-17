import React from 'react';

const MissionVisionValues = () => {
  const sections = [
    {
      title: "OUR MISSION",
      icon: "🎯",
      content: "To deliver innovative solutions that transform businesses and empower people to achieve their full potential through cutting-edge technology and exceptional service.",
      color: "from-blue-500/20 to-transparent"
    },
    {
      title: "OUR VISION",
      icon: "🔭",
      content: "To be the global leader in technological innovation, creating a future where technology seamlessly integrates with human needs and drives positive change worldwide.",
      color: "from-blue-600/20 to-transparent"
    },
    {
      title: "OUR VALUES",
      icon: "💎",
      values: [
        { name: "Innovation", desc: "Constantly pushing boundaries and exploring new possibilities" },
        { name: "Integrity", desc: "Operating with transparency, honesty, and ethical principles" },
        { name: "Excellence", desc: "Delivering exceptional quality in everything we do" },
        { name: "Collaboration", desc: "Working together to achieve extraordinary results" },
        { name: "Impact", desc: "Creating meaningful change that benefits our clients and communities" }
      ],
      color: "from-blue-700/20 to-transparent"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 
          className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white via-[#4795fe] to-white bg-clip-text text-transparent"
          style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
        >
          WHO WE ARE
        </h1>
        <p className="text-gray-400 text-lg font-['Inter']">
          Driving the future through purpose, vision, and unwavering values
        </p>
      </div>

      {/* Mission & Vision Cards */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 mb-12">
        {sections.slice(0, 2).map((section, index) => (
          <div 
            key={index}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#4795fe]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl" />
            <div className="relative bg-gradient-to-br from-gray-900 to-black border border-[#4795fe]/30 rounded-2xl p-8 hover:border-[#4795fe]/60 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl">{section.icon}</span>
                <h2 
                  className="text-3xl font-bold text-[#4795fe]"
                  style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                >
                  {section.title}
                </h2>
              </div>
              <p className="text-gray-300 leading-relaxed font-['Inter'] text-lg">
                {section.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Values Section */}
      <div className="max-w-7xl mx-auto">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-[#4795fe]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl" />
          <div className="relative bg-gradient-to-br from-gray-900 to-black border border-[#4795fe]/30 rounded-2xl p-8 hover:border-[#4795fe]/60 transition-all duration-300">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl">💎</span>
              <h2 
                className="text-3xl font-bold text-[#4795fe]"
                style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
              >
                OUR VALUES
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sections[2].values.map((value, idx) => (
                <div 
                  key={idx}
                  className="bg-black/50 border border-gray-800 rounded-xl p-6 hover:border-[#4795fe]/50 transition-all duration-300 hover:transform hover:scale-105"
                >
                  <h3 
                    className="text-xl font-bold mb-2 text-[#4795fe]"
                    style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
                  >
                    {value.name}
                  </h3>
                  <p className="text-gray-400 font-['Inter'] text-sm">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4795fe]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#4795fe]/5 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default MissionVisionValues;