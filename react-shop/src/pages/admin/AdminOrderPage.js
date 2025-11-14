import React, { useEffect, useState } from "react";
import axios from "axios";
import { Modal, Button } from "react-bootstrap";

const AdminOrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState("ALL");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:8080/api/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data || []);
    } catch (err) {
      console.error("❌ Lỗi lấy orders:", err);
      alert("Lỗi lấy đơn hàng, kiểm tra token hoặc server!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Bạn có chắc muốn hủy đơn này?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:8080/api/orders/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchOrders();
    } catch (err) {
      console.error("❌ Hủy đơn thất bại", err);
      alert("Hủy đơn thất bại!");
    }
  };

  const handleChangeStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:8080/api/orders/${orderId}/status`,
        { status: newStatus }, // Gửi đúng JSON backend yêu cầu
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      fetchOrders();
    } catch (err) {
      console.error("❌ Cập nhật trạng thái thất bại", err);
      alert("Cập nhật trạng thái thất bại!");
    }
  };

  const filteredOrders =
    statusFilter === "ALL"
      ? orders
      : orders.filter((order) => order.status === statusFilter);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-dark me-2" role="status"></div>
        <span>Đang tải đơn hàng...</span>
      </div>
    );

  return (
    <div className="container my-5">
      <h2 className="mb-4">Quản lý đơn hàng</h2>

      {/* Filter trạng thái */}
      <div className="mb-3 d-flex align-items-center">
        <label className="form-label me-2 mb-0">Lọc trạng thái:</label>
        <select
          className="form-select w-auto"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">Tất cả</option>
          <option value="PENDING">Đang xử lý</option>
          <option value="CONFIRMED">Xác nhận</option>
          <option value="PICKING">Đang lấy hàng</option>
          <option value="SHIPPING">Đang giao</option>
          <option value="DELIVERED">Hoàn thành</option>
          <option value="CANCELLED">Hủy</option>
        </select>
      </div>

      <table className="table table-striped table-hover align-middle text-center">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Người đặt</th>
            <th>SĐT</th>
            <th>Địa chỉ</th>
            <th>Ngày đặt</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.recipientName}</td>
              <td>{order.phone}</td>
              <td>{order.address}</td>
              <td>{new Date(order.orderDate).toLocaleString("vi-VN")}</td>
              <td>{order.totalAmount.toLocaleString("vi-VN")}₫</td>
              <td>
                <select
                  className="form-select form-select-sm"
                  value={order.status}
                  onChange={(e) =>
                    handleChangeStatus(order.id, e.target.value)
                  }
                >
                  <option value="PENDING">Đang xử lý</option>
                  <option value="CONFIRMED">Xác nhận</option>
                  <option value="PICKING">Đang lấy hàng</option>
                  <option value="SHIPPING">Đang giao</option>
                  <option value="DELIVERED">Hoàn thành</option>
                  <option value="CANCELLED">Hủy</option>
                </select>
              </td>
              <td>
                <button
                  className="btn btn-sm btn-info me-1"
                  onClick={() => setSelectedOrder(order)}
                >
                  Xem chi tiết
                </button>
                {order.status === "PENDING" && (
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleCancelOrder(order.id)}
                  >
                    Hủy
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal chi tiết đơn hàng */}
      <Modal show={!!selectedOrder} onHide={() => setSelectedOrder(null)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Chi tiết đơn hàng #{selectedOrder?.id}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <>
              <div className="mb-3">
                <p>
                  <b>Người đặt:</b> {selectedOrder.recipientName} <br />
                  <b>SĐT:</b> {selectedOrder.phone} <br />
                  <b>Địa chỉ:</b> {selectedOrder.address} <br />
                  <b>Ngày đặt:</b>{" "}
                  {new Date(selectedOrder.orderDate).toLocaleString("vi-VN")} <br />
                  <b>Tổng tiền:</b>{" "}
                  {selectedOrder.totalAmount.toLocaleString("vi-VN")}₫
                </p>
              </div>

              <table className="table table-bordered text-center">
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
                  {selectedOrder.orderItems.map((item, idx) => (
                    <tr key={idx}>
                      <td>
                        {item.image ? (
                          <img
                            src={
                              item.image.startsWith("http")
                                ? item.image
                                : `http://localhost:8080${item.image}`
                            }
                            alt={item.productName}
                            style={{
                              width: 60,
                              height: 60,
                              objectFit: "contain",
                              borderRadius: 6,
                            }}
                          />
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td>{item.productName}</td>
                      <td>{item.selectedColor || "—"}</td>
                      <td>{item.selectedMaterial || "—"}</td>
                      <td>{item.price.toLocaleString("vi-VN")}₫</td>
                      <td>{item.quantity}</td>
                      <td>{(item.price * item.quantity).toLocaleString("vi-VN")}₫</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedOrder(null)}>
            Đóng
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminOrderPage;
