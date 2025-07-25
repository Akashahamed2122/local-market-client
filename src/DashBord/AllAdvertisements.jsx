import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AllAdvertisements = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adToDelete, setAdToDelete] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = () => {
    setLoading(true);
    axios
      .get("http://localhost:5000/advertisements")
      .then((res) => {
        setAds(res.data);
      })
      .catch(() => {
        toast.error("Failed to fetch advertisements.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/advertisements/${id}`,
        { status: newStatus }
      );
      if (res.status === 200) {
        toast.success("Status updated!");
        setAds((prev) =>
          prev.map((ad) =>
            ad._id === id ? { ...ad, status: newStatus } : ad
          )
        );
      }
    } catch (err) {
      toast.error("Failed to update status.");
    }
  };

  const handleDelete = async () => {
    try {
      const res = await axios.delete(
        `http://localhost:5000/advertisements/${adToDelete._id}`
      );
      if (res.status === 200) {
        toast.success("Advertisement deleted!");
        setAds((prev) => prev.filter((ad) => ad._id !== adToDelete._id));
        setShowDeleteModal(false);
      }
    } catch (err) {
      toast.error("Failed to delete advertisement.");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded shadow mt-10">
      <h1 className="text-2xl font-bold mb-6 text-center">All Advertisements</h1>

      {ads.length === 0 ? (
        <p className="text-center text-gray-600">No advertisements found.</p>
      ) : (
        <table className="w-full border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Vendor</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {ads.map((ad) => (
              <tr key={ad._id}>
                <td className="border px-4 py-2">{ad.title}</td>
                <td className="border px-4 py-2">{ad.description}</td>
                <td className="border px-4 py-2">{ad.vendorEmail}</td>
                <td className="border px-4 py-2">
                  <select
                    value={ad.status}
                    onChange={(e) =>
                      handleStatusChange(ad._id, e.target.value)
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => {
                      setAdToDelete(ad);
                      setShowDeleteModal(true);
                    }}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && adToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-80 text-center">
            <h3 className="text-lg font-semibold mb-4">
              Confirm Delete Advertisement?
            </h3>
            <p className="mb-4 font-medium">{adToDelete.title}</p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllAdvertisements;
