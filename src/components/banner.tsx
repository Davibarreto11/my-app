import React from "react";

const Banner: React.FC = () => {
  return (
    <header
      role="banner"
      aria-labelledby="banner-heading"
      className="bg-blue-600 text-white py-8 px-4 rounded-lg shadow-lg text-center mb-8"
    >
      <h1 id="banner-heading" className="text-3xl font-bold mb-2">
        Special Offer!
      </h1>
      <p className="text-lg mb-4">
        Get 20% off on your first purchase. Limited time only!
      </p>
      <a
        href="/signup"
        className="inline-block bg-white text-blue-600 font-semibold px-6 py-2 rounded shadow hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-800 transition"
        aria-describedby="banner-heading"
      >
        Sign Up
      </a>
    </header>
  );
};

export default Banner;
