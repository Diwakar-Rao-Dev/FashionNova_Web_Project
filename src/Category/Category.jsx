import Banner from "../asset/banner.jpg"

const Category = () => {
  return (
    <>
    <div className="pt-10">
      <h2 className="text-6xl text-pink-500 font-bold p-5 ml-90">Shop by Category</h2>
      <p className="text-xl ml-80 pb-10">Explore our curated collections designed for every style and occasion</p>
      </div>
      <div className="flex justify-evenly">
        <div>
          <img src="/fashion-editorial.svg" alt="Women's fashion" className="h-85 w-100 rounded-2xl object-cover hover:scale-102" />
          <div>
            <p>Dresses, Tops, Jeans & More</p>
            <button className="">Shop Now</button>
          </div>
        </div>

        <div>
          <img src="/fashion-editorial.svg" alt="Men's fashion" className="h-85 w-100 rounded-2xl object-cover hover:scale-102" />
          <div>
            <p>Shirts, T-Shirts, Jeans & Shoes</p>
            <button>Shop Now</button>
          </div>
        </div>

        <div>
          <img src="/fashion-editorial.svg" alt="Kids' fashion" className="h-85 w-100 rounded-2xl object-cover hover:scale-102" />
          <div>
            <h2 className="text-white font-bold text-4xl">Men</h2>
            <p>Boys, Girls, Baby & Toys</p>
            <button>Shop Now</button>
          </div>
        </div>


      </div>
      
      <div>
        <img className="h-50 w-315 m-15  hover:scale-105" src={Banner} alt="" />
      </div>

    </>
  )
}

export default Category