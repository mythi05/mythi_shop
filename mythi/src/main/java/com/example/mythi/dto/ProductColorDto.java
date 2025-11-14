package com.example.mythi.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductColorDto {
    private Integer id;
    private Integer colorId;
    private String colorName;

    // Constructor nhận chuỗi màu
    public ProductColorDto(String colorName) {
        this.colorName = colorName;
    }
}
