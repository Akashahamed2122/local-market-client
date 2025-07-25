import React from 'react';
import img1 from '../assets/banner.jpg';

const Banner = () => {
  return (
    <div
      className="w-full h-[70vh] bg-center bg-cover bg-no-repeat flex items-center justify-center"
      style={{ backgroundImage: `url(${img1})` }}
    >
      <div className="bg-black bg-opacity-50 text-white p-6 rounded-xl text-center max-w-xl">
        <h1 className="text-4xl font-bold mb-4">Welcome to Your Local Market</h1>
        <p className="text-lg">
          Fresh vegetables, local spices, and trusted community produce – directly from our farmers to your table.
        </p>
      </div>
    </div>
  );
};

export default Banner;
