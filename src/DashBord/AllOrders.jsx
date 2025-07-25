import { useEffect, useState } from "react";

const AllOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/all-orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Failed to fetch orders:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center p-10">⏳ Loading orders...</div>;

  return (
    <div className="p-4 overflow-x-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">📦 All Orders (Admin)</h2>
      <table className="table-auto w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2">#</th>
            <th className="border px-4 py-2">Product ID</th>
            <th className="border px-4 py-2">User Email</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Price</th>
            <th className="border px-4 py-2">Order Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, idx) => (
            <tr key={order._id}>
              <td className="border px-4 py-2 text-center">{idx + 1}</td>
              <td className="border px-4 py-2">{order.productId}</td>
              <td className="border px-4 py-2">{order.userEmail}</td>
              <td className="border px-4 py-2">{order.itemName || "N/A"}</td>
              <td className="border px-4 py-2">${order.price || "N/A"}</td>
              <td className="border px-4 py-2">
                {new Date(order.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllOrders;
