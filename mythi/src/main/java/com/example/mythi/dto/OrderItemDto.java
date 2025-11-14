package com.example.mythi.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderItemDto {
    private Long id;
    private int quantity;
    private String image;
    private Double price;
    private Long productId;
    private String productName;
    private Long colorId; 
    private Long materialId;

    private String selectedColor;
    private String selectedMaterial;

    private List<ProductColorDto> colors;
    private List<ProductMaterialDto> materials;
}
