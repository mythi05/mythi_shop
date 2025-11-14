// OrderService.java
package com.example.mythi.service;

import com.example.mythi.dto.OrderCreateDto;
import com.example.mythi.entity.Order;
import java.util.List;

public interface OrderService {
    Order placeOrder(OrderCreateDto dto);
    List<Order> getAll();
    Order getById(Long id);
    List<Order> getByUser(Long userId);
    void delete(Long id);
    void updateStatus(Long id, String status);

}
