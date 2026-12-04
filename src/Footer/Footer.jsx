import { BusFront, Plane, Send, Ship, TrainHighSpeed } from "lucide-react"

const Footer = () => {
  return (
    <>
    <section className="bg-blue-950">
        <div className="flex justify-evenly p-10">
            <div className="flex gap-4">
                <div><Send className="mt-2 h-15 w-15 text-white"/></div>
                <div>
                <h2 className="text-3xl text-white font-bold">TravelGo</h2>
                <p className="text-white text-xl">Travel More. Live More.</p>
            </div>
            </div>

            <div className="text-white">
                <h3>Quick Links</h3>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Destinations</li>
                    <li>Packages</li>
                    <li>Contact</li>
                </ul>
            </div>

            <div>
                <p className="text-white font-bold">Follow Us</p>
                <div className="flex gap-4 pt-4">
                    <Plane className="text-white h-8 w-8 p-1 border rounded-4xl"/>
                    <BusFront className="text-white h-8 w-8 p-1 border rounded-4xl"/>
                    <TrainHighSpeed className="text-white h-8 w-8 p-1 border rounded-4xl"/>
                    <Ship className="text-white h-8 w-8 p-1 border rounded-4xl"/>
                </div>
            </div>

            <div>
                <h2 className="text-xl text-white font-bold">Subscribe Newsletter</h2>
                <p className="text-white pt-1 pb-1">Get the latest travel deals & update</p>

                <input className="border-2 rounded bg-white" type="Email" id="Email" placeholder="Email your email" />
                <button className="bg-blue-500 text-white h-7 w-25 rounded">Subscribe</button>
            </div>
        </div>

        <hr />  

        <div className="flex gap-10 pl-100 text-white p-1">
            <p>
            &copy;
            2026
            TravelGo.All Rights Reserved
            </p>
            <p>
                Privacy Police | Term & Condition
            </p>
        </div>
    </section>     
    </>
  )
}

export default Footer