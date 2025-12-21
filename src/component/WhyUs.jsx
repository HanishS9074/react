import '../component/Navbar.css';
function WhyUs(){
    return(
        <>
        <div className="flex justify-center w-full h-[917px] relative">
            <div className="w-1/2 bg-[#1e3f22] text-white p-10">
              <h1 className="text-5xl m-5 ">Why Us?</h1>
              <p className="m-5 mr-20 pr-20">Our studio offers a holistic approach to health and wellness, focusing on building strength, flexibility, and mindfulness.</p>
              <p className="m-5 mr-20 pr-20">We prioritize personalized attention and tailor our sessions to meet your specific needs and goals.</p>
            </div>
            <div className="w-1/2 bg-[#f4f3e8] flex justify-center items-center flex-col text-[#1e3f22]">
              <div className="w-[363px] m-5 divAnimation">
                <div className="ml-7 h-1 bg-[#1e3f22] line relative"></div>
                <h2 className="m-3 mb-1 text-sm p-5 pb-1">Individualized Training</h2>
                <p className="ml-3 text-sm p-5">Our individualized training programs are designed to help you achieve your fitness objectives effectively and safely, ensuring a rewarding Pilates experience.</p>
              </div>
              <div className="w-[363px] m-5 divAnimation">
                <div className="ml-7 h-1 bg-[#1e3f22] line"></div>
                <h2 className="m-3 mb-1 text-sm p-5 pb-1">Certified Professionals</h2>
                <p className="ml-3 text-sm p-5">Our certified instructors bring a wealth of knowledge and expertise to every session, ensuring you receive top-quality instruction and guidance.</p>
              </div>
              <div className="w-[363px] m-5 divAnimation">
                <div className="ml-7 h-1 bg-[#1e3f22] line"></div>
                <h2 className="m-3 mb-1 text-sm p-5 pb-1">Supportive Environment</h2>
                <p className="ml-3 text-sm p-5">Our studio fosters a supportive and encouraging environment where you can connect with like-minded individuals and embark on your fitness journey.</p>
              </div>
            </div>
        </div>
        </>
    )
}

export default WhyUs;