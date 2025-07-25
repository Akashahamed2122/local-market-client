import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

import UseAxiosSecure from '../Hooks/UseAxiosSecure';
import UseAuth from '../Hooks/UseAuth';

const MyOrderList = () => {
  const axiosSecure = UseAxiosSecure();
  const { user } = UseAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await axiosSecure.get('/orders', {
          params: { email: user?.email },
          // headers:{
          //   Authorization:`bearer ${user?.accessToken}`
          // }
        });
        setOrders(res.data || []);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) {
      fetchOrders();
    }
  }, [user, axiosSecure]);

  if (loading) {
    return (
      <p className="text-center mt-16 text-blue-600 font-semibold text-lg">
        Loading orders...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-16 text-red-600 font-semibold text-lg">
        {error}
      </p>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-10 text-center tracking-tight">
        📦 My Orders
      </h2>

      {/* Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-gray-800">
          <thead className="bg-gray-50">
            <tr>
              {['#', 'Product Name', 'Market Name', 'Price', 'Date', 'Action'].map(
                (heading) => (
                  <th
                    key={heading}
                    className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wide"
                  >
                    {heading}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {orders.map((order, idx) => (
              <tr
                key={order._id}
                className="hover:bg-gray-50 transition-colors duration-150"
              >
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-700">
                  {idx + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">{order.itemName || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap">{order.marketName || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-blue-600 font-semibold">
                  ${parseFloat(order.price).toFixed(2)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                  {new Date(order.orderTime).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <Link
                    to={`/products/${order.productId}`}
                    className="inline-block bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 focus:outline-none text-white text-sm font-semibold px-4 py-2 rounded-md transition"
                  >
                    🔍 View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Price Trends Chart */}
      <div className="mt-16">
        <h3 className="text-2xl font-semibold mb-6 text-center text-gray-900 tracking-wide">
          📈 Price Trends
        </h3>

        {orders.length === 0 ? (
          <p className="text-center text-gray-400 italic">No orders to display chart.</p>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <LineChart
              data={orders.map((order) => ({
                name: new Date(order.orderTime).toLocaleDateString(),
                price: parseFloat(order.price),
              }))}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <XAxis
                dataKey="name"
                tick={{ fill: '#6B7280', fontWeight: '500' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#6B7280', fontWeight: '500' }}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  borderColor: '#2563EB',
                  fontWeight: '600',
                }}
                formatter={(value) => `$${value.toFixed(2)}`}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#2563EB"
                strokeWidth={3}
                dot={{ r: 5, strokeWidth: 2, fill: '#3B82F6' }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default MyOrderList;
