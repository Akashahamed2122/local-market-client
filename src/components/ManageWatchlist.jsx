import React, { useEffect, useState } from 'react';

import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import UseAuth from '../Hooks/UseAuth';

const ManageWatchlist = () => {
    const { user } = UseAuth();
    const [watchlist, setWatchlist] = useState([]);
    const [deletingId, setDeletingId] = useState(null); // for modal
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`http://localhost:5000/watchlist?email=${user?.email}`)
            .then(res => res.json())
            .then(data => setWatchlist(data))
            .catch(err => toast.error('❌ Watchlist load failed'));
    }, [user?.email]);

    const handleDelete = async (id) => {
        try {
            const res = await fetch(`http://localhost:5000/watchlist/${id}`, {
                method: 'DELETE',
            });

            const result = await res.json();

            if (res.ok) {
                toast.success('✅ Removed from Watchlist');
                setWatchlist(watchlist.filter(item => item._id !== id));
            } else {
                toast.error(result.message || '❌ Failed to delete');
            }
        } catch (err) {
            toast.error('❌ Something went wrong!');
        }
    };

    return (
        <div className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">⭐ Your Watchlist</h2>

            {watchlist.length === 0 ? (
                <p className="text-gray-500">You have no watchlisted items yet.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table-auto w-full text-left border">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3">📦 Product Name</th>
                                <th className="p-3">🏪 Market</th>
                                <th className="p-3">📅 Date</th>
                                <th className="p-3">⚙️ Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {watchlist.map(item => (
                                <tr key={item._id} className="border-t hover:bg-gray-50">
                                    <td className="p-3">{item.itemName}</td>
                                    <td className="p-3">{item.marketName}</td>
                                    <td className="p-3">{new Date(item.date).toLocaleDateString()}</td>
                                    <td className="p-3 space-x-3">
                                        <button
                                            onClick={() => navigate('/allproduct')}
                                            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                                        >
                                            ➕ Add More
                                        </button>
                                        <button
                                            onClick={() => setDeletingId(item._id)}
                                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                                        >
                                            ❌ Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Confirmation Modal */}
            {deletingId && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
                    <div className="bg-white p-6 rounded shadow-md w-[90%] max-w-md space-y-4">
                        <h3 className="text-lg font-semibold">⚠️ Are you sure?</h3>
                        <p>Do you really want to remove this item from your Watchlist?</p>
                        <div className="flex justify-end gap-4">
                            <button
                                onClick={() => setDeletingId(null)}
                                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    handleDelete(deletingId);
                                    setDeletingId(null);
                                }}
                                className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white"
                            >
                                Yes, Remove
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageWatchlist;
