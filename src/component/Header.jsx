import bed from "../assets/img/bed.png"
import dumb from "../assets/img/dumb.jpg"
import "../component/header.css"


function Header(){
    return(
        <>
        <div className="flex justify-center max-w-full relative">
            <div className="w-1/2">
                <img src={bed} alt="" className="w-full h-full" />
            </div>
            <div className="w-1/2 bg-black">
                <img src={dumb} alt="" className="w-full h-full" />    
            </div>
            <div className="absolute top-90 w-[446px] h-[416px] bg-white heading">
                <div className="flex justify-center items-center w-full h-full flex-col bg-[#f4f3e8]">
                    <h1 className="text-5xl text-center text-[#1e3f22] m-2 p-4">Discover the Power of Pilates</h1>
                    <p className="text-center text-[#1e3f22] m-2 p-3">Welcome to our Pilates studio, where strength and flexibility come together. Join us for personalized sessions in a supportive environment.</p>
                    <button className="pl-9 pr-9 pt-3 pb-3 m-5 bg-[#1e3f22] text-white">Join Now</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default Header;