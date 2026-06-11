import Button from "./button/Button";

const HoneyTypes = () => {
    return (
        <div className="mx-auto max-w-7xl px-10 py-20">
            <div className="flex flex-col justify-center items-center">
                <h1 className="text-4xl font-bold uppercase">Types of Honey</h1>
                <p className="text-[#383838] mt-1">Learn more about some of the products we take special pride in.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-4 bg-white py-4 px-2">
                    <img src="/home1-client-1.png.png" alt="" />
                    <div>
                        <h2 className="font-bold  text-2xl uppercase">Forest honey</h2>
                        <p className="text-[#5B5858]">Id fierent ullamcorper concludaturque mei. Sed summo admodum honestatis ad Id fierent.</p>
                        <Button variant="ghost" className="uppercase font-bold text-sm border mt-2">
                            Learn More
                        </Button>
                    </div>
                </div>
                 <div className="flex items-center gap-4 bg-white py-4 px-2">
                    <img src="/home-1-client-4.png.png" alt="" />
                    <div>
                        <h2 className="font-bold  text-2xl uppercase">Forest honey</h2>
                        <p className="text-[#5B5858]">Id fierent ullamcorper concludaturque mei. Sed summo admodum honestatis ad Id fierent.</p>
                        <Button variant="ghost" className="uppercase font-bold text-sm border mt-2">
                            Learn More
                        </Button>
                    </div>
                </div>
                 <div className="flex items-center gap-4 bg-white py-4 px-2">
                    <img src="/home-2-client-3.png.png" alt="" />
                    <div>
                        <h2 className="font-bold  text-2xl uppercase">Forest honey</h2>
                        <p className="text-[#5B5858]">Id fierent ullamcorper concludaturque mei. Sed summo admodum honestatis ad Id fierent.</p>
                        <Button variant="ghost" className="uppercase font-bold text-sm border mt-2">
                            Learn More
                        </Button>
                    </div>
                </div>
                 <div className="flex items-center gap-4 bg-white py-4 px-2">
                    <img src="/home-1-client-2.png.png" alt="" />
                    <div>
                        <h2 className="font-bold  text-2xl uppercase">Forest honey</h2>
                        <p className="text-[#5B5858]">Id fierent ullamcorper concludaturque mei. Sed summo admodum honestatis ad Id fierent.</p>
                        <Button variant="ghost" className="uppercase font-bold text-sm border mt-2">
                            Learn More
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HoneyTypes;