import React from "react";

const Search: React.FC = () => {
  return (
    <section
      aria-labelledby="search-heading"
      role="search"
      className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto mb-10"
    >
      <h2 id="search-heading" className="text-xl font-bold text-blue-700 mb-4">
        Search
      </h2>
      <form
        aria-label="Search Form"
        className="flex flex-col sm:flex-row gap-2"
      >
        <label htmlFor="search-input" className="sr-only">
          Search our site:
        </label>
        <input
          type="text"
          id="search-input"
          aria-required="true"
          placeholder="Enter search terms"
          className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          aria-label="Submit search"
          className="bg-blue-600 text-white font-semibold px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>
    </section>
  );
};

export default Search;
