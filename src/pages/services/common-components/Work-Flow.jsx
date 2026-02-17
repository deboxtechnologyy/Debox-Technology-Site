import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// WorkflowTimeline.jsx - Reusable Component
const WorkflowTimeline = ({ 
  steps, 
  title, 
  subtitle, 
  primaryColor = 'white',
  secondaryColor = '#fbbf24',
  ctaText = 'Get Started',
  onCtaClick = () => {}
}) => {
  const [selectedStep, setSelectedStep] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const timelineRef = useRef(null);
  const wrapperRef = useRef(null);

  const handlePrev = () => {
    if (selectedStep > 0) {
      setSelectedStep(selectedStep - 1);
    }
  };

  const handleNext = () => {
    if (selectedStep < steps.length - 1) {
      setSelectedStep(selectedStep + 1);
    }
  };

  const handleStepClick = (index) => {
    setSelectedStep(index);
  };

  useEffect(() => {
    if (wrapperRef.current && timelineRef.current) {
      const wrapperWidth = wrapperRef.current.offsetWidth;
      const stepElements = timelineRef.current.querySelectorAll('.timeline-step');
      
      if (stepElements[selectedStep]) {
        const stepLeft = stepElements[selectedStep].offsetLeft;
        const newTranslate = Math.max(
          Math.min(0, -(stepLeft - wrapperWidth / 2 + 50)),
          wrapperWidth - timelineRef.current.offsetWidth
        );
        setTranslateX(newTranslate);
      }
    }
  }, [selectedStep]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedStep]);

  const fillPercentage = ((selectedStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-black py-6 sm:py-8 md:py-20 px-3 sm:px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-20">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 sm:mb-6 px-2 "
                                  style={{ fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"}}>
            {title.beforeHighlight}{' '}
            <span style={{ color: primaryColor }}>{title.highlight}</span>
          </h1>
          <p className="text-base sm:text-lg text-white px-4"
                                   style={{ fontFamily: "'inter', serif" }}

           >{subtitle}</p>
        </div>

        {/* Timeline */}
        <div className="relative bg-zinc-800 rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
          <div className="relative h-20 sm:h-24 mb-6 sm:mb-8" ref={wrapperRef}>
            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              disabled={selectedStep === 0}
              className={`absolute left-0 top-15 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                selectedStep === 0
                  ? 'border-gray-300 text-gray-300 cursor-not-allowed'
                  : 'border-blue-500 text-[#4795fe] hover:bg-blue-500 hover:text-white'
              }`}
            >
              <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
            </button>

            <button
              onClick={handleNext}
              disabled={selectedStep === steps.length - 1}
              className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                selectedStep === steps.length - 1
                  ? 'border-gray-300 text-gray-300 cursor-not-allowed'
                  : 'border-[#4795fe] text-[#4795fe] hover:bg-[#4795fe] hover:text-white'
              }`}
            >
              <ChevronRight size={16} className="sm:w-5 sm:h-5" />
            </button>

            {/* Timeline Track */}
            <div className="absolute left-14 right-14 sm:left-12 sm:right-12 top-15 -translate-y-1/2 overflow-hidden">
              <div
                ref={timelineRef}
                className="relative transition-transform duration-500 ease-out"
                style={{ transform: `translateX(${translateX}px)` }}
              >
                {/* Background Line */}
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white -translate-y-1/2 -ml-23" />
                
                {/* Progress Line */}
                <div
                  className="absolute top-1/2 left-0 h-0.5 -translate-y-1/2 transition-all duration-500 -ml-23"
                  style={{ width: `${fillPercentage}%`, backgroundColor: primaryColor }}
                />

                {/* Steps */}
                <div className="relative flex justify-between mb-4" style={{ width: '100%', minWidth: '400px' }}>
                  {steps.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <div
                        key={step.id}
                        className="timeline-step flex flex-col items-center cursor-pointer"
                        onClick={() => handleStepClick(index)}
                      >
                        <span className="text-[10px] sm:text-xs font-medium text-white mb-1 sm:mb-2 whitespace-nowrap"
                        style={{ fontFamily: "'inter', sans-serif" }}
                        >
                          {step.date}
                        </span>
                        <div
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                            index === selectedStep
                              ? 'text-white scale-110'
                              : index < selectedStep
                              ? 'text-white'
                              : 'bg-white border-gray-600 text-gray-800'
                          }`}
                          style={
                            index <= selectedStep
                              ? { backgroundColor: primaryColor, borderColor: primaryColor }
                              : {}
                          }
                        >
                          <Icon size={20} className="sm:w-6 sm:h-6" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative overflow-hidden" style={{ minHeight: '200px' }}>
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.id}
                  className={`absolute inset-0 transition-all duration-500 ${
                    index === selectedStep
                      ? 'opacity-100 translate-x-0'
                      : index < selectedStep
                      ? 'opacity-0 -translate-x-full'
                      : 'opacity-0 translate-x-full'
                  }`}
                >
                  <div className="text-center max-w-4xl mx-auto px-2 sm:px-4 mt-4">
              
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#ffffff] mb-3 sm:mb-4"
                    style={{  fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"}}>
                      {step.title}
                    </h2>
                    <p className="text-sm sm:text-base md:text-xl text-white leading-relaxed"
                    style={{ fontFamily: "'inter', serif" }} >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress Indicator */}
          <div className="flex justify-center gap-1.5 sm:gap-2 ">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => handleStepClick(index)}
                className={`h-1.5 sm:h-2 rounded-full transition-all ${
                  index === selectedStep ? 'w-6 sm:w-8' : 'w-1.5 sm:w-2 bg-gray-300 hover:bg-gray-400'
                }`}
                style={index === selectedStep ? { backgroundColor: primaryColor } : {}}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
    
      </div>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Lora:wght@400;500;600;700&display=swap');
        `}
      </style>
    </div>
  );
};

export default WorkflowTimeline;