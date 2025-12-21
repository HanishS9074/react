import Navbar from "../component/Navbar.jsx";
import Header from "../component/Header.jsx";
import BookSessionContent from "../component/BookSessionContent.jsx";
import AboutContent from "../component/AboutContent";
import TestiMonials from "../component/Testimonials.jsx";
import WhyUs from "../component/WhyUs.jsx";
import TouchWithUs from "../component/TouchWithUs.jsx";
import ContactContent from "../component/ContactContent.jsx";

const Home = ()=>{
    return(
        <>
            <Navbar/>
            <Header/>
            <BookSessionContent/>
            <AboutContent/>
            <TestiMonials/>
            <WhyUs/>
            <TouchWithUs/>
            <ContactContent/>
        </>
    )
}

export default Home;