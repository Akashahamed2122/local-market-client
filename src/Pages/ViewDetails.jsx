import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { toast } from 'react-toastify'; // ✅ Toastify import
import 'react-toastify/dist/ReactToastify.css';
import UseAxios from '../Hooks/UseAxios';
import ReviewSection from '../components/ReviewSection';
import UseAuth from '../Hooks/UseAuth';
import PriceComparisonChart from '../DashBord/PriceComparisonChart';

const ViewDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axios = UseAxios();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = UseAuth();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        console.error('❌ Failed to load product details:', error);
        toast.error('❌ Failed to load product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, axios]);

  if (loading) return <p className="text-center mt-10">⏳ Loading product details...</p>;
  if (!product) return <p className="text-center mt-10 text-red-500">❌ Product not found</p>;

  const {
    itemName,
    itemDescription,
    marketName,
    image,
    date,
    prices,
    vendor,
    _id,
  } = product;

  const handleAddToWatchlist = async () => {
    try {
      const watchlistItem = {
        userEmail: user?.email || 'user@example.com',
        productId: _id,
        itemName,
        marketName,
        date,
        vendor,
        image,
        itemDescription,
        prices,
      };
      await axios.post('/watchlist', watchlistItem);
      toast.success('✅ Added to Watchlist!');
    } catch (err) {
      console.error(err);
      toast.warn('⚠️ Already in watchlist or error occurred.');
    }
  };

  const handleBuyProduct = () => {
    navigate(`/dashbord/payment/${_id}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      {/* Product Info Section */}
      <div className="flex flex-col md:flex-row gap-8 bg-white rounded-2xl shadow-lg p-6">
        {/* Left Image */}
        <div className="md:w-1/2">
          <img
            src={image}
            alt={itemName}
            className="w-full h-72 object-cover rounded-xl"
          />
        </div>

        {/* Right Info */}
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-4xl font-bold text-gray-800">{itemName}</h2>
          <p className="text-gray-600"><strong>Description:</strong> {itemDescription}</p>
          <p className="text-gray-600"><strong>Market:</strong> {marketName}</p>
          <p className="text-gray-600"><strong>Vendor:</strong> {vendor}</p>
          <p className="text-gray-600"><strong>Posted:</strong> {new Date(date).toLocaleDateString()}</p>

          {/* Prices */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-1">Price History:</h4>
            {Array.isArray(prices) && prices.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-left text-gray-600 border">
                  <thead className="bg-gray-100 text-gray-700">
                    <tr>
                      <th className="px-4 py-2">Date</th>
                      <th className="px-4 py-2">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prices.map((p, idx) => (
                      <tr key={idx} className="border-t">
                        <td className="px-4 py-2">{p.date}</td>
                        <td className="px-4 py-2">{p.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-gray-500">No price history available</p>
            )}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">📈 Price Comparison Chart</h3>
        <PriceComparisonChart prices={prices} />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row gap-4">
        <button
          onClick={handleAddToWatchlist}
          className="w-full md:w-1/2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 rounded-xl shadow"
        >
          ⭐ Add to Watchlist
        </button>
        <button
          onClick={handleBuyProduct}
          className="w-full md:w-1/2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl shadow"
        >
          🛒 Buy Product
        </button>
      </div>

      {/* Review Section */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">📝 Reviews</h3>
        <ReviewSection productId={_id} />
      </div>
    </div>
  );
};

export default ViewDetails;
