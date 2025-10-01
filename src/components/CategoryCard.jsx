import React from 'react';
import { motion } from 'framer-motion';

const CategoryCard = ({ category }) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute top-4 left-4 text-3xl bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center">
          {category.icon}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {category.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
          {category.description}
        </p>
        
        <motion.div
          initial={{ width: 0 }}
          whileHover={{ width: '100%' }}
          className="h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mt-4 transition-all duration-300"
        ></motion.div>
      </div>
    </motion.div>
  );
};

export default CategoryCard;