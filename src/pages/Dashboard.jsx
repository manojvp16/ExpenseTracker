import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth.js';
import { 
  addTransaction, 
  subscribeCollection, 
  subscribeBudget, 
  updateBudget, 
  fetchCollection 
} from '../services/firestore.js';
import IncomeForm from '../components/IncomeForm.jsx';
import ExpenseForm from '../components/ExpenseForm.jsx';
import BudgetSetter from '../components/BudgetSetter.jsx';
import ChartComponent from '../components/ChartComponent.jsx';
import TransactionList from '../components/TransactionList.jsx';
import { format } from 'date-fns';

export default function Dashboard() {
  const { user } = useAuth();
  const [income, setIncome] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState({});
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpenses: 0, balance: 0 });
  const [currentMonth, setCurrentMonth] = useState(format(new Date(), 'yyyy-MM'));
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribeIncome = subscribeCollection('income', (data) => {
      const monthly = data.filter(t => format(t.date, 'yyyy-MM') === currentMonth);
      setIncome(monthly);
    });
    const unsubscribeExpenses = subscribeCollection('expenses', (data) => {
      const monthly = data.filter(t => format(t.date, 'yyyy-MM') === currentMonth);
      setExpenses(monthly);
    });
    const unsubscribeBudget = subscribeBudget(setBudget);

    fetchCollection('income').then((data) => {
      const monthly = data.filter(t => format(t.date, 'yyyy-MM') === currentMonth);
      setIncome(monthly);
    });
    fetchCollection('expenses').then((data) => {
      const monthly = data.filter(t => format(t.date, 'yyyy-MM') === currentMonth);
      setExpenses(monthly);
    });

    setLoading(false);

    return () => {
      unsubscribeIncome();
      unsubscribeExpenses();
      unsubscribeBudget();
    };
  }, [currentMonth, user]);

  useEffect(() => {
    const totalIncome = income.reduce((sum, t) => sum + (t.amount || 0), 0);
    const totalExpenses = expenses.reduce((sum, t) => sum + (t.amount || 0), 0);
    setSummary({ totalIncome, totalExpenses, balance: totalIncome - totalExpenses });
  }, [income, expenses]);

  const handleAddIncome = async (data) => {
    try {
      const transactionData = { ...data, amount: parseFloat(data.amount), date: new Date(currentMonth + '-01') };
      await addTransaction('income', transactionData);
    } catch (err) {
      console.error('Add income error:', err);
    }
  };

  const handleAddExpense = async (data) => {
    try {
      const transactionData = { ...data, amount: parseFloat(data.amount), date: new Date(currentMonth + '-01') };
      await addTransaction('expenses', transactionData);
    } catch (err) {
      console.error('Add expense error:', err);
    }
  };

  const handleUpdateBudget = async (newBudget) => {
    try {
      await updateBudget(newBudget);
    } catch (err) {
      console.error('Update budget error:', err);
    }
  };

  const filteredTransactions = filter === 'all' ? [...income, ...expenses] : filter === 'income' ? income : expenses;

  // New: Suggestions if expenses > income
  const getSuggestions = () => {
    if (summary.balance < 0) {
      const overBy = Math.abs(summary.balance);
      const topCategory = expenses.reduce((top, t) => {
        const spent = expenses.filter(e => e.category === t.category).reduce((s, e) => s + e.amount, 0);
        return spent > (top.spent || 0) ? { cat: t.category, spent } : top;
      }, {});
      return [
        `You're over by $${overBy.toFixed(2)}. Consider reducing ${topCategory.cat || 'non-essential'} spending.`,
        "Tip: Follow the 50/30/20 rule – 50% needs, 30% wants, 20% savings."
      ];
    }
    return null;
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-slate-900">Loading dashboard...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gray-50 dark:bg-slate-900">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Dashboard</h1>
      
      {/* New: Alert Banner if Expenses > Income */}
      {getSuggestions() && (
        <div className="mb-6 p-4 bg-orange-50 dark:bg-orange-900 border-l-4 border-orange-400 dark:border-orange-500 rounded-r">
          <h4 className="font-semibold text-orange-800 dark:text-orange-200">Budget Alert!</h4>
          <ul className="mt-2 list-disc list-inside text-sm text-orange-700 dark:text-orange-300">
            {getSuggestions().map((suggestion, i) => <li key={i}>{suggestion}</li>)}
          </ul>
        </div>
      )}
      
      {/* Summary Cards – Updated Colors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-lg border border-emerald-200 dark:border-emerald-800">
          <h3 className="text-lg font-semibold text-emerald-800 dark:text-emerald-200">Total Income</h3>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-300">${summary.totalIncome.toFixed(2)}</p>
        </div>
        <div className="bg-rose-50 dark:bg-rose-900/20 p-4 rounded-lg border border-rose-200 dark:border-rose-800">
          <h3 className="text-lg font-semibold text-rose-800 dark:text-rose-200">Total Expenses</h3>
          <p className="text-2xl font-bold text-rose-600 dark:text-rose-300">${summary.totalExpenses.toFixed(2)}</p>
        </div>
        <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg border border-indigo-200 dark:border-indigo-800">
          <h3 className="text-lg font-semibold text-indigo-800 dark:text-indigo-200">Balance</h3>
          <p className={`text-2xl font-bold ${summary.balance < 0 ? 'text-orange-600 dark:text-orange-300' : 'text-teal-600 dark:text-teal-300'}`}>
            ${summary.balance.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Forms – Updated Button Colors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <IncomeForm onSubmit={handleAddIncome} />
        <ExpenseForm onSubmit={handleAddExpense} />
      </div>

      {/* Budget Setter */}
      <BudgetSetter budget={budget} onUpdate={handleUpdateBudget} />

      {/* Charts */}
      <ChartComponent income={income} expenses={expenses} budget={budget} />

      {/* Transaction List */}
      <TransactionList 
        transactions={filteredTransactions} 
        filter={filter} 
        onFilterChange={setFilter} 
        month={currentMonth} 
      />
    </div>
  );
}