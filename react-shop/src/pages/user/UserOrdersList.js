import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import UserHeader from "../../layouts/user/UserHeader";
import UserFooter from "../../layouts/user/UserFooter";

const UserOrdersList = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [cancelingOrderId, setCancelingOrderId] = useState(null);

  const userId = 1; // TODO: thay bằng auth context nếu có
  const navigate = useNavigate();

  const statusLabels = {
    PENDING: "Đang xử lý",
    CONFIRMED: "Đã xác nhận",
    PICKING: "Đang lấy hàng",
    SHIPPING: "Đang giao",
    DELIVERED: "Hoàn thành",
    CANCELLED: "Hủy",
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "PENDING":
        return "bg-warning text-dark";
      case "CONFIRMED":
        return "bg-primary";
      case "PICKING":
        return "bg-info text-dark";
      case "SHIPPING":
        return "bg-orange text-dark"; // custom CSS màu cam nếu muốn
      case "DELIVERED":
        return "bg-success";
      case "CANCELLED":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  const formatPrice = (price) =>
    price ? Number(price).toLocaleString("vi-VN") + "₫" : "—";
  const getImageUrl = (img) =>
    img || "https://via.placeholder.com/60x60?text=No+Image";

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get(`/orders/user/${userId}`);
      setOrders(res.data || []);
      setFilteredOrders(res.data || []);
    } catch (err) {
      console.error("❌ Lỗi tải đơn hàng", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    if (statusFilter === "ALL") setFilteredOrders(orders);
    else setFilteredOrders(orders.filter((o) => o.status === statusFilter));
  }, [statusFilter, orders]);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Bạn có chắc muốn hủy đơn này?")) return;

    try {
      setCancelingOrderId(orderId);
      await axiosClient.delete(`/orders/${orderId}`);
      fetchOrders();
    } catch (err) {
      console.error("❌ Hủy đơn thất bại", err);
      alert("Hủy đơn thất bại, vui lòng thử lại");
    } finally {
      setCancelingOrderId(null);
    }
  };

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-dark me-2" role="status"></div>
        <span>Đang tải đơn hàng...</span>
      </div>
    );

  if (!orders.length)
    return (
      <div className="d-flex flex-column min-vh-100">
        <UserHeader />
        <div className="container my-5 text-center">
          <h3>Bạn chưa có đơn hàng nào.</h3>
        </div>
        <UserFooter />
      </div>
    );

  return (
    <div className="d-flex flex-column min-vh-100">
      <UserHeader />
      <div className="container my-5">
        <h2 className="mb-4">Lịch sử đơn hàng</h2>

        <div className="mb-3">
          <label className="form-label me-2">Lọc theo trạng thái:</label>
          <select
            className="form-select w-auto d-inline-block"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">Tất cả</option>
            {Object.entries(statusLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {filteredOrders.map((order) => (
          <div key={order.id} className="mb-4 p-3 border rounded shadow-sm">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="mb-0">Đơn hàng #{order.id}</h5>
              <span className={`badge ${getStatusBadge(order.status)}`}>
                {statusLabels[order.status] || order.status}
              </span>
            </div>
            <p className="mb-1">
              Ngày đặt: {new Date(order.orderDate).toLocaleString("vi-VN")}
            </p>
            <p className="mb-2">Tổng tiền: {formatPrice(order.totalAmount)}</p>

            <div className="table-responsive">
              <table className="table table-bordered text-center mb-0">
                <thead className="table-light">
                  <tr>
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
                  {order.orderItems.map((item, idx) => (
                    <tr key={idx}>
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
                      <td>{item.selectedColor || "—"}</td>
                      <td>{item.selectedMaterial || "—"}</td>
                      <td>{formatPrice(item.price)}</td>
                      <td>{item.quantity}</td>
                      <td>{formatPrice(item.price * item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {order.status === "PENDING" && (
              <button
                className="btn btn-sm btn-danger mt-2"
                disabled={cancelingOrderId === order.id}
                onClick={() => handleCancelOrder(order.id)}
              >
                {cancelingOrderId === order.id ? "Đang hủy..." : "Hủy đơn"}
              </button>
            )}
          </div>
        ))}
      </div>
      <UserFooter />
    </div>
  );
};

export default UserOrdersList;
