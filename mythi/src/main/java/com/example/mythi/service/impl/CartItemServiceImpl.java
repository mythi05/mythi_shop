package com.example.mythi.service.impl;

import com.example.mythi.dto.CartItemDto;
import com.example.mythi.entity.Cart;
import com.example.mythi.entity.CartItem;
import com.example.mythi.entity.Product;
import com.example.mythi.mapper.CartItemMapper;
import com.example.mythi.repository.CartItemRepository;
import com.example.mythi.repository.CartRepository;
import com.example.mythi.repository.ProductRepository;
import com.example.mythi.service.CartItemService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CartItemServiceImpl implements CartItemService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;

    public CartItemServiceImpl(CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            ProductRepository productRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
    }

    @Override
    public List<CartItemDto> getCartByUser(Long userId) {
        Cart cart = cartRepository.findByUserId(userId).orElse(null);
        if (cart == null)
            return List.of();

        return cart.getItems().stream()
                .map(CartItemMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public CartItemDto addToCart(CartItemDto dto) {
        Cart cart = cartRepository.findByUserId(dto.getUserId())
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUserId(dto.getUserId());
                    return cartRepository.save(newCart);
                });

        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        CartItem item = cartItemRepository.findByCartIdAndProductId(cart.getId(), product.getId())
                .orElseGet(() -> {
                    CartItem newItem = new CartItem();
                    newItem.setCart(cart);
                    newItem.setProduct(product);
                    newItem.setQuantity(0);
                    return newItem;
                });
        item.setColorId(dto.getColorId());
        item.setColorName(dto.getColorName());
        item.setMaterialId(dto.getMaterialId());
        item.setMaterialName(dto.getMaterialName());

        item.setQuantity(item.getQuantity() + dto.getQuantity());
        CartItem saved = cartItemRepository.save(item);

        return CartItemMapper.toDto(saved);
    }

    @Override
    @Transactional
    public void removeCartItem(Long cartItemId) {
        cartItemRepository.deleteById(cartItemId);
    }
}
