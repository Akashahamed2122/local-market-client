import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import UseAuth from "../Hooks/UseAuth";

const MyAdvertisements = () => {
  const { user } = UseAuth();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedAd, setSelectedAd] = useState(null);
  const [adToDelete, setAdToDelete] = useState(null);

  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [matchFound, setMatchFound] = useState(true);

  useEffect(() => {
    if (!user?.email) return;

    setLoading(true);
    axios
      .get("http://localhost:5000/advertisements") // shob ads asbe ekhane
      .then((res) => {
        // frontend e user email onujayi filter korchi
        const filteredAds = res.data.filter(
          (ad) => ad.vendorEmail === user.email
        );

        if (filteredAds.length > 0) {
          setAds(filteredAds);
          setMatchFound(true);
        } else {
          setAds([]);
          setMatchFound(false);
        }
      })
      .catch((err) => {
        console.error(err);
        setMatchFound(false);
        toast.error("Could not fetch advertisements.");
      })
      .finally(() => setLoading(false));
  }, [user?.email]);

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setSelectedAd((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:5000/advertisements/${selectedAd._id}`,
        selectedAd
      );
      if (res.status === 200) {
        toast.success("Advertisement updated successfully!");
        setAds((prevAds) =>
          prevAds.map((ad) =>
            ad._id === selectedAd._id ? { ...selectedAd } : ad
          )
        );
        setShowUpdateModal(false);
      }
    } catch (error) {
      toast.error("Update failed.");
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
    } catch (error) {
      toast.error("Delete failed.");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <h1 className="text-2xl font-bold mb-6 text-center">My Advertisements</h1>

      {!matchFound ? (
        <p className="text-center text-red-600 font-medium">
          No advertisements found for your email.
        </p>
      ) : ads.length === 0 ? (
        <p className="text-center text-gray-600">You have no advertisements.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {ads.map((ad) => (
              <tr key={ad._id}>
                <td className="border px-4 py-2">{ad.title}</td>
                <td className="border px-4 py-2">{ad.description}</td>
                <td className="border px-4 py-2">{ad.status}</td>
                <td className="border px-4 py-2 space-x-2">
                  <button
                    onClick={() => {
                      setSelectedAd(ad);
                      setShowUpdateModal(true);
                    }}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                  >
                    Update
                  </button>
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

      {/* Update Modal */}
      {showUpdateModal && selectedAd && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-96 max-w-full">
            <h2 className="text-xl font-bold mb-4">Update Advertisement</h2>
            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <input
                type="text"
                name="title"
                value={selectedAd.title}
                onChange={handleUpdateChange}
                className="w-full px-3 py-2 border rounded"
                required
              />
              <textarea
                name="description"
                value={selectedAd.description}
                onChange={handleUpdateChange}
                className="w-full px-3 py-2 border rounded"
                rows="3"
                required
              />
              <input
                type="text"
                name="image"
                value={selectedAd.image}
                onChange={handleUpdateChange}
                className="w-full px-3 py-2 border rounded"
                required
              />
              <select
                name="status"
                value={selectedAd.status}
                onChange={handleUpdateChange}
                className="w-full px-3 py-2 border rounded"
                required
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowUpdateModal(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && adToDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-80 max-w-full text-center">
            <h3 className="text-lg font-semibold mb-4">
              Are you sure you want to delete this ad?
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

export default MyAdvertisements;
