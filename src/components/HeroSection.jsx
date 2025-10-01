import React from "react";
import heroImg from "../assets/banner bg.png"; // replace with your image path

const HeroSection = () => {
  return (
    <section className="relative bg-white">
      {/* Background / Banner Image */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid md:grid-cols-2 items-center gap-10">
        
        {/* Left Content */}
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-gray-900 leading-snug">
            Cook Faster and Tastier <br />
            with <span className="text-purple-700">Our Appliances</span>
          </h1>
          <p className="text-lg text-gray-600">
            Discover modern appliances designed for your kitchen. Simple, stylish,
            and built for everyday convenience.
          </p>
          <div className="flex gap-4">
            <a
              href="#products"
              className="px-6 py-3 rounded-lg bg-purple-700 text-white font-medium hover:bg-purple-800 transition"
            >
              Shop Now
            </a>
            <a
              href="#categories"
              className="px-6 py-3 rounded-lg border border-purple-700 text-purple-700 font-medium hover:bg-purple-50 transition"
            >
              View Categories
            </a>
          </div>
        </div>

        {/* Right Image */}
<div className="w-full h-full flex items-center justify-center">
  <img
    src={heroImg}
    alt="Kitchen Appliances"
    className="w-full h-full object-cover rounded-lg shadow-lg"
  />
</div>

      </div>
    </section>
  );
};

export default HeroSection;
