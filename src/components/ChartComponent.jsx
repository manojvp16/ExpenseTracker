import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

export default function ChartComponent({ income, expenses, budget }) {
  // Bar Chart: Income vs Expenses
  const barData = {
    labels: ['Income', 'Expenses'],
    datasets: [{
      label: 'Amount',
      data: [income.reduce((sum, t) => sum + t.amount, 0), expenses.reduce((sum, t) => sum + t.amount, 0)],
      backgroundColor: ['rgba(75, 192, 192, 0.6)', 'rgba(255, 99, 132, 0.6)'],
    }],
  };

  const barOptions = {
    responsive: true,
    plugins: { legend: { position: 'top' } },
  };

  // Pie Chart: Expense Categories
  const expenseByCategory = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});
  const pieData = {
    labels: Object.keys(expenseByCategory),
    datasets: [{
      data: Object.values(expenseByCategory),
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
    }],
  };

  const pieOptions = {
    responsive: true,
    plugins: { legend: { position: 'right' } },
  };

  // Budget Alerts
  const alerts = Object.keys(budget).map(cat => {
    const spent = expenses.filter(t => t.category === cat).reduce((sum, t) => sum + t.amount, 0);
    return spent > budget[cat] ? `${cat}: Over budget by $${spent - budget[cat]}` : null;
  }).filter(Boolean);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">Income vs Expenses</h3>
        <Bar data={barData} options={barOptions} />
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">Expense Breakdown</h3>
        <Pie data={pieData} options={pieOptions} />
        {alerts.length > 0 && (
          <div className="mt-4 p-3 bg-red-100 dark:bg-red-900 rounded">
            <p className="font-semibold">Budget Alerts:</p>
            <ul className="list-disc ml-4">
              {alerts.map((alert, i) => <li key={i}>{alert}</li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}