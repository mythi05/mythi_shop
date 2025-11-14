import React from "react";
import { Button } from "react-bootstrap";

import { useNavigate } from "react-router-dom";

const AdminHeader = ({ onToggleSidebar }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc muốn đăng xuất không?")) {
      localStorage.removeItem("token");
      navigate("/admin/login");
    }
  };

  return (
    <header className="d-flex justify-content-between align-items-center bg-dark text-white p-3 shadow sticky-top">
      <div className="d-flex align-items-center">
        <Button
          variant="light"
          size="sm"
          onClick={onToggleSidebar}
          className="me-3"
        >
          ☰
        </Button>
<h4 className="mb-0 fw-bold text-white">ADMIN DASHBOARD</h4>
      </div>

      <div className="d-flex align-items-center">
        <span className="me-3">Admin</span>
        <Button variant="outline-light" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </header>
  );
};

export default AdminHeader;
