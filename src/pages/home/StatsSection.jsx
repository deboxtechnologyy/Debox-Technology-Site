import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, Users, Globe, Award } from 'lucide-react';

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    projects: 0,
    users: 0,
    countries: 0,
    satisfaction: 0
  });
  
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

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
    if (!isVisible) return;

    const targets = {
      projects: 1200,
      users: 450,
      countries: 25,
      satisfaction: 98
    };

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        projects: Math.floor(targets.projects * progress),
        users: Math.floor(targets.users * progress),
        countries: Math.floor(targets.countries * progress),
        satisfaction: Math.floor(targets.satisfaction * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(targets);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible]);

  const stats = [
    {
      icon: TrendingUp,
      value: counts.projects.toLocaleString(),
      suffix: '+',
      label: 'Projects Deployed',
      color: '#4795fe',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: Users,
      value: counts.users.toLocaleString(),
      suffix: '+',
      label: 'Active Users',
      color: '#4795fe',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: Globe,
      value: counts.countries.toLocaleString(),
      suffix: '+',
      label: 'Countries Served',
      color: '#4795fe',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: Award,
      value: counts.satisfaction.toLocaleString(),
      suffix: '%',
      label: 'Client Satisfaction',
      color: '#4795fe',
      bgColor: 'bg-blue-500/10'
    }
  ];

  return (
    <div 
      className="bg-black py-20 px-6 relative" 
      ref={sectionRef}
      style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
    >
     
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-semibold text-white mb-4">
            Trusted by <span style={{ color: '#4795fe' }}>Leading Brands</span>
          </h2>
          <p className="text-white text-lg max-w-3xl mx-auto"
          style={
            {
                fontFamily: 'Inter, sans-serif'
            }
          }>
            Debox Technology delivers measurable growth through performance-driven digital marketing — trusted by hundreds of businesses worldwide.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="relative group"
              >
                <div className="bg-zinc-900 backdrop-blur-xl border border-zinc-800 rounded-2xl p-8 transition-all duration-300 shadow-2xl hover:scale-105">
                  {/* Icon */}
                  <div className={`${stat.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-6`}>
                    <Icon className="w-7 h-7" style={{ color: stat.color }} />
                  </div>

                  {/* Value */}
                  <div className="mb-2">
                    <span className="text-4xl lg:text-5xl font-bold text-white">
                      {stat.value}
                    </span>
                    <span className="text-3xl font-bold" style={{ color: stat.color ,
                        fontFamily: 'Inter, sans-serif'
                    }}>
                      {stat.suffix}
                    </span>
                  </div>

                  {/* Label */}
                  <p className="text-white text-sm font-medium"
                  style={
                    {
                         fontFamily: 'Inter, sans-serif' 
                    }
                  }>
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}