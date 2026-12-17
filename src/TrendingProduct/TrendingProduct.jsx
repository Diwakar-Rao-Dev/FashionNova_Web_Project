import JacketImage from "../assets/womenjacket.jpg"
import GogleImage from "../assets/Kurta.jpg"
import ShoseImage from "../assets/runingshose.jpg"
import WatchImage from "../assets/Smartwatch.jpg"
import EarbudsImage from "../assets/Buds.jpg"
import BagImage from "../assets/Bagpack.jpg"
import ChainImage from "../assets/Chainwatch.jpg"
import SunglassImage from "../assets/sunglasses.jpg"
import { StarCheck } from "lucide-react"

const TopSellingProduct = () => {
    return (
        <>
            <div className="p-10 bg-mauve-100 mt-15">
                <div>
                    <h2 className="text-pink-500 text-6xl font-bold pt-10 pl-100">Top Selling Products</h2>
                    <p className="p-2 ml-100 text-xl">Customer favorites - Join thousands of happy shoppers</p>
                </div>


                <div className="flex justify-around pt-10">
                    <div className="shadow rounded-xl">
                        <div>
                            <img src={JacketImage} alt="Frak" className="h-60 w-70 rounded-t-xl" />
                        </div>
                        <div>
                            <p className="font-bold m-2">Premium Leather Jacket</p>
                            <p className="flex  gap-2 m-2"><span className="bg-green-400 h-6 w-15 text-amber-50 flex rounded pl-1">4.3<StarCheck className="p-1" /></span>(2,847)</p>
                            <p className="m-2"><b>₹715</b> <del>₹1,299</del> <span className="text-green-600 font-bold">45% off</span></p>
                            <div className="flex gap-3 m-2">
                                <button className="bg-yellow-300 h-7 w-30 mt-2 rounded">ADD TO CART</button>
                                <button className="bg-orange-400 h-7 w-30 mt-2 rounded">BUY NOW</button>
                            </div>
                        </div>
                    </div>

                    <div className="shadow rounded-xl">
                        <div>
                            <img src={GogleImage} alt="Jacket" className="h-60 w-70 rounded-t-xl" />
                        </div>
                        <div>
                            <p className="font-bold m-2">Designer Handbag</p>
                            <p className="flex gap-2 m-2"><span className="bg-green-400 h-6 w-15 text-amber-50 flex rounded pl-1">4.3<StarCheck className="p-1" /></span>(12,456)</p>
                            <p className="m-2"><b>₹280</b> <del>₹699</del> <span className="font-bold text-green-600">60% off</span></p>
                            <div className="flex gap-3 m-2">
                                <button className="bg-yellow-300 h-7 w-30 mt-2 rounded">ADD TO CART</button>
                                <button className="bg-orange-400 h-7 w-30 mt-2 rounded">BUY NOW</button>
                            </div>
                        </div>
                    </div>

                    <div className="shadow rounded-xl">
                        <div>
                            <img src={ShoseImage} alt="Jeans" className="h-60 w-70 rounded-t-xl" />
                        </div>
                        <div>
                            <p className="font-bold m-2"> UV Protection Sunglasses</p>
                            <p className="m-2 flex gap-2"><span className="bg-green-400 h-6 w-15 text-amber-50 flex rounded pl-1">4.4<StarCheck className="p-1" /></span>(18,936)</p>
                            <p className="m-2"><b>₹530</b> <del>₹1,299</del> <span className="font-bold text-green-600">60% off</span></p>
                            <div className="flex gap-3 m-2">
                                <button className="bg-yellow-300 h-7 w-30 mt-2 rounded">ADD TO CART</button>
                                <button className="bg-orange-400 h-7 w-30 mt-2 rounded">BUY NOW</button>
                            </div>
                        </div>
                    </div>

                    <div className="shadow rounded-xl">
                        <div>
                            <img src={WatchImage} alt="Shoose" className="h-60 w-70 rounded-t-xl" />
                        </div>
                        <div className="">
                            <p className="font-bold m-2">Luxury Smart Watch</p>
                            <p className="m-2 flex gap-2"><span className="bg-green-400 h-6 w-15 text-amber-50 flex rounded pl-1">4.4<StarCheck className="p-1" /></span> (11,234)</p>
                            <p className="m-2"><b>₹630</b> <del>₹1,799</del> <span className="font-bold text-green-600">65% off</span></p>
                            <div className="flex justify-between m-2">
                                <button className="bg-yellow-300 h-7 w-30 mt-2 rounded">ADD TO CART</button>
                                <button className="bg-orange-400 h-7 w-30 mt-2 rounded">BUY NOW</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-around pt-10">
                    <div className="shadow rounded-xl">
                        <div>
                            <img src={SunglassImage} alt="Frak" className="h-60 w-70 rounded-t-xl" />
                        </div>
                        <div>
                            <p className="font-bold m-2">UV Protection Sunglasses</p>
                            <p className="flex  gap-2 m-2"><span className="bg-green-400 h-6 w-15 text-amber-50 flex rounded pl-1">4.3<StarCheck className="p-1" /></span>(2,847)</p>
                            <p className="m-2"><b>₹715</b> <del>₹1,299</del> <span className="text-green-600 font-bold">45% off</span></p>
                            <div className="flex gap-3 m-2">
                                <button className="bg-yellow-300 h-7 w-30 mt-2 rounded">ADD TO CART</button>
                                <button className="bg-orange-400 h-7 w-30 mt-2 rounded">BUY NOW</button>
                            </div>
                        </div>
                    </div>

                    <div className="shadow rounded-xl">
                        <div>
                            <img src={ChainImage} alt="Jacket" className="h-60 w-70 rounded-t-xl" />
                        </div>
                        <div>
                            <p className="font-bold m-2">Premium Wrist Watch</p>
                            <p className="flex gap-2 m-2"><span className="bg-green-400 h-6 w-15 text-amber-50 flex rounded pl-1">4.3<StarCheck className="p-1" /></span>(12,456)</p>
                            <p className="m-2"><b>₹280</b> <del>₹699</del> <span className="font-bold text-green-600">60% off</span></p>
                            <div className="flex gap-3 m-2">
                                <button className="bg-yellow-300 h-7 w-30 mt-2 rounded">ADD TO CART</button>
                                <button className="bg-orange-400 h-7 w-30 mt-2 rounded">BUY NOW</button>
                            </div>
                        </div>
                    </div>

                    <div className="shadow rounded-xl">
                        <div>
                            <img src={BagImage} alt="Jeans" className="h-60 w-70 rounded-t-xl" />
                        </div>
                        <div>
                            <p className="font-bold m-2">Fashion Backpack</p>
                            <p className="m-2 flex gap-2"><span className="bg-green-400 h-6 w-15 text-amber-50 flex rounded pl-1">4.4<StarCheck className="p-1" /></span>(18,936)</p>
                            <p className="m-2"><b>₹530</b> <del>₹1,299</del> <span className="font-bold text-green-600">60% off</span></p>
                            <div className="flex gap-3 m-2">
                                <button className="bg-yellow-300 h-7 w-30 mt-2 rounded">ADD TO CART</button>
                                <button className="bg-orange-400 h-7 w-30 mt-2 rounded">BUY NOW</button>
                            </div>
                        </div>
                    </div>

                    <div className="shadow rounded-xl">
                        <div>
                            <img src={EarbudsImage} alt="Shoose" className="h-60 w-70 rounded-t-xl" />
                        </div>
                        <div className="">
                            <p className="font-bold m-2">Wireless Earbuds Pro</p>
                            <p className="m-2 flex gap-2"><span className="bg-green-400 h-6 w-15 text-amber-50 flex rounded pl-1">4.4<StarCheck className="p-1" /></span> (11,234)</p>
                            <p className="m-2"><b>₹630</b> <del>₹1,799</del> <span className="font-bold text-green-600">65% off</span></p>
                            <div className="flex justify-between m-2">
                                <button className="bg-yellow-300 h-7 w-30 mt-2 rounded">ADD TO CART</button>
                                <button className="bg-orange-400 h-7 w-30 mt-2 rounded">BUY NOW</button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default TopSellingProduct