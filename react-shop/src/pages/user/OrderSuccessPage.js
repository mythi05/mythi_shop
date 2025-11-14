import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import UserHeader from "../../layouts/user/UserHeader";
import UserFooter from "../../layouts/user/UserFooter";

const OrderSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  return (
    <div className="d-flex flex-column min-vh-100">
      <UserHeader />
      <div className="container my-5 text-center">
        <h2 className="mb-4 text-success">🎉 Đặt hàng thành công!</h2>
        {order ? (
          <>
            <p>Mã đơn hàng: <b>{order.id}</b></p>
            <p>Tổng tiền: <b>{order.totalAmount.toLocaleString("vi-VN")}₫</b></p>
            <p>Trạng thái: <b>{order.status}</b></p>
          </>
        ) : (
          <p>Thông tin đơn hàng không có sẵn.</p>
        )}
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/shop")}
        >
          Tiếp tục mua sắm
        </button>
      </div>
      <UserFooter />
    </div>
  );
};

export default OrderSuccessPage;
