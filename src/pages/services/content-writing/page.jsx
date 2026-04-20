import React from 'react';
import { AboutSection } from '../common-components/About';
import { aboutData } from './data';
import FeatureCard from '../common-components/Why-It-Matters';
import { cardsData } from './data';
import KeypointsCard from '../common-components/Keypoints';
import { keypointsData } from './data';
import { useState } from 'react';
import PricingCard from '../common-components/Packages';
import { pricingPlans } from './data';
import WorkflowCard from '../common-components/Work-Flow';
import {taxiServiceData } from './data';


function ContentPage() {
   const handleGetStarted = () => {
    console.log('Get Started clicked');
    // Add your navigation or action here
  };

  const handleViewDocs = () => {
    console.log('View Documentation clicked');
    // Add your navigation or action here
  };
    const [hoveredCard, setHoveredCard] = useState(null);
       React.useEffect(() => {
        window.scrollTo(0, 0);
      }, []);
  return (
    <>
      <div>
        

            <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');
        `}
      </style>
      
      
        <AboutSection sections={aboutData} interval={5000} />

    

        
           <WorkflowCard 
       steps={taxiServiceData.steps}
      title={taxiServiceData.title}
      subtitle={taxiServiceData.subtitle}
      primaryColor={taxiServiceData.primaryColor}
      secondaryColor={taxiServiceData.secondaryColor}
      ctaText={taxiServiceData.ctaText}
    
    /> 
         


             <div className="py-20 px-7 bg-[#000000]">
          <div className="mb-16 text-center">
            <h2 className="text-6xl text-white font-bold mb-4"
            style={{
              fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"
            }}>Why {''}
            <span className='text-[#4795fe]'>It Matters</span></h2>
            <p className="text-gray-400 text-lg">Discover the impact of our services on your business growth</p>
          </div>
          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-5">
            
            {cardsData.map((card, index) => (
              <FeatureCard key={index} card={card} index={index} />
            ))}
          </div>
        </div>
         
         
                <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center p-4 py-10">
      <div className="max-w-7xl w-full">
   
      {/* <div className="mb-20"> */}
         <KeypointsCard 
         
        keypoints={keypointsData}
        onPrimaryClick={handleGetStarted}
        onSecondaryClick={handleViewDocs}
      />
      </div>
      
     
      </div>
      </div>

      <div className="min-h-screen bg-black py-16 px-4 sm:px-6 lg:px-8">
        
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold font-serif text-white mb-4"
          style={{
            fontFamily:"'Orbitron', 'Rajdhani', 'Exo 2', sans-serif"
          }}>Choose <span className='text-[#4795fe]'> Your Plan</span></h2>
          <p className="text-gray-400 text-lg">Select the perfect package for your business needs</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6  mx-auto">
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={index}
              plan={plan}
              isHovered={hoveredCard === index}
              onHover={() => setHoveredCard(index)}
              onLeave={() => setHoveredCard(null)}
            />
          ))}
        </div>
      </div>
    </div>

    </>
  );
}

export default ContentPage;
