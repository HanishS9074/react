import Card from "./Card";
import "./cardContent.css"

const Right = (props) =>{

    return(
        <>
        <div id = "disp" className="w-2/3 h-full p-10 gap-10 flex flex-nowrap overflow-x-auto flex-shrink-0">
        {props.card.map(function (ele, idx){
            return (
                <>
                <div>
                    <Card key ={idx} id = {idx} img = {ele.img} color = {ele.color} tag = {ele.tag}/>
                </div>
                </>
            )
        })}
        </div>
        </>
    )
}

export default Right;