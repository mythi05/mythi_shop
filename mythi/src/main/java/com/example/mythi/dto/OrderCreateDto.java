package com.example.mythi.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderCreateDto {
    private Long userId;
    private List<CartItemDto> items; // sản phẩm + số lượng
    private String address;   
        private String userName;       // địa chỉ nhận hàng
    private String phone;            // số điện thoại
}
