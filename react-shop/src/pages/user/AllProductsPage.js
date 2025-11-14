import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import axiosClient from "../../api/axiosClient";
import UserHeader from "../../layouts/user/UserHeader";
import UserFooter from "../../layouts/user/UserFooter";

const AllProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(12);
  const [totalProducts, setTotalProducts] = useState(0);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const userId = 1; // TODO: thay bằng userId thật

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  const fetchProducts = async (page) => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await axiosClient.get("/products", {
        params: { page, size: pageSize },
      });
      const data = Array.isArray(res.data.content)
        ? res.data.content
        : res.data._embedded?.productDtoList || [];

      setProducts((prev) => [...prev, ...data]);
      setTotalProducts(res.data.totalElements || res.data.total || data.length);
    } catch (err) {
      console.error("❌ Lỗi tải sản phẩm:", err);
      setErrorMsg("Không tải được dữ liệu sản phẩm.");
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    if (!price) return "";
    return Number(price).toLocaleString("vi-VN") + " đ";
  };

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setSelectedColor(product.colors?.[0] || null);
    setSelectedMaterial(product.materials?.[0] || null);
    setQuantity(1);
    setShowModal(true);
  };

  const handleConfirm = async () => {
    if (selectedProduct.colors?.length > 0 && !selectedColor) {
      alert("Vui lòng chọn màu!");
      return;
    }
    if (selectedProduct.materials?.length > 0 && !selectedMaterial) {
      alert("Vui lòng chọn chất liệu!");
      return;
    }

    try {
      await axiosClient.post("/cart_items/add", {
        userId,
        productId: selectedProduct.id,
        quantity,
        colorId: selectedColor?.id || null,
        colorName: selectedColor?.colorName || "",
        materialId: selectedMaterial?.id || null,
        materialName: selectedMaterial?.materialName || "",
      });
      alert(`✅ Đã thêm ${quantity} "${selectedProduct.name}" vào giỏ hàng!`);
      setShowModal(false);
    } catch (err) {
      console.error(err);
      alert("❌ Thêm vào giỏ thất bại!");
    }
  };

  const hasMore = products.length < totalProducts;

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <UserHeader />

      <Container className="my-5">
        <h3 className="text-center mb-4">Tất cả sản phẩm</h3>

        {loading && products.length === 0 && (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
          </div>
        )}

        {errorMsg && (
          <div className="text-center py-5">
            <div className="alert alert-danger">{errorMsg}</div>
          </div>
        )}

        <Row className="g-4">
          {products.map((p) => {
            const price = Number(p.price || 0);
            const sale = Number(p.salePrice ?? p.sale_price ?? price);
            const hasDiscount = sale && sale < price;

            return (
              <Col key={p.id} lg={3} md={4} sm={6}>
                <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">
                  <img
                    src={p.image || "https://via.placeholder.com/220x220?text=No+Image"}
                    alt={p.name}
                    className="card-img-top"
                    style={{ height: "220px", objectFit: "contain", background: "#fdf7f0" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <p className="text-muted mb-1 small fst-italic">
                      {p.categoryName ?? p.category?.categoryName ?? "Danh mục"}
                    </p>
                    <h6 className="card-title text-truncate">{p.name}</h6>

                    <p className="text-danger fw-bold mb-2">
                      {formatPrice(sale)}
                      {hasDiscount && (
                        <del className="text-muted ms-2 small">{formatPrice(price)}</del>
                      )}
                    </p>

                    <div className="mt-auto d-flex gap-2">
                      <Link
                        to={`/product/${p.slug ?? p.id}`}
                        className="btn btn-outline-secondary btn-sm flex-fill"
                      >
                        Xem chi tiết
                      </Link>
                      <Button
                        className="btn btn-warning flex-grow-1 py-2 fw-semibold"
                        onClick={() => handleOpenModal(p)}
                      >
                        <FaShoppingCart className="me-2" /> Thêm vào giỏ
                      </Button>
                    </div>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>

        {hasMore && (
          <div className="text-center mt-4">
            <Button onClick={() => setPage(page + 1)} disabled={loading}>
              {loading ? "Đang tải..." : "Xem thêm"}
            </Button>
          </div>
        )}
      </Container>

      {/* Modal chọn màu + chất liệu */}
      {showModal && selectedProduct && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-end align-items-end"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="bg-white w-100 rounded-top p-4" style={{ maxHeight: "80%", overflowY: "auto" }}>
            <h5 className="fw-bold mb-3">{selectedProduct.name}</h5>

            {selectedProduct.colors?.length > 0 && (
              <div className="mb-3">
                <h6 className="fw-semibold mb-2">Màu sắc:</h6>
                <div className="d-flex flex-wrap gap-2">
                  {selectedProduct.colors.map((c) => (
                    <span
                      key={c.id}
                      className={`badge px-3 py-2 border rounded-pill ${
                        selectedColor?.id === c.id ? "bg-dark text-white" : "bg-light text-dark"
                      }`}
                      style={{ cursor: "pointer" }}
                      onClick={() => setSelectedColor(c)}
                    >
                      {c.colorName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selectedProduct.materials?.length > 0 && (
              <div className="mb-3">
                <h6 className="fw-semibold mb-2">Chất liệu:</h6>
                <div className="d-flex flex-wrap gap-2">
                  {selectedProduct.materials.map((m) => (
                    <span
                      key={m.id}
                      className={`badge px-3 py-2 border rounded-pill ${
                        selectedMaterial?.id === m.id ? "bg-dark text-white" : "bg-light text-dark"
                      }`}
                      style={{ cursor: "pointer" }}
                      onClick={() => setSelectedMaterial(m)}
                    >
                      {m.materialName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="d-flex align-items-center mb-3">
              <span className="me-3 fw-semibold">Số lượng:</span>
              <div className="input-group" style={{ width: "120px" }}>
                <button className="btn btn-outline-secondary" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <input type="text" className="form-control text-center" value={quantity} readOnly />
                <button className="btn btn-outline-secondary" onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-light flex-grow-1" onClick={() => setShowModal(false)}>Hủy</button>
              <button className="btn btn-danger flex-grow-1 fw-semibold" onClick={handleConfirm}>
                Thêm vào giỏ
              </button>
            </div>
          </div>
        </div>
      )}

      <UserFooter />
    </div>
  );
};

export default AllProductsPage;
