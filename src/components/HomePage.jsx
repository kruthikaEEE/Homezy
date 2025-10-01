import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/banner bg.png"; // Use your own image path

const HomePage = () => (
  <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
    <div className="max-w-3xl w-full mx-auto grid md:grid-cols-2 gap-10 items-center bg-white/80 dark:bg-gray-900/80 rounded-2xl shadow-2xl p-8">
      {/* Left: Text & Buttons */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col justify-center"
      >
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight">
          Welcome to <span className="text-purple-700 dark:text-purple-400">HomeAppliances</span>
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
          Discover the best appliances for your home. <br />Login or sign up to explore our full range of products and features.
        </p>
        {/* Login and Sign Up buttons removed as requested */}
      </motion.div>

      {/* Right: Hero Image */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="flex items-center justify-center"
      >
        <img
          src={heroImg}
          alt="Home Appliances Hero"
          className="w-full h-64 object-cover rounded-xl shadow-xl border-4 border-purple-100 dark:border-purple-900"
        />
      </motion.div>
    </div>
  </section>
);

export default HomePage;
