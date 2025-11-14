package com.example.mythi.repository;

import com.example.mythi.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Integer> {

    @Query("SELECT p FROM Product p JOIN FETCH p.category LEFT JOIN FETCH p.brand")
    List<Product> findAllWithRelations();

    List<Product> findByNameContainingIgnoreCase(String keyword);

    List<Product> findByPriceBetween(Double min, Double max);

    List<Product> findByCategoryId(Integer categoryId);

    List<Product> findByBrandId(Integer brandId);

    List<Product> findByQuantityGreaterThan(Integer minQuantity);

    List<Product> findByPriceLessThan(Double price);

    // Lấy tối đa 8 sản phẩm cùng category, bỏ sản phẩm hiện tại
    List<Product> findTop8ByCategoryIdAndIdNot(Long categoryId, Long excludeId);

}
