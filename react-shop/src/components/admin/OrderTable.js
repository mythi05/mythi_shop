import React from "react";

const OrderTable = ({ orders }) => {
  return (
    <div>
      <h2>Danh sách đơn hàng</h2>
      {orders?.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>User ID</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.userId}</td>
                <td>{order.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Chưa có đơn hàng nào</p>
      )}
    </div>
  );
};

export default OrderTable;
