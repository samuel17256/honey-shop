import Button from './button/Button';
import HeroBg from '/af23c034daa16cb4b9ac6fbe6a16c55b60824332.jpg'

const Hero = () => {
    return (
        <div
            className="min-h-screen w-full bg-cover bg-center bg-no-repeat relative"
            style={{ backgroundImage: `url(${HeroBg})` }}
        >
            <div className="flex items-center gap-30 mx-auto max-w-7xl px-10">
                <div className="relative z-10 flex flex-col">
                    <h3 className="text-sm text-[#c74817] tracking-widest uppercase mb-2">FRESH & SWEET AS HONEY.</h3>
                    <h1 className="text-8xl font-bold mb-4">HONEY<br />BEE</h1>
                    <p className="text-base leading-relaxed max-w-sm">
                        Lorem ipsum dolor sit amet, sint nostrum mea ut, vel semper vidisse eu usu temporibus
                        disputationi voluptatibus in ei est possit salutandi abhorrea acusa
                    </p>
                    <Button  variant="secondary" size='md' className="w-30 mt-4">
                        view  more
                    </Button>
                </div>
                <div className="relative">
                    <img src="/h1-rev-img-12.jpg.png" alt="hero-image" className="h-160"/>
                    <img src="/h1-rev-img-9.png.png" alt="hero-image"  className="absolute top-40 left-110 bottom-0 h-28"/>
                </div>
            </div>
        </div>
    )
}

export default Hero;