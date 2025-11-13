import React, { useContext, useRef, useState } from "react";
import { Globalstate } from "../App";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(Globalstate);

  const nameRef = useRef("");
  const usernameRef = useRef("");
  const mobileRef = useRef("");
  const mailRef = useRef("");
  const passwordRef = useRef("");
  const confirmPasswordRef = useRef("");

  const [errorMsg, setErrorMsg] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    const name = nameRef.current.value.trim();
    const username = usernameRef.current.value.trim();
    const mobile = mobileRef.current.value.trim();
    const mail = mailRef.current.value.trim();
    const password = passwordRef.current.value.trim();
    const confirmPassword = confirmPasswordRef.current.value.trim();

    // Basic validation
    if (!name || !username || !mobile || !mail || !password || !confirmPassword) {
      setErrorMsg("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    // Check if username already exists
    const exists = user.some((u) => u.username === username);
    if (exists) {
      setErrorMsg("Username already exists.");
      return;
    }

    // Add new user
    const newUser = {
      name,
      username,
      mobile,
      mail,
      password,
    };

    setUser((prev) => [...prev, newUser]);
    alert("Account created successfully!");
    navigate("/");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      <form
        onSubmit={handleSignup}
        className="bg-white shadow-lg rounded-2xl p-8 w-80 border border-gray-200"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Create Account
        </h2>

        <label className="block mb-2 text-sm font-semibold text-gray-600">
          Name
        </label>
        <input
          type="text"
          ref={nameRef}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Enter your full name"
        />

        <label className="block mb-2 text-sm font-semibold text-gray-600">
          Username
        </label>
        <input
          type="text"
          ref={usernameRef}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Choose a username"
        />

        <label className="block mb-2 text-sm font-semibold text-gray-600">
          Mobile
        </label>
        <input
          type="text"
          ref={mobileRef}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Enter your mobile number"
        />

        <label className="block mb-2 text-sm font-semibold text-gray-600">
          Email
        </label>
        <input
          type="email"
          ref={mailRef}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Enter your email"
        />

        <label className="block mb-2 text-sm font-semibold text-gray-600">
          Password
        </label>
        <input
          type="password"
          ref={passwordRef}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Enter password"
        />

        <label className="block mb-2 text-sm font-semibold text-gray-600">
          Confirm Password
        </label>
        <input
          type="password"
          ref={confirmPasswordRef}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          placeholder="Re-enter password"
        />

        <button
          type="submit"
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-lg transition"
        >
          Sign Up
        </button>

        {errorMsg && (
          <p className="text-red-500 text-sm mt-3 text-center font-medium">
            {errorMsg}
          </p>
        )}
      </form>

      <p
        onClick={() => navigate("/")}
        className="mt-5 text-indigo-600 text-sm cursor-pointer hover:underline hover:text-indigo-800 transition"
      >
        Already have an account? Sign In
      </p>
    </div>
  );
};

export default Signup;
