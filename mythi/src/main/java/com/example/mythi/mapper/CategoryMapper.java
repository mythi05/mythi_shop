package com.example.mythi.mapper;

import com.example.mythi.dto.CategoryDto;
import com.example.mythi.entity.Category;

public class CategoryMapper {

    public static CategoryDto toDto(Category category) {
        CategoryDto dto = new CategoryDto();
        dto.setId(category.getId());
        dto.setName(category.getName());
        dto.setParentId(category.getParent() != null ? category.getParent().getId() : null);
        return dto;
    }

    public static Category toEntity(CategoryDto dto, Category parent) {
        Category category = new Category();
        category.setId(dto.getId());
        category.setName(dto.getName());
        category.setParent(parent);
        return category;
    }
}
