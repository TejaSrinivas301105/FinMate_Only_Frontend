import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Pie } from 'react-chartjs-2';

// register the needed chart stuff
ChartJS.register(ArcElement, Tooltip, Legend);

function SpendingChart() {
  // just some sample transactions
  const transactions = [
    { id: 1, type: 'income', amount: 1000, category: 'Salary' },
    { id: 2, type: 'expense', amount: 150, category: 'Food' },
    { id: 3, type: 'expense', amount: 75, category: 'Transport' },
    { id: 4, type: 'expense', amount: 120, category: 'Shopping' },
    { id: 5, type: 'expense', amount: 90, category: 'Food' },
    { id: 6, type: 'expense', amount: 200, category: 'Rent' },
    { id: 7, type: 'income', amount: 500, category: 'Freelance' },
    { id: 8, type: 'expense', amount: 60, category: 'Entertainment' }
  ];

  // get only expenses
  const expenses = transactions.filter(t => t.type === 'expense');

  // group expenses by category
  const categoryTotals = {};
  expenses.forEach(t => {
    if (categoryTotals[t.category]) {
      categoryTotals[t.category] += t.amount;
    } else {
      categoryTotals[t.category] = t.amount;
    }
  });

  const labels = Object.keys(categoryTotals);
  const dataValues = Object.values(categoryTotals);

  const pieData = {
    labels: labels,
    datasets: [
      {
        data: dataValues,
        backgroundColor: [
          'rgba(255, 99, 132, 0.7)',
          'rgba(54, 162, 235, 0.7)',
          'rgba(255, 206, 86, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(153, 102, 255, 0.7)',
          'rgba(255, 159, 64, 0.7)',
          'rgba(199, 199, 199, 0.7)',
          'rgba(83, 102, 255, 0.7)'
        ]
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right'
      },
      title: {
        display: true,
        text: 'Spending by Category'
      }
    },
    animation: {
      animateRotate: true,
      animateScale: true
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 w-full max-w-3xl ">
      <h2 className="text-xl font-semibold mb-4">Spending break down</h2>
      {expenses.length === 0 ? (
        <p>No expense data to show.</p>
      ) : (
        <div style={{ height: '400px' }}>
          <Pie data={pieData} options={options} />
        </div>
      )}
    </div>
  );
}

export default SpendingChart;
