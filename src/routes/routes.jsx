import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import BookSession from "../pages/BookSession";
import Service from "../pages/Service";
import Contact from "../pages/Contact";

const routes = createBrowserRouter ([
    {
        path : "/",
        element: <Home/>
    },
    {
        path : "/About",
        element: <About/>
    },
    {
        path : "/BookSession",
        element: <BookSession/>
    },
    {
        path : "/Service",
        element: <Service/>
    },
    {
        path : "/Contact",
        element: <Contact/>
    },
])

export default routes;