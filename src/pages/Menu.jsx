import React, { useState } from 'react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('starters');

  const categories = [
    { id: 'starters', name: 'Starters' },
    { id: 'mains', name: 'Main Courses' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'drinks', name: 'Drinks' }
  ];

  const menuItems = {
    starters: [
      { name: "Crispy Calamari", desc: "Served with lemon aioli and marinara.", price: "$12", img: "https://images.unsplash.com/photo-1599487405270-87a412808c10?w=500&q=80" },
      { name: "Bruschetta", desc: "Toasted ciabatta, heirloom tomatoes, basil, balsamic.", price: "$10", img: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500&q=80" },
      { name: "French Onion Soup", desc: "Gruyère crouton, rich beef broth.", price: "$9", img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500&q=80" }
    ],
    mains: [
      { name: "Truffle Mushroom Risotto", desc: "Arborio rice, wild mushrooms, truffle oil.", price: "$24", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&q=80" },
      { name: "Pan-Seared Salmon", desc: "Asparagus, quinoa, lemon butter.", price: "$28", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80" },
      { name: "Filet Mignon", desc: "8oz grass-fed beef, mashed potatoes, red wine reduction.", price: "$42", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80" },
      { name: "Herb Roasted Chicken", desc: "Half chicken, seasonal roasted vegetables.", price: "$26", img: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=500&q=80" }
    ],
    desserts: [
      { name: "Classic Tiramisu", desc: "Espresso soaked ladyfingers, mascarpone.", price: "$10", img: "https://images.unsplash.com/photo-1571877227200-a08c85262f83?w=500&q=80" },
      { name: "Chocolate Lava Cake", desc: "Vanilla bean ice cream, raspberry coulis.", price: "$12", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&q=80" }
    ],
    drinks: [
      { name: "Signature Cocktails", desc: "Ask your server for our seasonal mixology creations.", price: "$14", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&q=80" },
      { name: "Artisan Coffee", desc: "Locally roasted beans, prepared to your liking.", price: "$5", img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&q=80" }
    ]
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Menu</h1>
          <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            Carefully curated dishes to satisfy every palate.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                activeCategory === cat.id
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-amber-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {menuItems[activeCategory].map((item, index) => (
            <div key={index} className="bg-white rounded-lg p-4 flex shadow-sm hover:shadow-md transition-shadow">
              <img src={item.img} alt={item.name} className="w-24 h-24 object-cover rounded-md flex-shrink-0" />
              <div className="ml-4 flex-grow">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                  <span className="text-amber-600 font-bold">{item.price}</span>
                </div>
                <p className="text-gray-500 mt-2 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
