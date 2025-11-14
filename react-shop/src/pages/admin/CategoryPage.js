import React, { useState, useEffect } from "react";
import axiosClient from "../../api/axiosClient";
import CategoryForm from "../../components/admin/CategoryForm";

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [parents, setParents] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/categories/list");
      const allCategories = res.data;

      // Tách danh mục cha và con
      const parentCategories = allCategories.filter(c => !c.parentId);
      const childCategories = allCategories.filter(c => c.parentId);

      setParents(parentCategories);
      setCategories(childCategories); // chỉ hiện danh mục có parent
    } catch (error) {
      console.error("❌ Lỗi tải danh mục:", error.response?.data || error.message);
      alert("Lỗi khi tải danh mục: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa danh mục này?")) return;

    try {
      await axiosClient.delete(`/categories/${id}`);
      alert("✅ Xóa danh mục thành công!");
      fetchCategories();
    } catch (error) {
      console.error("❌ Lỗi xóa danh mục:", error.response?.data || error.message);
      alert("❌ Lỗi khi xóa danh mục: " + (error.response?.data?.message || error.message));
    }
  };

  // helper: get tên danh mục cha
  const getParentName = (parentId) => {
    const parent = parents.find(p => p.id === parentId);
    return parent ? parent.name : "";
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý danh mục</h2>

      <CategoryForm
        category={editingCategory}
        onSuccess={() => {
          setEditingCategory(null);
          fetchCategories();
        }}
      />

      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <table border="1" cellPadding="8" style={{ marginTop: 20, width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên danh mục</th>
              <th>Danh mục cha</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {categories.length > 0 ? (
              categories.map(c => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.name}</td>
                  <td>{getParentName(c.parentId)}</td>
                  <td>
                    <button onClick={() => setEditingCategory(c)}>Sửa</button>{" "}
                    <button onClick={() => handleDelete(c.id)}>Xóa</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", fontStyle: "italic" }}>
                  Không có danh mục con nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CategoryPage;
