package com.example.mythi.controller;

import com.example.mythi.dto.CartItemDto;
import com.example.mythi.service.CartItemService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart_items")
@CrossOrigin(origins = "*")
public class CartItemController {

    private final CartItemService cartItemService;

    public CartItemController(CartItemService cartItemService) {
        this.cartItemService = cartItemService;
    }

    @GetMapping("/get/{userId}")
    public List<CartItemDto> getUserCart(@PathVariable Long userId) {
        return cartItemService.getCartByUser(userId);
    }

    @PostMapping("/add")
    public ResponseEntity<CartItemDto> addCartItem(@RequestBody CartItemDto dto) {
        CartItemDto saved = cartItemService.addToCart(dto);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/remove/{cartItemId}")
    public ResponseEntity<Void> removeCartItem(@PathVariable Long cartItemId) {
        cartItemService.removeCartItem(cartItemId);
        return ResponseEntity.ok().build();
    }
}
