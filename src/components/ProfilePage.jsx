
import React, { useState, useRef } from "react";

const ProfilePage = () => {
  const [form, setForm] = useState({
    firstName: "Leslie",
    lastName: "Cooper",
    email: "example@gmail.com",
    phone: "+0123-456-789",
    gender: "Female",
  });
  const [activeTab, setActiveTab] = useState("personal");
  const [profileImg, setProfileImg] = useState(null);
  const fileInputRef = useRef();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogout = () => {
    window.location.href = "/";
  };

  const handleEditPhoto = () => {
    fileInputRef.current.click();
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setProfileImg(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col md:flex-row max-w-4xl mx-auto bg-white rounded-lg shadow p-6 mt-8">
      {/* Left Panel */}
      <div className="flex flex-col gap-2 w-full md:w-1/3 mb-6 md:mb-0 md:mr-8">
        <button onClick={() => setActiveTab("personal")}
          className={`text-left px-4 py-2 rounded ${activeTab === "personal" ? "bg-yellow-400 text-white font-semibold" : "bg-gray-100 text-gray-700"}`}>Personal Information</button>
        <button onClick={() => setActiveTab("orders")}
          className={`text-left px-4 py-2 rounded ${activeTab === "orders" ? "bg-yellow-400 text-white font-semibold" : "bg-gray-100 text-gray-700"}`}>My Orders</button>
        <button onClick={() => setActiveTab("cart")}
          className={`text-left px-4 py-2 rounded ${activeTab === "cart" ? "bg-yellow-400 text-white font-semibold" : "bg-gray-100 text-gray-700"}`}>Items on Cart</button>
        <button onClick={() => setActiveTab("liked")}
          className={`text-left px-4 py-2 rounded ${activeTab === "liked" ? "bg-yellow-400 text-white font-semibold" : "bg-gray-100 text-gray-700"}`}>Liked</button>
        <button onClick={handleLogout}
          className="text-left px-4 py-2 rounded bg-gray-100 text-gray-700">Logout</button>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {activeTab === "personal" && (
          <div>
            <div className="flex flex-col items-center mb-6">
              <div className="relative w-24 h-24 mb-2">
                {profileImg ? (
                  <img
                    src={profileImg}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center border-4 border-white shadow">
                    <svg width="48" height="48" fill="none" stroke="#374151" strokeWidth="2" viewBox="0 0 24 24">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c0-4 4-7 8-7s8 3 8 7" />
                    </svg>
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleEditPhoto}
                  className="absolute bottom-2 right-2 bg-green-500 text-white rounded-full p-1 hover:bg-green-600"
                >
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a4 4 0 01-1.414.94l-4.243 1.415 1.415-4.243a4 4 0 01.94-1.414z" />
                  </svg>
                </button>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </div>
            </div>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-1">First Name *</label>
                <input name="firstName" value={form.firstName} onChange={handleChange} className="w-full border rounded px-3 py-2" />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Last Name *</label>
                <input name="lastName" value={form.lastName} onChange={handleChange} className="w-full border rounded px-3 py-2" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 mb-1">Email *</label>
                <input name="email" value={form.email} onChange={handleChange} className="w-full border rounded px-3 py-2" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 mb-1">Phone *</label>
                <input name="phone" value={form.phone} onChange={handleChange} className="w-full border rounded px-3 py-2" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-gray-700 mb-1">Gender *</label>
                <select name="gender" value={form.gender} onChange={handleChange} className="w-full border rounded px-3 py-2">
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </form>
            <div className="mt-6 flex justify-center">
              <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">Update Changes</button>
            </div>
          </div>
        )}
        {activeTab === "orders" && (
          <div className="text-center text-gray-500 py-12">No orders yet.</div>
        )}
        {activeTab === "cart" && (
          <div className="text-center text-gray-500 py-12">No items in cart.</div>
        )}
        {activeTab === "liked" && (
          <div className="text-center text-gray-500 py-12">No liked items.</div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
