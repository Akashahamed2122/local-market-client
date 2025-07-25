import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import UseAxiosSecure from '../Hooks/UseAxiosSecure';
import { Link } from 'react-router';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const AllProduct = () => {
  const axiosSecure = UseAxiosSecure();
  const [sortOption, setSortOption] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const { isLoading, isError, data = [], error } = useQuery({
    queryKey: ['allProduct'],
    queryFn: async () => {
      const res = await axiosSecure.get(`/products`);
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center text-lg font-semibold mt-10">Loading...</p>;
  if (isError) return <p className="text-center text-red-500 mt-10">Error: {error.message}</p>;

  let filteredProducts = data.filter(product => product.status === 'approved');

  if (startDate && endDate) {
    filteredProducts = filteredProducts.filter(product => {
      const productDate = new Date(product.date);
      return productDate >= startDate && productDate <= endDate;
    });
  }

  if (sortOption === 'lowToHigh') {
    filteredProducts.sort((a, b) => a.pricePerUnit - b.pricePerUnit);
  } else if (sortOption === 'highToLow') {
    filteredProducts.sort((a, b) => b.pricePerUnit - a.pricePerUnit);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Approved Products: {filteredProducts.length}
      </h1>

      {/* Filter & Sort Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-6">
        {/* Date Filter */}
        <div className="flex items-center gap-2">
          <label className="font-medium">Start Date:</label>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            placeholderText="Start Date"
            className="border px-2 py-1 rounded"
          />
          <label className="font-medium">End Date:</label>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            placeholderText="End Date"
            className="border px-2 py-1 rounded"
          />
        </div>

        {/* Sort Dropdown */}
        <select
          className="border px-2 py-1 rounded"
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div
            key={product._id}
            className="rounded-lg shadow-xl p-4 hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.itemName}
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h2 className="text-lg font-semibold mb-1">{product.itemName}</h2>
            <p className="text-blue-600 font-medium mb-1">Price per unit: ৳{product.pricePerUnit}</p>
            <p className="text-gray-600 mb-2">Vendor: {product.vendor}</p>
            {product.date && (
              <p className="text-gray-600 mb-2">
                📅 Date: {new Date(product.date).toLocaleDateString('en-GB')}
              </p>
            )}
            <Link to={`/viewdetails/${product._id}`}>
              <button className="btn mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProduct;
