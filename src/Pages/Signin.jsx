import React, { useContext, useRef, useState } from "react";
import { Globalstate } from "../App";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const navigate = useNavigate();
  const { user } = useContext(Globalstate);

  const usernameRef = useRef("");
  const passwordRef = useRef("");

  const [errorMsg, setErrorMsg] = useState("");

  const handleSignin = (e) => {
    e.preventDefault();

    const username = usernameRef.current.value.trim();
    const password = passwordRef.current.value.trim();

    if (!username || !password) {
      setErrorMsg("Please fill in both fields.");
      return;
    }

    const foundUser = user.find(
      (u) => u.username === username && u.password === password
    );

    if(usernameRef.current.value==="admin" && passwordRef.current.value==="Admin@123"){
      navigate('/Admin')
    }

    if (foundUser) {
      alert("Welcome home!");
      navigate("/Home");
    } else {
      setErrorMsg("Invalid username or password.");
    }
  };

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100"
    >
      <form
        onSubmit={handleSignin}
        className="bg-white shadow-lg rounded-2xl p-8 w-80 border border-gray-200"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Sign In
        </h2>

        <label className="block mb-2 text-sm font-semibold text-gray-600">
          Username
        </label>
        <input
          type="text"
          ref={usernameRef}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150"
          placeholder="Enter your username"
        />

        <label className="block mb-2 text-sm font-semibold text-gray-600">
          Password
        </label>
        <input
          type="password"
          ref={passwordRef}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150"
          placeholder="Enter your password"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-200"
        >
          Sign In
        </button>

        {errorMsg && (
          <p className="text-red-500 text-sm mt-3 text-center font-medium">
            {errorMsg}
          </p>
        )}
      </form>

      <p
        onClick={() => navigate("/Signup")}
        className="mt-5 text-blue-600 text-sm cursor-pointer hover:underline hover:text-blue-800 transition"
      >
        Create a new account
      </p>
    </div>
  );
};

export default Signin;
