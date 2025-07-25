import { useQuery, useQueryClient } from '@tanstack/react-query';
import React from 'react';
import UseAuth from '../Hooks/UseAuth';
import axios from 'axios';
import { useNavigate } from 'react-router';

const MyProduct = () => {
  const { user } = UseAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: myProducts = [], isLoading, isError } = useQuery({
    queryKey: ['myProduct', user?.email],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:5000/products?vendor=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this product?');
    if (confirmDelete) {
      try {
        await axios.delete(`http://localhost:5000/products/${id}`);
        queryClient.invalidateQueries(['myProduct', user?.email]);
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  if (isLoading) return <p className="p-5">Loading...</p>;
  if (isError) return <p className="p-5 text-red-500">❌ Something went wrong.</p>;

  return (
    <div className="p-5">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">📦 My Products</h2>
      {myProducts.length > 0 ? (
        <div className="overflow-x-auto rounded-lg shadow border border-gray-200">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-100 text-gray-700 uppercase tracking-wide text-xs">
              <tr>
                <th className="p-4 border">Item Name</th>
                <th className="p-4 border">Price/Unit</th>
                <th className="p-4 border">Market</th>
                <th className="p-4 border">Date</th>
                <th className="p-4 border">Status</th>
                <th className="p-4 border">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {myProducts.map((product, idx) => (
                <tr key={product._id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-4 border font-medium text-gray-800">{product.itemName}</td>
                  <td className="p-4 border text-gray-700">${product.pricePerUnit}</td>
                  <td className="p-4 border text-gray-700">{product.marketName}</td>
                  <td className="p-4 border text-gray-600">
                    {new Date(product.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </td>
                  <td className="p-4 border text-sm font-semibold">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        product.status === 'approved'
                          ? 'bg-green-100 text-green-700'
                          : product.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {product.status}
                    </span>
                    {product.status === 'rejected' && product.feedback && (
                      <p className="text-xs text-red-500 mt-1">Reason: {product.feedback}</p>
                    )}
                  </td>
                  <td className="p-4 border space-x-2">
                    <button
                      onClick={() => navigate(`/update/${product._id}`)}
                      className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md transition"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="inline-block bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center mt-10 text-gray-500">
          {/* Optionally add an SVG illustration here */}
          <p className="text-lg font-medium">You have no products listed.</p>
          <p className="text-sm mt-1">Start adding products to manage your inventory.</p>
        </div>
      )}
    </div>
  );
};

export default MyProduct;
