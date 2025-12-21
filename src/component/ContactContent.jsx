function ContactContent(){
    return(
        <>
        <div className="flex  bg-[#f4f3e8] flex-col text-[#1e3f22]">
            <div className="flex justify-between max-w-full items-center">
                <div className="flex justify-center pt-10 w-1/4 h-[328px]">
                    <h1 className="text-2xl">Hanish Kumar</h1>
                </div>
                <div className="w-1/4 h-[328px] p-5">
                    <p className="flex flex-col m-5">123-456-7890 <span>info@mysite.com</span></p>
                    <p className="flex flex-col m-5">500 Terry Francine St. <span>San Francisco, CA 94158</span></p>
                    <div className="ml-5 h-1 bg-[#1e3f22] line"></div>
                    <p className="flex flex-col m-5">Privacy Policy <span>Accessibility Statement</span></p>
                </div>
                <div className="w-1/4 h-[328px]"></div>
                <div className="w-1/4 h-[328px] flex flex-col pt-10">
                    <h3>Connect With Us</h3>
                    <legend className="mt-5">Email*</legend>
                    <input type="email" name="" id=""  className="border-b outline-none mr-15"/>
                    <div><input type="checkbox" name="" id="" className="inline mt-10"/> Yes, subscribe me to your newsletter.*</div>
                    <button className=" text-white bg-[#1e3f22] p-2 mt-5">Submit</button>
                </div>
            </div>

            <div className="w-full bg-[#f4f3e8]">
                <p className="text-center">© 2035 by L. Carter. Powered and secured by <a href="#">Wix</a></p>
            </div>

        </div>
        </>
    )
}

export default ContactContent;