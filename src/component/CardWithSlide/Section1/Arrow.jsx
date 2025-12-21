import { faSquareArrowUpRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Arrow = () => {
    return(
        <>
        <div className="text-5xl px-10 text-[#e09df2]">
            <FontAwesomeIcon icon={faSquareArrowUpRight}/>
        </div>
        </>
    )
}

export default Arrow;