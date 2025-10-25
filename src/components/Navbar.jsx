import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon } from "react-icons/fi";

export default function Navbar() {
  const { logout, user } = useAuth();
  const { dark, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between items-center bg-white dark:bg-gray-800 dark:text-white shadow px-6 py-3">
      <h1 className="text-lg font-bold text-blue-600 dark:text-blue-400">Admin Panel</h1>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleTheme}
          className="text-xl p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          {dark ? <FiSun /> : <FiMoon />}
        </button>
        <span>{user?.email}</span>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
