
import React from "react";

const stats = [
  { label: "Total Appliances", value: 48, icon: "📦", color: "bg-blue-100 text-blue-700" },
  { label: "Categories", value: 9, icon: "🗂️", color: "bg-purple-100 text-purple-700" },
  { label: "Low Stock", value: 3, icon: "⚠️", color: "bg-yellow-100 text-yellow-700" },
  { label: "Alerts", value: 2, icon: "🔔", color: "bg-red-100 text-red-700" },
];

const quickLinks = [
  { label: "Add Appliance", to: "add", icon: "➕", color: "bg-blue-600 hover:bg-blue-700" },
  { label: "Manage Items", to: "manage", icon: "🛠️", color: "bg-green-600 hover:bg-green-700" },
  { label: "Alerts", to: "alerts", icon: "🔔", color: "bg-red-600 hover:bg-red-700" },
];

import { Link } from "react-router-dom";

const Dashboard = () => (
  <div className="p-4 md:p-8 bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-[80vh] rounded shadow">
    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-2">Admin Dashboard</h2>
    <p className="text-gray-500 mb-8">Welcome! Manage your home appliances, view stats, and keep your store up to date.</p>

    {/* Stats Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, idx) => (
        <div key={idx} className={`flex items-center gap-4 p-4 rounded-lg shadow ${stat.color}`}>
          <span className="text-3xl">{stat.icon}</span>
          <div>
            <div className="text-lg font-bold">{stat.value}</div>
            <div className="text-xs uppercase tracking-wide">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>

    {/* Quick Links */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {quickLinks.map((link, idx) => (
        <Link
          key={idx}
          to={link.to}
          className={`flex items-center gap-3 px-6 py-4 rounded-lg text-white font-semibold text-lg shadow transition ${link.color}`}
        >
          <span className="text-2xl">{link.icon}</span>
          {link.label}
        </Link>
      ))}
    </div>

    {/* Welcome Illustration */}
    <div className="flex justify-center">
      <img
        src="https://cdn.pixabay.com/photo/2017/01/31/13/14/appliance-2029277_1280.png"
        alt="Home Appliances"
        className="w-64 md:w-80 rounded-xl shadow-lg border"
      />
    </div>
  </div>
);

export default Dashboard;