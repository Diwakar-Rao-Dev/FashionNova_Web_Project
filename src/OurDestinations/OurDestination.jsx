import Maldives from "../assets/Maldives.jpeg"
import Paris from "../assets/Paris.jpeg"
import Dubai from "../assets/Dubai.jpeg"
import Switzerland from "../assets/Switzerland.jpeg"
import { MapPin } from "lucide-react"

const OurDestination = () => {
    return (
        <>
            <section>
                <div className="pt-10">
                    <h2 className="text-5xl text-blue-950 text-center font-bold">Our Popular Destinations </h2>
                    <p className="text-xl text-center p-3">Explore top destinatons around the world</p>
                    <div className="flex justify-evenly">
                        <div className="relative">
                            <img className="h-60 w-80 rounded-2xl" src={Maldives} alt="" />
                            <div className="absolute bottom-3 left-3 flex text-white">
                                <MapPin />
                                <p>Maldives</p>
                            </div>
                        </div>
                        <div className="relative">
                            <img className="h-60 w-80 rounded-2xl" src={Paris} alt="" />
                            <div className="absolute bottom-3 left-3 flex text-white">
                                <MapPin/>
                                <p>Paris,France</p>
                            </div>
                        </div>
                        <div className="relative">
                            <img className="h-60 w-80 rounded-2xl" src={Dubai} alt="" />
                            <div className="absolute bottom-3 left-3 flex text-white">
                                <MapPin />
                                <p>Dubai,UAE</p>
                            </div>
                        </div>
                        <div className="relative">
                            <img className="h-60 w-80 rounded-2xl" src={Switzerland} alt="" />
                            <div className="absolute bottom-3 left-3 flex text-white">
                                <MapPin />
                                <p>Switzerland</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default OurDestination