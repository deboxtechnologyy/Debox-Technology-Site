import React  from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Banner from './pages/home/Banner'
import Navbar from './common-component/Navbar'
// import Mouse from './common-component/Mouse'
import WelcomeSection from './pages/home/WekcomeSection'
import StatsSection from './pages/home/StatsSection'
//import Portfolio from './pages/home/Portfolio'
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
import BlogDetails from './pages/blog/BlogDetails'
import Banner1 from './pages/services/common-components/Banner'
import GoogleListing from './pages/services/google-listing/page'
import SearchEngineOptimization from './pages/services/search-engine-optimization/page'
import SocialMediaMarketing from './pages/services/social-media-marketing/page'
import WebsiteDevelopment from './pages/services/website-development/page'
import WebsiteMaintenance from './pages/services/website-maintenance/page'
import GraphicDesign from './pages/services/graphic-design/page'
import OurTeam from './pages/about/Team'
import PrivacyPolicy from './pages/policy/PrivacyPolicy'
import RefundPolicy from './pages/policy/ReturnPolicy'
import TermsAndConditions from './pages/policy/TermCondition'
import ContentPage from './pages/services/content-writing/page'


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
          {/* <Portfolio/> */}
          <WhyChooseUs/>
       <DeboxTechnologyCards/>
       <DigitalMarketingBlog/>
          <Testimonal/>
          </div>} />

          <Route path="/contact" element={
            <div>
                            <Banner1
              title="Contact Us"
              description="Get in touch with our team to discuss your project needs and explore how we can help you achieve your goals."/>
            <ContactPage/>
            </div>
          }/>

        <Route path='/portfolio' element={
          <div>
                          <Banner1
              title="Revolutionize Your Portfolio"
              description="Showcase your work in the most impactful way with our expert portfolio design services."/>
          <Portfolio1/>
          </div>
        }/>

        <Route path='/technology' element={
          <div>
                          <Banner1
              title="Revolutionize Your Technology"
              description="Discover the latest advancements in technology that can transform your business operations and drive innovation."/>
          <TechnologyPage/>
          </div>
        }/>


        <Route path='/about' element={
          <div>
                        <Banner1
              title="About Us"
              description="Learn more about our company, mission, and values that drive our success."/>
          <About/>
          </div>
        }/>

        <Route path="/career-page" element={
          <div>
                          <Banner1
              title="Join Our Team of Innovators"
              description="Explore exciting career opportunities with our dynamic team of professionals."/>
          <CareerPage/>
          </div>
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
              title="Revolutionize Your Graphic Design"
              description="Transform your visual identity with our cutting-edge graphic design services tailored to your brand."/>
             <GraphicDesign/>
          </div>
         
        }/>

          <Route path="/services/search-engine-optimization" element={    
          <div>
            <Banner1
              title="Revolutionize Your Search Engine Visibility"
              description="Improve your website's ranking and visibility on search engines with our expert SEO strategies."/>
             <SearchEngineOptimization/>
          </div>
          
          }/>

          <Route path="/services/social-media-marketing" element={
          <div>
            <Banner1
              title="Revolutionize Your Social Media Presence"
              description="Boost your brand visibility and engagement with our expert social media marketing strategies."/>
             <SocialMediaMarketing/>
          </div>
          
          }/>

          <Route path="/services/website-development" element={
          <div>
            <Banner1
              title="Develop Your Website with Us"
              description="Our expert team will build a custom website tailored to your business needs and goals."/>
             <WebsiteDevelopment/>
          </div>
          
          }/>

          <Route path="/services/website-maintenance" element={
          <div>
            <Banner1
              title="Maintain Your Website Effectively"
              description="Keep your website secure, up-to-date, and performing at its best with our professional maintenance services."/>
             <WebsiteMaintenance/>
          </div>
          
          }/> 

              <Route path="/services/content-writing" element={
   <div>
  <Banner1
    title="Powerful Content That Grows Your Business"
    description="Engage your audience and boost your online presence with high-quality, SEO-optimized content tailored to your brand."
  />
  <ContentPage/>
</div>
          
          }/> 
          

        <Route path="/blog" element={
          <div>
             <Banner1
               title="Our Blog"
               description="Explore our latest insights, industry trends, and expert opinions on digital marketing and web development."/>
          <BlogFrontend/>
          </div>
        }/>
        <Route path="/blog/:id" element={
          <div>
            <Banner1
              title="Blog Details"
              description="Read detailed insights and updates from our latest blog posts."/>
            <BlogDetails />
          </div>
        }/>
        <Route path="/our-team" element={
          <div>
            <Banner1
              title="Our Team"
              description="Meet the talented professionals behind our success."/>
            <OurTeam/>
          </div>
        }/>

        <Route path="/policy/privacyPolicy" element={
  <div>
    <Banner1 title="Privacy Policy" description="Read our privacy policy."/>
    <PrivacyPolicy/>
  </div>
}/>

{/* <Route path="policy/termcondition" element={
  <div>
    <Banner1 title="Terms and Conditions" description="Read our terms and conditions."/>
    <TermsAndConditions/>
  </div>
}/> */}

{/* <Route path="/policy/returnPolicy" element={
  <div>
    <Banner1 title="Refund & Return Policy" description="Read our refund and return policy."/>
    <RefundPolicy/>
  </div>
}/> */}
      </Routes>
      <Footer/>
    </Router>
  )
}

export default App
