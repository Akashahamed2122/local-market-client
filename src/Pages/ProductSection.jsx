import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import LoadingPages from './LoadingPages';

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

  return (
    <section className="my-8 max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-center mb-4">Welcome to LocalMarket 🥬</h2>
      <p className="text-center text-gray-700 max-w-xl mx-auto mb-8">
        We provide daily updated prices of fresh vegetables and essentials from various local markets in Bangladesh. 
        This helps you plan your budget and make smarter buying decisions. Stay informed with the latest rates, verified from trusted sources.
      </p>

      <h3 className="text-xl font-semibold mb-4">Recently Updated Market Prices</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="rounded-lg shadow-xl p-4 hover:shadow-lg transition"
          >
            <img
              src={product.image}
              alt={product.itemName}
              className="w-full h-48 object-cover rounded mb-4"
            />
            <p className="text-lg font-semibold mb-1">🛒 Market: {product.marketName}</p>
            <p className="text-gray-600 mb-2">📅 Date: {new Date(product.date).toLocaleDateString('en-GB')}</p>

            {product.prices && product.prices.length > 0 && (
              <div className="text-sm text-gray-800">
              <p className="text-blue-600 font-medium mb-1">Price per unit: {product.pricePerUnit}</p>
               
              </div>
            )}

            <button className="btn mt-4 btn-primary">
              <Link to={`/viewdetails/${product._id}`}>View Details</Link>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
