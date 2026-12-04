
import { MoveRight, Play, Search, Send } from "lucide-react";
import HeroImage from "../assets/heroimage.jpeg";

const Herosection = () => {
    return (
        <>
            <div>
                <header className="flex justify-around h-15 items-center">
                    <div className="flex gap-1 font-bold text-2xl">
                        <div className="pt-1"><Send/></div>
                        <div>TravelGo</div>
                    </div>
                <nav>
                    <ul className="flex gap-5 font-bold">
                        <li><a href="">Home</a></li>
                        <li><a href="">About</a></li>
                        <li><a href="">Destination</a></li>
                        <li><a href="">Packages</a></li>
                        <li><a href="">Gallery</a></li>
                        <li><a href="">Contact</a></li>
                    </ul>
                </nav>
                <div className="flex gap-3">
                <Search className="mt-2"/>
                <button className="bg-blue-600 text-white h-10 w-35 rounded-3xl">Book Now</button>
                </div>
                </header>
            </div>


            <div>
                <div>
                    <img className="relative h-130" src={HeroImage} alt="Image" />
                </div>

                <div className="absolute top-60 pl-12">
                    <h1 className="text-6xl font-bold text-white">Explore the <span className="text-blue-600"> <br />Beautiful</span>World</h1>
                    <p className="text-white">Discover amazing places, create unforgettable memories <br /> and travel beyond your dreams.</p>

                    <div className="flex gap-5 pt-5">
                        <button className="bg-blue-800 text-white p-1 h-9 w-35 rounded-2xl items-center flex gap-1 font-bold">Explore Now <MoveRight className="text-white"/> </button>
                        <button className="flex gap-1 text-white border rounded-2xl items-center w-35 p-1"> <Play/> Watch Video</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Herosection