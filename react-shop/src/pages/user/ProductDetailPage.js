import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UserHeader from "../../layouts/user/UserHeader";
import UserFooter from "../../layouts/user/UserFooter";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaArrowLeft, FaShoppingCart, FaEye } from "react-icons/fa";
import { getProductById, getRelatedProducts } from "../../api/productApi";
import axiosClient from "../../api/axiosClient";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [successMessage, setSuccessMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [actionType, setActionType] = useState("cart"); // cart hoặc buy

  const userId = 1; // TODO: thay bằng user auth context sau này

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res.data);

        if (res.data.categoryId) {
          const relatedRes = await getRelatedProducts(res.data.categoryId);
          setRelated(relatedRes.data.filter((p) => p.id !== parseInt(id)));
        }
      } catch (err) {
        console.error("Không thể tải sản phẩm hoặc sản phẩm liên quan!", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const openModal = (type) => {
    setActionType(type);
    setShowModal(true);
  };

  const handleConfirm = async () => {
    if (product.colors?.length > 0 && !selectedColor) {
      alert("Vui lòng chọn màu!");
      return;
    }
    if (product.materials?.length > 0 && !selectedMaterial) {
      alert("Vui lòng chọn chất liệu!");
      return;
    }

    const itemData = {
      productId: product.id,
      productName: product.name,
      image: product.image,
      price: product.salePrice || product.price,
      quantity,
      colorId: selectedColor?.id || null,
      colorName: selectedColor?.colorName || "",
      materialId: selectedMaterial?.id || null,
      materialName: selectedMaterial?.materialName || "",
    };

    if (actionType === "cart") {
      try {
        await axiosClient.post("/cart_items/add", {
          userId,
          ...itemData,
        });
        setSuccessMessage(`✅ Đã thêm ${quantity} "${product.name}" vào giỏ hàng!`);
        setTimeout(() => setSuccessMessage(""), 3000);
      } catch (err) {
        console.error(err);
        alert("❌ Thêm vào giỏ thất bại!");
      }
    } else {
      navigate("/orders", { state: { cart: [itemData] } });
    }

    setShowModal(false);
  };

  const price = Number(product?.price) || 0;
  const sale = Number(product?.salePrice || product?.sale_price) || 0;
  const hasDiscount = sale && sale < price;
  const finalPrice = hasDiscount ? sale : price;

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-dark me-2" role="status"></div>
        <span>Đang tải sản phẩm...</span>
      </div>
    );

  if (!product)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        Không tìm thấy sản phẩm.
      </div>
    );

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <UserHeader />

      {successMessage && (
        <div
          className="alert alert-success position-fixed top-0 end-0 mt-5 me-5 shadow"
          style={{ zIndex: 9999 }}
        >
          {successMessage}
        </div>
      )}

      <div className="container my-5 bg-white shadow rounded-4 p-4">
        <div className="mb-3 d-flex gap-2">
          <button
            className="btn btn-outline-secondary d-flex align-items-center"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft className="me-2" /> Quay lại
          </button>
          <button
            className="btn btn-outline-primary d-flex align-items-center"
            onClick={() => navigate("/")}
          >
            🏠 Trang chủ
          </button>
        </div>

        <div className="row g-5 align-items-center">
          <div className="col-lg-6 text-center">
            <div className="bg-light rounded-3 p-4 shadow-sm">
              <img
                src={product.image || "https://via.placeholder.com/450x450?text=No+Image"}
                alt={product.name}
                className="img-fluid rounded-3"
                style={{ maxHeight: "450px", objectFit: "contain" }}
              />
            </div>
          </div>

          <div className="col-lg-6">
            <h1 className="fw-bold mb-3">{product.name}</h1>

            <div className="mb-4">
              <h3 className="text-danger fw-bold">{finalPrice.toLocaleString("vi-VN")}₫</h3>
              {hasDiscount && (
                <div>
                  <span className="text-muted text-decoration-line-through me-2">
                    {price.toLocaleString("vi-VN")}₫
                  </span>
                  <span className="badge bg-danger">
                    -{Math.round(((price - sale) / price) * 100)}%
                  </span>
                </div>
              )}
            </div>

            {product.description && (
              <div className="border-top pt-4">
                <h4 className="fw-bold mb-3">Mô tả sản phẩm</h4>
                <p className="text-secondary">{product.description}</p>
              </div>
            )}

            <ul className="list-unstyled text-secondary mb-4">
              <li><strong>Thương hiệu:</strong> {product.brandName || "Không rõ"}</li>
              <li><strong>Mã sản phẩm:</strong> {product.id}</li>
              <li><strong>Danh mục:</strong> {product.categoryName || "Không rõ"}</li>
              <li><strong>Tồn kho:</strong> {product.quantity || 0}</li>
            </ul>

            {product.colors?.length > 0 && (
              <div className="mb-3">
                <h6 className="fw-semibold text-secondary mb-2">Màu sắc:</h6>
                <div className="d-flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <span
                      key={c.id}
                      className={`badge px-3 py-2 border rounded-pill ${selectedColor?.id === c.id ? "bg-dark text-white" : "bg-light text-dark"}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => setSelectedColor(c)}
                    >
                      {c.colorName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.materials?.length > 0 && (
              <div className="mb-4">
                <h6 className="fw-semibold text-secondary mb-2">Chất liệu:</h6>
                <div className="d-flex flex-wrap gap-2">
                  {product.materials.map((m) => (
                    <span
                      key={m.id}
                      className={`badge px-3 py-2 border rounded-pill ${selectedMaterial?.id === m.id ? "bg-dark text-white" : "bg-light text-dark"}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => setSelectedMaterial(m)}
                    >
                      {m.materialName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="d-flex align-items-center mb-4">
              <span className="me-3 fw-semibold">Số lượng:</span>
              <div className="input-group" style={{ width: "150px" }}>
                <button className="btn btn-outline-secondary" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <input type="text" className="form-control text-center" value={quantity} readOnly />
                <button className="btn btn-outline-secondary" onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            <div className="d-flex gap-3 mb-4">
              <button className="btn btn-dark flex-grow-1 py-3 fw-semibold" onClick={() => openModal("cart")}>
                <FaShoppingCart className="me-2" /> Thêm vào giỏ
              </button>
              <button className="btn btn-success flex-grow-1 py-3 fw-semibold" onClick={() => openModal("buy")}>
                ⚡ Mua ngay
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sản phẩm liên quan */}
      {related.length > 0 && (
        <div className="container my-5">
          <h3 className="fw-bold mb-4">Sản phẩm liên quan</h3>
          <div className="row g-4">
            {related.map((item) => (
              <div
                key={item.id}
                className="col-6 col-md-4 col-lg-3"
                onClick={() => navigate(`/product/${item.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div className="card shadow-sm border-0 h-100">
                  <img
                    src={item.image || "https://via.placeholder.com/200x200?text=No+Image"}
                    className="card-img-top"
                    alt={item.name}
                    style={{ height: "200px", objectFit: "contain" }}
                  />
                  <div className="card-body text-center">
                    <h6 className="fw-semibold mb-2">{item.name}</h6>
                    <p className="text-danger fw-bold mb-1">
                      {(item.salePrice || item.price).toLocaleString("vi-VN")}₫
                    </p>
                    <button className="btn btn-outline-dark btn-sm">
                      <FaEye className="me-1" /> Xem chi tiết
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-end align-items-end"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="bg-white w-100 rounded-top p-4" style={{ maxHeight: "80%", overflowY: "auto" }}>
            <h5 className="fw-bold mb-3">{product.name}</h5>

            {product.colors?.length > 0 && (
              <div className="mb-3">
                <h6 className="fw-semibold mb-2">Màu sắc:</h6>
                <div className="d-flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <span
                      key={c.id}
                      className={`badge px-3 py-2 border rounded-pill ${selectedColor?.id === c.id ? "bg-dark text-white" : "bg-light text-dark"}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => setSelectedColor(c)}
                    >
                      {c.colorName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.materials?.length > 0 && (
              <div className="mb-3">
                <h6 className="fw-semibold mb-2">Chất liệu:</h6>
                <div className="d-flex flex-wrap gap-2">
                  {product.materials.map((m) => (
                    <span
                      key={m.id}
                      className={`badge px-3 py-2 border rounded-pill ${selectedMaterial?.id === m.id ? "bg-dark text-white" : "bg-light text-dark"}`}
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
                {actionType === "cart" ? "Thêm vào giỏ" : "Mua ngay"}
              </button>
            </div>
          </div>
        </div>
      )}

      <UserFooter />
    </div>
  );
};

export default ProductDetailPage;
