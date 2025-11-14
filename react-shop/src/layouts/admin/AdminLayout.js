// src/layouts/AdminLayout.js
import React, { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import AdminFooter from "./AdminFooter";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaBox, FaTags, FaList, FaShoppingCart, FaUsers, FaChartPie } from "react-icons/fa";

function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const toggleSidebar = () => setCollapsed(!collapsed);

  const sidebarWidth = collapsed ? "70px" : "230px";

  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: <FaChartPie /> },
    { name: "Products", path: "/admin/products", icon: <FaBox /> },
    { name: "Categories", path: "/admin/categories", icon: <FaList /> },
    { name: "Orders", path: "/admin/orders", icon: <FaShoppingCart /> },
    { name: "Brands", path: "/admin/brands", icon: <FaTags /> },
    { name: "Users", path: "/admin/users", icon: <FaUsers /> },
  ];

  return (
    <div className="d-flex flex-column vh-100 bg-light" style={{ fontFamily: "Poppins, sans-serif" }}>
      {/* Header */}
      <AdminHeader onToggleSidebar={toggleSidebar} />

      <div className="flex-grow-1 d-flex">
        {/* Sidebar */}
        <aside
          className="d-flex flex-column text-white shadow-sm"
          style={{
            width: sidebarWidth,
            transition: "width 0.3s",
            background: "#2C2C2C",
            minHeight: "100%",
            overflow: "hidden",
          }}
        >
          <ul className="nav flex-column mt-4">
            {menuItems.map((item) => (
              <li key={item.path} className="nav-item mb-1">
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `d-flex align-items-center nav-link text-white px-3 py-2 rounded 
                     ${isActive ? "bg-warning text-dark fw-semibold" : "hover:bg-opacity-50"}`
                  }
                  style={{
                    fontSize: collapsed ? "0.8rem" : "1rem",
                    transition: "all 0.2s ease",
                    gap: "10px",
                  }}
                >
                  <span style={{ fontSize: "1.2rem" }}>{item.icon}</span>
                  {!collapsed && <span>{item.name}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main
          className="flex-grow-1 p-4 bg-light"
          style={{
            overflowY: "auto",
            backgroundColor: "#F8F8F6",
            color: "#2E2E2E",
          }}
        >
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <AdminFooter />
    </div>
  );
}

export default AdminLayout;
