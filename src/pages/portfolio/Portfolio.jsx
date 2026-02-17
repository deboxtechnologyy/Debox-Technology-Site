import React, { useState, useEffect } from 'react';
import { projects } from './data';
import { ChevronLeft, ChevronRight } from 'lucide-react';
// import Popupp from './Popup';
import { Link } from 'react-router-dom';

const ProjectCard = ({ title, description, image, tags, link }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!isHovered) return;
    
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = (y - centerY) / 15;
    const rotateYValue = (centerX - x) / 15;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [activeCard, setActiveCard] = useState(null);
  
    useEffect(() => {
      const handleMouseMove = (e) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Link to={link} target="_blank" rel="noopener noreferrer">
      
       
      <div 
        className="group relative overflow-hidden rounded-2xl hover:rounded-2xl transition-all duration-500 ease-out cursor-pointer h-96"
        style={{
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: 'preserve-3d',
          overflow: "hidden"
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      >
          
        
        {/* Project Image - Full Coverage */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 rounded-2xl group-hover:rounded-2xl group-hover:scale-90"
          />
          {/* Subtle Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-50 group-hover:rounded-2xl hover:rounded-2xl rounded-2xl" />
          <div className="absolute inset-0 py-4 px-6 rounded-2xl group-hover:hidden">
            {/* <h1 className="absolute bottom-4 left-4 text-white text-md font-light z-10 drop-shadow-md backdrop-blur-2xl rounded-2xl p-4">{title}</h1> */}
          </div>
        </div>
        
        {/* Hover Overlay with Details */}
        <div 
          className={`absolute inset-0 bg-zinc-800 backdrop-blur-2xl flex flex-col items-center rounded-2xl justify-center hover:rounded-2xl ${
            isHovered ? 'opacity-100' : 'opacity-10 pointer-events-none'
          }`}
        >
          <div className={`transform transition-all duration-700 ease-out flex flex-col items-center ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-5'}`}>
            <h3 
              className="text-white text-3xl font-bold mb-4 text-center"
              style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif" }}
            >
              {title}
            </h3>
            <p 
              className="text-gray-300 text-center mb-6 text-sm leading-relaxed max-w-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {description}
            </p>
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {tags.map((tag, idx) => (
                <span 
                  key={idx} 
                  className="px-3 py-1 text-xs font-medium text-white rounded-full backdrop-blur-sm border"
                  style={{ 
                    backgroundColor: 'rgba(71, 149, 254, 0.1)',
                    borderColor: '#4795fe',
                    fontFamily: "'Inter', sans-serif"
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <button 
              className="text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg transform hover:scale-105"
              style={{ 
                backgroundColor: '#4795fe',
                fontFamily: "'Inter', sans-serif"
              }}
            >
              View Project
            </button>
          </div>
        </div>
      
      </div>
    </Link>
  );
};   

export default function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 9;

  // Calculate pagination values
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = projects.slice(indexOfFirstProject, indexOfLastProject);
  const totalPages = Math.ceil(projects.length / projectsPerPage);

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
  

  return (
    
    <div className="min-h-screen bg-black py-25 px-4 sm:px-6 lg:px-8 ">
      {/* <Popupp /> */}

  
  <div className="relative mb-8 sm:mb-12 lg:mb-16 rounded-xl sm:rounded-2xl overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=400&fit=crop"
              alt="Contact Banner"
              className="w-full h-full object-cover"
            />
            {/* Black Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60"></div>
          </div>

          {/* Content on top of image */}
          <div className="relative z-10 text-center py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-gray-300 mb-4 sm:mb-6 "
              style={{
                fontFamily: "'Orbitron', 'Exo 2', sans-serif",
              }}
            >
            Live & Deployed Projects
            </h1>
            <p
              className="text-gray-300 max-w-3xl mx-auto leading-relaxed text-xs sm:text-sm px-2"
              style={{
                fontFamily: "'inter',sans-serif",
              }}
            >
              Have a question, idea, or project in mind? We'd love to hear from
              you. Reach out to us anytime and our team will get back to you
              with the right support, guidance, and solutions you need.
            </p>
          </div>
        </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 rounded-2xl mt-10">
        {currentProjects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            image={project.image}
            tags={project.tags}
            link={project.link}
          />
        ))}
      </div>
      
      
      <div className="max-w-7xl mx-auto mt-12 flex items-center justify-center gap-2">
        <button
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
          className="p-2 rounded-lg text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          style={{ backgroundColor: currentPage === 1 ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.1)' }}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => goToPage(pageNumber)}
              className="px-4 py-2 rounded-lg font-medium transition-all duration-300 text-white"
              style={{
                backgroundColor: currentPage === pageNumber ? '#4795fe' : 'rgba(255, 255, 255, 0.1)',
                fontFamily: "'Inter', sans-serif"
              }}
            >
              {pageNumber}
            </button>
          ))}
        </div>

        <button
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <style jsx>
{
    `        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@400;700&family=Exo+2:wght@400;700&display=swap');
`
}
      </style>
    </div>
  );
}