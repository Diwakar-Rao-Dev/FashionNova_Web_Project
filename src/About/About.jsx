import { ArrowRight } from "lucide-react"
import About1 from "../assets/About1.jpeg";
import About2 from "../assets/About2.jpeg";
import About3 from "../assets/About3.jpeg";


const About = () => {
  return (
    <>
    <div className="flex gap-28 pt-10 p-5">
        <div className="p-10">
            <h2 className="text-blue-950 text-5xl font-bold p-2">About <span className="text-blue-500">Us</span> </h2>
            <p className="w-110 p-2">TravelGo is your trusted travel partner, helping you explore the world with ease and comfort. We provide the best travel packages, affordable price and unforgettable experiences.</p>
            <div className="flex gap-2 bg-blue-600 h-10 w-35 items-center rounded-2xl pl-2 mt-2">
            <button className="text-white items-center">Learn More</button>
            <ArrowRight className="text-white"/>
            </div>    
        </div>    
        <div className="flex gap-2 mt-5">
          <img className="h-50 w-50 rounded-ss-4xl" src={About1} alt="" />  
          <img className="h-50 w-50 rounded-b-4xl" src={About2} alt="" />  
          <img className="h-50 w-50 rounded-e-4xl" src={About3} alt="" />  
        </div>    
    </div>    
    </>
  )
}

export default About