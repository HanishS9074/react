import Arrow from "./Arrow";
import LeftHero from "./LeftHero";

const Left = () => {
    return(
        <>
        <div className="w-1/3 flex flex-col h-full p-5">
            <LeftHero/>
            <Arrow/>
        </div>
        </>
    )
}

export default Left;