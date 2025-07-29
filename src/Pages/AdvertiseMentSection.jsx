import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import LoadingPages from "./LoadingPages"; // যদি না থাকে simple loader বানিয়ে নিন

const AdvertiseMentSection = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false); // Hover থামানোর জন্য

  useEffect(() => {
    axios
      .get("https://local-market-server.vercel.app/advertisements")
      .then((res) => {
        const approvedAds = res.data.filter((ad) => ad.status === "approved");
        setAds(approvedAds);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Failed to fetch ads:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingPages />;

  return (
    <div className="my-12 px-4 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-[#002B5B]">
        Advertisement Highlights
      </h2>

      <div
        className="overflow-hidden py-3"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          className="flex gap-6"
          animate={{ x: isPaused ? 0 : ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
        >
          {[...ads, ...ads].map((ad, index) => (
            <motion.div
              key={ad._id + "-" + index}
              className="flex-shrink-0 w-80 bg-[#002B5B] text-white border border-white rounded-xl p-5 flex items-center justify-between gap-4 shadow-md"
              style={{ minWidth: "320px" }}
            >
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2">{ad.title}</h3>
                <p className="text-sm text-gray-200">
                  {ad.description.length > 100
                    ? ad.description.slice(0, 100) + "..."
                    : ad.description}
                </p>
              </div>
              <div className="flex-shrink-0">
                <img
                  src={ad.image}
                  alt={ad.title}
                  className="w-24 h-24 object-contain"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default AdvertiseMentSection;
