import { Headphones, LockKeyhole, RotateCcw, TruckElectric } from "lucide-react"

const WhyShop = () => {
  return (
    <>
    <section>
        <div className="pt-10">
            <h2 className="text-5xl font-bold text-pink-600 pl-90 p-5">Why Shop With FashionNova?</h2>
            <p className="text-xl pl-120 pb-2">Experience the difference with our premium service</p>

            <div className="flex justify-evenly p-5">
                <div>
                    <TruckElectric className="ml-12 text-pink-600 bg-pink-200 h-15 w-15 p-3 rounded-4xl"/>
                    <b className="text-2xl">Free Shipping</b>
                    <p>On all orders over $50</p>
                </div>
                <div>
                    <RotateCcw className="ml-12 text-blue-600 bg-blue-200 h-15 w-15 p-3 rounded-4xl"/>
                    <b className="text-2xl pl-4">Easy Returns</b>
                    <p>07-day hassle-free returns</p>
                </div>
                <div>
                    <LockKeyhole className="ml-14 text-green-600 bg-green-200 h-15 w-15 p-3 rounded-4xl"/>
                    <b className="text-2xl">Secure Payment</b>
                    <p>100% secure transactions</p>
                </div>
                <div>
                    <Headphones className="ml-11 text-fuchsia-600 bg-fuchsia-200 h-15 w-15 p-3 rounded-4xl"/>
                    <b className="text-2xl">24/7 Support</b>
                    <p className="font-medium">Always here to help you</p>
                </div>
            </div>


                <div className="flex justify-around p-10">
                    <div className="h-95 w-150 bg-pink-400 p-9 rounded-2xl">
                        <div className="text-4xl">🏪</div>
                        <h3 className="font-bold text-2xl text-white p-1 pt-3">Become a Seller</h3>
                        <p className="text-white p-1">Join our platform and start selling your products to millions of customers worldwide.</p>
                        <p className="text-white p-1">✓ Zero Commission for First Month</p>
                        <p className="text-white p-1">✓ Easy Product Management</p>
                        <p className="text-white p-1">✓ 24/7 Seller Support</p>

                        <button className="bg-white text-pink-600 font-bold h-10 w-30 rounded-3xl p-1 mt-5">Get Started</button>
                    </div>

                    <div className="h-95 w-150 bg-blue-400 p-9 rounded-2xl">
                        <div className="text-4xl">🛍</div>
                        <h3 className="font-bold text-2xl text-white p-1 pt-4">Become a Buyer</h3>
                        <p className=" text-white p-1">Discover amazing products from trusted sellers and enjoy exclusive deals</p>
                        <p className="text-white p-1">✓ Free Shipping on Orders 500Rs+</p>
                        <p className="text-white p-1">✓ 07-Day Easy Returns</p>
                        <p className="text-white p-1">✓ Secure Payment Options</p>

                        <button className="bg-white text-blue-600 font-bold h-10 w-40 rounded-3xl p-1 mt-5">Start Shopping</button>
                    </div>

                </div>

        </div>
    </section>
    </>
  )
}

export default WhyShop