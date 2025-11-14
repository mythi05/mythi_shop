package com.example.mythi.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.mythi.entity.Category;
import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Integer> {
    List<Category> findByParentIsNull(); // danh mục cha
    List<Category> findByParentId(Integer parentId); // danh mục con theo cha
    List<Category> findByNameContainingIgnoreCase(String keyword);
}
