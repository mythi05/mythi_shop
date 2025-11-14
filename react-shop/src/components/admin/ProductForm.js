import React, { useState, useEffect } from "react";
import { useOptions } from "../../hooks/useOptions";
import axiosClient from "../../api/axiosClient";
import { FiPlusCircle, FiUploadCloud, FiTrash2 } from "react-icons/fi";
import { Modal, Button, Form, InputGroup } from "react-bootstrap";

function ProductForm({ editingProduct, onSuccess }) {
  const { categories = [], brands = [] } = useOptions();
  const [show, setShow] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    salePrice: "",
    quantity: "",
    categoryId: "",
    brandId: "",
    description: "",
    colors: [{ colorName: "" }],
    materials: [{ materialName: "" }],
  });

  const [file, setFile] = useState(null);

  useEffect(() => {
    if (editingProduct) {
      setShow(true);
      setFormData({
        name: editingProduct.name || "",
        price: editingProduct.price || "",
        salePrice: editingProduct.salePrice || "",
        quantity: editingProduct.quantity || "",
        categoryId: editingProduct.categoryId?.toString() || "",
        brandId: editingProduct.brandId?.toString() || "",
        description: editingProduct.description || "",
        colors: editingProduct.colors?.map(c => ({ id: c.id, colorName: c.colorName })) || [{ colorName: "" }],
        materials: editingProduct.materials?.map(m => ({ id: m.id, materialName: m.materialName })) || [{ materialName: "" }],
      });
      setFile(null);
    } else {
      resetForm();
    }
  }, [editingProduct]);

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      salePrice: "",
      quantity: "",
      categoryId: "",
      brandId: "",
      description: "",
      colors: [{ colorName: "" }],
      materials: [{ materialName: "" }],
    });
    setFile(null);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleArrayChange = (field, index, value) => {
    const arr = [...formData[field]];
    arr[index] = { ...arr[index], [field === "colors" ? "colorName" : "materialName"]: value };
    setFormData({ ...formData, [field]: arr });
  };

  const addArrayItem = (field) => {
    const newItem = field === "colors" ? { colorName: "" } : { materialName: "" };
    setFormData({ ...formData, [field]: [...formData[field], newItem] });
  };

  const removeArrayItem = (field, index) => {
    const arr = [...formData[field]];
    if (arr.length === 1) return;
    arr.splice(index, 1);
    setFormData({ ...formData, [field]: arr });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();

      const payload = {
        ...formData,
        colors: formData.colors.map(c => ({ id: c.id, colorName: c.colorName })),
        materials: formData.materials.map(m => ({ id: m.id, materialName: m.materialName })),
      };

      data.append("product", new Blob([JSON.stringify(payload)], { type: "application/json" }));
      if (file) data.append("file", file);

      if (editingProduct) {
        await axiosClient.put(`/products/${editingProduct.id}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Cập nhật sản phẩm thành công!");
      } else {
        await axiosClient.post("/products", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Thêm sản phẩm thành công!");
      }

      if (onSuccess) onSuccess();
      setShow(false);
      resetForm();
    } catch (error) {
      alert("❌ Lỗi khi lưu sản phẩm: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="text-center my-3">
      <Button
        variant="dark"
        onClick={() => { resetForm(); setShow(true); }}
        className="d-flex align-items-center mb-3"
      >
        <FiPlusCircle className="me-2" /> Thêm sản phẩm mới
      </Button>

      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editingProduct ? "✏️ Cập nhật sản phẩm" : "➕ Thêm sản phẩm mới"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {/* Các trường cơ bản: name, description, price, salePrice, quantity */}
            <Form.Group className="mb-3">
              <Form.Label>Tên sản phẩm</Form.Label>
              <Form.Control name="name" value={formData.name} onChange={handleChange} required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Mô tả</Form.Label>
              <Form.Control name="description" as="textarea" rows={3} value={formData.description} onChange={handleChange} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Giá gốc</Form.Label>
              <Form.Control name="price" type="number" value={formData.price} onChange={handleChange} required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Giá khuyến mãi</Form.Label>
              <Form.Control name="salePrice" type="number" value={formData.salePrice} onChange={handleChange} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Số lượng</Form.Label>
              <Form.Control name="quantity" type="number" value={formData.quantity} onChange={handleChange} required />
            </Form.Group>

            {/* Danh mục */}
            <Form.Group className="mb-3">
              <Form.Label>Danh mục</Form.Label>
              <Form.Select name="categoryId" value={formData.categoryId} onChange={handleChange} required>
                <option value="">-- Chọn danh mục con --</option>
                {categories.filter(c => c.parentId).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </Form.Select>
            </Form.Group>

            {/* Thương hiệu */}
            <Form.Group className="mb-3">
              <Form.Label>Thương hiệu</Form.Label>
              <Form.Select name="brandId" value={formData.brandId} onChange={handleChange} required>
                <option value="">-- Chọn thương hiệu --</option>
                {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </Form.Select>
            </Form.Group>

            {/* Colors */}
            <Form.Group className="mb-3">
              <Form.Label>Màu sắc</Form.Label>
              {formData.colors.map((c, i) => (
                <InputGroup className="mb-2" key={i}>
                  <Form.Control
                    placeholder="Nhập màu"
                    value={c.colorName}
                    onChange={(e) => handleArrayChange("colors", i, e.target.value)}
                    required
                  />
                  <Button variant="danger" onClick={() => removeArrayItem("colors", i)}>
                    <FiTrash2 />
                  </Button>
                </InputGroup>
              ))}
              <Button variant="secondary" onClick={() => addArrayItem("colors")}>+ Thêm màu</Button>
            </Form.Group>

            {/* Materials */}
            <Form.Group className="mb-3">
              <Form.Label>Chất liệu</Form.Label>
              {formData.materials.map((m, i) => (
                <InputGroup className="mb-2" key={i}>
                  <Form.Control
                    placeholder="Nhập chất liệu"
                    value={m.materialName}
                    onChange={(e) => handleArrayChange("materials", i, e.target.value)}
                    required
                  />
                  <Button variant="danger" onClick={() => removeArrayItem("materials", i)}>
                    <FiTrash2 />
                  </Button>
                </InputGroup>
              ))}
              <Button variant="secondary" onClick={() => addArrayItem("materials")}>+ Thêm chất liệu</Button>
            </Form.Group>

            {/* Hình ảnh */}
            <Form.Group className="mb-3 text-center">
              <Form.Label>
                <FiUploadCloud className="me-2" />
                {file ? file.name : "Chọn hình ảnh sản phẩm"}
              </Form.Label>
              <Form.Control type="file" accept="image/*" onChange={handleFileChange} />
            </Form.Group>

            <div className="text-end">
              <Button variant="success" type="submit" className="me-2">
                {editingProduct ? "💾 Lưu thay đổi" : "➕ Thêm mới"}
              </Button>
              <Button variant="secondary" onClick={() => { setShow(false); resetForm(); }}>❌ Hủy</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default ProductForm;
