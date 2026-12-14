import { Heart, Search, ShoppingCartPlus, UserRound } from "lucide-react"

const Navbar = () => {
    return (
        <>
            <header className="flex justify-around p-5">
                <div className="flex gap-3">
                    <div>
                        <h1 className="text-pink-600 font-bold text-2xl">FashionNova</h1>
                    </div>
                </div>
                <nav>
                    <ul className="flex gap-7 font-bold text-gray-700">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Product</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </nav>
                <div className="flex gap-5">
                    <Search />
                    <Heart />
                    <UserRound />
                    <ShoppingCartPlus />
                </div>
            </header>
        </>
    )
}

export default Navbar