import React from 'react';
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';

const COLORS = ['#00C49F', '#FF6B6B'];

const Charts = ({ incomeAmt = 5000, expenseAmt = 3000 }) => {
  const pieData = [
    { name: 'Income', value: incomeAmt },
    { name: 'Expense', value: expenseAmt },
  ];

  const barData = [
    { name: 'Transactions', Income: incomeAmt, Expense: expenseAmt }
  ];

  return (
    <div className="chart-container">
      {/* Pie Chart */}
      
      <div className="pie-chart">
        <PieChart width={300} height={300}>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={100}
            dataKey="value"
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `${value}`} />
        </PieChart>
      </div>

      {/* Bar Chart */}
      <div className="line-chart">
        <BarChart width={400} height={300} data={barData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip formatter={(value) => `${value}`} />
          <Legend />
          <Bar dataKey="Income" fill="#00C49F" />
          <Bar dataKey="Expense" fill="#FF6B6B" />
        </BarChart>
      </div>
    </div>
  );
};

export default Charts;