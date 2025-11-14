package com.example.mythi.entity;

public enum UserStatus {
    PENDING,      // Chờ xác nhận
    PICKING,      // Đang lấy hàng
    DELIVERING,   // Đang giao hàng
    COMPLETED,    // Hoàn thành
    CANCELLED     // Đã hủy
}
