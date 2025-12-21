import Section from "../../CardWithSlide/Section1/Section";
import Slider from "./Slider";

const Slide = () =>{
    
    return(
        <>
            <div className="flex w-full justify-center items-center bg-[#f4f3e8] flex-col">
                <Slider/>
                <Section/>
            </div>
        </>
    )
}

export default Slide;