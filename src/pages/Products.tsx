import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Leaf, Recycle, Droplets, ShoppingCart, Filter } from 'lucide-react';

export default function Products() {
  const products = [
    {
      id: 'pie-wash',
      name: 'Pie Wash',
      type: 'Liquid Soap',
      tagline: 'The ultimate eco-friendly cleaning solution.',
      description: 'Tough on stains, gentle on your hands, and safe for the environment. Experience the natural clean with our flagship plant-based formula.',
      price: 'UGX 15,000',
      priceValue: 15000,
      image: '/PIEwashok.jpg',
      features: [
        { icon: <Leaf className="w-4 h-4" />, text: 'Plant-Based' },
        { icon: <Recycle className="w-4 h-4" />, text: 'Recyclable' },
        { icon: <Droplets className="w-4 h-4" />, text: 'Skin-Safe' }
      ],
      isAvailable: true
    },
    {
      id: 'eco-surface',
      name: 'Eco Surface Cleaner',
      type: 'Surface Cleaner',
      tagline: 'Multi-purpose natural surface cleaner.',
      description: 'A powerful, streak-free surface cleaner made from natural citrus extracts. Perfect for countertops, glass, and everyday spills.',
      price: 'UGX 12,000',
      priceValue: 12000,
      image: 'https://images.unsplash.com/photo-1585565804112-f201f68c48b4?q=80&w=2070&auto=format&fit=crop',
      features: [
        { icon: <Sparkles className="w-4 h-4" />, text: 'Streak-Free' },
        { icon: <Leaf className="w-4 h-4" />, text: 'Non-Toxic' }
      ],
      isAvailable: true
    },
    {
      id: 'laundry-pod',
      name: 'Green Laundry Pods',
      type: 'Laundry',
      tagline: 'Concentrated cleaning power without the plastic.',
      description: 'Pre-measured, zero-waste laundry pods that dissolve completely in water. Tough on dirt, gentle on fabrics.',
      price: 'UGX 25,000',
      priceValue: 25000,
      image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?q=80&w=2070&auto=format&fit=crop',
      features: [
        { icon: <Recycle className="w-4 h-4" />, text: 'Zero Waste' },
        { icon: <Sparkles className="w-4 h-4" />, text: 'Deep Clean' }
      ],
      isAvailable: true
    },
    {
      id: 'dish-block',
      name: 'Solid Dish Block',
      type: 'Dishwashing',
      tagline: 'Say goodbye to plastic bottles.',
      description: 'A solid dishwashing block that cuts through grease effectively. Lasts up to 3 times longer than liquid soap.',
      price: 'UGX 18,000',
      priceValue: 18000,
      image: 'https://images.unsplash.com/photo-1605600659873-d808a1d856e5?q=80&w=2070&auto=format&fit=crop',
      features: [
        { icon: <Leaf className="w-4 h-4" />, text: 'Plastic-Free' },
        { icon: <Droplets className="w-4 h-4" />, text: 'Grease-Cutting' }
      ],
      isAvailable: false
    }
  ];

  const [selectedType, setSelectedType] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(30000);

  const types = ['All', ...Array.from(new Set(products.map(p => p.type)))];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesType = selectedType === 'All' || product.type === selectedType;
      const matchesPrice = product.priceValue <= maxPrice;
      return matchesType && matchesPrice;
    });
  }, [selectedType, maxPrice]);

  return (
    <main className="pt-20 bg-stone-50 dark:bg-stone-950 transition-colors duration-300 min-h-screen">
      {/* Header */}
      <section className="bg-white dark:bg-stone-900 border-b border-stone-100 dark:border-stone-800 py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-stone-900 dark:text-white mb-6"
          >
            Our Products
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-stone-600 dark:text-stone-400 max-w-2xl mx-auto"
          >
            Discover our growing range of eco-friendly cleaning solutions designed for the modern Ugandan home.
          </motion.p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-6 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex items-center gap-2 text-stone-900 dark:text-white font-semibold">
              <Filter className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Filter Products</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto">
              {/* Type Filter */}
              <div className="flex flex-col gap-2">
                <label className="text-xs text-stone-500 dark:text-stone-400 font-medium uppercase tracking-wider">Product Type</label>
                <select 
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none min-w-[160px] cursor-pointer"
                >
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div className="flex flex-col gap-2 min-w-[240px]">
                <div className="flex justify-between text-xs font-medium uppercase tracking-wider">
                  <label className="text-stone-500 dark:text-stone-400">Max Price</label>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">UGX {maxPrice.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="10000" 
                  max="50000" 
                  step="1000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2 bg-stone-200 dark:bg-stone-800 rounded-lg appearance-none cursor-pointer accent-emerald-600 mt-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white dark:bg-stone-900 rounded-3xl overflow-hidden shadow-sm border border-stone-100 dark:border-stone-800 flex flex-col transition-colors duration-300 group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-stone-800">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${!product.isAvailable ? 'grayscale opacity-80' : ''}`}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 dark:bg-stone-900/90 text-stone-900 dark:text-white px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm backdrop-blur-md">
                        {product.type}
                      </span>
                    </div>
                    {!product.isAvailable && (
                      <div className="absolute inset-0 bg-stone-900/40 flex items-center justify-center backdrop-blur-sm">
                        <span className="bg-white/90 dark:bg-stone-900/90 text-stone-900 dark:text-white px-6 py-2 rounded-full font-bold tracking-wide shadow-lg">
                          Coming Soon
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h2 className="text-xl font-bold text-stone-900 dark:text-white mb-1">{product.name}</h2>
                      </div>
                      <span className="text-base font-bold text-stone-900 dark:text-white bg-stone-100 dark:bg-stone-800 px-3 py-1 rounded-lg shrink-0 ml-2">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-emerald-600 dark:text-emerald-400 font-medium text-sm mb-4">{product.tagline}</p>
                    
                    <p className="text-stone-600 dark:text-stone-400 text-sm mb-6 flex-1 line-clamp-3">
                      {product.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {product.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400 bg-stone-50 dark:bg-stone-950 px-2.5 py-1 rounded-full border border-stone-100 dark:border-stone-800">
                          <span className="text-emerald-500 dark:text-emerald-400">{feature.icon}</span>
                          {feature.text}
                        </div>
                      ))}
                    </div>
                    
                    <button 
                      disabled={!product.isAvailable}
                      className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all ${
                        product.isAvailable 
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5' 
                          : 'bg-stone-100 dark:bg-stone-800 text-stone-400 dark:text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      {product.isAvailable ? 'Add to Cart' : 'Unavailable'}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 mb-4">
                <Filter className="w-8 h-8 text-stone-400 dark:text-stone-500" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-2">No products found</h3>
              <p className="text-stone-600 dark:text-stone-400">Try adjusting your filters to see more products.</p>
              <button 
                onClick={() => {
                  setSelectedType('All');
                  setMaxPrice(50000);
                }}
                className="mt-6 text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
