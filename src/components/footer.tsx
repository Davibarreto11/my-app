import React from "react";

const Footer: React.FC = () => {
  return (
    <footer
      role="contentinfo"
      className="bg-blue-700 text-white py-6 mt-12 rounded-t-lg shadow-inner text-center"
    >
      <p className="mb-2">
        &copy; {new Date().getFullYear()} Brilhanti. All rights reserved.
      </p>
      <nav aria-label="Footer Navigation">
        <ul className="flex justify-center space-x-6">
          <li>
            <a
              href="#privacy"
              className="hover:underline focus:outline-none focus:underline"
            >
              Privacy Policy
            </a>
          </li>
          <li>
            <a
              href="#terms"
              className="hover:underline focus:outline-none focus:underline"
            >
              Terms of Service
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:underline focus:outline-none focus:underline"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </footer>
  );
};

export default Footer;
