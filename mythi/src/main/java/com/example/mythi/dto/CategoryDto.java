package com.example.mythi.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryDto {

    private Integer id;
    private String name;
    private Integer parentId; // để nhận parent khi tạo/update
}
