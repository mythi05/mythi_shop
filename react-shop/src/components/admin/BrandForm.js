import React, { useState, useEffect } from "react";

const BrandForm = ({ onSubmit, editingBrand, onCancel }) => {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (editingBrand) {
      setFormData(editingBrand);
    } else {
      setFormData({ name: "", slug: "", description: "", image: "" });
    }
  }, [editingBrand]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="brand-form" onSubmit={handleSubmit}>
      <h3>{editingBrand ? "✏️ Chỉnh sửa thương hiệu" : "➕ Thêm thương hiệu mới"}</h3>

      <input
        type="text"
        name="name"
        placeholder="Tên thương hiệu"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="slug"
        placeholder="Slug"
        value={formData.slug}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Mô tả"
        value={formData.description}
        onChange={handleChange}
      />
      <input
        type="text"
        name="image"
        placeholder="Link ảnh (URL)"
        value={formData.image}
        onChange={handleChange}
      />

      <button type="submit">{editingBrand ? "Cập nhật" : "Thêm mới"}</button>
      {editingBrand && (
        <button type="button" onClick={onCancel} style={{ marginLeft: "8px" }}>
          Hủy
        </button>
      )}
    </form>
  );
};

export default BrandForm;
