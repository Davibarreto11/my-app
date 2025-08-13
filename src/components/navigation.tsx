import React from "react";

const Navigation: React.FC = () => {
  return (
    <nav
      role="navigation"
      aria-label="Main Navigation"
      className="bg-white shadow-md rounded-lg mb-8"
    >
      <ul className="flex justify-center space-x-8 py-4">
        <li>
          <a
            href="#home"
            className="text-blue-700 font-semibold hover:text-blue-900 focus:outline-none focus:underline transition"
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#features"
            className="text-blue-700 font-semibold hover:text-blue-900 focus:outline-none focus:underline transition"
          >
            Features
          </a>
        </li>
        <li>
          <a
            href="#pricing"
            className="text-blue-700 font-semibold hover:text-blue-900 focus:outline-none focus:underline transition"
          >
            Pricing
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className="text-blue-700 font-semibold hover:text-blue-900 focus:outline-none focus:underline transition"
          >
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
