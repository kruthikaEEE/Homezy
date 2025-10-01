
import React from "react";
import fridgeImg from "../assets/fridge.jpeg";
import tvImg from "../assets/tv.jpeg";
import washingImg from "../assets/washing machine.jpeg";
import microwaveImg from "../assets/microwave.jpeg";
import kettleImg from "../assets/kettle.jpeg";
import toasterImg from "../assets/toaster.jpeg";
import mixerImg from "../assets/mixer.jpeg";
import ironImg from "../assets/iron box.jpeg";

const items = [
  { name: "Refrigerator", img: fridgeImg, quantity: 4 },
  { name: "Television", img: tvImg, quantity: 10 },
  { name: "Washing Machine", img: washingImg, quantity: 7 },
  { name: "Microwave Oven", img: microwaveImg, quantity: 5 },
  { name: "Kettle", img: kettleImg, quantity: 12 },
  { name: "Toaster", img: toasterImg, quantity: 8 },
  { name: "Mixer Grinder", img: mixerImg, quantity: 6 },
  { name: "Iron Box", img: ironImg, quantity: 9 },
];

const ManageItems = () => (
  <div className="p-6 bg-white rounded shadow">
    <h2 className="text-xl font-bold mb-4">Manage Items</h2>
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="text-blue-400 uppercase">
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Cover Photo</th>
            <th className="px-4 py-2">Quantity Available</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx} className="border-b hover:bg-gray-50">
              <td className="px-4 py-2 font-medium">{item.name}</td>
              <td className="px-4 py-2"><img src={item.img} alt={item.name} className="h-16 w-24 object-cover rounded" /></td>
              <td className="px-4 py-2">{item.quantity} available</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default ManageItems;