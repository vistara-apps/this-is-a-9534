import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const PriceChart = () => {
  const data = [
    { time: '00:00', price: 2450 },
    { time: '04:00', price: 2380 },
    { time: '08:00', price: 2520 },
    { time: '12:00', price: 2480 },
    { time: '16:00', price: 2650 },
    { time: '20:00', price: 2580 },
    { time: '24:00', price: 2720 }
  ];

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2D3A" />
          <XAxis 
            dataKey="time" 
            stroke="#9CA3AF" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#9CA3AF" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value}`}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#22D3EE" 
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#22D3EE' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;