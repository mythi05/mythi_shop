package com.example.mythi.mapper;

import com.example.mythi.dto.ProductColorDto;
import com.example.mythi.dto.ProductMaterialDto;
import com.example.mythi.dto.OrderDto;
import com.example.mythi.dto.OrderItemDto;
import com.example.mythi.entity.Order;
import com.example.mythi.entity.OrderItem;

import java.util.stream.Collectors;

public class OrderMapper {

    public static OrderDto toDto(Order order) {
        OrderDto dto = new OrderDto();
        dto.setId(order.getId());
        dto.setOrderDate(order.getOrderDate());
        dto.setTotalAmount(order.getTotalAmount());
        dto.setStatus(order.getStatus() != null ? order.getStatus().name() : null);
        dto.setRecipientName(order.getUserName()); // tên người đặt
        dto.setAddress(order.getAddress());
        dto.setPhone(order.getPhone());

        if (order.getUser() != null) {
            dto.setUserId(order.getUser().getId());
            dto.setUserName(order.getUser().getName()); // tên tài khoản user
        }

        if (order.getOrderItems() != null) {
            dto.setOrderItems(order.getOrderItems()
                    .stream()
                    .map(OrderMapper::toItemDto)
                    .collect(Collectors.toList()));
        }

        return dto;
    }

    public static OrderItemDto toItemDto(OrderItem item) {
        OrderItemDto dto = new OrderItemDto();
        dto.setId(item.getId());
        dto.setQuantity(item.getQuantity());
        dto.setPrice(item.getPrice());

        // ✅ Hiển thị màu & chất liệu user chọn
        dto.setSelectedColor(item.getSelectedColor());
        dto.setSelectedMaterial(item.getSelectedMaterial());
        dto.setColorId(item.getColorId());
        dto.setMaterialId(item.getMaterialId());

        if (item.getProduct() != null) {
            dto.setProductId(item.getProduct().getId().longValue());
            dto.setProductName(item.getProduct().getName());
            dto.setImage(item.getProduct().getImage());

            // Map tất cả màu sắc sản phẩm
            if (item.getProduct().getColors() != null) {
                dto.setColors(item.getProduct().getColors()
                        .stream()
                        .map(color -> {
                            ProductColorDto c = new ProductColorDto();
                            c.setId(color.getId());
                            c.setColorName(color.getColor());
                            return c;
                        }).collect(Collectors.toList()));
            }

            // Map tất cả chất liệu sản phẩm
            if (item.getProduct().getMaterials() != null) {
                dto.setMaterials(item.getProduct().getMaterials()
                        .stream()
                        .map(material -> {
                            ProductMaterialDto m = new ProductMaterialDto();
                            m.setId(material.getId());
                            m.setMaterialName(material.getMaterial());
                            return m;
                        }).collect(Collectors.toList()));
            }
        }

        return dto;
    }
}
