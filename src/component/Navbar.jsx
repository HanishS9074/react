import { faShoppingBag } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; 
import { Link } from "react-router";

function Navbar(){
    return(
        <>
        <div className="flex justify-between max-w-screen bg-[#f4f3e8] text-[#1e3f68] sticky top-0 z-500">
            <div className="flex w-1/3 justify-start items-center text-2xl px-10">Hanish Kumar</div>
            <div className=" w-full px-10">
                <ul className="flex gap-10  max-w-screen justify-end items-center mt-3 mb-3  text-right ">
                    <li><Link to = "/">Home</Link></li>
                    <li><Link to ="/About">About</Link></li>
                    <li><Link to ="/Service">Service</Link></li>
                    <li><Link to ="/BookSession">Book Online</Link></li>
                    <li><Link to ="/Contact">Contact</Link></li>
                    <li><Link to ="#" className="text-[#1e3f68] text-5xl">
                        <FontAwesomeIcon icon={faShoppingBag}></FontAwesomeIcon></Link>
                        <span className="text-white absolute top-8 right-16.5">0</span>
                    </li>
                </ul>
            </div>
        </div>

        </>
    )
}

export default Navbar;