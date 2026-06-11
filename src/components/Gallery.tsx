
const Gallery = () => {
  return (
    <div>
          <div
            className="mt-10 w-full bg-cover bg-center bg-no-repeat relative"
        >
            <div className="flex flex-col">
                <div className="relative z-10 flex flex-col text-center">
                    <h1 className="text-4xl font-bold mb-4 uppercase">Our Gallery</h1>
                    <p className="text-[#383838] ">Mellifera is a true beehive of activity! Check out <br /> the latest news and events in our image gallery and see for yourself..</p>
                </div>
                <div className="grid grid-cols-3 gap-6 mx-auto max-w-7xl px-10 py-10">
                    <img src="/h1-img1.jpg.png" alt=""  className="w-105 h-61.5"/>
                    <img src="/h1-img7.jpg.png" alt="" />
                    <img src="/h1-img8.jpg.png" alt="" />
                    <img src="/h1-img11-1.jpg.png" alt="" />
                    <img src="/h1-img10-1.jpg.png" alt="" />
                    <img src="/h1-img10-1.jpg.png" alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Gallery;