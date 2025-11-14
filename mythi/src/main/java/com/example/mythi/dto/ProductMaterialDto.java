package com.example.mythi.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductMaterialDto {
    private Integer id;
    private Integer materialId;
    private String materialName;

    // Constructor nhận chuỗi chất liệu
    public ProductMaterialDto(String materialName) {
        this.materialName = materialName;
    }
}
