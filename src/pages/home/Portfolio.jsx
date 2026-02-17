import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PortfolioSection() {
  const canvasRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: true });
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const projects = [
    {
      id: 1,
      title: 'Learning Saint',
      subtitle: 'Leading EdTech Course Provider',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
      gradient: 'from-purple-900/40 to-pink-900/40'
    },
    {
      id: 2,
      title: 'HRMS PORTAL',
      subtitle: 'Complete HR Management Solution',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      gradient: 'from-gray-800/40 to-gray-900/40'
    },
    {
      id: 3,
      title: 'Learning Platform',
      subtitle: 'Interactive Online Education',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop',
      gradient: 'from-orange-900/40 to-yellow-900/40'
    },
    {
      id: 4,
      title: 'E-Commerce Hub',
      subtitle: 'Modern Shopping Experience',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      gradient: 'from-blue-900/40 to-cyan-900/40'
    }
  ];

  // Check scroll position to enable/disable navigation buttons
  const checkScrollPosition = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    setCanScroll({
      left: scrollLeft > 0,
      right: scrollLeft < scrollWidth - clientWidth - 10
    });
  };

  // Scroll handler
  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const cardWidth = container.querySelector('.project-card')?.offsetWidth || 500;
    const gap = 24; // 1.5rem = 24px
    const scrollAmount = cardWidth + gap;

    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  // Mouse drag scroll handlers
  const handleMouseDown = (e) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    setIsDragging(true);
    setStartX(e.pageX - container.offsetLeft);
    setScrollLeft(container.scrollLeft);
    container.style.cursor = 'grabbing';
    container.style.userSelect = 'none';
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    
    const container = scrollContainerRef.current;
    if (!container) return;
    
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 2; // Multiply by 2 for faster scrolling
    container.scrollLeft = scrollLeft - walk;
  };

  // Canvas animation effect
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

  // Add scroll event listener
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    checkScrollPosition();
    container.addEventListener('scroll', checkScrollPosition);
    window.addEventListener('resize', checkScrollPosition);

    return () => {
      container.removeEventListener('scroll', checkScrollPosition);
      window.removeEventListener('resize', checkScrollPosition);
    };
  }, []);

  return (
    <div 
      className="bg-black min-h-screen py-20 px-6 relative overflow-hidden"
      style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
    >
      {/* Animated Canvas Background */}


      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Text Section - Left Side */}
          <div className="lg:col-span-3 space-y-10">
            <div>
              <p className="text-white text-sm mb-4 tracking-widest">Portfolio</p>
              <h2 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Our <span className="text-[#4795fe]">Work</span>
              </h2>
              <p className="text-white text-md leading-relaxed mb-8 text-justify"
                style={{ fontFamily: 'Inter, sans-serif' }}>
                Explore how Debox Technology empowers businesses with innovative, data-driven digital solutions. From brand visibility to measurable growth, we help companies stay ahead in an ever-evolving digital world.
              </p>
              
              <button 
                className="group flex items-center gap-3 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:gap-5"
                style={{ backgroundColor: '#4795fe', color: 'white' }}
              >
                View All
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Cards Section - Right Side */}
          <div className="lg:col-span-9 relative">
            {/* Navigation Buttons */}
        

            {/* Scrollable Cards Container */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-thin scrollbar-thumb-[#4795fe] scrollbar-track-transparent"
              style={{
                scrollSnapType: 'x mandatory',
                WebkitOverflowScrolling: 'touch',
                cursor: 'grab'
              }}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
            >
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="project-card min-w-[300px] md:min-w-[400px] lg:min-w-[500px] h-[500px] lg:h-[500px] flex-shrink-0"
                  style={{ scrollSnapAlign: 'start' }}
                  onDragStart={(e) => e.preventDefault()}
                >
                  <div className="relative h-full w-full rounded-3xl overflow-hidden group cursor-pointer shadow-2xl select-none">
                    {/* Background Image */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}></div>
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10 z-10">
                      <h3 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-white text-base lg:text-lg opacity-90"
                        style={{ fontFamily: 'Inter, sans-serif' }}>
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Hover Effect Border */}
                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 rounded-3xl transition-all duration-300 pointer-events-none"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}