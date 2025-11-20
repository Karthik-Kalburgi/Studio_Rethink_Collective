// src/pages/ErrorFallback.jsx

import React from "react";
import { useNavigate } from "react-router-dom";

const ErrorFallback = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F5F1E8] text-center px-6">
      <h1 className="text-5xl font-bold mb-6 text-[#E63946]">Oops!</h1>
      <p className="text-lg text-gray-700 mb-8">
        Something went wrong or the page you’re looking for doesn’t exist.
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => navigate(-1)}
          className="bg-[#386641] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#2b5033]"
        >
          Go Back
        </button>
        <button
          onClick={() => navigate("/")}
          className="bg-[#E63946] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#c32c38]"
        >
          Go Home
        </button>
      </div>
    </div>
  );
};

export default ErrorFallback;
