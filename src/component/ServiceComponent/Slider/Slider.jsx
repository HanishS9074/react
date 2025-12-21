import "../Slider/slide.css"

const Slider = () =>{
    return(
        <>
            <div className="w-3/4 overflow-hidden rounded-xl">
                <div className="flex h-200 object-fill animate-[slide_10s_infinite] ">
                    <img className = "flex justify-center items-center w-full  object-cover flex-shrink-0" src="https://s3.amazonaws.com/salonclouds-uploads/blog/blog_16638875331886376905.png" alt="" />
                    <img className = "flex justify-center items-center w-full  object-cover flex-shrink-0" src="https://colorcafe.co.in/frontend/images/blogs/1713092953_661bb959c03b6.png" alt="" />
                    <img className = "flex justify-center items-center w-full  object-cover flex-shrink-0" src="https://images.squarespace-cdn.com/content/v1/62b5cccd6bb8d144512ed249/9a008925-44f4-43c0-b40a-5723616d1a47/AdobeStock_2064953+%281%29.jpeg" alt="" />
                </div>
            </div>
        </>
    )
}

export default Slider;