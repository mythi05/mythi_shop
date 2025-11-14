package com.example.mythi.entity;

public enum OrderStatus{
    PENDING,       // Đơn hàng mới tạo, đang chờ xử lý
    CONFIRMED,     // Đã xác nhận
    PICKING,
    SHIPPING,      // Đang giao hàng
    DELIVERED,     // Đã giao thành công
    CANCELLED      // Đã hủy
}
