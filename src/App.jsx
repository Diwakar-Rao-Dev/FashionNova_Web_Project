import Category from './Category/Category';
import Footer from './Footer/Footer'
import HeroSection from './HeroSection/HeroSection'
import Navbar from './Navbar/Navbar'
import OurCustomerSay from './OurCustomerSay/OurCustomerSay';
import TopNavbar from "./TopNavbar/TopNavbar";
import TopSellingProduct from './TopSellinggProduct/TopSellingProduct';
import TrendingProduct from './TrendingProduct/TrendingProduct';
import WhyShop from './WhyShop/WhyShop';

function App() {
  return (
    <>
    <TopNavbar/>
    <Navbar/>
    <HeroSection/>
    <Category/>
    <TrendingProduct/>
    <TopSellingProduct/>
    <WhyShop/>
    <OurCustomerSay/>
    <Footer/>
    </>
  );
}
export default App;
