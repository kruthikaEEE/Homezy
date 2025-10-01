import React from 'react';
import { useLocation } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { CartProvider } from './contexts/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AuthPage from './components/AuthPage';
import AdminAuthPage from './components/AdminAuthPage';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import AddItem from './admin/AddItem';
import ManageItems from './admin/ManageItems';
import Alerts from './admin/Alerts';
import HeroSection from './components/HeroSection';
import CategorySection from './components/CategorySection';
import ProductSection from './components/ProductSection';
import DealsSection from './components/DealsSection';
import Cart from './components/Cart';
import RoleSelectPage from './components/RoleSelectPage';
import ProfilePage from './components/ProfilePage';
import { Routes, Route } from 'react-router-dom';

function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isRoleSelect = location.pathname === '/';
  const isAuth = location.pathname === '/auth';
  const showNavFooter = !isAdmin && !isRoleSelect && !isAuth;
  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
          {showNavFooter && <Navbar />}
          <Routes>
  {/* Landing page with role selection */}
  <Route path="/" element={<RoleSelectPage />} />
  {/* User routes */}
  <Route path="/home" element={<HomePage />} />
  <Route
    path="/main"
    element={
      <>
        <HeroSection />
        <CategorySection />
        <ProductSection />
        <DealsSection />
      </>
    }
  />
  <Route path="/products" element={<ProductSection />} />
  <Route path="/categories" element={<CategorySection />} />
  <Route path="/auth" element={<AuthPage />} />
  {/* Profile route */}
  <Route path="/profile" element={<ProfilePage />} />
  {/* Admin routes */}
  <Route path="/admin-login" element={<AdminAuthPage />} />
  <Route path="/admin" element={<AdminLayout />}>
    <Route index element={<Dashboard />} />
    <Route path="add" element={<AddItem />} />
    <Route path="manage" element={<ManageItems />} />
    <Route path="alerts" element={<Alerts />} />
  </Route>
</Routes>
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;