import React, { useState } from "react";
import { Bell, Lock, User, MapPin } from "lucide-react";

const Settings = () => {
  const [userData, setUserData] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "123-456-7890",
    password: "",
    notifications: true,
    address: "123 Main St, City, Country",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated User Data:", userData);
    alert("Settings Updated Successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-14 px-6">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
        Account <span className="text-blue-600">Settings</span>
      </h2>

      <form
        className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8 space-y-6"
        onSubmit={handleSubmit}
      >
        {/* Personal Info */}
        <div className="flex items-center gap-3 mb-2">
          <User className="text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-lg">Personal Info</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            value={userData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none w-full"
          />
          <input
            type="email"
            name="email"
            value={userData.email}
            onChange={handleChange}
            placeholder="Email"
            className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none w-full"
          />
        </div>

        <input
          type="text"
          name="phone"
          value={userData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none w-full"
        />

        {/* Password */}
        <div className="flex items-center gap-3 mb-2 mt-4">
          <Lock className="text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-lg">Change Password</h3>
        </div>

        <input
          type="password"
          name="password"
          value={userData.password}
          onChange={handleChange}
          placeholder="New Password"
          className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none w-full"
        />

        {/* Notifications */}
        <div className="flex items-center gap-3 mt-4">
          <Bell className="text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-lg">Notifications</h3>
        </div>

        <label className="flex items-center gap-3 mt-2">
          <input
            type="checkbox"
            name="notifications"
            checked={userData.notifications}
            onChange={handleChange}
            className="accent-blue-500"
          />
          Receive promotional emails and updates
        </label>

        {/* Address */}
        <div className="flex items-center gap-3 mt-4">
          <MapPin className="text-blue-600" />
          <h3 className="font-semibold text-gray-700 text-lg">Address</h3>
        </div>

        <textarea
          name="address"
          value={userData.address}
          onChange={handleChange}
          placeholder="Address"
          className="border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none w-full"
          rows={3}
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Settings;
