import React from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc muốn đăng xuất không?")) {
      localStorage.removeItem("token");
      navigate("/admin/login");
    }
  };

  return (
    <div className="admin-wrapper">

      {/* Nội dung chính */}
      <main className="admin-content p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-700 mb-3">
          👋 Chào mừng đến trang quản trị!
        </h2>
        <p className="text-gray-600">
          Chọn một mục trong menu để quản lý dữ liệu của bạn.
        </p>
      </main>
    </div>
  );
}

export default HomePage;
