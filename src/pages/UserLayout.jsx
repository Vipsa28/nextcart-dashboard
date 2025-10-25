import { Outlet, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FiSearch, FiShoppingCart, FiPackage, FiUser } from "react-icons/fi";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function UserLayout() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <header className="flex justify-between items-center p-4 bg-yellow-400 shadow relative z-50">

        <h1
          className="text-3xl font-bold cursor-pointer"
          onClick={() => navigate("/")}
        >
          🛍️ NextCart
        </h1>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white px-3 py-1 rounded-md shadow">
            <FiSearch className="text-gray-600" />
            <input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none px-2 w-48 text-sm"
            />
          </div>

          <button
            onClick={() => navigate("/cart")}
            className="relative bg-white p-2 rounded-md shadow hover:bg-yellow-100"
          >
            <FiShoppingCart size={22} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-xs text-white rounded-full px-1.5">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => navigate("/orders")}
            className="flex items-center gap-1 bg-white px-3 py-2 rounded-md shadow hover:bg-yellow-100"
          >
            <FiPackage /> <span className="font-medium">My Orders</span>
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="bg-white p-2 rounded-md shadow hover:bg-yellow-100 flex items-center gap-2"
            >
              <FiUser size={20} />
              <span className="font-medium">
                {user?.email?.split("@")[0] || "Profile"}
              </span>
            </button>

            {showMenu && (
  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg z-50">

                <button
                  onClick={() => {
                    setShowMenu(false);
                    navigate("/profile");
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-yellow-100"
                >
                  View Profile
                </button>
                <button
                  onClick={() => {
                    logout();
                    navigate("/login");
                  }}
                  className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-white text-center p-4 mt-auto">
        <p>© 2025 NextCart • Built with React + Tailwind</p>
      </footer>
    </div>
  );
}
