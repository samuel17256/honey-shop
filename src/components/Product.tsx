import { ShoppingBag } from 'lucide-react';
import HeroBg from '/af23c034daa16cb4b9ac6fbe6a16c55b60824332.jpg'
import Button from './button/Button';


const Product = () => {
    return (
        <div
            className="mt-20 w-full bg-cover bg-center bg-no-repeat relative"
            style={{ backgroundImage: `url(${HeroBg})` }}
        >
            <div className="flex flex-col">
                <div className="relative z-10 flex flex-col text-center">
                    <h1 className="text-4xl font-bold mb-4 uppercase">Our Products</h1>
                    <p className="text-[#383838]">Check out our online shop for cute bee-themed apparel, <br /> unique bee suits, educational tools, gift certificates and more.</p>
                </div>
                <div className="grid grid-cols-3 mx-auto max-w-7xl px-10 gap-6">
                    <div>
                        <img src="/h1product1.jpg.png" alt="hero-image" className="h-90"/>
                        <div className="flex flex-col text-center justify-center items-center gap-4">
                            <h2 className="text-xl font-bold uppercase">Heather Honey</h2>
                            <p className="text-[#C74817] font-bold">$10.00</p>
                            <p className="text-[#5B5858] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
                            <div>
                                <Button variant="secondary" className="flex items-center gap-2">
                                     <ShoppingBag />
                                    Add to cart
                                </Button>
                            </div>
                        </div>
                    </div>
                    <div>
                        <img src="/h1product2.jpg.png" alt="hero-image" className="h-90"/>
                       <div className="flex flex-col text-center justify-center items-center gap-4">
                            <h2 className="text-xl font-bold uppercase">Jarrah Honey</h2>
                            <p className="text-[#C74817] font-bold">$10.00</p>
                            <p className="text-[#5B5858] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
                            <div>
                                <Button variant="secondary" className="flex items-center gap-2">
                                     <ShoppingBag />
                                    Add to cart
                                </Button>
                            </div>
                        </div>
                    </div>
                    <div>
                        <img src="/h1product3.jpg.png" alt="hero-image" className="h-90"/>
                        <div className="flex flex-col text-center justify-center items-center gap-4">
                            <h2 className="text-xl font-bold uppercase">Linden Honey</h2>
                            <p className="text-[#C74817] font-bold">$10.00</p>
                            <p className="text-[#5B5858] text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
                            <div>
                                 <Button variant="secondary" className="flex items-center gap-2">
                                     <ShoppingBag />
                                    Add to cart
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Product;