import '../component/About.css';
import exe from "../assets/img/exer.jpg";

function AboutContent(){
    return(
        <>
        <div className="flex justify-center w-full relative">
            <div className="w-1/2 bg-red-500">
                <img src={exe} alt="" className="w-screen h-full"/>
            </div>
            <div className="w-1/2 bg-[#d1dcce] text-[#1e3f22]">
                <h1 className="text-5xl m-15 pr-10 w-1/2">About Our Pilates Studio</h1>
                <h3 className="ml-15 mt-15 m-5 text-xl text-justify">Our Story</h3>
                <p className="ml-15 m-5 w-1/2">At our Pilates studio, we are dedicated to enhancing your physical and mental well-being through personalized Pilates sessions.</p>
                <h3 className="ml-15 mt-15 m-5 text-xl text-justify">Our Mission</h3>
                <p className="ml-15 m-5 w-1/2">We strive to create a welcoming and inclusive space where individuals of all fitness levels can experience the transformative benefits of Pilates. Our certified instructors are committed to guiding you on your journey to improved health and vitality.</p>
                <button className="ml-15 p-3 bg-[#1e3f22] text-white text-lg pl-7 pr-7 m-50 learn">Learn More</button>
            </div>
        </div>
        </>
    )
}

export default AboutContent;