import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import useUserRole from "../Hooks/UseUserRole";
import { 
  FiTrendingUp, 
  FiList, 
  FiShoppingCart, 
  FiPlusSquare, 
  FiFileText, 
  FiBarChart2, 
  FiUsers, 
  FiPackage, 
  FiShoppingBag, 
  FiVolume2,
  FiHome
} from "react-icons/fi";
import { ImSpinner8 } from "react-icons/im";

const Dashboard = () => {
  const { role, roleLoading, error } = useUserRole();
  const navigate = useNavigate();

  // Redirect to safe page if error occurs
  React.useEffect(() => {
    if (error) {
      navigate("/myorders");
    }
  }, [error, navigate]);

  // Show loading spinner while role is being fetched
  if (roleLoading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen gap-4">
        <ImSpinner8 className="animate-spin text-4xl text-primary" />
        <span className="text-lg">Loading your dashboard...</span>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen p-4 gap-4">
        <div className="alert alert-error max-w-md shadow-lg">
          <div className="flex-1 items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="w-6 h-6 mx-2 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              ></path>
            </svg>
            <label>Failed to load user role. Redirecting...</label>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      
      {/* Main Content Area */}
      <div className="drawer-content flex flex-col">
        {/* Mobile Navbar */}
        <div className="navbar bg-base-100 shadow-sm lg:hidden">
          <div className="flex-none">
            <label
              htmlFor="my-drawer-2"
              aria-label="open sidebar"
              className="btn btn-ghost btn-square"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-semibold ml-2">Dashboard</h1>
          </div>
        </div>
        
        {/* Page Content */}
        <div className="flex-1 p-4 md:p-6 bg-base-50">
          <Outlet />
        </div>
      </div>
      
      {/* Sidebar */}
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        
        <div className="menu bg-base-100 text-base-content w-80 h-full border-r border-base-200 flex flex-col">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-base-200">
            <div className="flex items-center gap-2">
              <FiHome className="text-xl" />
              <h2 className="text-xl font-bold">Dashboard</h2>
            </div>
            <div className="badge badge-primary mt-2 capitalize">{role} Panel</div>
          </div>
          
          {/* Sidebar Content */}
          <ul className="flex-1 p-4 space-y-2">
            {/* Common Links */}
            <li>
              <NavLink 
                to="/"
                end
                className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
              >
                <FiHome className="text-lg" />
                <span>Home</span>
              </NavLink>
            </li>

            {/* User Menu */}
            {role === "user" && (
              <>
                <li>
                  <NavLink 
                    to="price-trend" 
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiTrendingUp className="text-lg" />
                    <span>Price Trends</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="watchlist"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiList className="text-lg" />
                    <span>Manage Watchlist</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="myorders"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiShoppingCart className="text-lg" />
                    <span>My Orders</span>
                  </NavLink>
                </li>
              </>
            )}
            
            {/* Vendor Menu */}
            {role === "vendor" && (
              <>
                <li>
                  <NavLink 
                    to="addproduct"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiPlusSquare className="text-lg" />
                    <span>Add Product</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="myproduct"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiFileText className="text-lg" />
                    <span>My Products</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="advertisement"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiVolume2 className="text-lg" />
                    <span>Create Advertisement</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="myadvertisements"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiBarChart2 className="text-lg" />
                    <span>My Advertisements</span>
                  </NavLink>
                </li>
              </>
            )}
            
            {/* Admin Menu */}
            {role === "admin" && (
              <>
                <li>
                  <NavLink 
                    to="allusers"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiUsers className="text-lg" />
                    <span>All Users</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="allproduct"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiPackage className="text-lg" />
                    <span>All Products</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="alladvertisements"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiVolume2 className="text-lg" />
                    <span>All Advertisements</span>
                  </NavLink>
                </li>
                <li>
                  <NavLink 
                    to="all-orders"
                    className={({isActive}) => isActive ? "active !bg-primary/10 !text-primary" : ""}
                  >
                    <FiShoppingBag className="text-lg" />
                    <span>All Orders</span>
                  </NavLink>
                </li>
              </>
            )}
          </ul>
          
          {/* Sidebar Footer */}
          <div className="p-4 border-t border-base-200">
            <div className="text-sm text-base-content/70">
              © {new Date().getFullYear()} PricePulse
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;