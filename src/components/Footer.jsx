import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/LocalMarket.png';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-green-700 to-green-900 text-white pt-12 pb-6 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img 
                src={logo}
              
                alt="KachaBazar Logo" 
                className="h-10 w-10 mr-2"
              />
              <h2 className="text-2xl font-bold">KachaBazar</h2>
            </div>
            <p className="text-green-100">
              Your trusted daily price tracker for local markets. Helping you make informed purchasing decisions with real-time price updates.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-green-300 transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="hover:text-green-300 transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="hover:text-green-300 transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="hover:text-green-300 transition-colors">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-green-300 transition-colors">Home</Link></li>
              <li><Link to={`allproduct`} className="hover:text-green-300 transition-colors">All Products</Link></li>
              <li><Link to={`/about`} className="hover:text-green-300 transition-colors">About Us</Link></li>
              <li><Link to={`/support`} className="hover:text-green-300 transition-colors">Support</Link></li>
              <li><Link to={`/privacy`} className="hover:text-green-300 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 flex-shrink-0" />
                <span>123 Market Street, Dhaka 1207, Bangladesh</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="mr-3" />
                <span>+880 1234 567890</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="mr-3" />
                <span>info@kachabazar.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Newsletter</h3>
            <p className="text-green-100 mb-4">
              Subscribe to get daily price updates and market news.
            </p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="px-4 py-2 rounded text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
              <button 
                type="submit" 
                className="bg-white text-green-800 font-medium py-2 px-6 rounded hover:bg-green-100 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-green-600 pt-6 text-center text-green-100">
          <p>
            &copy; {new Date().getFullYear()} KachaBazar - Daily Price Tracker. All Rights Reserved.
          </p>
          <p className="mt-2 text-sm">
            Designed and Developed with ❤️ for local market consumers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;