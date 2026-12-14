import { Star } from "lucide-react"

const OurCustomerSay = () => {
    return (
        <>
            <section className="bg-amber-50 p-5">
                <div>
                    <h2 className="text-5xl text-pink-600 font-bold text-center p-2">What Our Customers Say</h2>
                    <p className="text-xl text-gray-600 text-center p-1">Join thousands of satisfied fashion lovers</p>

                    <div className="flex justify-evenly p-5">
                        <div className="bg-white h-50 w-85 shadow-2xl p-4 rounded-2xl">
                            <div className="flex">
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                            </div>
                            <p className="p-1">"Absolutely love FashionNova! The quality is amazing and shipping was super fast. I've already ordered three more times!"</p>
                            <div className="flex gap-2 pt-2">
                                <div className="bg-orange-200 h-13 w-13 rounded-4xl p-3.5 font-bold">ER</div>
                                <div>
                                    <b>Diwakar Rao</b>
                                    <p>Verified Buyer</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white h-50 w-85 shadow-2xl p-4 rounded-2xl">
                            <div className="flex">
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                            </div>
                            <p className="p-1">"Best online shopping experience ever! The products look exactly like the pictures and the customer service is top-notch."</p>
                                <div className="flex gap-2 pt-2">
                                    <div className="bg-blue-200 text-blue-600 h-13 w-13 rounded-4xl p-3.5 font-bold">JD</div>
                                    <div>
                                        <b>James Davis</b>
                                        <p>Verified Buyer</p>
                                    </div>
                                </div>
                        </div>
                        <div className="bg-white h-50 w-85 shadow-2xl p-4 rounded-2xl">
                            <div className="flex">
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                                <Star className="text-yellow-500" />
                            </div>
                            <p className="p-1">"I'm obsessed! The styles are trendy, prices are affordable, and everything fits perfectly. My new go-to fashion store!"</p>
                            <div className="flex gap-2 pt-2">
                                    <div className="bg-fuchsia-200 text-fuchsia-600-600 h-13 w-13 rounded-4xl p-3.5 font-bold">EW</div>
                                    <div>
                                        <b>Emily Wilson</b>
                                        <p>Verified Buyer</p>
                                    </div>
                                </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default OurCustomerSay