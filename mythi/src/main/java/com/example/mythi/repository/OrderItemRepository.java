// OrderItemRepository.java (tuỳ chọn)
package com.example.mythi.repository;

import com.example.mythi.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}
