import React from "react";

const ContentInfo: React.FC = () => {
  return (
    <section
      aria-labelledby="content-info-heading"
      className="bg-blue-50 rounded-lg shadow-md p-8 max-w-2xl mx-auto mb-10"
    >
      <h2
        id="content-info-heading"
        className="text-2xl font-bold text-blue-700 mb-4 text-center"
      >
        Our Services
      </h2>
      <p className="text-gray-700 text-lg mb-4 text-center">
        We offer a variety of services to meet your needs:
      </p>
      <ul className="space-y-4 mb-4">
        <li className="bg-white rounded p-4 shadow">
          <h3 className="text-xl font-semibold text-blue-600 mb-1">
            Service 1
          </h3>
          <p className="text-gray-700">Detailed description of Service 1.</p>
        </li>
        <li className="bg-white rounded p-4 shadow">
          <h3 className="text-xl font-semibold text-blue-600 mb-1">
            Service 2
          </h3>
          <p className="text-gray-700">Detailed description of Service 2.</p>
        </li>
        <li className="bg-white rounded p-4 shadow">
          <h3 className="text-xl font-semibold text-blue-600 mb-1">
            Service 3
          </h3>
          <p className="text-gray-700">Detailed description of Service 3.</p>
        </li>
      </ul>
      <p className="text-gray-600 text-center">
        For more information, please contact us.
      </p>
    </section>
  );
};

export default ContentInfo;
