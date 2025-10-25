import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newOrderNotification, setNewOrderNotification] = useState(null);
  const [prevCount, setPrevCount] = useState(null);

  // 🔁 Fetch Orders
  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/orders");
      setOrders(data);

      // detect new order
      if (prevCount !== null && data.length > prevCount) {
        const latest = data[data.length - 1];
        setNewOrderNotification(latest);
        setTimeout(() => setNewOrderNotification(null), 5000);
      }
      setPrevCount(data.length);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    await axios.patch(`http://localhost:5000/orders/${id}`, { status: newStatus });
    fetchOrders();
  };

  const filteredOrders = orders.filter((o) => {
    const matchesFilter = filter === "All" || o.status === filter;
    const matchesSearch =
      o.id.toString().includes(search) ||
      o.items?.some((i) => i.name.toLowerCase().includes(search.toLowerCase())) ||
      (o.userName && o.userName.toLowerCase().includes(search.toLowerCase())) ||
      (o.userEmail && o.userEmail.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="relative">
      <h1 className="text-2xl font-semibold mb-6">Orders Overview</h1>

      {/* 🔔 New Order Notification */}
      {newOrderNotification && (
        <div className="fixed top-6 right-6 bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl z-[9999] animate-bounce">
          <p className="font-bold text-lg">🛍️ New Order Placed!</p>
          <p className="text-sm">
            #{newOrderNotification.id} —{" "}
            {newOrderNotification.userName || "Guest"}
          </p>
        </div>
      )}

      {/* 🔍 Search + Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by ID, product, or customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-1/3"
        />
        {["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded border transition ${
                filter === status
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {status}
            </button>
          )
        )}
      </div>

      {/* 🧾 Orders Table */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow rounded">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Order ID</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Items</th>
              <th className="p-3 text-left">Total</th>
              <th className="p-3 text-left">Payment</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr key={order.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-semibold text-gray-800">{order.id}</td>

                  {/* ✅ Customer Info */}
                  <td className="p-3">
                    <p className="font-medium">{order.userName || "—"}</p>
                    <p className="text-sm text-gray-500">{order.userEmail}</p>
                    <p className="text-xs text-gray-400">
                      {order.userAddress || "—"}
                    </p>
                  </td>

                  {/* ✅ Items Preview */}
                  <td className="p-3">
                    {order.items?.slice(0, 2).map((i) => (
                      <div key={i.id} className="flex items-center gap-2 mb-1">
                        <img
                          src={i.image || "https://via.placeholder.com/50"}
                          alt={i.name}
                          className="w-8 h-8 rounded border object-cover"
                        />
                        <span>{i.name}</span>
                      </div>
                    ))}
                    {order.items?.length > 2 && (
                      <span className="text-sm text-gray-500">
                        +{order.items.length - 2} more
                      </span>
                    )}
                  </td>

                  <td className="p-3 font-medium">${order.total}</td>
                  <td className="p-3 text-sm text-gray-600">
                    {order.paymentMethod?.toUpperCase() || "—"}
                  </td>
                  <td className="p-3 text-gray-600">
                    {new Date(order.date).toLocaleString()}
                  </td>

                  {/* ✅ Status */}
                  <td className="p-3">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`border p-1 rounded ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                      <option>Cancelled</option>
                    </select>
                  </td>

                  <td className="p-3">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="p-4 text-center text-gray-500">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 🪟 View Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl relative animate-fadeIn overflow-hidden">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
            >
              ✕
            </button>

            <div className="p-6 overflow-y-auto max-h-[80vh]">
              <h2 className="text-2xl font-semibold mb-4 text-blue-700">
                Order #{selectedOrder.id}
              </h2>

              {/* ✅ Customer Info */}
              <div className="mb-4 border-b pb-3">
                <p><b>Customer:</b> {selectedOrder.userName || "—"}</p>
                <p><b>Email:</b> {selectedOrder.userEmail || "—"}</p>
                <p><b>Address:</b> {selectedOrder.userAddress || "—"}</p>
              </div>

              {/* ✅ Items List */}
              <h3 className="font-semibold text-lg mb-2">Items</h3>
              <ul className="space-y-3 mb-6">
                {selectedOrder.items?.map((i) => (
                  <li
                    key={i.id}
                    className="flex justify-between items-center border rounded p-2 bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={i.image || "https://via.placeholder.com/50"}
                        alt={i.name}
                        className="w-12 h-12 rounded border object-cover"
                      />
                      <div>
                        <p className="font-medium">{i.name}</p>
                        <p className="text-sm text-gray-500">
                          Qty: {i.qty} × ${i.price}
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-800">
                      ${(i.qty * i.price).toFixed(2)}
                    </p>
                  </li>
                ))}
              </ul>

              {/* ✅ Bottom Section */}
              <div className="flex justify-between items-end border-t pt-4">
                <div className="text-sm text-gray-700 space-y-1">
                  <p><b>Status:</b> {selectedOrder.status}</p>
                  <p>
                    <b>Payment:</b>{" "}
                    {selectedOrder.paymentMethod?.toUpperCase() || "—"}
                  </p>
                  <p>
                    <b>Date:</b>{" "}
                    {new Date(selectedOrder.date).toLocaleString()}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-700">
                    Total: ${selectedOrder.total}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
