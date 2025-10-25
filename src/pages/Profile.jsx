import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    avatar: "",
  });
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      if (!user?.id) return;
      const { data } = await axios.get(`http://localhost:5000/users/${user.id}`);
      setProfile(data);
      setPreview(data.avatar || "");
    };
    fetchUser();
  }, [user]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setProfile({ ...profile, avatar: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!user?.id) return;

    try {
      await axios.put(`http://localhost:5000/users/${user.id}`, profile);
      setMessage("Profile updated successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      setMessage("Error updating profile. Try again.");
    }
  };

  // 🧱 Restrict admin from editing here
  if (user?.role === "admin") {
    return (
      <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-lg shadow text-center">
        <h2 className="text-xl font-semibold text-red-600">
          ⚠️ Admin accounts cannot be edited from this page.
        </h2>
        <p className="mt-2 text-gray-600">
          Please use the admin dashboard instead to manage admin details.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow mt-8">
      <h1 className="text-2xl font-semibold mb-6">My Profile</h1>

      {message && (
        <p
          className={`mb-4 text-center font-medium ${
            message.includes("successfully") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      {/* Avatar */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={
            preview ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt="avatar"
          className="w-24 h-24 rounded-full border-4 border-yellow-400 shadow mb-3 object-cover"
        />
        <label className="text-sm font-medium text-gray-700 cursor-pointer bg-yellow-100 px-3 py-1 rounded hover:bg-yellow-200">
          Change Photo
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </label>
      </div>

      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleChange}
            className="w-full border p-2 rounded bg-gray-100 cursor-not-allowed"
            readOnly
          />
          <p className="text-xs text-gray-500 mt-1">
            Email cannot be changed for security reasons.
          </p>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={profile.password}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Address</label>
          <textarea
            name="address"
            value={profile.address}
            onChange={handleChange}
            placeholder="Enter your address"
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-400 text-gray-900 py-2 rounded-md hover:bg-yellow-500 font-semibold"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
