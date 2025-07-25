import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts';

const getColor = (diff) => {
  if (diff > 0) return '#16a34a';    // green ↑
  if (diff < 0) return '#dc2626';    // red ↓
  return '#facc15';                 // yellow —
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const { price, diff } = payload[0].payload;
    const symbol = diff > 0 ? '▲' : diff < 0 ? '▼' : '—';
    const color = diff > 0 ? 'text-green-600' : diff < 0 ? 'text-red-600' : 'text-yellow-600';

    return (
      <div className="bg-white p-2 border rounded shadow text-sm">
        <p><strong>Date:</strong> {label}</p>
        <p><strong>Price:</strong> ৳{price}</p>
        <p className={color}><strong>Change:</strong> {symbol} {diff === 0 ? 'No change' : `৳${Math.abs(diff)}`}</p>
      </div>
    );
  }
  return null;
};

const PriceComparisonChart = ({ prices = [] }) => {
  const sorted = [...prices].sort((a, b) => new Date(a.date) - new Date(b.date));

  const dataWithDiff = sorted.map((p, i) => {
    if (i === 0) return { ...p, diff: 0, color: '#facc15' }; // yellow for first day
    const diff = p.price - sorted[i - 1].price;
    return {
      ...p,
      diff,
      color: getColor(diff),
    };
  });

  return (
    <div className="bg-white rounded shadow p-5 mt-10">
      <h3 className="text-xl font-semibold mb-4">📊 Price Trend Overview</h3>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={dataWithDiff}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="price" fill="#8884d8">
            {/* Dynamic Bar Colors */}
            {
              dataWithDiff.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))
            }
            {/* Inside Labels */}
            <LabelList
              dataKey="diff"
              position="top"
              formatter={(val) =>
                val === 0 ? '—' : `${val > 0 ? '+' : ''}৳${val}`
              }
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

import { Cell } from 'recharts'; // Don't forget to import Cell

export default PriceComparisonChart;
