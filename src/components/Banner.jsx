import React from "react";
import img1 from '../assets/slider-1.webp'

const Banner = () => {
  return (
    <div className="w-full bg-lime-100">
      <div className="carousel w-full h-[500px]">
        {/* Slide 1 */}
        <div id="slide1" className="carousel-item relative w-full">
          <div className="flex w-full flex-col md:flex-row items-center">
            {/* Left: Image */}
            <img src={img1} className="w-full md:w-1/2 h-[500px] object-cover" alt="Banner 1" />

            {/* Right: Content */}
            <div className="w-full md:w-1/2 p-6 md:p-10 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-green-700">100% Organic Vegetables</h2>
              <p className="text-gray-700 text-lg">Healthy. Affordable. Fresh from the farm.</p>
              <button className="btn btn-success rounded-full text-white">Shop Now</button>
            </div>
          </div>
          {/* Nav */}
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide3" className="btn btn-circle bg-green-600 text-white">❮</a>
            <a href="#slide2" className="btn btn-circle bg-green-600 text-white">❯</a>
          </div>
        </div>

        {/* Slide 2 */}
        <div id="slide2" className="carousel-item relative w-full">
          <div className="flex w-full flex-col md:flex-row items-center">
            <img src="/images/banner2.jpg" className="w-full md:w-1/2 h-[500px] object-cover" alt="Banner 2" />
            <div className="w-full md:w-1/2 p-6 md:p-10 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-green-700">Farm to Table</h2>
              <p className="text-gray-700 text-lg">Directly sourced from local farms.</p>
              <button className="btn btn-success rounded-full text-white">Explore</button>
            </div>
          </div>
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide1" className="btn btn-circle bg-green-600 text-white">❮</a>
            <a href="#slide3" className="btn btn-circle bg-green-600 text-white">❯</a>
          </div>
        </div>

        {/* Slide 3 */}
        <div id="slide3" className="carousel-item relative w-full">
          <div className="flex w-full flex-col md:flex-row items-center">
            <img src="/images/banner3.jpg" className="w-full md:w-1/2 h-[500px] object-cover" alt="Banner 3" />
            <div className="w-full md:w-1/2 p-6 md:p-10 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-green-700">Fresh. Local. Natural.</h2>
              <p className="text-gray-700 text-lg">Better food starts with better choices.</p>
              <button className="btn btn-success rounded-full text-white">Buy Now</button>
            </div>
          </div>
          <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
            <a href="#slide2" className="btn btn-circle bg-green-600 text-white">❮</a>
            <a href="#slide1" className="btn btn-circle bg-green-600 text-white">❯</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
