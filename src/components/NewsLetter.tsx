import Button from "./button/Button";

const NewsLetter = () => {
  return (
    <div className="flex items-center mx-auto max-w-7xl gap-10"> 
        <div>
            <img src="/h1-img-14.png.png" alt="" />
        </div>
        <div className="flex flex-col gap-4">
            <h1 className="text-5xl font-bold uppercase">News Letter Sign Up</h1>
            <p className="text-[#383838] max-w-xl">Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem dolores.</p>
            <div className="mt-4 flex items-center gap-2">
                <input type="email" name="email" id="email" placeholder="Email Address" className="border border-[#545050] py-3 px-4 outline-0"/>
                <Button variant="secondary" className="py-3">
                    Subscribe
                </Button>
            </div>
        </div>
    </div>
  )
}

export default NewsLetter;