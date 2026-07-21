import React from 'react';

export default function About() {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Savoria</h1>
          <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Restaurant Team"
              className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Founded in 2010 by Chef Alessandro, Savoria began as a small family bistro with a simple mission: to bring authentic, hearty flavors to the local community. Over the years, we've grown into a beloved culinary destination, but our core values remain the same.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We believe that great food starts with great ingredients. That's why we partner with local farmers, artisans, and purveyors to source the freshest seasonal produce, ethically raised meats, and sustainable seafood.
            </p>
            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Core Values</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Uncompromising Quality
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Sustainability First
                </li>
                <li className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Exceptional Hospitality
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
