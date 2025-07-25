import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import UseAuth from "../Hooks/UseAuth";

const Advertisement = () => {
  const { user } = UseAuth();

  const [adInfo, setAdInfo] = useState({
    title: "",
    description: "",
    image: "",
    status: "pending",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!adInfo.title || !adInfo.description || !adInfo.image) {
      toast.error("Please fill out all fields!");
      return;
    }

    const advertisement = {
      ...adInfo,
      vendorEmail: user?.email,
      vendorName: user?.displayName || "Unknown Vendor",
      date: new Date().toISOString(),
    };

    try {
      const res = await axios.post(`http://localhost:5000/advertisements`, advertisement);
      if (res.data.insertedId) {
        toast.success("Advertisement submitted successfully!");
        setAdInfo({ title: "", description: "", image: "", status: "pending" });
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit advertisement.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-lg mt-10">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
        📢 Create a New Advertisement
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Title
          </label>
          <input
            type="text"
            name="title"
            value={adInfo.title}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="e.g., 10% off on onions!"
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={adInfo.description}
            onChange={handleChange}
            rows="4"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Write the details of your offer..."
          ></textarea>
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Image URL
          </label>
          <input
            type="text"
            name="image"
            value={adInfo.image}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="https://example.com/ad.jpg"
          />
        </div>
        {/* Status field readonly */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Status
          </label>
          <input
            type="text"
            name="status"
            value={adInfo.status}
            readOnly
            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition duration-200"
        >
          Submit Advertisement
        </button>
      </form>
    </div>
  );
};

export default Advertisement;
