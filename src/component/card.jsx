
let Card = (props)=>{
    
    return(
        <>
            
            <div className="">
                <img src={props.imag} alt="" className=""/>
            </div>

            <div className="p-4">
                <div className=" border-b mb-5">
                    <h2 className="text-2xl mb-5">{props.title}</h2>
                    <p className="pb-5">{props.desc}</p>
                </div>

                <div className="mb-5">
                    <p>{props.day}</p>
                    <p>{props.time}</p>
                    <p>{props.price}</p>
                </div>

                <div>
                    <button className="bg-[#1e3f22] text-white text-lg p-2 pl-4 pr-4">Book Now</button>
                </div>

            </div>

        </>
    )
}


export default Card;