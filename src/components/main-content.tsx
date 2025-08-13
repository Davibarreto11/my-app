import React from 'react';

const MainContent = () => {
    return (
        <main
            role="main"
            aria-labelledby="main-content-heading"
            className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10"
        >
            <h1
                id="main-content-heading"
                className="text-4xl font-bold text-center text-blue-700 mb-6"
            >
                Welcome to Our Landing Page
            </h1>
            <p className="text-lg text-gray-700 text-center mb-8">
                This is the main content area where you can find information about our services and offerings.
            </p>
            <section aria-labelledby="features-heading" className="mb-10">
                <h2 id="features-heading" className="text-2xl font-semibold text-blue-600 mb-4">
                    Features
                </h2>
                <ul className="space-y-2">
                    <li className="bg-blue-50 p-3 rounded shadow-sm">Feature 1: Description of feature 1.</li>
                    <li className="bg-blue-50 p-3 rounded shadow-sm">Feature 2: Description of feature 2.</li>
                    <li className="bg-blue-50 p-3 rounded shadow-sm">Feature 3: Description of feature 3.</li>
                </ul>
            </section>
            <section aria-labelledby="testimonials-heading">
                <h2 id="testimonials-heading" className="text-2xl font-semibold text-blue-600 mb-4">
                    Testimonials
                </h2>
                <blockquote className="border-l-4 border-blue-400 pl-4 italic text-gray-600">
                    <p>"This service changed my life!" - Happy Customer</p>
                </blockquote>
            </section>
        </main>
    );
};

export default MainContent;