import React, { useState, useRef } from "react";
import fridgeImg from "../assets/fridge.jpeg";
import tvImg from "../assets/tv.jpeg";
import acImg from "../assets/ac.jpeg";
import washingImg from "../assets/washing machine.jpeg";
import microwaveImg from "../assets/microwave.jpeg";
import kettleImg from "../assets/kettle.jpeg";
import toasterImg from "../assets/toaster.jpeg";
import mixerImg from "../assets/mixer.jpeg";
import ironImg from "../assets/iron box.jpeg";

const initialItems = [
  { name: "Refrigerator", img: fridgeImg, price: 35000 },
  { name: "Television", img: tvImg, price: 25000 },
  { name: "Air Conditioner", img: acImg, price: 40000 },
  { name: "Washing Machine", img: washingImg, price: 30000 },
  { name: "Microwave Oven", img: microwaveImg, price: 12000 },
  { name: "Kettle", img: kettleImg, price: 2000 },
  { name: "Toaster", img: toasterImg, price: 1500 },
  { name: "Mixer Grinder", img: mixerImg, price: 3500 },
  { name: "Iron Box", img: ironImg, price: 1000 },
];

const AddItem = () => {
  const [items, setItems] = useState(initialItems);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [customImg, setCustomImg] = useState(null);
  const fileInputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || (!img && !customImg)) return;
    setItems([
      ...items,
      { name, price, img: customImg ? customImg : img }
    ]);
    setName(""); setPrice(""); setImg(""); setCustomImg(null);
  };

  const handleCustomImg = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setCustomImg(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Add Home Appliance</h2>
      <form className="flex flex-col md:flex-row gap-4 mb-8 items-end" onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Appliance Name" className="border p-2 rounded w-full md:w-1/4" required />
        <input type="number" value={price} onChange={e=>setPrice(e.target.value)} placeholder="Price" className="border p-2 rounded w-full md:w-1/4" required />
        <div className="flex flex-col gap-2 w-full md:w-1/4">
          <button type="button" onClick={()=>fileInputRef.current.click()} className="border px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700">Upload Image</button>
          <input type="file" accept="image/*" ref={fileInputRef} onChange={handleCustomImg} className="hidden" />
          {customImg && <img src={customImg} alt="Custom" className="h-12 w-20 object-cover rounded mt-1" />}
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Appliance</button>
      </form>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="text-blue-400 uppercase">
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Cover Photo</th>
              <th className="px-4 py-2">Price (₹)</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2 font-medium">{item.name}</td>
                <td className="px-4 py-2"><img src={item.img} alt={item.name} className="h-16 w-24 object-cover rounded" /></td>
                <td className="px-4 py-2">₹{item.price}</td>
                <td className="px-4 py-2">
                  <button
                    className="bg-orange-400 text-white px-2 py-1 rounded"
                    title="Delete"
                    onClick={() => {
                      setItems(items.filter((_, i) => i !== idx));
                    }}
                  >🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AddItem;