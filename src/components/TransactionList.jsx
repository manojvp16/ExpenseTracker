import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { format } from 'date-fns';
import exportCSV from '../utils/exportCSV.js';

export default function TransactionList({ transactions, filter, onFilterChange, month }) {
  const [search, setSearch] = useState('');

  // Helper to get date for sort/filter (handles Timestamp or Date)
  const getDateForSort = (t) => {
    if (t.date?.toDate && typeof t.date.toDate === 'function') {
      return t.date.toDate(); // Firestore Timestamp
    }
    return t.date || new Date(); // Already Date or fallback
  };

  const filtered = transactions
    .filter(t => t.description?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => getDateForSort(b) - getDateForSort(a)); // Fixed sort

  const handleExport = () => {
    exportCSV(filtered, `transactions_${month}.csv`);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Transaction History</h3>
        <div className="flex items-center space-x-2">
          <select value={filter} onChange={(e) => onFilterChange(e.target.value)} className="p-2 border rounded-md dark:bg-gray-700">
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expenses">Expenses</option>
          </select>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-2 border rounded-md dark:bg-gray-700"
          />
          <Search size={20} className="text-gray-500" />
          <button onClick={handleExport} className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
            Export CSV
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b dark:border-gray-700">
              <th className="text-left p-2">Date</th>
              <th className="text-left p-2">Category</th>
              <th className="text-left p-2">Description</th>
              <th className="text-left p-2">Amount</th>
              <th className="text-left p-2">Type</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id} className="border-b dark:border-gray-700">
                <td className="p-2">{format(getDateForSort(t), 'MMM dd, yyyy')}</td>
                <td className="p-2">{t.category}</td>
                <td className="p-2">{t.description}</td>
                <td className={`p-2 ${t.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                  {t.type === 'income' ? '+' : '-'}${t.amount}
                </td>
                <td className="p-2">{t.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 && <p className="text-center text-gray-500 mt-4">No transactions found.</p>}
    </div>
  );
}