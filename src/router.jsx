import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Search from "./pages/Search";
import Country from "./pages/Country";
import InfoMeal from "./pages/InfoMeal";
import Api from "./pages/Api";

const myRouter = createBrowserRouter ([
    {
        path: "/",
        element: <Layout/>,
        children: [

            {
                path: "",
                element: <Home/>
            },

             {
                path: "about",
                element: <About/>
            },

             {
                path: "search/:title",
                element: <Search/>
            },
            
             {
                path: "country/:value",
                element: <Country/>
            },

              {
                path: "info/:id",
                element: <InfoMeal/>
            },
             {
                path: "api",
                element: <Api/>
            }
        ]
    }
])

export default myRouter