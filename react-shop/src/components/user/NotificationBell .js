import React, { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";

const NotificationBell = ({ userId }) => {
  const [notifications, setNotifications] = useState([]);

  // Lấy thông báo chưa đọc theo userId
  const fetchNotifications = async () => {
    if (!userId) return;
    try {
      const res = await axiosClient.get(`/notifications/unread/${userId}`);
      setNotifications(res.data || []);
    } catch (err) {
      console.error("❌ Lỗi lấy thông báo", err);
    }
  };

  // Khi userId thay đổi hoặc mount component
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000); // polling mỗi 10s
    return () => clearInterval(interval);
  }, [userId]); // chú ý: thêm userId vào dependency

  const markAsRead = async (id) => {
    try {
      await axiosClient.post(`/notifications/mark-read/${id}`);
      // Cập nhật cục bộ sau khi đánh dấu đã đọc
      setNotifications(prev => prev.filter(n => n.id !== id));
    } catch (err) {
      console.error("❌ Lỗi đánh dấu đã đọc", err);
    }
  };

  return (
    <div className="notification-bell position-relative">
      <button
        className="btn btn-light position-relative"
        onClick={() => console.log("Bạn có thể mở modal/route hiển thị tất cả thông báo")}
      >
        🔔
        {notifications.length > 0 && (
          <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
            {notifications.length}
          </span>
        )}
      </button>

      {notifications.length > 0 && (
        <div className="notification-list border rounded p-2 shadow position-absolute bg-white mt-2">
          {notifications.map(n => (
            <div
              key={n.id}
              className="notification-item d-flex justify-content-between align-items-center mb-1"
            >
              <span>{n.message}</span>
              <button
                className="btn btn-sm btn-link text-primary"
                onClick={() => markAsRead(n.id)}
              >
                Đã đọc
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
