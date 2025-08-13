import React from "react";

const WidgetExamples: React.FC = () => {
  return (
    <section
      aria-labelledby="widget-examples-heading"
      className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto mb-10"
    >
      <h2
        id="widget-examples-heading"
        className="text-2xl font-bold text-blue-700 mb-6 text-center"
      >
        Widget Examples
      </h2>
      <div role="group" aria-labelledby="widget-group-heading" className="mb-8">
        <h3
          id="widget-group-heading"
          className="text-xl font-semibold text-blue-600 mb-4"
        >
          Interactive Widgets
        </h3>
        <div
          role="button"
          tabIndex={0}
          aria-pressed="false"
          onClick={() => alert("Widget 1 activated!")}
          className="cursor-pointer bg-blue-50 hover:bg-blue-100 text-blue-800 font-medium px-6 py-3 rounded mb-3 shadow transition focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Widget 1: Click me for action
        </div>
        <div
          role="button"
          tabIndex={0}
          aria-pressed="false"
          onClick={() => alert("Widget 2 activated!")}
          className="cursor-pointer bg-blue-50 hover:bg-blue-100 text-blue-800 font-medium px-6 py-3 rounded shadow transition focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Widget 2: Click me for action
        </div>
      </div>
      <div role="group" aria-labelledby="info-group-heading">
        <h3
          id="info-group-heading"
          className="text-xl font-semibold text-blue-600 mb-4"
        >
          Informational Widgets
        </h3>
        <div
          role="alert"
          className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded mb-4"
        >
          <p>
            This is an informational widget that provides important updates.
          </p>
        </div>
        <div
          role="status"
          className="bg-green-100 border-l-4 border-green-500 text-green-800 p-4 rounded"
        >
          <p>Status: All systems operational.</p>
        </div>
      </div>
    </section>
  );
};

export default WidgetExamples;
