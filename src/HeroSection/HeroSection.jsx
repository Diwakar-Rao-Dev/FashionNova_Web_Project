import HeroImage from "../assets/HeroImage.jpg"
import { RotateCcw, TruckElectric } from "lucide-react"

const HeroSection = () => {
  return (
    <>
      <section className="bg-pink-50 p-10">
        <div className="flex justify-around pt-10">

          <div>
            <b className="h-8 w-55 rounded-2xl bg-white text-pink-400 shadow-2xl p-2">New Collection 2025</b>
            <h1 className="text-6xl font-bold pt-3"> <span className=" text-pink-600">Discover</span><br /> Your Style</h1>
            <p className="w-135 pt-3 text-xl">Step into a world of elegance and trendsetting fashion. From casual chic to glamorous evening wear, find everything that makes you shine. ✨</p>
            
            <div className="flex gap-5 pt-4">

              <div className="flex gap-2 h-20 w-60 bg-white p-2 rounded-2xl">
                <div><TruckElectric className="mt-3 bg-pink-200 h-11 w-9 p-1 rounded-xl text-pink-500"/></div>
                <div className="pt-2">
                  <b>Free Shipping</b>
                  <p>On orders 500Rs+</p>
                </div>
              </div>

              <div className="flex gap-2 h-20 w-60 bg-white p-2 rounded-2xl">
                <div><RotateCcw className="mt-3 bg-fuchsia-200 text-fuchsia-700 h-11 w-9 p-1 rounded-xl"/></div>
                <div>
                  <b>Easy Returns</b>
                  <p>7-day policy</p>
                </div>
              </div>
            </div>

            <div className="flex gap-5 pt-5">
              <button className="h-13 w-40 font-bold rounded-4xl bg-pink-500 text-white text-xl hover:scale-105">Shop Now</button>
              <button className="h-13 w-55 font-bold text-xl bg-white rounded-4xl shadow-2xl border-1-white hover:scale-105">Explore Collections</button>
            </div>

            <div className="flex justify-evenly pt-5 pb-5">
                <div>
                  <p className="text-pink-600 text-xl font-bold text-center">2M+</p>
                  <p>Happy Customers</p>
                </div>
                  <p className="text-4xl p-1 text-gray-400">|</p>
                <div>
                  <p className="text-pink-600 text-xl font-bold text-center">4.8★</p>
                  <p>Average Rating</p>
                </div>
                  <p className="text-4xl p-1 text-gray-400">|</p>
                <div>
                  <p className="text-pink-600 text-xl font-bold text-center">50K+</p>
                  <p>Products</p>
                </div>
            </div>


          </div>

          <div>
            <img className="h-115 w-90 rounded-2xl" src={HeroImage} alt="" />
          </div>

        </div>
      </section>
    </>
  )
}

export default HeroSection