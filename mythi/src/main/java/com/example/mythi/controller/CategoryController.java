package com.example.mythi.controller;

import com.example.mythi.dto.CategoryDto;
import com.example.mythi.exception.ResourceNotFoundException;
import com.example.mythi.service.CategoryService;
import jakarta.annotation.security.PermitAll;
import org.springframework.hateoas.CollectionModel;
import org.springframework.hateoas.EntityModel;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.*;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "http://localhost:3000")
public class CategoryController {

    private final CategoryService categoryService;
    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    // ✅ HATEOAS endpoint
    @GetMapping
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<CollectionModel<EntityModel<CategoryDto>>> getAllCategories() {
        List<EntityModel<CategoryDto>> categories = categoryService.getAllCategories()
                .stream()
                .map(c -> EntityModel.of(c,
                        linkTo(methodOn(CategoryController.class).getCategoryById(c.getId())).withSelfRel(),
                        linkTo(methodOn(CategoryController.class).getChildrenCategories(c.getId())).withRel("children"),
                        linkTo(methodOn(CategoryController.class).getAllCategories()).withRel("all-categories")
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(
                CollectionModel.of(categories,
                        linkTo(methodOn(CategoryController.class).getAllCategories()).withSelfRel(),
                        linkTo(methodOn(CategoryController.class).searchByName("keyword")).withRel("search")
                )
        );
    }

    // ✅ Simple list for React
    @GetMapping("/list")
    @PermitAll
    public ResponseEntity<List<CategoryDto>> getAllCategoriesSimple() {
        return ResponseEntity.ok(categoryService.getAllCategories());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<EntityModel<CategoryDto>> getCategoryById(@PathVariable Integer id) {
        CategoryDto category = categoryService.getCategoryById(id);
        if (category == null) throw new ResourceNotFoundException("Category not found");

        EntityModel<CategoryDto> model = EntityModel.of(category,
                linkTo(methodOn(CategoryController.class).getCategoryById(id)).withSelfRel(),
                linkTo(methodOn(CategoryController.class).getAllCategories()).withRel("all-categories"),
                linkTo(methodOn(CategoryController.class).getChildrenCategories(id)).withRel("children")
        );
        return ResponseEntity.ok(model);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<EntityModel<CategoryDto>> addCategory(@RequestBody CategoryDto dto) {
        CategoryDto created = categoryService.addCategory(dto);
        EntityModel<CategoryDto> model = EntityModel.of(created,
                linkTo(methodOn(CategoryController.class).getCategoryById(created.getId())).withSelfRel(),
                linkTo(methodOn(CategoryController.class).getAllCategories()).withRel("all-categories")
        );
        return ResponseEntity.ok(model);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<EntityModel<CategoryDto>> updateCategory(
            @PathVariable Integer id, @RequestBody CategoryDto dto) {
        CategoryDto updated = categoryService.updateCategory(id, dto);
        EntityModel<CategoryDto> model = EntityModel.of(updated,
                linkTo(methodOn(CategoryController.class).getCategoryById(id)).withSelfRel(),
                linkTo(methodOn(CategoryController.class).getAllCategories()).withRel("all-categories")
        );
        return ResponseEntity.ok(model);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteCategory(@PathVariable Integer id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }

    // ✅ Danh mục cha
    @GetMapping("/parents")
    @PermitAll
    public ResponseEntity<List<CategoryDto>> getParentCategories() {
        return ResponseEntity.ok(categoryService.getRootCategories());
    }

    // ✅ Danh mục con
    @GetMapping("/children/{parentId}")
    @PermitAll
    public ResponseEntity<List<CategoryDto>> getChildrenCategories(@PathVariable Integer parentId) {
        return ResponseEntity.ok(categoryService.getChildrenCategories(parentId));
    }

    // ✅ Search HATEOAS
    @GetMapping("/search")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<CollectionModel<EntityModel<CategoryDto>>> searchByName(@RequestParam String keyword) {
        List<EntityModel<CategoryDto>> results = categoryService.searchByName(keyword)
                .stream()
                .map(c -> EntityModel.of(c,
                        linkTo(methodOn(CategoryController.class).getCategoryById(c.getId())).withSelfRel(),
                        linkTo(methodOn(CategoryController.class).getAllCategories()).withRel("all-categories")
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(CollectionModel.of(results,
                linkTo(methodOn(CategoryController.class).getAllCategories()).withRel("all-categories")));
    }
}
