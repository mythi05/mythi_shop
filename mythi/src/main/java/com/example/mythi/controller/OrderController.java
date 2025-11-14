package com.example.mythi.controller;

import com.example.mythi.dto.OrderCreateDto;
import com.example.mythi.dto.OrderDto;
import com.example.mythi.dto.StatusUpdateDto;
import com.example.mythi.entity.Order;
import com.example.mythi.mapper.OrderMapper;
import com.example.mythi.service.impl.OrderServiceImpl;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderServiceImpl orderService;

    public OrderController(OrderServiceImpl orderService) {
        this.orderService = orderService;
    }

    @GetMapping
    public List<OrderDto> getAll() {
        return orderService.getAll().stream()
                .map(OrderMapper::toDto)
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public OrderDto getById(@PathVariable Long id) {
        return OrderMapper.toDto(orderService.getById(id));
    }

    @GetMapping("/user/{userId}")
    public List<OrderDto> getByUser(@PathVariable Long userId) {
        return orderService.getByUser(userId).stream()
                .map(OrderMapper::toDto)
                .collect(Collectors.toList());
    }

    @PostMapping("/place")
    public OrderDto placeOrder(@RequestBody OrderCreateDto dto) {
        Order order = orderService.placeOrder(dto);
        return OrderMapper.toDto(order);
    }

    // ✅ Sửa nhận DTO thay vì String trực tiếp
    @PutMapping("/{id}/status")
    public OrderDto updateStatus(@PathVariable Long id, @RequestBody StatusUpdateDto dto) {
        orderService.updateStatus(id, dto.getStatus());
        return OrderMapper.toDto(orderService.getById(id));
    }

    @DeleteMapping("/{id}")
    public void deleteOrder(@PathVariable Long id) {
        orderService.delete(id);
    }
}
