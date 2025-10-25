import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [processing, setProcessing] = useState(false);
  const [address, setAddress] = useState(localStorage.getItem("address") || ""); // ✅ Store address

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // ✅ Checkout Logic
  const handleCheckout = async () => {
    if (!user) {
      setMessage("Please login first to place an order.");
      return navigate("/login");
    }

    if (!paymentMethod) {
      setMessage("Please select a payment method before placing the order.");
      return;
    }

    if (!address.trim()) {
      setMessage("Please enter your delivery address before checkout.");
      return;
    }

    setProcessing(true);

    try {
      // ✅ Save address in localStorage for next time
      localStorage.setItem("address", address);

      const order = {
        id: Date.now().toString(),
        userId: user?.id || "",
  userName: user?.name || "Guest",
  userEmail: user?.email || "—",
  userAddress: user?.address || "Not Provided", 
        items: cart,
        total,
        date: new Date().toLocaleString(),
        paymentMethod,
        paymentStatus:
          paymentMethod === "cod" ? "Pending (COD)" : "Paid Successfully",
        status: "Pending",
      };

      await axios.post("http://localhost:5000/orders", order);
      clearCart();
      setMessage("✅ Order placed successfully!");
      setTimeout(() => navigate("/orders"), 1500);
    } catch (err) {
      console.error(err);
      setMessage("❌ Something went wrong while placing the order.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-semibold mb-6">My Cart</h1>

      {message && (
        <p
          className={`mb-4 font-medium ${
            message.startsWith("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          {/* 🛒 Cart Table */}
          <table className="w-full bg-white shadow rounded">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Product</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Qty</th>
                <th className="p-3 text-left">Total</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={
                        item.image ||
                        "https://via.placeholder.com/60x60.png?text=No+Image"
                      }
                      alt={item.name}
                      className="w-12 h-12 rounded border object-cover"
                    />
                    <span>{item.name}</span>
                  </td>

                  <td className="p-3">${item.price}</td>

                  {/* Quantity Controls */}
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.qty - 1)}
                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        -
                      </button>
                      <span className="w-6 text-center">{item.qty}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.qty + 1)}
                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>
                  </td>

                  <td className="p-3 font-medium">${item.price * item.qty}</td>

                  <td className="p-3">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* 💰 Total + Checkout */}
          <div className="flex justify-between items-center mt-6">
            <p className="text-lg font-semibold">
              Total: <span className="text-yellow-600">${total}</span>
            </p>

            {!showPayment ? (
              <button
                onClick={() => setShowPayment(true)}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-5 py-2 rounded font-semibold"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                onClick={handleCheckout}
                disabled={processing}
                className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded font-semibold"
              >
                {processing ? "Processing..." : "Place Order"}
              </button>
            )}
          </div>

          {/* 🏠 Address + Payment Section */}
          {showPayment && (
            <div className="mt-8 bg-white p-6 rounded-lg shadow w-full md:w-2/3">
              <h2 className="text-xl font-semibold mb-4">
                Delivery & Payment Details
              </h2>

              {/* Address Input */}
              <div className="mb-5">
                <label className="block text-gray-700 mb-2 font-medium">
                  Delivery Address
                </label>
                <textarea
                  rows="3"
                  placeholder="Enter your full address here..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border rounded p-2 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Payment Methods */}
              <div>
                <h3 className="font-medium mb-2">Select Payment Method</h3>
                <div className="space-y-3">
                  {[
                    { id: "card", label: "💳 Credit / Debit Card" },
                    { id: "upi", label: "📱 UPI / NetBanking" },
                    { id: "paypal", label: "🅿️ PayPal" },
                    { id: "cod", label: "💵 Cash on Delivery" },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className="flex items-center gap-3 border p-3 rounded-lg cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      />
                      <span>{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
