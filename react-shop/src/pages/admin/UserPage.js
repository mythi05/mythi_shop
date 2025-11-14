import React, { useState, useEffect } from "react";
import axios from "axios";
import UserForm from "../../components/admin/UserForm";

function UserPage() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const API_URL = "http://localhost:8080/api/users";

  // 🟢 Lấy danh sách người dùng khi load trang
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (error) {
      console.error("❌ Lỗi khi tải danh sách người dùng:", error);
    }
  };

  // ➕ Mở form thêm mới
  const handleAdd = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  // ✏️ Mở form chỉnh sửa
  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  // 🗑️ Xóa người dùng
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa người dùng này?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchUsers();
    } catch (error) {
      console.error("❌ Lỗi khi xóa người dùng:", error);
    }
  };

  // 💾 Gửi dữ liệu khi lưu form
  const handleSubmit = async (data) => {
    try {
      if (editingUser) {
        await axios.put(`${API_URL}/${editingUser.id}`, data);
      } else {
        await axios.post(API_URL, data);
      }
      setShowForm(false);
      fetchUsers();
    } catch (error) {
      console.error("❌ Lỗi khi lưu người dùng:", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Quản lý người dùng</h1>

      {!showForm ? (
        <>
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={handleAdd}
              className="bg-blue-500 text-black px-4 py-2 rounded hover:bg-blue-600"
            >
              + Thêm người dùng
            </button>
          </div>

          {/* 🧾 Bảng danh sách */}
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="border p-2">ID</th>
                <th className="border p-2">Username</th>
                <th className="border p-2">Email</th>
                <th className="border p-2">Số điện thoại</th>
                <th className="border p-2">Vai trò</th>
              
                <th className="border p-2">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id} className="odd:bg-white even:bg-gray-50">
                    <td className="border p-2 text-center">{user.id}</td>
                    <td className="border p-2">{user.username || "—"}</td>
                    <td className="border p-2">{user.email || "—"}</td>
                    <td className="border p-2">{user.phoneNumber || "—"}</td>
                    <td className="border p-2">{user.role || "—"}</td>
               
                    <td className="border p-2 text-center">
                      <button
                        onClick={() => handleEdit(user)}
                        className="bg-yellow-400 px-3 py-1 rounded mr-2 hover:bg-yellow-500"
                      >
                        Sửa
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="bg-red-500 text-black px-3 py-1 rounded hover:bg-red-600"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center p-4 text-gray-500">
                    Chưa có người dùng nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </>
      ) : (
        <UserForm
          onSubmit={handleSubmit}
          onCancel={() => setShowForm(false)}
          initialData={editingUser}
        />
      )}
    </div>
  );
}

export default UserPage;
