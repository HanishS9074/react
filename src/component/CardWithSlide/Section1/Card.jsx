import CardContent from "./CardContent";


const Card = (props) => {
    return(
        <>
        <div className="relative w-100 h-full text-white rounded-4xl overflow-hidden    ">
            <img className="w-full h-full object-cover" src={props.img} alt="" />
            <CardContent id ={props.id} color = {props.color} tag = {props.tag}/>
        </div>
        </>
    )
}

export default Card;