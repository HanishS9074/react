import ContactContent from "../component/ContactContent";
import Navbar from "../component/Navbar.jsx"
import Slide from "../component/ServiceComponent/Slider/slide.jsx";
import TouchWithUs from "../component/TouchWithUs.jsx"

const Contact = ()=>{
    return(
        <>
            <Navbar/>
            <Slide/>
            <TouchWithUs/>
            <ContactContent/>
        </>
    )
}

export default Contact;