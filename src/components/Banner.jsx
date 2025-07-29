import React from 'react';
import { motion } from 'framer-motion';
import img1 from '../assets/banner.jpg';
import { Link } from 'react-router';

const Banner = () => {
  return (
    <div
      className="w-full h-[75vh] bg-cover bg-center flex items-center justify-center relative"
      style={{ backgroundImage: `url(${img1})` }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/30"></div>

      {/* Animated Content */}
      <motion.div
        className="relative z-10 text-white text-center px-6 max-w-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl lg:text-6xl font-extrabold mb-4 drop-shadow-lg">
          Discover Local Market Freshness
        </h1>
        <p className="text-lg md:text-xl font-light mb-6">
          Explore real-time prices, fresh produce, and trusted vendors — all in one place.
        </p>
        <Link to={"/allproduct"} className="inline-block">
        <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full shadow-lg transition-all duration-300">
          Explore Products
        </button>
        </Link>
        
      </motion.div>
    </div>
  );
};

export default Banner;
