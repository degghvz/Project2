import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star } from 'lucide-react';

export default function Home() {
  const featuredDishes = [
    {
      id: 1,
      name: "Truffle Mushroom Risotto",
      description: "Creamy Arborio rice with wild mushrooms, white truffle oil, and aged parmesan.",
      price: "$24",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Pan-Seared Salmon",
      description: "Fresh Atlantic salmon with asparagus, quinoa, and a lemon butter sauce.",
      price: "$28",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Wagyu Beef Burger",
      description: "Premium Wagyu patty, brioche bun, caramelized onions, and truffle fries.",
      price: "$22",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Restaurant Interior"
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Taste the Extraordinary</h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            A culinary experience that delights the senses and creates lasting memories.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/menu" className="bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-700 transition-colors w-full sm:w-auto text-center">
              View Menu
            </Link>
            <Link to="/contact" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors w-full sm:w-auto text-center">
              Book a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Chef's Signatures</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
            <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
              Discover our most beloved dishes, crafted with passion and the finest seasonal ingredients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredDishes.map((dish) => (
              <div key={dish.id} className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="h-64 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{dish.name}</h3>
                    <span className="text-amber-600 font-bold text-lg">{dish.price}</span>
                  </div>
                  <p className="text-gray-600 mb-6">{dish.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/menu" className="inline-flex items-center text-amber-600 font-semibold text-lg hover:text-amber-700">
              See Full Menu <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial/Info Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Chef cooking"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">A Passion for Culinary Excellence</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Since 2010, Savoria has been at the forefront of modern dining, blending traditional techniques with contemporary flavors. Our commitment to sourcing locally and ethically ensures every plate tells a story of quality and care.
              </p>
              <div className="flex items-center space-x-2 mb-8">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-6 w-6 text-amber-500 fill-current" />
                ))}
                <span className="ml-2 text-gray-600 font-medium">"Best Dining Experience" - Food Critic Magazine</span>
              </div>
              <Link to="/about" className="bg-gray-900 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors">
                Learn Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
