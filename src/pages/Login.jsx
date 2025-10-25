import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Fetch all users from backend
      const { data: users } = await axios.get("http://localhost:5000/users");
      console.log("Fetched users:", users);

      // Match user by email + password
      const user = users.find(
        (u) =>
          String(u.email).trim().toLowerCase() ===
            String(email).trim().toLowerCase() &&
          String(u.password).trim() === String(password).trim()
      );

      console.log("Matched user:", user);

      if (!user) {
        setError("❌ Invalid email or password");
        return;
      }

      // Save in context + localStorage
      login(user);
      localStorage.setItem("loggedUser", JSON.stringify(user));

      // Redirect based on role
   if (user.role === "admin") {
  navigate("/admin/dashboard");
} else if (user.role === "customer") {
  navigate("/"); // user dashboard (home page)
} else {
  navigate("/login");
}
    } catch (err) {
      console.error("Login error:", err);
      setError("⚠️ Unable to connect to server.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-900 dark:to-gray-800">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-8 w-96 transform transition-all hover:scale-[1.01]"
      >
        <h2 className="text-3xl font-extrabold mb-6 text-center text-blue-600 dark:text-blue-400">
          NextCart Login
        </h2>

        {error && (
          <p className="text-red-500 mb-4 bg-red-100 dark:bg-red-900/40 p-2 rounded text-center">
            {error}
          </p>
        )}

        <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
          Email
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 mb-4 rounded outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          required
        />

        <label className="block text-sm font-semibold text-gray-600 dark:text-gray-300 mb-1">
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 mb-6 rounded outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-all"
        >
          Login
        </button>

        <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
                  
          <p className="mt-4 text-sm text-center text-gray-600">
  New to NextCart?{" "}
  <span
    onClick={() => navigate("/signup")}
    className="text-blue-600 cursor-pointer hover:underline"
  >
    Create an account
  </span>
</p>
        </div>
      </form>
    </div>
  );
}
