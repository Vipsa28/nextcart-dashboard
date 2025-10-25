import { NavLink } from "react-router-dom";
import { FiHome, FiBox, FiShoppingCart, FiUsers, FiBarChart } from "react-icons/fi";

export default function Sidebar() {
  const links = [
    { name: "Dashboard", to: "dashboard", icon: <FiHome /> },
    { name: "Products", to: "products", icon: <FiBox /> },
    { name: "Orders", to: "orders", icon: <FiShoppingCart /> },
    { name: "Customers", to: "customers", icon: <FiUsers /> },
    { name: "Analytics", to: "analytics", icon: <FiBarChart /> },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg border-r flex flex-col">
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-blue-600">NextCart Admin</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
              }`
            }
          >
            {link.icon}
            {link.name}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t text-xs text-gray-500 text-center">
        © 2025 NextCart
      </div>
    </aside>
  );
}
