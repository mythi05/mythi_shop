package com.example.mythi.service;

import com.example.mythi.dto.CartItemDto;

import java.util.List;

public interface CartItemService {

    // Lấy giỏ hàng theo user
    List<CartItemDto> getCartByUser(Long userId);

    // Thêm sản phẩm vào giỏ hàng
    CartItemDto addToCart(CartItemDto dto);

    // Xóa sản phẩm khỏi giỏ
    void removeCartItem(Long cartItemId);
}
