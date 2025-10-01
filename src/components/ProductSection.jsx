import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

// Import images from assets
import tvImg from '../assets/tv.jpeg';
import fridgeImg from '../assets/fridge.jpeg';
import washingImg from '../assets/washing machine.jpeg';
import acImg from '../assets/ac.jpeg';
import microwaveImg from '../assets/microwave.jpeg';
import ironImg from '../assets/iron box.jpeg';
import mixerImg from '../assets/mixer.jpeg';
import kettleImg from '../assets/kettle.jpeg';
import toasterImg from '../assets/toaster.jpeg';

const products = [
  {
    id: 1,
    name: 'Smart LED TV',
    category: 'Television',
    price: 25000,
    rating: 4.5,
    discount: 10,
    featured: 1,
    image: tvImg,
    reviews: 120,
    specs: ['4K UHD', 'Smart TV'],
    originalPrice: 28000,
    inStock: true,
  },
  {
    id: 2,
    name: 'Double Door Refrigerator',
    category: 'Refrigerator',
    price: 30000,
    rating: 4.7,
    discount: 15,
    featured: 1,
    image: fridgeImg,
    reviews: 98,
    specs: ['Frost Free', 'Energy Star'],
    originalPrice: 35000,
    inStock: true,
  },
  {
    id: 3,
    name: 'Front Load Washing Machine',
    category: 'Washing Machine',
    price: 28000,
    rating: 4.6,
    discount: 12,
    featured: 1,
    image: washingImg,
    reviews: 85,
    specs: ['6kg', 'Inverter Motor'],
    originalPrice: 32000,
    inStock: true,
  },
  {
    id: 4,
    name: 'Split Air Conditioner',
    category: 'Air Conditioner',
    price: 35000,
    rating: 4.4,
    discount: 20,
    featured: 1,
    image: acImg,
    reviews: 60,
    specs: ['1.5 Ton', 'Inverter'],
    originalPrice: 42000,
    inStock: true,
  },
  {
    id: 5,
    name: 'Microwave Oven',
    category: 'Microwave',
    price: 12000,
    rating: 4.3,
    discount: 8,
    featured: 0,
    image: microwaveImg,
    reviews: 40,
    specs: ['20L', 'Convection'],
    originalPrice: 13000,
    inStock: true,
  },
  {
    id: 6,
    name: 'Steam Iron Box',
    category: 'Iron Box',
    price: 2500,
    rating: 4.2,
    discount: 5,
    featured: 0,
    image: ironImg,
    reviews: 25,
    specs: ['Non-stick', 'Auto Shutoff'],
    originalPrice: 2800,
    inStock: true,
  },
  {
    id: 7,
    name: 'Mixer Grinder',
    category: 'Kitchen Appliances',
    price: 5000,
    rating: 4.5,
    discount: 10,
    featured: 1,
    image: mixerImg,
    reviews: 55,
    specs: ['750W', '3 Jars'],
    originalPrice: 6000,
    inStock: true,
  },
  {
    id: 8,
    name: 'Electric Kettle',
    category: 'Kitchen Appliances',
    price: 2000,
    rating: 4.1,
    discount: 7,
    featured: 0,
    image: kettleImg,
    reviews: 30,
    specs: ['1.5L', 'Auto Shutoff'],
    originalPrice: 2200,
    inStock: true,
  },
  {
    id: 9,
    name: 'Pop-up Toaster',
    category: 'Kitchen Appliances',
    price: 1800,
    rating: 4.0,
    discount: 6,
    featured: 0,
    image: toasterImg,
    reviews: 20,
    specs: ['2 Slice', 'Cool Touch'],
    originalPrice: 2000,
    inStock: true,
  },
];

const ProductSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const categories = ['All', 'Television', 'Refrigerator', 'Washing Machine', 'Air Conditioner', 'Microwave', 'Iron Box', 'Kitchen Appliances'];

  const filteredProducts = products
    .filter(product => selectedCategory === 'All' || product.category === selectedCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'rating': return b.rating - a.rating;
        case 'discount': return b.discount - a.discount;
        default: return b.featured - a.featured;
      }
    });

  return (
    <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover our handpicked selection of premium home appliances at the best prices.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="discount">Best Discount</option>
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
