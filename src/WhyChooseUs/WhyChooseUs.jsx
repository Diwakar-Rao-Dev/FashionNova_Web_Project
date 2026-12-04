import { Globe, Headset, Plane, ShieldCheck } from "lucide-react"

const WhyChooseUs = () => {
    return (
        <>
            <section>
                <div className="p-5 pt-10">
                    <h2 className="text-5xl font-bold text-blue-950 text-center">Why Choose TrevelGo?</h2>
                    <p className="text-center p-2 text-xl">Your journey, our priority</p>
                    <div className="flex justify-evenly">
                        <div>
                            <Plane className="ml-13 bg-blue-200 h-8 w-8 rounded-4xl p-1 text-blue-500"/>
                            <div className="p-1">Best Travel Deals <br /><span className="pl-1"> at Greate Prices</span></div>
                        </div>
                        <div>
                            <ShieldCheck className="ml-10 bg-blue-200 h-8 w-8 rounded-4xl p-1 text-blue-500"/>
                            <div className="p-1">Safe & Secure <br /><span className="pl-4">Booking</span></div>
                        </div>
                        <div>
                            <Headset className="ml-10 bg-blue-200 h-8 w-8 rounded-4xl p-1 text-blue-500"/>
                            <div className="p-1">24/7Customer <br /><span className="pl-5">Support</span></div>
                        </div>
                        <div>
                            <Globe className="ml-16 bg-blue-200 h-8 w-8 rounded-4xl p-1 text-blue-500"/>
                            <div className="p-1">Worldwide Coverage</div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default WhyChooseUs