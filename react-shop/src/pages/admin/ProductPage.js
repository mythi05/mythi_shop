import React, { useState, useEffect } from "react";
import axiosClient from "../../api/axiosClient";
import ProductForm from "../../components/admin/ProductForm";
import ProductSearchBar from "../../components/admin/ProductSearchBar";

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get("/products/list");
      setProducts(res.data || []);
      setAllProducts(res.data || []);
    } catch (err) {
      console.error("❌ Lỗi tải sản phẩm:", err);
      alert("Lỗi tải sản phẩm: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSearch = (filters) => {
    let filtered = [...allProducts];
    if (filters.name)
      filtered = filtered.filter(p => p.name.toLowerCase().includes(filters.name.toLowerCase()));
    if (filters.priceFrom)
      filtered = filtered.filter(p => parseFloat(p.price) >= parseFloat(filters.priceFrom));
    if (filters.priceTo)
      filtered = filtered.filter(p => parseFloat(p.price) <= parseFloat(filters.priceTo));
    if (filters.categoryId)
      filtered = filtered.filter(p => p.categoryId === parseInt(filters.categoryId));
    if (filters.brandId)
      filtered = filtered.filter(p => p.brandId === parseInt(filters.brandId));
    if (filters.quantity)
      filtered = filtered.filter(p => parseInt(p.quantity) >= parseInt(filters.quantity));
    setProducts(filtered);
  };

  const handleReset = () => setProducts(allProducts);

  const formatPrice = (price) => {
    if (price == null) return "";
    const num = Number(price);
    if (Number.isNaN(num)) return price;
    return num.toLocaleString("vi-VN") + " ₫";
  };

  return (
    <div className="product-page p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-700 text-center">🛍️ Quản lý sản phẩm</h2>

      <ProductSearchBar onSearch={handleSearch} onReset={handleReset} />
      <div className="mt-4 mb-4">
        <ProductForm editingProduct={editingProduct} onSuccess={() => { fetchProducts(); setEditingProduct(null); }} />
      </div>

      {message && <div className="bg-green-100 border border-green-400 text-green-700 p-2 rounded mb-3 text-center font-medium">{message}</div>}

      {loading ? (
        <p className="text-center py-4">Đang tải sản phẩm...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm shadow-sm">
            <thead>
              <tr className="bg-blue-600 text-white text-center">
                <th className="p-3 border">Ảnh</th>
                <th className="p-3 border">Tên</th>
                <th className="p-3 border">Mô tả</th>
                <th className="p-3 border">Giá gốc</th>
                <th className="p-3 border">Khuyến mãi</th>
                <th className="p-3 border">Số lượng</th>
                <th className="p-3 border">Danh mục</th>
                <th className="p-3 border">Thương hiệu</th>
                <th className="p-3 border">Màu sắc</th>
                <th className="p-3 border">Chất liệu</th>
                <th className="p-3 border">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? products.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition duration-150 text-center">
                  <td className="p-2 border">
                    {p.image ? (
                      <img
                        src={p.image} // ✅ dùng URL Cloudinary trực tiếp
                        alt={p.name}
                        style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 6 }}
                      />
                    ) : <span className="text-gray-400">—</span>}
                  </td>
                  <td className="py-1 px-2 border text-left">{p.name}</td>
                  <td className="py-1 px-2 border text-left">{p.description || "—"}</td>
                  <td className="py-1 px-2 border">{p.price ? formatPrice(p.price) : "—"}</td>
                  <td className="py-1 px-2 border text-danger fw-bold">
                    {p.salePrice ? (
                      <>
                        {formatPrice(p.salePrice)}
                        {p.price && Number(p.salePrice) < Number(p.price) && (
                          <del className="text-muted ms-2">{formatPrice(p.price)}</del>
                        )}
                      </>
                    ) : "—"}
                  </td>
                  <td className="py-1 px-2 border">{p.quantity}</td>
                  <td className="py-1 px-2 border">{p.categoryName || "—"}</td>
                  <td className="py-1 px-2 border">{p.brandName || "—"}</td>
                  <td className="py-1 px-2 border">{p.colors?.map(c => c.colorName).join(", ") || "—"}</td>
                  <td className="py-1 px-2 border">{p.materials?.map(m => m.materialName).join(", ") || "—"}</td>
                  <td className="py-1 px-2 border space-x-2">
                    <button
                      className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded transition"
                      onClick={() => setEditingProduct(p)}
                    >✏️ Sửa</button>
                    <button
                      className="bg-red-500 hover:bg-red-600 text-black px-3 py-1 rounded transition"
                      onClick={async () => {
                        if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
                          try {
                            await axiosClient.delete(`/products/${p.id}`);
                            setMessage("✅ Xóa sản phẩm thành công!");
                            fetchProducts();
                            setTimeout(() => setMessage(""), 2500);
                          } catch (err) {
                            console.error(err);
                            alert("Không thể xóa sản phẩm!");
                          }
                        }
                      }}
                    >❌ Xóa</button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="11" className="text-center py-4 text-gray-500 italic">Không tìm thấy sản phẩm nào.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ProductPage;
