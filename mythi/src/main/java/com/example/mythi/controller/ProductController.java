package com.example.mythi.controller;

import com.example.mythi.dto.ProductDto;
import com.example.mythi.entity.Category;
import com.example.mythi.entity.Product;
import com.example.mythi.exception.ResourceNotFoundException;
import com.example.mythi.service.ProductService;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.http.HttpServletResponse;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.hateoas.CollectionModel;
import org.springframework.hateoas.EntityModel;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.io.IOException;
import java.nio.file.*;
import java.util.*;
import java.util.stream.Collectors;

import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.*;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    private final ProductService productService;
    private final com.example.mythi.repository.CategoryRepository categoryRepository;
    private static final String UPLOAD_DIR = "uploads/";

    public ProductController(ProductService productService,
            com.example.mythi.repository.CategoryRepository categoryRepository) {
        this.productService = productService;
        this.categoryRepository = categoryRepository;
    }

    // ------------------- Public HATEOAS endpoint -------------------
@GetMapping
public ResponseEntity<CollectionModel<EntityModel<ProductDto>>> getAllProducts() {
    try {
        List<EntityModel<ProductDto>> products = productService.getAllProducts().stream()
            .map(product -> {
                if (product.getId() == null) return EntityModel.of(product);
                return EntityModel.of(product,
                        linkTo(methodOn(ProductController.class).getProductById(product.getId())).withSelfRel());
            })
            .collect(Collectors.toList());

        CollectionModel<EntityModel<ProductDto>> collectionModel = CollectionModel.of(
                products,
                linkTo(methodOn(ProductController.class).getAllProducts()).withSelfRel()
        );

        return ResponseEntity.ok(collectionModel);
    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(CollectionModel.empty());
    }
}
    // ------------------- Public simple list -------------------
    @GetMapping("/list")
    public ResponseEntity<List<ProductDto>> getAllProductsSimple() {
        try {
            List<ProductDto> list = productService.getAllProducts();
            return ResponseEntity.ok(list != null ? list : new ArrayList<>());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ArrayList<>());
        }
    }

@PostMapping("/import")
@PreAuthorize("hasRole('ADMIN')")
public ResponseEntity<Map<String,String>> importProducts(@RequestParam("file") MultipartFile file) throws Exception {
    productService.importProducts(file.getInputStream());
    return ResponseEntity.ok(Map.of("message","✅ Import thành công!"));
}

@GetMapping("/export")
@PreAuthorize("hasRole('ADMIN')")
public void exportProducts(HttpServletResponse response) throws Exception {
    response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    response.setHeader("Content-Disposition","attachment; filename=products.xlsx");
    productService.exportProducts(response.getOutputStream());
}

    // ------------------- Get product by ID (public) -------------------
    @GetMapping("/{id}")
    public ResponseEntity<ProductDto> getProductById(@PathVariable Integer id) {
        ProductDto product = productService.getProductById(id);
        if (product == null)
            throw new ResourceNotFoundException("Product not found");
        return ResponseEntity.ok(product);
    }

    // ------------------- Related products -------------------
    @GetMapping("/related/{categoryId}")
    public ResponseEntity<List<ProductDto>> getRelatedProducts(
            @PathVariable Long categoryId,
            @RequestParam(required = false) Integer excludeId) {
        try {
            List<ProductDto> related = productService.getRelatedProducts(categoryId, excludeId);
            return ResponseEntity.ok(related != null ? related : new ArrayList<>());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ArrayList<>());
        }
    }

    // ------------------- Get products by category (for React page)
    // -------------------
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<ProductDto>> getProductsByCategory(@PathVariable Integer categoryId) {
        List<ProductDto> products = productService.searchByCategory(categoryId);
        return ResponseEntity.ok(products);
    }

    // ------------------- Get category info (for React page) -------------------
    @GetMapping("/categories/{id}")
    public ResponseEntity<Category> getCategory(@PathVariable Integer id) {
        return categoryRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ------------------- Admin: Add product -------------------
    @PostMapping(consumes = { "multipart/form-data" })
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ProductDto> addProduct(
            @RequestPart("product") ProductDto productDto,
            @RequestPart(value = "file", required = false) MultipartFile file) throws Exception {

        ProductDto saved = productService.addProduct(productDto, file);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // ------------------- Admin: Update product -------------------
    @PutMapping(value = "/{id}", consumes = { "multipart/form-data" })
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ProductDto> updateProduct(
            @PathVariable Integer id,
            @RequestPart("product") ProductDto productDto,
            @RequestPart(value = "file", required = false) MultipartFile file) throws Exception {

        ProductDto updated = productService.updateProduct(id, productDto, file);
        return ResponseEntity.ok(updated);
    }

    // ------------------- Admin: Delete product -------------------
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> deleteProduct(@PathVariable Integer id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok(Map.of("message", "Xoá sản phẩm thành công!"));
    }

    @GetMapping("/search")
    public ResponseEntity<List<ProductDto>> searchProducts(@RequestParam String name) {
        try {
            List<ProductDto> results = productService.searchByName(name);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ArrayList<>());
        }
    }

    // ------------------- Serve image files -------------------
    @GetMapping("/images/{filename:.+}")
    public ResponseEntity<Resource> getImage(@PathVariable String filename) {
        try {
            Path imagePath = Paths.get(UPLOAD_DIR).resolve(filename).normalize();
            File file = imagePath.toFile();
            if (!file.exists())
                return ResponseEntity.notFound().build();

            Resource resource = new UrlResource(file.toURI());
            String contentType = Files.probeContentType(imagePath);
            if (contentType == null)
                contentType = "application/octet-stream";

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .body(resource);

        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
