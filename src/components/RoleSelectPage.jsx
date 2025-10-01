import React from "react";
import { useTheme } from "../contexts/ThemeContext";
import { useNavigate } from "react-router-dom";




const RoleSelectPage = () => {
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <h1 className="text-4xl font-extrabold mb-2 text-orange-600 drop-shadow">Welcome to HomeEase</h1>
      <p className="text-lg text-gray-700 dark:text-gray-200 mb-8 text-center max-w-xl">
        Your one-stop shop for the latest and greatest in home appliances. Please select your role to continue:
      </p>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-2xl">
        {/* Shopper Card */}
        <div
          onClick={() => navigate("/auth")}
          className="flex-1 cursor-pointer p-8 bg-white dark:bg-gray-900 border-2 border-orange-200 dark:border-gray-700 rounded-2xl shadow-lg hover:scale-105 hover:border-orange-400 transition-all group"
        >
          <div className="flex items-center gap-3 mb-3">
            <img src="https://img.icons8.com/color/48/shopping-cart-loaded.png" alt="Shopper" className="w-10 h-10" />
            <h2 className="text-2xl font-bold text-orange-600 group-hover:text-orange-700">Shopper</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Browse, compare, and purchase top-quality appliances for your home. Enjoy exclusive deals and a seamless shopping experience!
          </p>
        </div>

        {/* Admin Card */}
        <div
          onClick={() => navigate("/admin-login")}
          className="flex-1 cursor-pointer p-8 bg-white dark:bg-gray-900 border-2 border-blue-200 dark:border-gray-700 rounded-2xl shadow-lg hover:scale-105 hover:border-blue-400 transition-all group"
        >
          <div className="flex items-center gap-3 mb-3">
            <img src="https://img.icons8.com/color/48/administrator-male--v2.png" alt="Admin" className="w-10 h-10" />
            <h2 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700">Admin</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Manage inventory, track orders, and oversee all operations to keep HomeEase running smoothly for every customer.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelectPage;
