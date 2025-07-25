import React, { useEffect, useState } from "react";
import axios from "axios";

const AdvertiseMentSection = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/advertisements")
      .then((res) => {
        setAds(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Failed to fetch ads:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-10">Loading advertisements...</p>;

  return (
    <div className="my-10 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Advertisement Highlights</h2>
      <div className="bg-[#002B5B] p-6 rounded-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
        {ads.map((ad) => (
          <div
            key={ad._id}
            className="bg-[#002B5B] text-white border border-white rounded-xl p-5 flex items-center justify-between gap-4"
          >
            {/* Left side: title & description */}
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">{ad.title}</h3>
              <p className="text-sm text-gray-200">
                {ad.description.length > 100
                  ? ad.description.slice(0, 100) + "..."
                  : ad.description}
              </p>
            </div>

            {/* Right side: image/logo */}
            <div className="flex-shrink-0">
              <img
                src={ad.image}
                alt={ad.title}
                className="w-24 h-24 object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvertiseMentSection;
