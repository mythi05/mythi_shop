import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import UserHeader from "../../layouts/user/UserHeader";
import UserFooter from "../../layouts/user/UserFooter";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);

  const userId = 1; // Thay bằng auth context nếu có
  const navigate = useNavigate();

  // Lấy giỏ hàng từ backend
  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get(`/cart_items/get/${userId}`);
      setCart(res.data || []);
      setSelectedItems(res.data?.map(item => item.id) || []);
    } catch (err) {
      console.error("❌ Lỗi tải giỏ hàng", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Xóa sản phẩm khỏi giỏ hàng
  const handleRemove = async (cartItemId) => {
    try {
      await axiosClient.delete(`/cart_items/remove/${cartItemId}`);
      setCart((prev) => prev.filter((item) => item.id !== cartItemId));
      setSelectedItems((prev) => prev.filter(id => id !== cartItemId));
    } catch (err) {
      console.error("❌ Xóa sản phẩm thất bại", err);
    }
  };

  // Toggle chọn sản phẩm
  const handleSelectItem = (cartItemId) => {
    setSelectedItems((prev) =>
      prev.includes(cartItemId)
        ? prev.filter((id) => id !== cartItemId)
        : [...prev, cartItemId]
    );
  };

  // Chuyển sang OrderPage với các sản phẩm đã chọn
  const handlePlaceOrder = () => {
    if (selectedItems.length === 0) {
      alert("Vui lòng chọn ít nhất 1 sản phẩm để đặt hàng");
      return;
    }

    const selectedCart = cart
      .filter(item => selectedItems.includes(item.id))
      .map(item => ({
        ...item,
        colorName: item.colorName || "",
        colorId: item.colorId || null,
        materialName: item.materialName || "",
        materialId: item.materialId || null,
      }));

    navigate("/orders", { state: { cart: selectedCart } });
  };

  const total = cart
    .filter(item => selectedItems.includes(item.id))
    .reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  // ✅ Helper lấy ảnh từ Cloudinary hoặc placeholder
  const getImageUrl = (img) => img || "https://via.placeholder.com/60x60?text=No+Image";

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-dark me-2" role="status"></div>
        <span>Đang tải giỏ hàng...</span>
      </div>
    );

  if (cart.length === 0)
    return (
      <div className="d-flex flex-column min-vh-100">
        <UserHeader />
        <div className="container my-5 text-center">
          <h3>Giỏ hàng của bạn đang trống.</h3>
        </div>
        <UserFooter />
      </div>
    );

  return (
    <div className="d-flex flex-column min-vh-100">
      <UserHeader />

      <div className="container my-5">
        <h2 className="mb-4">Giỏ hàng</h2>
        <div className="table-responsive">
          <table className="table table-bordered align-middle text-center">
            <thead className="table-light">
              <tr>
                <th>Chọn</th>
                <th>Hình ảnh</th>
                <th>Sản phẩm</th>
                <th>Màu sắc</th>
                <th>Chất liệu</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Tổng</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => handleSelectItem(item.id)}
                    />
                  </td>
                  <td>
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.productName}
                      style={{ height: "60px", objectFit: "contain" }}
                    />
                  </td>
                  <td>{item.productName}</td>
                  <td>{item.colorName || "—"}</td>
                  <td>{item.materialName || "—"}</td>
                  <td>{(item.price || 0).toLocaleString("vi-VN")}₫</td>
                  <td>{item.quantity || 1}</td>
                  <td>
                    {((item.price || 0) * (item.quantity || 1)).toLocaleString("vi-VN")}₫
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleRemove(item.id)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-between mt-4 align-items-center">
          <h4>Tổng cộng: {total.toLocaleString("vi-VN")}₫</h4>
          <button className="btn btn-success" onClick={handlePlaceOrder}>
            Đặt hàng
          </button>
        </div>
      </div>

      <UserFooter />
    </div>
  );
};

export default CartPage;
