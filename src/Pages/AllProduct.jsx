import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import UseAxiosSecure from '../Hooks/UseAxiosSecure';
import { Link } from 'react-router'; // fixed
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  FiFilter,
  FiCalendar,
  FiDollarSign,
  FiUser,
  FiEye,
  FiSearch,
  FiAlertCircle,
  FiPackage,
} from 'react-icons/fi';
import { FaBoxOpen } from 'react-icons/fa';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { motion, AnimatePresence } from 'framer-motion';

// Animations
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};
const cardVariants = {
  hover: {
    y: -5,
    transition: { duration: 0.2 },
  },
};
const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5 } },
};

const AllProduct = () => {
  const axiosSecure = UseAxiosSecure();
  const [sortOption, setSortOption] = useState('');
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 6;

  const { isLoading, isError, data = [], error } = useQuery({
    queryKey: ['allProduct'],
    queryFn: async () => {
      const res = await axiosSecure.get(`/products`);
      return res.data;
    },
  });

  let filteredProducts = data.filter(
    (product) =>
      product.status === 'approved' &&
      product.itemName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (startDate && endDate) {
    filteredProducts = filteredProducts.filter((product) => {
      const productDate = new Date(product.date);
      return productDate >= startDate && productDate <= endDate;
    });
  }

  if (sortOption === 'lowToHigh') {
    filteredProducts.sort((a, b) => a.pricePerUnit - b.pricePerUnit);
  } else if (sortOption === 'highToLow') {
    filteredProducts.sort((a, b) => b.pricePerUnit - a.pricePerUnit);
  }

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (isLoading) {
    return (
      <motion.div initial="hidden" animate="show" variants={containerVariants} className="max-w-7xl mx-auto px-4 py-8">
        <motion.div variants={itemVariants}>
          <Skeleton height={40} width={300} className="mb-8 mx-auto" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <motion.div key={index} variants={itemVariants} className="rounded-lg shadow p-4">
              <Skeleton height={192} className="mb-4" />
              <Skeleton height={24} width="80%" className="mb-2" />
              <Skeleton height={20} width="60%" className="mb-2" />
              <Skeleton height={20} width="70%" className="mb-4" />
              <Skeleton height={36} width="100%" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (isError) {
    return (
      <motion.div initial="hidden" animate="show" variants={fadeIn} className="max-w-7xl mx-auto px-4 py-8 text-center">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 max-w-md mx-auto">
          <div className="flex items-center justify-center gap-2">
            <FiAlertCircle className="text-red-500 text-xl" />
            <p className="text-red-700 font-medium">Error loading products: {error.message}</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Retry
        </motion.button>
      </motion.div>
    );
  }

  return (
    <motion.div initial="hidden" animate="show" variants={fadeIn} className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-2">
          <motion.span animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 0.5 }}>
            <FiPackage className="text-blue-600" />
          </motion.span>
          Approved Products
        </h1>
        <p className="text-gray-600">Showing {filteredProducts.length} approved products</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-8 transition-all duration-300"
      >
        <div className="flex flex-wrap gap-4 justify-between items-center">
          {/* Search */}
          <div className="relative w-full sm:w-64 md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Date Picker */}
          <div className="flex items-center gap-2">
            <FiCalendar className="text-gray-500" />
            <DatePicker
              selectsRange
              startDate={startDate}
              endDate={endDate}
              onChange={(update) => {
                setDateRange(update);
                setCurrentPage(1);
              }}
              isClearable
              placeholderText="Select date range"
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm w-52"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <FiFilter className="text-gray-500" />
            <select
              value={sortOption}
              onChange={(e) => {
                setSortOption(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-md px-3 py-1.5 text-sm w-48"
            >
              <option value="">Sort by</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Product Grid */}
      <AnimatePresence mode="wait">
        {filteredProducts.length === 0 ? (
          <motion.div
            key="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center"
          >
            <motion.div animate={{ rotate: [0, 5, -5, 0], y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <FaBoxOpen className="mx-auto text-gray-400 text-4xl mb-4" />
            </motion.div>
            <h3 className="text-lg font-medium text-gray-900">No products found</h3>
            <p className="text-gray-500 mt-1">
              {searchTerm || startDate || endDate
                ? 'Try adjusting your search or filters'
                : 'There are currently no approved products'}
            </p>
          </motion.div>
        ) : (
          <>
            <motion.div
              key="product-grid"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentItems.map((product) => (
                <motion.div
                  key={product._id}
                  variants={itemVariants}
                  whileHover="hover"
                  variants={cardVariants}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={product.image}
                      alt={product.itemName}
                      className="w-full h-full object-cover"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <div className="p-4">
                    <h2 className="text-xl font-semibold text-gray-800 mb-2">{product.itemName}</h2>
                    <div className="flex items-center gap-2 mb-2">
                      <FiDollarSign className="text-blue-600" />
                      <span className="text-blue-600 font-medium">
                        ৳{parseFloat(product.pricePerUnit).toFixed(2)} per unit
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <FiUser className="text-gray-500" />
                      <span className="text-gray-600">{product.vendor}</span>
                    </div>
                    {product.date && (
                      <div className="flex items-center gap-2 mb-4">
                        <FiCalendar className="text-gray-500" />
                        <span className="text-gray-600">
                          {new Date(product.date).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                    )}
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Link
                        to={`/viewdetails/${product._id}`}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                      >
                        <FiEye />
                        View Details
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <motion.div variants={itemVariants} className="flex justify-center mt-8">
                <nav className="inline-flex rounded-md shadow-sm -space-x-px">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    &larr;
                  </motion.button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, index) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = index + 1;
                    } else if (currentPage <= 3) {
                      pageNum = index + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + index;
                    } else {
                      pageNum = currentPage - 2 + index;
                    }
                    return (
                      <motion.button
                        key={pageNum}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                          currentPage === pageNum
                            ? 'z-10 bg-blue-600 border-blue-600 text-white'
                            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {pageNum}
                      </motion.button>
                    );
                  })}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    &rarr;
                  </motion.button>
                </nav>
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AllProduct;
