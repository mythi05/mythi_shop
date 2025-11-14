import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getNewProducts,
  getDiscountProducts,
  getPopularProducts,
  searchByCategory,
} from "../../api/productApi";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import BannerCarousel from "./BannerCarousel";
import { FaShoppingCart } from "react-icons/fa";
import axiosClient from "../../api/axiosClient";

const ShopPage = () => {
  const { categoryId } = useParams();

  const [newProducts, setNewProducts] = useState([]);
  const [discountProducts, setDiscountProducts] = useState([]);
  const [mostViewedProducts, setMostViewedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const [showAllNew, setShowAllNew] = useState(false);
  const [showAllDiscount, setShowAllDiscount] = useState(false);
  const [showAllPopular, setShowAllPopular] = useState(false);

  // Modal chọn màu/chất liệu
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const userId = 1; // TODO: lấy user thực tế

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setErrorMsg("");
      try {
        if (categoryId) {
          const res = await searchByCategory(categoryId);
          const data = res.data._embedded?.productDtoList || res.data || [];
          const arrData = Array.isArray(data) ? data : [];
          setNewProducts(arrData);
          setDiscountProducts(arrData.filter(p => (p.salePrice ?? p.sale_price) < p.price));
          setMostViewedProducts(arrData.slice().sort((a, b) => (b.views ?? b.view ?? 0) - (a.views ?? a.view ?? 0)));
        } else {
          const [newRes, discountRes, popularRes] = await Promise.all([
            getNewProducts(),
            getDiscountProducts(),
            getPopularProducts(),
          ]);
          const n = Array.isArray(newRes.data) ? newRes.data : newRes.data._embedded?.productDtoList || [];
          const d = Array.isArray(discountRes.data) ? discountRes.data : discountRes.data._embedded?.productDtoList || [];
          const p = Array.isArray(popularRes.data) ? popularRes.data : popularRes.data._embedded?.productDtoList || [];
          setNewProducts(n);
          setDiscountProducts(d);
          setMostViewedProducts(p.slice().sort((a, b) => (b.views ?? b.view ?? 0) - (a.views ?? a.view ?? 0)));
        }
      } catch (err) {
        console.error("❌ Lỗi tải sản phẩm:", err);
        setErrorMsg("Không tải được dữ liệu sản phẩm.");
        setNewProducts([]);
        setDiscountProducts([]);
        setMostViewedProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryId]);

  const formatPrice = price => {
    if (price == null) return "";
    const num = Number(price);
    if (Number.isNaN(num)) return price;
    return num.toLocaleString("vi-VN") + " đ";
  };

  // Mở modal
  const openModal = (product) => {
    setSelectedProduct(product);
    setSelectedColor(product.colors?.[0] || null);
    setSelectedMaterial(product.materials?.[0] || null);
    setQuantity(1);
    setModalOpen(true);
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
      alert(`✅ Đã thêm ${quantity} "${selectedProduct.name ?? selectedProduct.product_name}" vào giỏ hàng!`);
      setModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("❌ Thêm vào giỏ thất bại!");
    }
  };

  const renderProductCard = (p) => (
    <div key={p.id ?? p.name ?? Math.random()} className="col-lg-3 col-md-4 col-sm-6">
      <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden hover-shadow">
        <img
          src={p.image || "https://via.placeholder.com/220x220?text=No+Image"}
          alt={p.name ?? p.product_name}
          className="card-img-top"
          style={{ height: "220px", objectFit: "contain", background: "#fdf7f0" }}
        />
        <div className="card-body d-flex flex-column">
          <p className="text-muted mb-1 small fst-italic">{p.categoryName ?? p.category?.categoryName ?? "Danh mục"}</p>
          <h6 className="card-title text-truncate">{p.name ?? p.product_name}</h6>
          <p className="text-danger fw-bold mb-2">
            {formatPrice(p.salePrice ?? p.sale_price ?? p.price)}
            {(p.salePrice ?? p.sale_price) &&
              p.price &&
              Number(p.salePrice ?? p.sale_price) < Number(p.price) && (
                <del className="text-muted ms-2 small">{formatPrice(p.price)}</del>
              )}
          </p>
          <div className="mt-auto d-flex gap-2">
            <Link
              to={`/product/${p.slug ?? p.id}`}
              className="btn btn-outline-secondary btn-sm flex-fill"
            >
              Xem chi tiết
            </Link>
            <button
              className="btn btn-warning flex-grow-1 py-2 fw-semibold"
              onClick={() => openModal(p)}
            >
              <FaShoppingCart className="me-2" /> Thêm vào giỏ
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <BannerCarousel />

      <div className="container py-4">
        {errorMsg && <div className="alert alert-warning text-center">{errorMsg}</div>}

        <Section
          title="🆕 Sản phẩm mới"
          products={newProducts}
          showAll={showAllNew}
          setShowAll={setShowAllNew}
          renderProductCard={renderProductCard}
        />
        <Section
          title="🔥 Sản phẩm khuyến mãi"
          titleClass="text-danger"
          products={discountProducts}
          showAll={showAllDiscount}
          setShowAll={setShowAllDiscount}
          renderProductCard={renderProductCard}
        />
        <Section
          title="⭐ Sản phẩm được xem nhiều"
          titleClass="text-success"
          products={mostViewedProducts}
          showAll={showAllPopular}
          setShowAll={setShowAllPopular}
          renderProductCard={renderProductCard}
        />
      </div>

      {/* Modal chọn màu/chất liệu */}
      {modalOpen && selectedProduct && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-end align-items-end"
          style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
          onClick={(e) => e.target === e.currentTarget && setModalOpen(false)}
        >
          <div className="bg-white w-100 rounded-top p-4" style={{ maxHeight: "80%", overflowY: "auto" }}>
            <h5 className="fw-bold mb-3">{selectedProduct.name ?? selectedProduct.product_name}</h5>

            {selectedProduct.colors?.length > 0 && (
              <div className="mb-3">
                <h6 className="fw-semibold mb-2">Màu sắc:</h6>
                <div className="d-flex flex-wrap gap-2">
                  {selectedProduct.colors.map((c) => (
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

            {selectedProduct.materials?.length > 0 && (
              <div className="mb-3">
                <h6 className="fw-semibold mb-2">Chất liệu:</h6>
                <div className="d-flex flex-wrap gap-2">
                  {selectedProduct.materials.map((m) => (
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
              <button className="btn btn-light flex-grow-1" onClick={() => setModalOpen(false)}>Hủy</button>
              <button className="btn btn-danger flex-grow-1 fw-semibold" onClick={handleConfirm}>Thêm vào giỏ</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Section = ({ title, titleClass = "", products, showAll, setShowAll, renderProductCard }) => (
  <>
    <h3 className={`mb-4 border-bottom pb-2 ${titleClass}`}>{title}</h3>
    <div className="row g-4 mb-4">
      {(showAll ? products : products.slice(0, 4)).map(renderProductCard)}
      {products.length > 4 && (
        <div className="col-12 text-center mt-2">
          <button
            className={`btn btn-outline-${titleClass.includes("danger") ? "danger" : titleClass.includes("success") ? "success" : "secondary"}`}
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Ẩn bớt" : "Xem thêm"}
          </button>
        </div>
      )}
    </div>
  </>
);

export default ShopPage;
