import { useState } from 'react';
import { Plus, DollarSign } from 'lucide-react';

const categories = ['Food', 'Transport', 'Entertainment', 'Bills', 'Shopping', 'Other'];

export default function ExpenseForm({ onSubmit }) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (amount > 0) {
      onSubmit({ amount: parseFloat(amount), category, description });
      setAmount(''); setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4 flex items-center"><DollarSign className="mr-2" size={20} /> Add Expense</h3>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full mb-4 p-2 border rounded-md dark:bg-gray-700"
        required
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full mb-4 p-2 border rounded-md dark:bg-gray-700"
      >
        {categories.map(cat => <option key={cat}>{cat}</option>)}
      </select>
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full mb-4 p-2 border rounded-md dark:bg-gray-700"
      />
      <button type="submit" className="w-full bg-rose-500 text-white py-2 rounded-md hover:bg-rose-600 flex items-center justify-center">
        <Plus size={20} className="mr-2" /> Add
      </button>
    </form>
  );
}