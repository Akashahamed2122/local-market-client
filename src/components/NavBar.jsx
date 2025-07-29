import { Link, NavLink, useNavigate } from 'react-router';
import UseAuth from '../Hooks/UseAuth';
import { toast } from 'react-toastify';
import logo from '../assets/LocalMarket.png';

const NavBar = () => {
  const { user, logoutUser } = UseAuth();
  const navigate = useNavigate();

  const linkStyle = ({ isActive }) =>
    isActive
      ? 'text-green-600 lg:text-white font-semibold border-b-2 border-green-600 lg:border-white pb-1'
      : 'text-gray-700 hover:text-green-500 lg:text-white lg:hover:text-yellow-200 transition pb-1';

  const links = (
    <>
      <li><NavLink to="/" className={linkStyle}>Home</NavLink></li>
      <li><NavLink to="/allproduct" className={linkStyle}>All Product</NavLink></li>
      <li><NavLink to="/about" className={linkStyle}>About Us</NavLink></li>
      <li><NavLink to="/support" className={linkStyle}>Support</NavLink></li>
      {user && <li><NavLink to="/dashbord" className={linkStyle}>Dashboard</NavLink></li>}
    </>
  );

  const handleLogout = () => {
    logoutUser()
      .then(() => {
        navigate('/');
        toast.error("Sign out successfully");
      })
      .catch(error => {
        console.error(error);
      });
  };

  return (
    <>
      <div className="navbar fixed top-0 left-0 right-0 z-50 bg-white lg:bg-gradient-to-r lg:from-green-400 lg:via-green-500 lg:to-green-600 shadow-md h-16">
        <div className="w-full max-w-7xl mx-auto flex justify-between items-center px-4 h-full">
          
          {/* Logo + Mobile menu */}
          <div className="navbar-start flex items-center">
            <div className="dropdown">
              <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-green-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                </svg>
              </div>
              <ul tabIndex={0} className="menu menu-sm dropdown-content bg-white text-black rounded-box mt-3 w-52 p-2 shadow">
                {links}
              </ul>
            </div>
            <div className='flex items-center'>
              <img className="w-20 ml-2" src={logo} alt="Logo" />
              <span className='text-xl hidden md:block text-green-600 lg:text-white ml-2'>LocalMarket</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal space-x-4 text-base font-medium">
              {links}
            </ul>
          </div>

          {/* Auth Buttons */}
          <div className="navbar-end space-x-2 flex items-center">
            {user ? (
              <>
                <div className="tooltip tooltip-bottom" data-tip={user.displayName || ""}>
                  <img className="w-12 h-12 rounded-full object-cover" src={user.photoURL || ""} alt="User" />
                </div>
                <button onClick={handleLogout} className="btn btn-sm bg-red-500 hover:bg-red-600 text-white">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/signup" className="btn btn-sm bg-blue-400 hover:bg-blue-500 text-black">
                  Signup
                </Link>
                <Link to="/login" className="btn btn-sm bg-green-600 hover:bg-green-700 text-white">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Add padding below navbar height */}
      <div className="pt-16"></div>
    </>
  );
};

export default NavBar;