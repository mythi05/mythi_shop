package com.example.mythi.service;

import com.example.mythi.dto.ProductDto;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.io.OutputStream;
import java.util.List;

public interface ProductService {
    ProductDto addProduct(ProductDto productDto, MultipartFile file) throws Exception;
    ProductDto updateProduct(Integer id, ProductDto productDto, MultipartFile file) throws Exception;
    List<ProductDto> getAllProducts();
    ProductDto getProductById(Integer id);
    void deleteProduct(Integer id);
  List<ProductDto> getRelatedProducts(Long categoryId, Integer excludeId);
    List<ProductDto> searchByName(String keyword);
    List<ProductDto> searchByPriceRange(Double min, Double max);
    List<ProductDto> searchByCategory(Integer categoryId);
    List<ProductDto> searchByQuantity(Integer minQuantity);
    void importProducts(InputStream is) throws Exception;
    void exportProducts(OutputStream os) throws Exception;

    List<ProductDto> searchByPriceLessThan(Double price);
    
}
