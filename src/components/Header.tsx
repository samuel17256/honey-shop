import { Trash2 } from 'lucide-react';
import Button from './button/Button';
import Logo from '/New-logo-png1.png.png'
import ThemeToggle from './ThemeToggle'

const Header = () => {
    return (
        <header>
            <div className="flex items-center justify-between mx-auto max-w-7xl py-4 uppercase px-10">
                <div>
                    <img src={Logo} alt="Logo" className="h-8 w-auto" />
                </div>
                <div className="flex items-center space-x-8">
                    <a href="" className="no-underline text-[#c74817]">Home</a>
                    <a href="" className="no-underline">Pages</a>
                    <a href="" className="no-underline">Products</a>
                    <a href="" className="no-underline">Blog</a>
                    <a href="" className="no-underline">Portfolio</a>
                    <div className="relative inline-flex">
                        <Trash2 />
                        <span className="absolute -top-2 -right-2 bg-[#c74817] h-5 min-w-5 rounded-full px-1 text-xs text-white flex items-center justify-center">
                            0
                        </span>
                    </div>
                    <Button variant="primary" className="uppercase">Contact</Button>
                    <ThemeToggle />
                </div>
            </div>
        </header>
    )
}

export default Header;