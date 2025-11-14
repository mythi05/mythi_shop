import React, { useState, useEffect } from "react";

function UserForm({ onSubmit, onCancel, initialData }) {
  const [formData, setFormData] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    role: "",
    address: "",
    avatar: "",
    status: true,
  });

  // 🟢 Khi bấm "Sửa", tự động load dữ liệu người dùng
  useEffect(() => {
    if (initialData) {
      // Chuẩn hóa role luôn có "ROLE_"
      let normalizedRole = initialData.role;
      if (normalizedRole && !normalizedRole.startsWith("ROLE_")) {
        normalizedRole = `ROLE_${normalizedRole}`;
      }

      setFormData({
        username: initialData.username || "",
        name: initialData.name || "",
        email: initialData.email || "",
        password: "", // không hiển thị mật khẩu cũ
        phoneNumber: initialData.phoneNumber || "",
        role: normalizedRole || "",
        address: initialData.address || "",
        avatar: initialData.avatar || "",
        status: initialData.status ?? true,
      });
    }
  }, [initialData]);

  // 🟢 Xử lý thay đổi input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // 🟢 Gửi form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email) {
      alert("⚠️ Vui lòng nhập username và email!");
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">
        {initialData ? "✏️ Chỉnh sửa người dùng" : "➕ Thêm người dùng"}
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        {/* Username */}
        <div>
          <label className="block font-medium mb-1">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        {/* Họ tên */}
        <div>
          <label className="block font-medium mb-1">Họ tên</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        {/* Mật khẩu */}
        <div>
          <label className="block font-medium mb-1">Mật khẩu</label>
          <input
            type="password"
            name="password"
            placeholder={initialData ? "Để trống nếu không đổi" : ""}
            value={formData.password}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
        </div>

        {/* Số điện thoại */}
        <div>
          <label className="block font-medium mb-1">Số điện thoại</label>
          <input
            type="text"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
        </div>

        {/* Vai trò */}
        <div>
          <label className="block font-medium mb-1">Vai trò</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          >
            <option value="">-- Chọn vai trò --</option>
            <option value="ROLE_ADMIN">ROLE_ADMIN</option>
            <option value="ROLE_USER">ROLE_USER</option>
            <option value="ROLE_STAFF">ROLE_STAFF</option>
          </select>
        </div>

        {/* Địa chỉ */}
        <div className="col-span-2">
          <label className="block font-medium mb-1">Địa chỉ</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
        </div>

        {/* Avatar */}
        <div className="col-span-2">
          <label className="block font-medium mb-1">Avatar (URL)</label>
          <input
            type="text"
            name="avatar"
            value={formData.avatar}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
        </div>

        {/* Trạng thái */}
        <div>
          <label className="block font-medium mb-1">Trạng thái</label>
          <label className="inline-flex items-center">
            <input
              type="checkbox"
              name="status"
              checked={formData.status}
              onChange={handleChange}
              className="mr-2"
            />
            Hoạt động
          </label>
        </div>

        {/* Nút hành động */}
        <div className="col-span-2 flex justify-end mt-4">
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-400 text-white px-4 py-2 rounded mr-2 hover:bg-gray-500"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Lưu
          </button>
        </div>
      </form>
    </div>
  );
}

export default UserForm;
