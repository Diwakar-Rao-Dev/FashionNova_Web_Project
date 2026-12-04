import { Inbox, MapPin, Phone } from "lucide-react"
import Maldives from "../assets/Maldives.jpeg"

const CTA = () => {
  return (
    <>
    <section>
        <div className="flex justify-evenly p-10">
            <div>
                <h2 className="text-3xl font-bold text-blue-950 p-1">Get In Touch</h2>
                <p className="text-xl text-blue-950 p-1">Have any question? We'd love to hear from you</p>
                <ul>
                    <li className="flex gap-3 p-1"><Phone className="text-blue-500"/> +91 99999 55500</li>    
                    <li className="flex gap-3 p-1"><Inbox className="text-blue-500"/> travel@gmail.com</li>    
                    <li className="flex gap-3 p-1"><MapPin className="text-blue-500"/> 123 Travel Street, New Delhi, India</li>    
                </ul>    
            </div>

            <div>
                <form action="submit">
                    <input className="border-2 p-2 rounded-xl" type="Name" id="Name" placeholder="Your Name" />    
                    <input className="border-2 p-2 rounded-xl" type="Email" id="Email" placeholder="Enter Your Email" />  
                    <br />  
                    <br />
                    <input className="h-20 w-100 border-2 rounded-xl p-1" type="text" id="text" placeholder="Your Message" />  
                    <br />
                    <br />
                    <button className="bg-blue-600 text-white rounded-xl h-9 w-35">Send Message</button>
                </form>    
            </div>    
            <div>
                <img className="h-50 w-80 rounded-2xl" src={Maldives} alt="" />
            </div>
        </div>    
    </section>    
    </>
  )
}

export default CTA