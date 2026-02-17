import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Banner from './pages/home/Banner'
import Navbar from './common-component/Navbar'
// import Mouse from './common-component/Mouse'
import WelcomeSection from './pages/home/WekcomeSection'
import StatsSection from './pages/home/StatsSection'
import Portfolio from './pages/home/Portfolio'
import Testimonal from './pages/home/Testimonal'
import Footer from './common-component/Footer'
import ServiceSection from './pages/home/Services'
import WhyChooseUs from './pages/home/WhyChooseUs'
import ContactPage from './pages/contact/Contact'
import Portfolio1 from './pages/portfolio/Portfolio'
import TechnologyPage from './pages/technology/Technology'
import About from './pages/about/About'
import CareerPage from './pages/about/CareerPage'
import DeboxTechnologyCards from './pages/home/Technology'
import DigitalMarketingBlog from './pages/home/Blog'
import AdvertisementPage from './pages/services/advertisment/page'
import BlogFrontend from './pages/blog/Blog'
import Banner1 from './pages/services/common-components/Banner'
import GoogleListing from './pages/services/google-listing/page'
import SearchEngineOptimization from './pages/services/search-engine-optimization/page'
import SocialMediaMarketing from './pages/services/social-media-marketing/page'
import WebsiteDevelopment from './pages/services/website-development/page'
import WebsiteMaintenance from './pages/services/website-maintenance/page'
import GraphicDesign from './pages/services/graphic-design/page'
import OurTeam from './pages/about/Team'
function App() {
  return (
    <Router>
      <Navbar/>

      <Routes>
        <Route path="/" element={
          <div>
           <Banner />
          <WelcomeSection/>
          <StatsSection/>
          <ServiceSection/>
          <Portfolio/>
          <WhyChooseUs/>
       <DeboxTechnologyCards/>
       <DigitalMarketingBlog/>
          <Testimonal/>
          </div>} />

          <Route path="/contact" element={
            <ContactPage/>
          }/>

        <Route path='/portfolio' element={
          <Portfolio1/>
        }/>

        <Route path='/technology' element={
          <TechnologyPage/>
        }/>


        <Route path='/about' element={
          <About/>
        }/>

        <Route path="/career-page" element={
          <CareerPage/>
        }/>

        <Route path="/services/advertisement" element={
          <div>
            <Banner1
              title="Revolutionize Your Advertising"
              description="Experience the future of digital marketing with our cutting-edge solutions designed to maximize your ROI and drive unparalleled growth."/>
             <AdvertisementPage/>
          </div>
         
        }/>

                <Route path="/services/google-listing" element={
          <div>
            <Banner1
              title="Dominate Google Search & Maps"
              description="Optimize your Google Business Profile to rank higher, attract local customers, and generate consistent leads."/>
             <GoogleListing/>
          </div>
         
        }/>
                <Route path="/services/graphic-design" element={
          <div>
            <Banner1
              title="Revolutionize Your Advertising"
              description="Experience the future of digital marketing with our cutting-edge solutions designed to maximize your ROI and drive unparalleled growth."/>
             <GraphicDesign/>
          </div>
         
        }/>

          <Route path="/services/search-engine-optimization" element={    
          <div>
            <Banner1
              title="Revolutionize Your Advertising"
              description="Experience the future of digital marketing with our cutting-edge solutions designed to maximize your ROI and drive unparalleled growth."/>
             <SearchEngineOptimization/>
          </div>
          
          }/>

          <Route path="/services/social-media-marketing" element={
          <div>
            <Banner1
              title="Revolutionize Your Advertising"
              description="Experience the future of digital marketing with our cutting-edge solutions designed to maximize your ROI and drive unparalleled growth."/>
             <SocialMediaMarketing/>
          </div>
          
          }/>

          <Route path="/services/website-development" element={
          <div>
            <Banner1
              title="Revolutionize Your Advertising"
              description="Experience the future of digital marketing with our cutting-edge solutions designed to maximize your ROI and drive unparalleled growth."/>
             <WebsiteDevelopment/>
          </div>
          
          }/>

          <Route path="/services/website-maintenance" element={
          <div>
            <Banner1
              title="Revolutionize Your Advertising"
              description="Experience the future of digital marketing with our cutting-edge solutions designed to maximize your ROI and drive unparalleled growth."/>
             <WebsiteMaintenance/>
          </div>
          
          }/> 
          

        <Route path="/blog" element={
          <BlogFrontend/>
        }/>
        <Route path="/our-team" element={
          <OurTeam/>
        }/>
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App
