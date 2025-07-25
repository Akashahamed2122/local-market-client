import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AllProductsAdmin = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rejectingId, setRejectingId] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  // 🔄 Load all products
  useEffect(() => {
    axios
      .get('http://localhost:5000/products')
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('❌ Failed to fetch products:', err);
        setLoading(false);
      });
  }, []);

  // ✅ Approve product
  const handleApprove = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/products/${id}/status`, {
        status: 'approved',
      });

      setProducts((prev) =>
        prev.map((p) =>
          p._id === id ? { ...p, status: 'approved' } : p
        )
      );
    } catch (err) {
      alert('Approve failed');
    }
  };

  // ❌ Reject modal open
  const openRejectModal = (id) => {
    setRejectingId(id);
    setShowRejectModal(true);
  };

  // ❌ Reject product
  const handleReject = async () => {
    try {
      await axios.patch(`http://localhost:5000/products/${rejectingId}/status`, {
        status: 'rejected',
        rejectReason,
      });

      setProducts((prev) =>
        prev.map((p) =>
          p._id === rejectingId
            ? { ...p, status: 'rejected', rejectReason }
            : p
        )
      );

      setShowRejectModal(false);
      setRejectingId(null);
      setRejectReason('');
    } catch (err) {
      alert('Reject failed');
    }
  };

  // 🗑️ Delete product
  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this product?');

    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5000/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert('Delete failed');
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Products (Admin View)</h2>

      <table className="w-full border table-auto text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">#</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Vendor</th>
            <th className="border px-4 py-2">Price</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, i) => (
            <tr key={product._id} className="text-center">
              <td className="border px-4 py-2">{i + 1}</td>
              <td className="border px-4 py-2">{product.name}</td>
              <td className="border px-4 py-2">{product.vendor}</td>
              <td className="border px-4 py-2">${product.price}</td>
              <td className="border px-4 py-2 capitalize">
                {product.status || 'pending'}
              </td>
              <td className="border px-4 py-2 space-x-2">
                {product.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleApprove(product._id)}
                      className="bg-green-500 text-white px-2 py-1 rounded"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => openRejectModal(product._id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Reject
                    </button>
                  </>
                )}
                <button
                  onClick={() =>
                    window.location.href = `/update/${product._id}`
                  }
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  update
                </button>
                <button
                  onClick={() => handleDelete(product._id)}
                  className="bg-gray-600 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ❌ Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-md w-[300px]">
            <h3 className="text-lg font-semibold mb-2">Reject Reason</h3>
            <textarea
              rows="3"
              className="w-full border p-2 mb-2"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Write reason here..."
            ></textarea>
            <div className="flex justify-between">
              <button
                onClick={handleReject}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Confirm
              </button>
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectingId(null);
                  setRejectReason('');
                }}
                className="bg-gray-400 text-white px-3 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllProductsAdmin;
