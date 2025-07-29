import React, { useEffect, useState } from 'react';
import { Link } from 'react-router'; // Fixed import - should be react-router-dom
import LoadingPages from './LoadingPages';
import { motion } from 'framer-motion';

const ProductSection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://local-market-server.vercel.app/products?status=approved&limit=6')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching data:', err);
        setLoading(false);
      });
  }, []);

  // if (loading) {
  //   return <LoadingPages></LoadingPages>;
  // }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const headingVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    }
  };

  return (
    <motion.section 
      className="my-8 max-w-7xl mx-auto px-4"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div variants={headingVariants}>
        <h2 className="text-2xl font-bold text-center mb-4">Welcome to LocalMarket 🥬</h2>
        <p className="text-center text-gray-700 max-w-xl mx-auto mb-8">
          We provide daily updated prices of fresh vegetables and essentials from various local markets in Bangladesh. 
          This helps you plan your budget and make smarter buying decisions. Stay informed with the latest rates, verified from trusted sources.
        </p>
      </motion.div>

      <motion.h3 
        className="text-xl font-semibold mb-4"
        variants={headingVariants}
      >
        Recently Updated Market Prices
      </motion.h3>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
      >
        {products.map((product) => (
          <motion.div
            key={product._id}
            className="rounded-lg shadow-xl p-4 hover:shadow-lg transition"
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.img
              src={product.image}
              alt={product.itemName}
              className="w-full h-48 object-cover rounded mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
            <p className="text-lg font-semibold mb-1">🛒 Market: {product.marketName}</p>
            <p className="text-gray-600 mb-2">📅 Date: {new Date(product.date).toLocaleDateString('en-GB')}</p>

            {product.prices && product.prices.length > 0 && (
              <div className="text-sm text-gray-800">
                <p className="text-blue-600 font-medium mb-1">Price per unit: {product.pricePerUnit}</p>
              </div>
            )}

            <motion.button 
              className="btn mt-4 btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to={`/viewdetails/${product._id}`}>View Details</Link>
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default ProductSection;