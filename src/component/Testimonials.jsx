import "../component/Navbar.css";

function TestiMonials(){
    return(
        <>
        <div className="flex justify-center max-w-full h-[1012px] relative">
            <div className="w-1/2 bg-[#d1dcce] text-[#1e3f22]">
              <h1 className="text-5xl m-10">Client Testimonials</h1>
              <p className="m-10 mr-30 pr-10 text-lg">In just a few sessions, you can also feel a remarkable difference in my posture and overall strength.</p>
            </div>
            <div className="w-1/2 bg-[#f4f3e8] flex justify-center items-center p-0">
              <div className="w-full mx-20 flex overflow-hidden text-xl justify-center align-center">
                <div className="w-full flex animate-[slide_9s_infinite]">
                  <div className="w-full flex flex-shrink-0 flex-col">
                    <h1 className="">"The Pilates classes have been instrumental in alleviating my back pain and improving my flexibility."</h1>
                    <h3 className=""><b>Emma</b></h3>
                  </div>
                  <div className="w-full flex flex-shrink-0 flex-col">
                    <h1 className="">"I highly recommend this studio to anyone looking to enhance their fitness journey and well-being."</h1>
                    <h3 className=""><b>Lima</b></h3>
                  </div>
                  <div className="w-full flex flex-shrink-0 flex-col">
                    <h1 className="">"The instructors here are not only knowledgeable but also incredibly supportive."</h1>
                    <h3 className=""><b>Sophia</b></h3>
                  </div>
                </div>

              </div>
            </div>
        </div>
        </>
    )
}

export default TestiMonials;