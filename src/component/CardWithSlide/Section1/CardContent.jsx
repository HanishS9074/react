import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


const CardContent = (props) => {
    return(
        <>
        <div className="absolute top-0 left-0 h-full w-full p-10 flex flex-col justify-between">
            <h1 className="bg-white rounded-full h-13 w-13 flex justify-center text-black items-center text-2xl text-bold p-5">{props.id+1}</h1>
            <div className="mt-auto">
                <p className="text-xl mb-10 leading-normal">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vero autem sunt animi dignissimos necessitatibus hic mollitia architecto magnam sed laboriosam.</p>
            </div>
            <div className="flex justify-between">
                <button style ={{backgroundColor:props.color}} className="px-8 py-3 text-xl text-black text-bold rounded-4xl">{props.tag}</button>
                <button style ={{backgroundColor:props.color}} className="px-5 text-xl text-black text-bold py-2 rounded-full">
                    <FontAwesomeIcon icon={faArrowRight}/>
                </button>
            </div>
        </div>
        </>
    )
}

export default CardContent;