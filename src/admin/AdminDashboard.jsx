import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminLayout from "./AdminLayout.jsx";
import Dashboard from "./Dashboard.jsx";
import AddItem from "./AddItem.jsx";
import ManageItems from "./ManageItems.jsx";
import Alerts from "./Alerts.jsx";

const AdminDashboard = () => (
  <Routes>
    <Route path="/" element={<AdminLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="add" element={<AddItem />} />
      <Route path="manage" element={<ManageItems />} />
      <Route path="alerts" element={<Alerts />} />
    </Route>
  </Routes>
);

export default AdminDashboard;