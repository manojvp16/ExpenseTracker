import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.js';
import ThemeToggle from './ThemeToggle.jsx';
import { LogOut } from 'lucide-react'; // Ensure lucide-react installed

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Guard: Don't render if no user (prevents crash during auth state change)
  if (!user) return null;

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (err) {
      console.error('Logout error:', err); // Log for debug
    }
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center">
      <Link to="/dashboard" className="text-xl font-bold text-indigo-600 dark:text-indigo-400">Expense Tracker</Link>
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-600 dark:text-gray-300">
          Welcome, {user.email || 'User'} {/* Optional chaining */}
        </span>
        <ThemeToggle />
        <button 
          onClick={handleLogout} 
          className="flex items-center text-red-500 hover:text-red-700 p-2 rounded"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
}