package com.example.mythi.dto;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class OrderDto {
    private Long id;
    private LocalDateTime orderDate;
    private Double totalAmount;
    private String status;
    private Long userId;

    private String recipientName; // tên người đặt (nhập khi đặt hàng)
    private String userName;      // tên tài khoản user
    private String address;
    private String phone;

    private List<OrderItemDto> orderItems;
}
