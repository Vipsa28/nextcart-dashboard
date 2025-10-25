import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    const ordersRes = await axios.get("http://localhost:5000/orders");
    const productsRes = await axios.get("http://localhost:5000/products");
    setOrders(ordersRes.data);
    setProducts(productsRes.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalOrders = orders.length;
  const totalProducts = products.length;
  const revenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  const statusCounts = {
    Pending: orders.filter((o) => o.status === "Pending").length,
    Processing: orders.filter((o) => o.status === "Processing").length,
    Shipped: orders.filter((o) => o.status === "Shipped").length,
    Delivered: orders.filter((o) => o.status === "Delivered").length,
    Cancelled: orders.filter((o) => o.status === "Cancelled").length,
  };

  const chartData = Object.entries(statusCounts).map(([status, count]) => ({
    status,
    count,
  }));

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Dashboard Overview</h1>

      {/* Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white shadow rounded p-4 text-center">
          <h2 className="text-gray-500 text-sm">Total Products</h2>
          <p className="text-2xl font-bold">{totalProducts}</p>
        </div>
        <div className="bg-white shadow rounded p-4 text-center">
          <h2 className="text-gray-500 text-sm">Total Orders</h2>
          <p className="text-2xl font-bold">{totalOrders}</p>
        </div>
        <div className="bg-white shadow rounded p-4 text-center">
          <h2 className="text-gray-500 text-sm">Revenue</h2>
          <p className="text-2xl font-bold">${revenue}</p>
        </div>
        <div className="bg-white shadow rounded p-4 text-center">
          <h2 className="text-gray-500 text-sm">Delivered</h2>
          <p className="text-2xl font-bold">{statusCounts.Delivered}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Order Status Overview</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="status" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
