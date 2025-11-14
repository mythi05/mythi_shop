import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

// Admin pages
import HomePage from "./pages/admin/HomePage";
import ProductPage from "./pages/admin/ProductPage";
import CategoryPage from "./pages/admin/CategoryPage";
import BrandPage from "./pages/admin/BrandPage";
import UserPage from "./pages/admin/UserPage";
import OrderPage from "./pages/admin/AdminOrderPage";
import LoginPage from "./pages/admin/LoginPage";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import AdminLayout from "./layouts/admin/AdminLayout";

// User pages
import ShopPage from "./pages/user/ShopPage";
import UserLayout from "./layouts/user/UserLayout";
import UserLoginPage from "./pages/user/UserLoginPage";
import UserRegisterPage from "./pages/user/UserRegisterPage";
import ProductDetailPage from "./pages/user/ProductDetailPage";
import CartPage from "./pages/user/CartPage";
import UserOrderPage from "./pages/user/UserOrderPage";
import OrderSuccessPage from "./pages/user/OrderSuccessPage";
import UserOrdersList from "./pages/user/UserOrdersList";
import AdminOrderPage from "./pages/admin/AdminOrderPage";
import CategoryProductsPage from "./pages/user/CategoryProductsPage";
import SearchResultsPage from "./pages/user/SearchResultsPage";
import UserProfilePage from "./pages/user/UserProfilePage";
import NotificationBell from "./components/user/NotificationBell ";
import AllProductsPage from "./pages/user/AllProductsPage";

// Fake data / API
const categoriesData = [
  { slug: "noithat", category_name: "Nội thất" },
  { slug: "dientu", category_name: "Điện tử" },
];
const cartData = [
  { id: 1, name: "Sofa", price: 5000000, quantity: 1, image: "/img/sofa.jpg" },
  { id: 2, name: "Laptop", price: 15000000, quantity: 2, image: "/img/laptop.jpg" },
];
const currentUser = { name: "Nguyen Van A" };
const userId = localStorage.getItem("userId") || 1;
function App() {
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Giả lập fetch data
    setCategories(categoriesData);
    setCart(cartData);
    setUser(currentUser);
  }, []);

  return (
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* Admin routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="categories" element={<CategoryPage />} />
          <Route path="orders" element={<AdminOrderPage />} />
          <Route path="brands" element={<BrandPage />} />
          <Route path="users" element={<UserPage />} />

        </Route>

        {/* User routes */}
        <Route
          path="/"
          element={
            <UserLayout categories={categories} cart={cart} user={user} />
          }
        >
          <Route index element={<ShopPage />} />
        </Route>

        {/* Shop page as main home page */}
        <Route
          path="/shop"
          element={
            <UserLayout categories={categories} cart={cart} user={user} />
          }
        >
          <Route index element={<ShopPage />} />



        </Route>
        <Route path="/order-success" element={<OrderSuccessPage />} />

        <Route path="cart" element={<CartPage />} /> {/* <-- thêm route cart */}
        <Route path="/login" element={<UserLoginPage />} />
        <Route path="/list-orders" element={<UserOrdersList />} />
        <Route path="/category/:categoryId" element={<CategoryProductsPage />} />

        <Route path="/search/:keyword" element={<SearchResultsPage />} />

        <Route path="orders" element={<UserOrderPage />} />
        <Route path="/register" element={<UserRegisterPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/product" element={<AllProductsPage />}/>
        <Route path="/profile" element={<UserProfilePage userId={userId} />} />
        <Route path="/notif" element={<NotificationBell userId={userId} />} />
      </Routes>
    </Router>
  );
}

export default App;
