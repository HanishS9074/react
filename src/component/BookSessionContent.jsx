import Card from "./card.jsx";
import Section from "./CardWithSlide/Section1/Section.jsx";
function BookSessionContent(){

    let exersArr =[
            {
                "image": "https://s3.amazonaws.com/salonclouds-uploads/blog/blog_16638875331886376905.png",
                "title": "Deep Tissue Massage",
                "description": "A powerful therapy focused on releasing muscle tension and improving mobility through slow, deep strokes.",
                "day": "Monday",
                "price": "$70",
                "therapyTime": "60 minutes"
            },
            {
                "image": "https://colorcafe.co.in/frontend/images/blogs/1713092953_661bb959c03b6.png",
                "title": "Aromatherapy Relaxation",
                "description": "A gentle massage using essential oils to promote relaxation, reduce stress, and enhance emotional balance.",
                "day": "Tuesday",
                "price": "$60",
                "therapyTime": "45 minutes"
            },
            {
                "image": "https://images.squarespace-cdn.com/content/v1/62b5cccd6bb8d144512ed249/9a008925-44f4-43c0-b40a-5723616d1a47/AdobeStock_2064953+%281%29.jpeg",
                "title": "Hot Stone Therapy",
                "description": "Smooth heated stones are placed on key points of the body to melt away tension and improve circulation.",
                "day": "Wednesday",
                "price": "$80",
                "therapyTime": "75 minutes"
            },
            {
                "image": "https://kefiwellnesscentre.com/wp-content/uploads/2022/10/Depositphotos_24592477_S.jpg",
                "title": "Swedish Massage",
                "description": "A classic massage technique that uses long strokes to improve relaxation, flexibility, and overall wellness.",
                "day": "Thursday",
                "price": "$65",
                "therapyTime": "60 minutes"
            },
            {
                "image": "https://www.health.com/thmb/nSaoQ0Fj9x_OR6TrlSHCHYM18WI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Reflexology-f0678a74fe244ba2b514786310027777.jpg",
                "title": "Reflexology",
                "description": "Pressure is applied to specific points on the feet and hands to relieve tension and improve energy flow.",
                "day": "Friday",
                "price": "$50",
                "therapyTime": "40 minutes"
            },
            {
                "image": "https://www.purekneadmassage.com/wp-content/uploads/2023/03/AdobeStock_466750890-scaled.jpeg",
                "title": "Thai Stretch Massage",
                "description": "A traditional therapy combining stretching and pressure techniques to boost flexibility and energy.",
                "day": "Saturday",
                "price": "$85",
                "therapyTime": "90 minutes"
            },
            {
                "image": "https://www.lydiasarfati.com/wp-content/uploads/2024/03/Face-Massage-Stock-Image-scaled.jpeg",
                "title": "Facial Rejuvenation",
                "description": "A relaxing facial treatment that nourishes the skin, reduces wrinkles, and brings out natural glow.",
                "day": "Sunday",
                "price": "$55",
                "therapyTime": "45 minutes"
            },
            {
                "image": "https://i0.wp.com/athmanwellness.com/wp-content/uploads/2021/09/body-scrub-mu-therapy.jpg",
                "title": "Body Scrub & Polish",
                "description": "A full-body exfoliation that removes dead skin cells and leaves your skin soft, smooth, and glowing.",
                "day": "Monday",
                "price": "$75",
                "therapyTime": "50 minutes"
            },
            {
                "image": "https://wandsworthphysiotherapy.co.uk/wp-content/uploads/2025/02/DSC_0781-scaled.jpg",
                "title": "Cupping Therapy",
                "description": "A traditional healing technique using suction cups to increase blood flow and relieve muscle stiffness.",
                "day": "Tuesday",
                "price": "$65",
                "therapyTime": "45 minutes"
            }
    ]

    exersArr.map(function(elem){
        console.log(elem.title);
        
    })


    return(
        <>
            
                <div className="flex flex-col justify-center items-center bg-[#f4f3e8] text-[#1e3f22] w-full">
                    <Section/>
                    <h1 className="text-5xl mt-20">Book Your Session</h1> 

                    
                    <div className="flex p-10 pb-30 justify-center items-center flex-wrap">
                        {exersArr.map(function (elem, idx){
                            return <div className="bg-[#f4f3e8] text-[#1e3f22] w-1/4 border-1 border-[#c8c7bf] m-7 rounded-xl shadow-2xl overflow-hidden hover:scale-110 duration-500">
                                <Card key={idx} imag={elem.image} title={elem.title} desc={elem.description} day={elem.day} time={elem.therapyTime} price={elem.price}/>
                            </div>
                        })}
                    </div>
                </div>
        </>
    )
}

export default BookSessionContent;