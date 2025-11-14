package com.example.mythi.mapper;

import com.example.mythi.dto.CartItemDto;
import com.example.mythi.entity.CartItem;

public class CartItemMapper {

    public static CartItemDto toDto(CartItem item) {
        CartItemDto dto = new CartItemDto();
        dto.setId(item.getId());
        dto.setQuantity(item.getQuantity());

        if (item.getCart() != null) {
            dto.setUserId(item.getCart().getUserId());
        }

        if (item.getProduct() != null) {
            dto.setProductId(item.getProduct().getId());
            dto.setProductName(item.getProduct().getName());
            dto.setPrice(item.getProduct().getPrice());
            dto.setImage(item.getProduct().getImage());
        }
        dto.setColorId(item.getColorId());
        dto.setColorName(item.getColorName());
        dto.setMaterialId(item.getMaterialId());
        dto.setMaterialName(item.getMaterialName());
        return dto;
    }
}
