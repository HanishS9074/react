import Left from "./Left";
import Right from "./Right";

const Section = () => {

    const card = [
        {
            img : "https://plus.unsplash.com/premium_photo-1663933534026-5ae92577a95c?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29tYW4lMjB3b3JraW5nJTIwb24lMjBsYXB0b3B8ZW58MHx8MHx8fDA%3D",
            description : "",
            color : "#93E5AB",
            tag : "Underbank"
        },
                {
            img : "https://plus.unsplash.com/premium_photo-1669592892297-9635e5c15f36?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvbWFuJTIwd29ya2luZyUyMG9uJTIwbGFwdG9wfGVufDB8fDB8fHww",
            description : "",
            color : "#4E878C",
            tag : "Satisafied"
        },
                {
            img : "https://plus.unsplash.com/premium_photo-1673796983667-df59f16df984?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyc29uJTIwdXNpbmclMjBsYXB0b3B8ZW58MHx8MHx8fDA%3D",
            description : "",
            color : "#B5FFE1",
            tag : "Undertaking"
        },
                {
            img : "https://images.unsplash.com/photo-1622151834677-70f982c9adef?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFuJTIwd29ya2luZyUyMG9uJTIwbGFwdG9wfGVufDB8fDB8fHww",
            description : "",
            color : "#e09df2",
            tag : "Unknown"
        },
                {
            img : "https://plus.unsplash.com/premium_photo-1661629267218-52bf36bd7c67?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29tYW4lMjBvbiUyMGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D",
            description : "",
            color : "#3a44c9",
            tag : "Unsplesh"
        },
                {
            img : "https://plus.unsplash.com/premium_photo-1661632752188-5fbc13fd4697?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29tYW4lMjB3b3JraW5nJTIwb24lMjBsYXB0b3B8ZW58MHx8MHx8fDA%3D",
            description : "",
            color : "#e89464",
            tag : "Ordered"
        },
                {
            img : "https://plus.unsplash.com/premium_photo-1661440102417-fe9ea01d0518?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWFuJTIwd29ya2luZyUyMG9uJTIwY29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D",
            description : "",
            color : "#e64b2c",
            tag : "Undercover"
        },
                {
            img : "https://images.unsplash.com/photo-1604933762021-54a5858c9832?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW4lMjBvbiUyMGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D",
            description : "",
            color : "#e8de4a",
            tag : "Undersmiled"
        },
    ]


    return(
        <>
            <div className="w-full h-screen flex justify-center items-center my-15 p-10 gap-10">
                <Left/>
                <Right card = {card}/>
            </div>
        </>
    )

}

export default Section;