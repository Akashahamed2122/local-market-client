import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../components/Home";
import Banner from "../components/Banner";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import AddProductForm from "../Pages/AddProductForm";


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
        },
        {
          path:'/login',
          element:<Login></Login>

        },
        {
          path:'/signup',
          element:<Signup></Signup>
        },
        {
          path:'/addproduct',
          element:<AddProductForm></AddProductForm>
        }
    ]
  },
]);