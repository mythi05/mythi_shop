import React, { useState } from "react";
import { register } from "../../api/authApi"; // axios POST /api/auth/register
import { useNavigate, Link } from "react-router-dom";

const UserRegisterPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    name: "",
    address: "",
    phoneNumber: ""
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("Sending register data:", formData); // kiểm tra dữ liệu
      const res = await register(formData);
      alert(`🎉 ${res.data.message} Mời bạn đăng nhập.`);
      navigate("/login");
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.error || "Đăng ký thất bại!");
    }
  };

  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow-sm p-4" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="card-body text-center">
          <h2 className="card-title mb-4 text-primary">🎉 Đăng ký tài khoản</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3 text-start">
              <label className="form-label">Tên đăng nhập</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="form-control"
                placeholder="Nhập tên đăng nhập"
                required
              />
            </div>

            <div className="mb-3 text-start">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
                placeholder="Nhập email"
                required
              />
            </div>

            <div className="mb-3 text-start">
              <label className="form-label">Mật khẩu</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-control"
                placeholder="Nhập mật khẩu"
                required
              />
            </div>

            <div className="mb-3 text-start">
              <label className="form-label">Họ tên</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Nhập họ tên"
              />
            </div>

            <div className="mb-3 text-start">
              <label className="form-label">Địa chỉ</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-control"
                placeholder="Nhập địa chỉ"
              />
            </div>

            <div className="mb-3 text-start">
              <label className="form-label">Số điện thoại</label>
              <input
                type="text"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="form-control"
                placeholder="Nhập số điện thoại"
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Đăng ký
            </button>
          </form>

          {message && <p className="text-danger mt-3">{message}</p>}

          <p className="mt-4 mb-0 text-muted">
            Đã có tài khoản?{" "}
            <Link to="/login" className="text-primary fw-bold">
              Đăng nhập ngay
            </Link>
          </p>

          <footer className="text-muted mt-3" style={{ fontSize: "0.8rem" }}>
            © 2025 Your Company
          </footer>
        </div>
      </div>
    </div>
  );
};

export default UserRegisterPage;
