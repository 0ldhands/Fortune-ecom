import React from "react";
import "../style.css" // Import your custom CSS file

const SuccessTick = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      {/* Circle with tick */}
      <div className="tick-circle relative flex items-center justify-center w-24 h-24 bg-green-100 rounded-full">
        <svg
          className="tick-mark w-12 h-12 text-green-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      <h2 className="text-2xl font-semibold text-gray-800 mt-6">
        Payment Successful!
      </h2>
      <p className="text-gray-500 mt-2">Your order has been placed successfully.</p>
    </div>
  );
};


export default SuccessTick;