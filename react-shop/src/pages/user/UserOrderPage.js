import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import UserHeader from "../../layouts/user/UserHeader";
import UserFooter from "../../layouts/user/UserFooter";

const UserOrderPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];

  const [userName, setUserName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const userId = 1; // TODO: thay bằng auth context

  const total = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );

  // ✅ Helper hiển thị giá
  const formatPrice = (price) => (price ? Number(price).toLocaleString("vi-VN") + "₫" : "—");

  // ✅ Helper hiển thị ảnh
  const getImageUrl = (img) => img || "https://via.placeholder.com/60x60?text=No+Image";

  const handlePlaceOrder = async () => {
    if (!userName || !address || !phone) {
      alert("Vui lòng nhập đầy đủ tên, địa chỉ và số điện thoại");
      return;
    }

    const orderData = {
      userId,
      userName,
      address,
      phone,
      items: cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        colorId: item.colorId || null,
        colorName: item.colorName || "",
        materialId: item.materialId || null,
        materialName: item.materialName || "",
      })),
    };

    try {
      setLoading(true);
      const res = await axiosClient.post("/orders/place", orderData);

      for (const item of cart) {
        try {
          await axiosClient.delete(`/cart_items/remove/${item.id}`);
        } catch (err) {
          console.error(`❌ Xóa sản phẩm ${item.productName} thất bại`, err);
        }
      }

      navigate("/order-success", { state: { order: res.data } });
    } catch (err) {
      console.error("❌ Đặt hàng thất bại", err);
      alert("Đặt hàng thất bại, vui lòng thử lại");
    } finally {
      setLoading(false);
    }
  };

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
        <h2 className="mb-4">Xác nhận đơn hàng</h2>

        <div className="mb-4">
          <label className="form-label">Họ và tên người đặt</label>
          <input
            type="text"
            className="form-control"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Nhập họ và tên người đặt"
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Địa chỉ</label>
          <input
            type="text"
            className="form-control"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Nhập địa chỉ giao hàng"
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Số điện thoại</label>
          <input
            type="text"
            className="form-control"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Nhập số điện thoại"
          />
        </div>

        <h4 className="mb-3">Sản phẩm</h4>
        <div className="table-responsive">
          <table className="table table-bordered text-center">
            <thead className="table-light">
              <tr>
                <th>Người đặt</th>
                <th>Hình ảnh</th>
                <th>Sản phẩm</th>
                <th>Màu sắc</th>
                <th>Chất liệu</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Tổng</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>{userName || "—"}</td>
                  <td>
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.productName}
                      style={{
                        width: 60,
                        height: 60,
                        objectFit: "cover",
                        borderRadius: 6,
                      }}
                    />
                  </td>
                  <td>{item.productName}</td>
                  <td>{item.colorName || "—"}</td>
                  <td>{item.materialName || "—"}</td>
                  <td>{formatPrice(item.price)}</td>
                  <td>{item.quantity}</td>
                  <td>{formatPrice(item.price * item.quantity)}</td>
                </tr>
              ))}
              <tr>
                <td colSpan="7" className="text-end">
                  <b>Tổng cộng:</b>
                </td>
                <td>
                  <b>{formatPrice(total)}</b>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="text-end mt-4">
          <button
            className="btn btn-success"
            onClick={handlePlaceOrder}
            disabled={loading}
          >
            {loading ? "Đang xử lý..." : "Đặt hàng"}
          </button>
        </div>
      </div>

      <UserFooter />
    </div>
  );
};

export default UserOrderPage;
