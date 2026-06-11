
const Mission = () => {
  return (
    <div className="flex mx-auto justify-center max-w-7xl px-10 gap-8 py-6">
        <div className="flex flex-col gap-4">
            <img src="/h1-img1.jpg.png" alt="mission-image" className="h-100"/>
            <h2 className="text-2xl font-bold uppercase">Our mission</h2>
            <p>The bees live as they naturally would and their benefits reach more people. Our goal is to raise  San Diego’s bee population throughout the city and at the same time spread awareness among the community.</p>
            <p>Our hope is that these backyard hives will facilitate a dialogue among neighbours, friends, family and the community at large about the huge importance of bees.</p>

            <img src="/h1-img2.png.png" alt="image-sign" className="h-10 w-20"/>
        </div>
        <div className="flex flex-col gap-6 bg-white px-4 py-6">
             <h2 className="text-2xl uppercase font-bold">News</h2>
            <div className="flex flex-col gap-2">
                <p className="text-[#c74817] font-bold text-sm">May 14, 2020</p>
                <h3 className="text-xl font-bold">Sweet Honey Packs Fresh Raw and Unfiltered</h3>
                <p className="text-[#5B5858]">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur officia des.</p>
            </div>
            <div className="flex flex-col gap-2">
                <p className="text-[#c74817] font-bold text-sm">May 14, 2020</p>
                <h3 className="text-xl font-bold">Sweet Honey Packs Fresh Raw and Unfiltered</h3>
                <p className="text-[#5B5858]">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur officia des.</p>
            </div>
             <div className="flex flex-col gap-2">
                <p className="text-[#c74817] font-bold text-sm">May 14, 2020</p>
                <h3 className="text-xl font-bold">Sweet Honey Packs Fresh Raw and Unfiltered</h3>
                <p className="text-[#5B5858]">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur officia des.</p>
            </div>
            <div>
                <button className="font-bold uppercase">Show more news</button>
            </div>
        </div>
    </div>
  )
}

export default Mission