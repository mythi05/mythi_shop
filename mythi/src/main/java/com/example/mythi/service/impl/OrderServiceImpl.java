package com.example.mythi.service.impl;

import com.example.mythi.dto.CartItemDto;
import com.example.mythi.dto.OrderCreateDto;
import com.example.mythi.entity.*;
import com.example.mythi.exception.ResourceNotFoundException;
import com.example.mythi.repository.OrderRepository;
import com.example.mythi.repository.ProductRepository;
import com.example.mythi.repository.UserRepository;
import com.example.mythi.service.OrderService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public OrderServiceImpl(OrderRepository orderRepository,
                            UserRepository userRepository,
                            ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    @Override
    @Transactional
    public Order placeOrder(OrderCreateDto dto) {
        // Lấy user
        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Tạo đơn hàng mới
        Order order = new Order();
        order.setUser(user);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus(OrderStatus.PENDING); // ✅ dùng Enum
        order.setUserName(dto.getUserName());
        order.setAddress(dto.getAddress());
        order.setPhone(dto.getPhone());
        order.setOrderItems(new ArrayList<>());

        double total = 0;

        for (CartItemDto cartItem : dto.getItems()) {
            Product product = productRepository.findById(cartItem.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(cartItem.getQuantity());
            item.setPrice(cartItem.getPrice() * cartItem.getQuantity());
            item.setSelectedColor(cartItem.getColorName());
            item.setSelectedMaterial(cartItem.getMaterialName());
            item.setColorId(cartItem.getColorId());
            item.setMaterialId(cartItem.getMaterialId());

            order.getOrderItems().add(item);
            total += item.getPrice();
        }

        order.setTotalAmount(total);
        return orderRepository.save(order);
    }

    @Override
    public List<Order> getAll() {
        return orderRepository.findAll();
    }

    @Override
    public Order getById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }

    @Override
    public List<Order> getByUser(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    @Override
    @Transactional
    public void updateStatus(Long id, String statusStr) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));

        try {
            OrderStatus newStatus = OrderStatus.valueOf(statusStr.toUpperCase());
            order.setStatus(newStatus);
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid status value: " + statusStr);
        }

        orderRepository.save(order);
    }

    @Override
    public void delete(Long id) {
        orderRepository.deleteById(id);
    }
}
