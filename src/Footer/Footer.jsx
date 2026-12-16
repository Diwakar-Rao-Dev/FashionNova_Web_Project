import { Bird, CircleFadingPlay, Handbag, Star, TvMinimalPlay, Video } from "lucide-react"

const Footer = () => {
  return (
    <>
      <section className="bg-black p-10">
        <div>

          <div className="text-white p-10">
            <div className="text-5xl text-center">📧</div>
            <h2 className="text-4xl font-bold text-white text-center p-4">Subscribe to Our Newsletter</h2>
            <p className="text-center p-1">Get the latest updates on new products and exclusive offers</p>
            <p className="t text-pink-400 text-center p-1">Join 50,000+ fashion lovers and get 10% off your first order!</p>
            <div className="text-center p-5">
              <input className="border-0 bg-white h-10 w-75 rounded-l-2xl" type="search" name="search" id="srch" placeholder="Enter your Email" />
              <button className="bg-pink-500 text-white h-10 border-0 w-30 rounded-r-4xl">suscribe</button>
            </div>
          </div>

          <div className="flex justify-between p-5">

            <div className="">

              <div>
                <div className="flex ">
                  <div><Handbag className="bg-pink-600 text-white h-11 w-8 rounded-xl p-1" /></div>
                  <div>
                    <p className="text-white font-bold text-3xl">FashionNova</p>
                  </div>
                </div>
                <p className="text-white w-75 p-1">Your ultimate destination for trendy fashion and accessories. Serving 2M+ happy customers worldwide since 2020.</p>
                <p className="text-white flex p-1"><span className="flex ">
                  <Star className="text-yellow-500 p-1" />
                  <Star className="text-yellow-500 p-1" />
                  <Star className="text-yellow-500 p-1" />
                  <Star className="text-yellow-500 p-1" />
                  <Star className="text-yellow-500 p-1" /></span>4.8/5 (50K+ reviews)</p>
              </div>
            </div>

            <div className="text-white">
              <h3 className="font-bold pt-1">Quick Links</h3>
              <ul>
                <li className="pt-1">Home</li>
                <li className="pt-1">About</li>
                <li className="pt-1">Product</li>
                <li className="pt-1">Contact</li>
                <li className="pt-1">MyAccount</li>
              </ul>
            </div>

            <div className="text-white">
              <h3 className="font-bold">Customer Service</h3>
              <ul>
                <li className="pt-1">Track Order</li>
                <li className="pt-1">Returns</li>
                <li className="pt-1">Shipping Info</li>
                <li className="pt-1">FAQs</li>
                <li className="pt-1">Size Guide</li>
              </ul>
            </div>

            <div className="text-white">
              <h3 className="font-bold">Follow Us</h3>

              <div className="flex gap-2 p-1">
                <Video />
                <CircleFadingPlay />
                <Bird />
                <TvMinimalPlay />
              </div>
              <b className="p-1">Newsletter</b>
              <p className="p-1">Get 20% off your first order!</p>
              <div>
                <input className="border-0 bg-white h-10 w-45 rounded-l-xl" type="search" name="search" id="srch" placeholder="Enter your Email" />
                <button className="bg-pink-500 text-white h-10 border-0 w-30 rounded-r-xl">suscribe</button>
              </div>

            </div>

          </div>

        </div>
        <hr className="text-white" />
        <div className="text-white">
          <p className="text-center pt-5">&copy; 2025 FashionNova. All rights reserved.</p>
          <p className="pt-2 text-center">Made with ❤️ for fashion lovers worldwide | Free Shipping on Orders ₹500+ | 07-Day Returns | Secure Payment</p>
        </div>
      </section>
    </>
  )
}

export default Footer