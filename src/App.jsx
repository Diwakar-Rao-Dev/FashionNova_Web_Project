import About from './About/About.jsx';
import CTA from './CTA/CTA.jsx';
import Footer from './Footer/Footer.jsx';
import HeroSection from './Herosection/Herosection.jsx'
import OurDestination from './OurDestinations/OurDestination.jsx';
import OurTravelerSay from './OurTravelerSay/OurTravelerSay.jsx';
import WhyChooseUs from './WhyChooseUs/WhyChooseUs.jsx';

function App() {
  return (
    <>
      <HeroSection />
      <About/>
      <OurDestination/>
      <WhyChooseUs/>
      <OurTravelerSay/>
      <CTA/>
      <Footer/>
    </>
  );
}
export default App;

