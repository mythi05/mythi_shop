package com.example.mythi.service.impl;

import com.example.mythi.dto.CategoryDto;
import com.example.mythi.entity.Category;
import com.example.mythi.exception.ResourceNotFoundException;
import com.example.mythi.mapper.CategoryMapper;
import com.example.mythi.repository.CategoryRepository;
import com.example.mythi.service.CategoryService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public CategoryDto addCategory(CategoryDto categoryDto) {
        // Lấy parent nếu có
        Category parent = null;
        if (categoryDto.getParentId() != null) {
            parent = categoryRepository.findById(categoryDto.getParentId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Parent category not found with id: " + categoryDto.getParentId()));
        }

        Category saved = categoryRepository.save(CategoryMapper.toEntity(categoryDto, parent));
        return CategoryMapper.toDto(saved);
    }

    @Override
    public List<CategoryDto> getAllCategories() {
        return categoryRepository.findAll()
                .stream()
                .map(CategoryMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public CategoryDto getCategoryById(Integer id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));
        return CategoryMapper.toDto(category);
    }

    @Override
    public CategoryDto updateCategory(Integer id, CategoryDto categoryDto) {
        Category existing = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + id));

        existing.setName(categoryDto.getName());

        // Cập nhật parent nếu có
        if (categoryDto.getParentId() != null) {
            Category parent = categoryRepository.findById(categoryDto.getParentId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Parent category not found with id: " + categoryDto.getParentId()));
            existing.setParent(parent);
        } else {
            existing.setParent(null); // nếu không chọn parent
        }

        return CategoryMapper.toDto(categoryRepository.save(existing));
    }

    @Override
    public void deleteCategory(Integer id) {
        if (!categoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Category not found with id: " + id);
        }
        categoryRepository.deleteById(id);
    }

    @Override
    public List<CategoryDto> searchByName(String keyword) {
        return categoryRepository.findByNameContainingIgnoreCase(keyword)
                .stream()
                .map(CategoryMapper::toDto)
                .collect(Collectors.toList());
    }

    // --- Optional: lấy danh mục gốc ---
    public List<CategoryDto> getRootCategories() {
        return categoryRepository.findByParentIsNull()
                .stream()
                .map(CategoryMapper::toDto)
                .collect(Collectors.toList());
    }

    // --- Optional: lấy danh mục con theo parent ---
    public List<CategoryDto> getChildrenCategories(Integer parentId) {
        return categoryRepository.findByParentId(parentId)
                .stream()
                .map(CategoryMapper::toDto)
                .collect(Collectors.toList());
    }
}
