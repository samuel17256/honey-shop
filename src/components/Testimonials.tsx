import HeroBg from '/dde007f31d9453e6ec23696919d1a5f352938909.jpg'


const Testimonials = () => {
    return (
        <div
            className="mt-28 py-20 w-full bg-cover bg-center bg-no-repeat relative"
            style={{ backgroundImage: `url(${HeroBg})` }}
        >
            <div className="flex mx-auto px-10 max-w-7xl gap-8">
                <div className="relative z-10 flex">
                  <img src="/home-1-testimonial-2.png.png" alt="" />
                </div>
                <div className="flex flex-col mt-14 gap-4">
                    <p className="text-[#5B5858] italic max-w-xl">"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi."</p>
                    <p className="font-bold uppercase">Julia Klein</p>
                    <p className="font-bold text-[#C74817]">Biologist</p>
                </div>
            </div>
        </div>
    )
}

export default Testimonials;