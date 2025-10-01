
import React, { useState } from "react";

const lowStock = [
  { name: "Kettle", quantity: 2 },
  { name: "Toaster", quantity: 1 },
];
const outOfStock = [
  { name: "Iron Box" },
];
const priceUpdate = [
  { name: "Microwave Oven", price: 12000 },
];
const newOrders = [
  { orderId: "ORD1234", user: "Alice", link: "#" },
];
const newUsers = [
  { user: "John Doe", link: "#" },
];

const Alerts = () => {
  const [prices, setPrices] = useState(priceUpdate.map(p => p.price));
  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Alerts & Notifications</h2>

      {/* Low Stock Alerts */}
      {lowStock.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-yellow-600 mb-2">Low Stock</h3>
          <ul>
            {lowStock.map((item, idx) => (
              <li key={idx} className="flex items-center justify-between bg-yellow-50 border-l-4 border-yellow-400 px-4 py-2 mb-2 rounded">
                <span>{item.name} - <span className="font-bold">{item.quantity} left</span></span>
                <button className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500">Restock Now</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* New Orders */}
      {newOrders.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-blue-600 mb-2">New Orders</h3>
          <ul>
            {newOrders.map((order, idx) => (
              <li key={idx} className="flex items-center justify-between bg-blue-50 border-l-4 border-blue-400 px-4 py-2 mb-2 rounded">
                <span>Order <span className="font-bold">{order.orderId}</span> placed by <span className="font-bold">{order.user}</span></span>
                <a href={order.link} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">View Order</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* New User Signups */}
      {newUsers.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-green-600 mb-2">New User Signups</h3>
          <ul>
            {newUsers.map((user, idx) => (
              <li key={idx} className="flex items-center justify-between bg-green-50 border-l-4 border-green-400 px-4 py-2 mb-2 rounded">
                <span>New user: <span className="font-bold">{user.user}</span></span>
                <a href={user.link} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">View Profile</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Price Updates Needed */}
      {priceUpdate.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-purple-600 mb-2">Price Updates Needed</h3>
          <ul>
            {priceUpdate.map((item, idx) => (
              <li key={idx} className="flex items-center justify-between bg-purple-50 border-l-4 border-purple-400 px-4 py-2 mb-2 rounded">
                <span>{item.name} - 
                  <input
                    type="number"
                    value={prices[idx]}
                    onChange={e => {
                      const newPrices = [...prices];
                      newPrices[idx] = e.target.value;
                      setPrices(newPrices);
                    }}
                    className="border rounded px-2 py-1 w-24 mx-2"
                  />
                  <button className="bg-purple-500 text-white px-2 py-1 rounded hover:bg-purple-600 ml-2">Update</button>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Out of Stock Items */}
      {outOfStock.length > 0 && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-red-600 mb-2">Out of Stock</h3>
          <ul>
            {outOfStock.map((item, idx) => (
              <li key={idx} className="flex items-center justify-between bg-red-50 border-l-4 border-red-400 px-4 py-2 mb-2 rounded">
                <span>{item.name} is <span className="font-bold">out of stock</span></span>
                <div className="flex gap-2">
                  <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Restock</button>
                  <button className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500">Disable Product</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Alerts;