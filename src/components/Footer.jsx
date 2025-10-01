import React from 'react';
import { motion } from 'framer-motion';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon,
  HeartIcon
} from '@heroicons/react/24/outline';

const Footer = () => {
  const footerLinks = {
    'Quick Links': ['Home', 'Categories', 'Deals', 'About Us', 'Contact'],
    'Categories': ['Television', 'Refrigerator', 'Washing Machine', 'Air Conditioner', 'Microwave'],
    'Support': ['Help Center', 'Returns', 'Shipping Info', 'Size Guide', 'Track Order'],
    'Policies': ['Privacy Policy', 'Terms of Service', 'Return Policy', 'Warranty', 'FAQ']
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2">
                <div className="text-2xl">🏠</div>
                <span className="text-2xl font-bold">HomeAppliances</span>
              </div>
              <p className="text-gray-300 leading-relaxed max-w-md">
                Your trusted partner for premium home appliances. We bring you the latest technology 
                and best deals to transform your home into a smart, efficient living space.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <PhoneIcon className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-300">+91 1234567890</span>
                </div>
                <div className="flex items-center gap-3">
                  <EnvelopeIcon className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-300">support@homeappliances.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPinIcon className="w-5 h-5 text-blue-400" />
                  <span className="text-gray-300">New Delhi, India</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 pt-4">
                {['Facebook', 'Twitter', 'Instagram', 'YouTube'].map((social, index) => (
                  <motion.a
                    key={social}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    href="#"
                    className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors"
                  >
                    <span className="text-sm font-medium">{social[0]}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      whileHover={{ x: 4 }}
                      href="#"
                      className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-gray-800 mt-12 pt-8"
        >
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-1 text-sm text-gray-400">
              <span>Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <HeartIcon className="w-4 h-4 text-red-500 fill-current" />
              </motion.div>
              <span>by HomeAppliances Team</span>
            </div>
            
            <div className="text-sm text-gray-400">
              © 2025 HomeAppliances. All rights reserved.
            </div>
            
            <div className="flex gap-6 text-sm">
              <motion.a
                whileHover={{ y: -1 }}
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy
              </motion.a>
              <motion.a
                whileHover={{ y: -1 }}
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms
              </motion.a>
              <motion.a
                whileHover={{ y: -1 }}
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookies
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;