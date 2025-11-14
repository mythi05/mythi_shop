// CategoryForm.js
import React, { useState, useEffect } from "react";
import axiosClient from "../../api/axiosClient";

const CategoryForm = ({ category, onSuccess }) => {
  const [name, setName] = useState("");
  const [parentId, setParentId] = useState(null);
  const [parents, setParents] = useState([]);

  // Load parent categories (chỉ danh mục gốc)
  useEffect(() => {
    fetchParentCategories();
  }, []);

  useEffect(() => {
    if (category) {
      setName(category.name);
      setParentId(category.parentId || null);
    } else {
      setName("");
      setParentId(null);
    }
  }, [category]);

  const fetchParentCategories = async () => {
    try {
      const res = await axiosClient.get("/categories/parents"); // backend trả danh mục gốc
      setParents(res.data);
    } catch (error) {
      console.error("❌ Lỗi tải danh mục cha:", error.response?.data || error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Tên danh mục không được để trống!");
      return;
    }

    try {
      const payload = { name, parentId: parentId || null };

      if (category) {
        await axiosClient.put(`/categories/${category.id}`, payload);
        alert("✅ Cập nhật danh mục thành công!");
      } else {
        await axiosClient.post("/categories", payload);
        alert("✅ Thêm danh mục thành công!");
      }

      onSuccess();
      setName("");
      setParentId(null);
    } catch (error) {
      console.error("❌ Lỗi lưu danh mục:", error.response?.data || error.message);
      alert("❌ Lỗi khi lưu danh mục: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <h3>{category ? "Sửa danh mục" : "Thêm danh mục mới"}</h3>

      <div style={{ marginBottom: 8 }}>
        <input
          type="text"
          placeholder="Nhập tên danh mục..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        <select
          value={parentId || ""}
          onChange={(e) => setParentId(e.target.value ? parseInt(e.target.value) : null)}
        >
          <option value="">-- Chọn danh mục cha (nếu có) --</option>
          {parents
            .filter((p) => !category || p.id !== category.id) // tránh chọn chính nó
            .map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
        </select>
      </div>

      <button type="submit">{category ? "Cập nhật" : "Thêm mới"}</button>
      {category && (
        <button
          type="button"
          onClick={() => {
            setName("");
            setParentId(null);
            onSuccess();
          }}
          style={{ marginLeft: 8 }}
        >
          Hủy
        </button>
      )}
    </form>
  );
};

export default CategoryForm;
