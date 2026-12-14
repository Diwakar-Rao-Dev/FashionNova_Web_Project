import SunGlasses from "../asset/SunGlasess.jpg"
import Womenjacket from "../asset/womenjacket.jpg"
import HandBag from "../asset/WomenHandBag.jpg"
import ChainWatch from "../asset/ChainWatch.jpg"
import EarBuds from "../asset/EarBuds.jpg"
import Bag from "../asset/Bag.jpg"
import Kurti from "../asset/Kurti.jpg"
import Bag2 from "../asset/Bag.jpg"

const TopSellingProduct = () => {
  return (
    <>
      <section>

        <div className="pt-25">
            <h2 className="text-5xl font-bold text-pink-600 pl-115">Top Selling Products</h2>
            <p className="text-xl pl-113 p-2">Customer favorites - Join thousands of happy shoppers</p>

          <div className="flex justify-evenly pt-8">

          <div className="bg-blue-200 h-85 w-70 rounded-t-xl rounded-b-xl">
            <div>
              <img className="h-50 w-70 rounded-t-xl" src={SunGlasses} alt="KurtiImage" />
            </div>
            <div className="p-2 pt-5">
              <b>Women Floral Maxi Dress</b>
              <p><span>4.3</span>(2,847)</p>
              <div>
                <b>₹715</b><del>₹1,299</del><span>45%off</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="bg-yellow-500 h-7 w-35 rounded">ADD TO CART</button>
                <button className="bg-orange-500 h-7 w-34 rounded">BUY NOW</button>
              </div>
            </div>
          </div>


          <div className="bg-blue-200 h-85 w-70 rounded-t-xl rounded-b-xl">
            <div>
              <img className="h-50 w-70 rounded-t-xl" src={Womenjacket} alt="KurtiImage" />
            </div>
            <div className="p-2 pt-5">
              <b>Women Floral Maxi Dress</b>
              <p><span>4.3</span>(2,847)</p>
              <div>
                <b>₹715</b><del>₹1,299</del><span>45%off</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="bg-yellow-500 h-7 w-35 rounded">ADD TO CART</button>
                <button className="bg-orange-500 h-7 w-34 rounded">BUY NOW</button>
              </div>
            </div>
          </div>


          <div className="bg-blue-200 h-85 w-70 rounded-t-xl rounded-b-xl hover:shadow-2xl">
            <div>
              <img className="h-50 w-70 rounded-t-xl" src={HandBag} alt="KurtiImage" />
            </div>
            <div className="p-2 pt-5">
              <b>Women Floral Maxi Dress</b>
              <p><span>4.3</span>(2,847)</p>
              <div>
                <b>₹715</b><del>₹1,299</del><span>45%off</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="bg-yellow-500 h-7 w-35 rounded">ADD TO CART</button>
                <button className="bg-orange-500 h-7 w-34 rounded">BUY NOW</button>
              </div>
            </div>
          </div>


          <div className="bg-blue-200 h-85 w-70 rounded-t-xl rounded-b-xl">
            <div>
              <img className="h-50 w-70 rounded-t-xl" src={ChainWatch} alt="KurtiImage" />
            </div>
            <div className="p-2 pt-5">
              <b>Women Floral Maxi Dress</b>
              <p><span>4.3</span>(2,847)</p>
              <div>
                <b>₹715</b> <del className="pl-1">₹1,299</del> <span className="text-green-600 font-bold pl-1">45%off</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="bg-yellow-500 h-7 w-35 rounded">ADD TO CART</button>
                <button className="bg-orange-500 h-7 w-34 rounded">BUY NOW</button>
              </div>
            </div>
          </div>

        </div>

        <div className="flex justify-evenly pt-8">

          <div className="bg-blue-200 h-85 w-70 rounded-t-xl rounded-b-xl">
            <div>
              <img className="h-50 w-70 rounded-t-xl" src={EarBuds} alt="KurtiImage" />
            </div>
            <div className="p-2 pt-5">
              <b>Women Floral Maxi Dress</b>
              <p><span>4.3</span>(2,847)</p>
              <div>
                <b>₹715</b><del>₹1,299</del><span>45%off</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="bg-yellow-500 h-7 w-35 rounded">ADD TO CART</button>
                <button className="bg-orange-500 h-7 w-34 rounded">BUY NOW</button>
              </div>
            </div>
          </div>


          <div className="bg-blue-200 h-85 w-70 rounded-t-xl rounded-b-xl">
            <div>
              <img className="h-50 w-70 rounded-t-xl" src={Bag} alt="KurtiImage" />
            </div>
            <div className="p-2 pt-5">
              <b>Women Floral Maxi Dress</b>
              <p><span>4.3</span>(2,847)</p>
              <div>
                <b>₹715</b><del>₹1,299</del><span>45%off</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="bg-yellow-500 h-7 w-35 rounded">ADD TO CART</button>
                <button className="bg-orange-500 h-7 w-34 rounded">BUY NOW</button>
              </div>
            </div>
          </div>


          <div className="bg-blue-200 h-85 w-70 rounded-t-xl rounded-b-xl">
            <div>
              <img className="h-50 w-70 rounded-t-xl" src={Kurti} alt="KurtiImage" />
            </div>
            <div className="p-2 pt-5">
              <b>Women Floral Maxi Dress</b>
              <p><span>4.3</span>(2,847)</p>
              <div>
                <b>₹715</b><del>₹1,299</del><span>45%off</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="bg-yellow-500 h-7 w-35 rounded">ADD TO CART</button>
                <button className="bg-orange-500 h-7 w-34 rounded">BUY NOW</button>
              </div>
            </div>
          </div>


          <div className="bg-blue-200 h-85 w-70 rounded-t-xl rounded-b-xl">
            <div>
              <img className="h-50 w-70 rounded-t-xl" src={Bag2} alt="KurtiImage" />
            </div>
            <div className="p-2 pt-5">
              <b>Women Floral Maxi Dress</b>
              <p><span>4.3</span>(2,847)</p>
              <div>
                <b>₹715</b> <del className="pl-1">₹1,299</del> <span className="text-green-600 font-bold pl-1">45%off</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button className="bg-yellow-500 h-7 w-35 rounded">ADD TO CART</button>
                <button className="bg-orange-500 h-7 w-34 rounded">BUY NOW</button>
              </div>
            </div>
          </div>

        </div>
        </div>

      </section>
    </>
  )
}

export default TopSellingProduct