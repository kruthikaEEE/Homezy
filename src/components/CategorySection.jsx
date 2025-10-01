import React from 'react';
import { motion } from 'framer-motion';
import CategoryCard from './CategoryCard';

// Import your images from assets
import homeImg from '../assets/home appliances.jpeg';
import electronicsImg from '../assets/electronics.jpeg';
import kitchenImg from '../assets/kitchen appliance.jpeg';

const categories = [
  {
    id: 1,
    name: 'Home Appliances',
    description: 'Reliable appliances to make your daily life easier.',
    image: homeImg,
  },
  {
    id: 2,
    name: 'Electronics',
    description: 'Smart gadgets and devices for a connected lifestyle.',
    image: electronicsImg,
  },
  {
    id: 3,
    name: 'Kitchen Appliances',
    description: 'Modern tools to make cooking faster and tastier.',
    image: kitchenImg,
  },
];

const CategorySection = () => {
  return (
    <section
      id="categories"
      className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Shop by Category
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover our curated selection of home, electronic, and kitchen essentials.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <CategoryCard category={category} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
