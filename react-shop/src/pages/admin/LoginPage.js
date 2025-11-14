import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        username,
        password,
      });

      localStorage.setItem("token", res.data.token);
      alert("🎉 Đăng nhập thành công!");
      navigate("/admin");
    } catch (error) {
      console.error("❌ Lỗi đăng nhập:", error);
      alert("Sai tên đăng nhập hoặc mật khẩu!");
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        <h2 className="login-title">🔐 Đăng nhập</h2>

        <form onSubmit={handleLogin} className="login-form">
          
          {/* DIV bao quanh input, bây giờ có width: 100% trong CSS */}
          <div> 
            <input
              type="text"
              placeholder="Tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* DIV bao quanh input, bây giờ có width: 100% trong CSS */}
          <div>
            <input
              type="password"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
          >
            Đăng nhập
          </button>
        </form>

        <div className="login-footer">
          © 2025 Your Company
        </div>
      </div>
    </div>
  );
}

export default LoginPage;