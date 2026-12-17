import FirtImage from "../assets/p1.jpg"
import SecondImage from "../assets/p2.jpg"
import ThirdImage from "../assets/p3.jpg"
import BanImage from "../assets/banner.jpg"

const Category = () => {
  return (
    <>
    <div className="pl-10">
      <h2 className="text-6xl text-pink-500 font-bold p-5 ml-90">Shop by Category</h2>
      <p className="text-xl ml-80 pb-10">Explore our curated collections designed for every style and occasion</p>
      </div>
      <div className="flex justify-evenly">

        <div className="group relative h-85 w-100 overflow-hidden rounded-2xl">
          <img src={FirtImage} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102" />
          <div className="absolute inset-0 flex flex-col items-center justify-end bg-linear-to-t from-black/70 via-black/10 to-transparent pb-6 text-center text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <p className="text-xl font-semibold">Dresses, Tops, Jeans &amp; More</p>
            <button className="mt-3 rounded-full bg-pink-500 px-5 py-2 font-bold">Shop Now</button>
          </div>
        </div>


        <div className="group relative h-85 w-100 overflow-hidden rounded-2xl">
          <img src={SecondImage} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102" />
          <div className="absolute inset-0 flex flex-col items-center justify-end bg-linear-to-t from-black/70 via-black/10 to-transparent pb-6 text-center text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <p className="text-xl font-semibold">Shirts, T-Shirts, Jeans &amp; Shoes</p>
            <button className="mt-3 rounded-full bg-pink-500 px-5 py-2 font-bold">Shop Now</button>
          </div>
        </div>


        <div className="group relative h-85 w-100 overflow-hidden rounded-2xl">
          <img src={ThirdImage} alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102" />
          <div className="absolute inset-0 flex flex-col items-center justify-end bg-linear-to-t from-black/70 via-black/10 to-transparent pb-6 text-center text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <h2 className="text-white font-bold text-4xl">Men</h2>
            <p>Boys, Girls, Baby &amp; Toys</p>
            <button className="mt-3 rounded-full bg-pink-500 px-5 py-2 font-bold">Shop Now</button>
          </div>
        </div>

        
      </div>

       <div className="pt-30 p-5">
          <img src={BanImage} alt="" className="pl-12 h-50 w-315 hover:scale-102"/>
        </div>
    </>
  )
}

export default Category