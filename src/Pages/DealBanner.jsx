// src/components/DealBanner.jsx
import React, { useEffect, useState } from 'react';
import img1 from '../assets/countdown_bg.jpg'; // তোমার local bg image

const DealBanner = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 364,
    hours: 17,
    minutes: 40,
    seconds: 43,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          seconds = 59;
          minutes--;
        } else if (hours > 0) {
          seconds = 59;
          minutes = 59;
          hours--;
        } else if (days > 0) {
          seconds = 59;
          minutes = 59;
          hours = 23;
          days--;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="bg-base-100 py-16 bg-no-repeat bg-right bg-cover"
      style={{
        backgroundImage: `url(${img1})`,
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between px-4">
        {/* Left Side Content */}
        <div className="lg:w-1/2 space-y-5">
          <p className="text-red-600 font-semibold">Sales on Weekly Offers</p>
          <h2 className="text-4xl font-bold text-black">
            Our special products deal of <br /> the day
          </h2>
          <p className="text-gray-500">
            There are many variations of passages of Lorem Ipsum available but majority have suffered alteration in some form.
          </p>

          {/* Countdown */}
          <div className="flex gap-4 mt-5">
            {['days', 'hours', 'minutes', 'seconds'].map((unit, index) => (
              <div key={index} className="bg-white shadow p-4 text-center">
                <p className="text-green-600 text-2xl font-bold italic">{timeLeft[unit]}</p>
                <p className="text-gray-600 capitalize">{unit}</p>
              </div>
            ))}
          </div>

          <button className="btn bg-green-600 hover:bg-green-700 text-white mt-6">
            Shop Now →
          </button>
        </div>
        {/* Right side empty to maintain spacing */}
        <div className="lg:w-1/2" />
      </div>
    </div>
  );
};

export default DealBanner;
