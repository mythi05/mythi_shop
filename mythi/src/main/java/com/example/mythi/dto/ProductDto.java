package com.example.mythi.dto;

import lombok.*;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductDto {
    private Integer id;
    private String name;
    private String description;
    private Double price;
    private Integer quantity;
    private String image;
  private Double salePrice;
    private Integer categoryId;
    private String categoryName;

    private Long brandId;
    private String brandName;

    private List<ProductColorDto> colors;
    private List<ProductMaterialDto> materials;
}
