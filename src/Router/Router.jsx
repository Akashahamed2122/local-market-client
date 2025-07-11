import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../components/Home";
import Banner from "../components/Banner";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayout,
    children:[
        {
            index: true,
            element:<Home></Home>

        },
        {
            path:'/banner',
            element:<Banner></Banner>
        }
    ]
  },
]);