import React, { useRef, useEffect } from 'react';

const AboutPage = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create nodes for the technical grid
    const nodes = [];
    const nodeCount = 50;
    
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw nodes
      nodes.forEach((node, i) => {
        // Update position
        node.x += node.vx;
        node.y += node.vy;
        
        // Bounce off edges
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
        
        // Draw connections with white color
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
        
        // Draw node with white color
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
    <div 
      className="relative min-h-screen bg-black overflow-hidden"
      style={{ fontFamily: "'Orbitron', 'Exo 2', sans-serif" }}
    >
      

      {/* Content Container */}
      <div className="relative z-10 container max-w-7xl mx-auto min-h-screen flex items-center py-25">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-[#4795fe]/10 border border-[#4795fe]/30 rounded-full mb-4">
                <span className="text-[#4795fe] text-sm font-semibold">ABOUT US</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                <span className="block">Corporate & <span className='text-[#4795fe]'>Trust-Focused</span></span>
                {/* <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-[#4795fe] mt-2"> */}
                  {/* DEBOX */}
                {/* </span> */} 
                {/* <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#4795fe] to-white">
                  TECHNOLOGY */}
                {/* </span> */}
              </h1>
              
              <div className="h-1 w-24 bg-gradient-to-r from-white to-[#4795fe] mt-6"></div>
            </div>

            <p className="text-gray-300 text-lg lg:text-xl leading-relaxed mt-6"
            style={
              {
              fontFamily: 'Inter, sans-serif'
              }
            }>
              We are a team of digital innovators passionate about transforming businesses through 
              cutting-edge marketing strategies. Our mission is to blend creativity with technology 
              to deliver exceptional results that drive sustainable growth.
            </p>

      

            <div className="flex flex-wrap gap-4 pt-5">
              <button className="px-8 py-4 bg-white  text-black font-semibold rounded-lg hover:from-gray-100 hover:to-[#5da5ff] transition-all duration-300 ">
                Work With Us
              </button>
              <button className="px-8 py-4 border-2 border-[#4795fe] text-[#4795fe] font-semibold rounded-lg hover:bg-[#4795fe] hover:text-white transition-all duration-300">
                Our Story
              </button>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative mt-12 lg:mt-0">
            <div className="relative group">
              {/* Glowing effect */}
              <div className="absolute -inset-1 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              
              {/* Image container */}
              <div className="relative rounded-lg overflow-hidden">
                <img
                  src="/welcome/welcome1.svg"
                  alt="Debox Technology Team"
                  className="w-full h-auto rounded-lg object-cover"
                />
              </div>
              
            
            </div>
          </div>

        </div>
      </div>

    
    </div>
  );
};

export default AboutPage;