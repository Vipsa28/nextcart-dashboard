import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/orders");
        // 🧠 Only show orders belonging to the logged-in user
        const userOrders = data.filter(
          (o) => o.userId === user?.id || o.userEmail === user?.email
        );
        setOrders(userOrders);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };
    if (user) fetchOrders();
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">
          You haven’t placed any orders yet.
        </p>
      ) : (
        <div className="grid gap-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white shadow rounded-lg p-4 border border-gray-100"
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-semibold text-gray-800">
                  Order #{order.id}
                </h2>
                <span
                  className={`text-sm font-semibold px-3 py-1 rounded ${
                    order.status === "Delivered"
                      ? "bg-green-100 text-green-700"
                      : order.status === "Shipped"
                      ? "bg-blue-100 text-blue-700"
                      : order.status === "Cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <p className="text-sm text-gray-500 mb-3">
                Ordered on: {order.date}
              </p>

              {/* Items list */}
              {order.items.map((i) => (
                <div
                  key={i.id}
                  className="flex items-center gap-3 border-t pt-3 mt-2"
                >
                  <img
                    src={i.image}
                    alt={i.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <p className="font-medium text-gray-800">{i.name}</p>
                    <p className="text-gray-600 text-sm">${i.price}</p>
                    <p className="text-gray-500 text-xs">Qty: {i.qty}</p>
                  </div>
                </div>
              ))}

              <div className="text-right mt-4 font-semibold text-gray-700">
                Total: ${order.total}
              </div>

              {/* Progress tracker */}
              <div className="flex items-center justify-between mt-6">
                {["Pending", "Processing", "Shipped", "Delivered"].map((s, i) => (
                  <div
                    key={s}
                    className={`flex-1 h-2 mx-1 rounded-full ${
                      order.status === s ||
                      ["Processing", "Shipped", "Delivered"].includes(order.status) &&
                      i <
                        ["Pending", "Processing", "Shipped", "Delivered"].indexOf(
                          order.status
                        )
                        ? "bg-yellow-400"
                        : "bg-gray-200"
                    }`}
                  ></div>
                ))}
              </div>
              <p className="text-xs text-center text-gray-500 mt-2">
                {order.status}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
