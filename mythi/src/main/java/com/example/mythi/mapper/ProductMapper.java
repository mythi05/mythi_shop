package com.example.mythi.mapper;

import com.example.mythi.dto.ProductDto;
import com.example.mythi.dto.ProductColorDto;
import com.example.mythi.dto.ProductMaterialDto;
import com.example.mythi.entity.Product;
import com.example.mythi.entity.ProductColor;
import com.example.mythi.entity.ProductMaterial;

import java.util.ArrayList;
import java.util.stream.Collectors;

public class ProductMapper {

    // Chuyển Product entity -> ProductDto
    public static ProductDto toDto(Product p) {
        if (p == null)
            return null;

        ProductDto dto = ProductDto.builder()
                .id(p.getId())
                .name(p.getName())
                .description(p.getDescription())
                .price(p.getPrice())
                .salePrice(p.getSalePrice())
                .quantity(p.getQuantity())
                .image(p.getImage())
                .build();

        if (p.getCategory() != null) {
            dto.setCategoryId(p.getCategory().getId());
            dto.setCategoryName(p.getCategory().getName());
        }

        if (p.getBrand() != null) {
            dto.setBrandId(p.getBrand().getId());
            dto.setBrandName(p.getBrand().getName());
        }

        dto.setColors(p.getColors() != null ? p.getColors().stream()
                .map(c -> new ProductColorDto(c.getId(), null, c.getColor()))
                .collect(Collectors.toList()) : new ArrayList<>());

        dto.setMaterials(p.getMaterials() != null ? p.getMaterials().stream()
                .map(m -> new ProductMaterialDto(m.getId(), null, m.getMaterial()))
                .collect(Collectors.toList()) : new ArrayList<>());

        return dto;
    }

    // Chuyển ProductDto -> Product entity
    public static Product toEntity(ProductDto d) {
        if (d == null)
            return null;

        Product product = Product.builder()
                .id(d.getId())
                .name(d.getName())
                .description(d.getDescription())
                .price(d.getPrice())
                .salePrice(d.getSalePrice())
                .quantity(d.getQuantity())
                .image(d.getImage())
                // Khởi tạo ArrayList để tránh null
                .colors(new ArrayList<>())
                .materials(new ArrayList<>())
                .build();

        // Convert colors DTO -> entity
        if (d.getColors() != null) {
            for (ProductColorDto cDto : d.getColors()) {
                ProductColor color = ProductColor.builder()
                        .color(cDto.getColorName())
                        .product(product) // liên kết với product
                        .build();
                product.getColors().add(color);
            }
        }

        // Convert materials DTO -> entity
        if (d.getMaterials() != null) {
            for (ProductMaterialDto mDto : d.getMaterials()) {
                ProductMaterial material = ProductMaterial.builder()
                        .material(mDto.getMaterialName())
                        .product(product)
                        .build();
                product.getMaterials().add(material);
            }
        }

        return product;
    }
}
