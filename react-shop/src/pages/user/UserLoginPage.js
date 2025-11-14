import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../api/authApi";

const UserLoginPage = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      const user = { id: res.data.id, name: res.data.name };
      localStorage.setItem("user", JSON.stringify(user));

      navigate("/shop");
    } catch (err) {
      setMessage("❌ Sai tài khoản hoặc mật khẩu!");
    }
  };

  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <div className="card shadow-sm p-4" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="card-body text-center">
          <h2 className="card-title mb-4 text-primary">
            <span role="img" aria-label="lock">🔒</span> Đăng nhập
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3 text-start">
              <label className="form-label">Tên đăng nhập</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="form-control"
                placeholder="Nhập tên đăng nhập"
              />
            </div>

            <div className="mb-3 text-start">
              <label className="form-label">Mật khẩu</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="form-control"
                placeholder="Nhập mật khẩu"
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Đăng nhập
            </button>
          </form>

          {message && <p className="text-danger mt-3">{message}</p>}

          <p className="mt-4 mb-0 text-muted">
            Chưa có tài khoản?{" "}
            <Link to="/register" className="text-primary fw-bold">
              Đăng ký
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

export default UserLoginPage;
