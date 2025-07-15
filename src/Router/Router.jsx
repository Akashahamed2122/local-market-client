import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Home from "../components/Home";
import Banner from "../components/Banner";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import AddProductForm from "../Pages/AddProductForm";
import PrivateRoute from "../Provider/PrivateRoute";
import DashBord from "../DashBordLayout/DashBord";
import MyProduct from "../DashBordLayout/MyProduct";
import ViewPriceTrands from "../UserPages/ViewPriceTrands";
import AllProduct from "../Pages/AllProduct";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/banner",
        element: <Banner></Banner>,
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/signup",
        element: <Signup></Signup>,
      },
      {
        path:'/allproduct',
        element:<AllProduct></AllProduct>
      },

      {
        path: "/dashbord",
        element: (
          <PrivateRoute>
            <DashBord></DashBord>
          </PrivateRoute>
        ),
        children: [
          {
            path:'myproduct',
            element: <MyProduct></MyProduct>,
          },
          {
            path: "viewprice",
            element: <ViewPriceTrands></ViewPriceTrands>,
          },
          {
            path: "addproduct",
            element: <AddProductForm></AddProductForm>,
          },
        ],
      },
    ],
  },
]);
