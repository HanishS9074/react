import contact from "../assets/img/contact.png"

function TouchWithUs(){
    return(
        <>
            <div className="flex justify-center w-full h-[917px] relative bg-[#f4f3e8] items-center">
                <div className="bg-red-500 w-[992px] h-[647px] flex justify-center relative items-center">
                    <div className="w-[490px] h-[637px]">
                        <img src={contact} alt="" />
                    </div>
                    <div className="w-[490px] h-[637px] bg-[#d1dcce]">
                        <form action="post" className="ml-4 text-[#1e3f22]">
                            <h1 className="text-4xl mt-10 p-5">Get in Touch With Us</h1>
                            <div className="flex gap-5 text-lg pl-6 mb-5">
                                <div className="flex flex-col ">
                                    <legend className="">First name*</legend>
                                    <input type="text" className="border-b outline-none"/>
                                </div>
                                <div className="flex flex-col">
                                    <legend className="">Last name*</legend>
                                    <input type="text" className="border-b outline-none"/>    
                                </div>                        
                            </div>
                            
                            <div className="flex flex-col text-lg pl-6 pr-5">
                                <legend className="">Email*</legend>
                                <input type="email" name="" id="" className="border-b mb-5 outline-none" />
                                <legend className="">Phone</legend>
                                <input type="tel" name="" id="" maxLength="10" minLength="10" pattern="[0-9]{10}" inputMode="numeric" className="border-b mb-5 outline-none" />
                                <legend>Message</legend>
                                <textarea name="" id="" className="border-b w-full h-30 resize-none p-2 mb-10 outline-none"></textarea>
                            <button className="bg-[#1e3f22] text-white p-2">Submit</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>        
        </>
    )
}

export default TouchWithUs;