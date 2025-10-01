import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // You can also clear any auth state here if implemented
    navigate("/"); // Go to RoleSelectPage
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex flex-col p-4">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col gap-3">
          <Link to="">Dashboard</Link>
          <Link to="add">Add Item</Link>
          <Link to="manage">Manage Items</Link>
          <Link to="alerts">Alerts</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-6 overflow-y-auto">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
          <button
            onClick={handleLogout} // ✅ redirect to login
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Logout
          </button>
        </header>

        {/* Nested admin pages will render here */}
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
