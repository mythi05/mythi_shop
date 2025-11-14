// src/layouts/user/UserLayout.js
import React, { useState, useCallback } from "react";
import { Outlet } from "react-router-dom";
import UserHeader from "./UserHeader";
import UserFooter from "./UserFooter";

// Import Bootstrap riêng
import "bootstrap/dist/css/bootstrap.min.css";

const UserLayout = ({ categories, cart, user }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = useCallback(() => setIsMenuOpen(prev => !prev), []);

  return (
    <div className="min-vh-100 d-flex flex-column bg-light" style={{ fontFamily: "Times New Roman, serif" }}>
      {/* Header */}
      <UserHeader
        categories={categories}
        cart={cart}
        user={user}
        toggleMenu={toggleMenu}
        isMenuOpen={isMenuOpen}
        
      />

      {/* Main content */}
      <main className="flex-grow-1 container py-4">
        <Outlet />
      </main>

      {/* Footer */}
      <UserFooter />
    </div>
  );
};

export default UserLayout;
