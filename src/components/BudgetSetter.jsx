import { useState } from 'react';
import { Save } from 'lucide-react';

const categories = ['Food', 'Transport', 'Entertainment', 'Bills', 'Shopping'];

export default function BudgetSetter({ budget, onUpdate }) {
  const [limits, setLimits] = useState(budget || {});

  const handleSave = () => {
    onUpdate(limits);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
      <h3 className="text-xl font-semibold mb-4">Set Monthly Budgets</h3>
      {categories.map(cat => (
        <div key={cat} className="flex items-center mb-2">
          <span className="w-32">{cat}:</span>
          <input
            type="number"
            placeholder="0"
            value={limits[cat] || ''}
            onChange={(e) => setLimits({ ...limits, [cat]: parseFloat(e.target.value) || 0 })}
            className="flex-1 p-2 border rounded-md dark:bg-gray-700 ml-2"
          />
        </div>
      ))}
      <button onClick={handleSave} className="mt-4 bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 flex items-center">
        <Save size={20} className="mr-2" /> Save Budget
      </button>
    </div>
  );
}