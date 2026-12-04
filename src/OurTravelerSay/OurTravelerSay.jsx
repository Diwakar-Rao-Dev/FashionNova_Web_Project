import { Star } from "lucide-react"
import DkImage from "../assets/DK.jpeg"

const OurTravelerSay = () => {
    return (
        <>
            <section className="bg-blue-950">
                <div className="pt-7">
                    <h2 className="text-white text-4xl font-bold pt-4 text-center">What Our Travelers Say</h2>
                    <p className="text-white text-xl text-center">Real stories from our happy customers</p>
                    <div className="flex justify-evenly p-8">
                        <div className="flex gap-2 rounded-2xl bg-blue-100 h-30 w-85 pl-2 pt-2">
                            <div>
                                <img className="h-10 w-10 rounded-4xl mt-4" src={DkImage} alt="" />
                            </div>
                            <div>
                                <b>Diwakar rao</b>
                                <div className="flex gap-1">
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                </div>
                                <p className="w-70">"TravelGo made our trip amazing. Excellent service and great support" </p>
                            </div>
                        </div>
                        <div className="flex gap-2 bg-blue-100 h-30 w-85 rounded-2xl pl-2 pt-2">
                            <div><img className="h-10 w-10 rounded-4xl mt-4" src={DkImage} alt="" /></div>
                            <div><b>Diwakar rao</b>
                                <div className="flex gap-1">
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                </div>
                                <p className="w-70">"Best travel exprience ever. Highly recommended!" </p></div>
                        </div>
                        <div className="flex gap-2 bg-blue-100 h-30 w-85 rounded-2xl pl-2 pt-2">
                            <div><img className="h-10 w-10 rounded-4xl mt-4" src={DkImage} alt="" /></div>
                            <div> <b>Diwakar rao</b>
                                <div className="flex gap-1">
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                    <Star className="text-amber-500"/>
                                </div>
                                <p className="w-70">"TravelGo made our trip amazing. Excellent service and great support" </p></div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default OurTravelerSay