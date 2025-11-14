import React, { useEffect, useState } from "react";
import brandApi from "../../api/brandApi";

export default function BrandPage() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newBrand, setNewBrand] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  // ✅ Lấy danh sách thương hiệu
  const fetchBrands = async () => {
    try {
      setLoading(true);
      const data = await brandApi.getAll();
      // Nếu API trả object thì ép về mảng
      setBrands(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("❌ Lỗi khi tải danh sách brand:", error);
      setBrands([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  // ✅ Thêm thương hiệu
  const handleAdd = async () => {
    if (!newBrand.trim()) return alert("Vui lòng nhập tên thương hiệu!");
    try {
      await brandApi.create({ name: newBrand });
      setNewBrand("");
      fetchBrands();
    } catch (error) {
      console.error("❌ Lỗi khi thêm thương hiệu:", error);
    }
  };

  // ✅ Xóa thương hiệu
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa thương hiệu này?")) return;
    try {
      await brandApi.delete(id);
      fetchBrands();
    } catch (error) {
      console.error("❌ Lỗi khi xóa thương hiệu:", error);
    }
  };

  // ✅ Chỉnh sửa thương hiệu
  const handleEdit = async () => {
    if (!editingName.trim()) return alert("Vui lòng nhập tên thương hiệu!");
    try {
      await brandApi.update(editingId, { name: editingName });
      setEditingId(null);
      setEditingName("");
      fetchBrands();
    } catch (error) {
      console.error("❌ Lỗi khi cập nhật thương hiệu:", error);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📦 Quản lý thương hiệu</h2>

      {/* Form thêm thương hiệu */}
      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nhập tên thương hiệu..."
          value={newBrand}
          onChange={(e) => setNewBrand(e.target.value)}
          style={{ padding: 8, marginRight: 10 }}
        />
        <button onClick={handleAdd}>➕ Thêm</button>
      </div>

      {/* Danh sách thương hiệu */}
      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên thương hiệu</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {brands.length === 0 ? (
              <tr>
                <td colSpan="3" align="center">
                  Không có dữ liệu
                </td>
              </tr>
            ) : (
              brands.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>
                    {editingId === b.id ? (
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                      />
                    ) : (
                      b.name
                    )}
                  </td>
                  <td>
                    {editingId === b.id ? (
                      <>
                        <button onClick={handleEdit}>💾 Lưu</button>
                        <button
                          onClick={() => {
                            setEditingId(null);
                            setEditingName("");
                          }}
                        >
                          ❌ Hủy
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(b.id);
                            setEditingName(b.name);
                          }}
                        >
                          ✏️ Sửa
                        </button>
                        <button onClick={() => handleDelete(b.id)}>🗑️ Xóa</button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
