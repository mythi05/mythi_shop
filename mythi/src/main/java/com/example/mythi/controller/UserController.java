package com.example.mythi.controller;

import com.example.mythi.dto.UserDTO;
import com.example.mythi.entity.User;
import com.example.mythi.entity.UserStatus;
import com.example.mythi.exception.ResourceNotFoundException;
import com.example.mythi.mapper.UserMapper;
import com.example.mythi.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*") // Cho phép frontend truy cập
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // ✅ Lấy danh sách tất cả user
    @GetMapping
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        List<UserDTO> users = userRepository.findAll()
                .stream()
                .map(UserMapper::toDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(users);
    }

    // ✅ Lấy thông tin user theo id
    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return ResponseEntity.ok(UserMapper.toDTO(user));
    }

    // ✅ Cập nhật thông tin user


        // ✅ Chuyển status string từ frontend sang enum
       @PutMapping("/{id}")
public ResponseEntity<UserDTO> updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
    User existing = userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

    existing.setUsername(updatedUser.getUsername());
    existing.setName(updatedUser.getName());
    existing.setEmail(updatedUser.getEmail());
    existing.setPhoneNumber(updatedUser.getPhoneNumber());
    existing.setRole(updatedUser.getRole());
    existing.setAddress(updatedUser.getAddress());
    existing.setAvatar(updatedUser.getAvatar());
    existing.setDateOfBirth(updatedUser.getDateOfBirth());

    // ✅ Trạng thái trực tiếp gán (Spring tự map string -> enum)
    if (updatedUser.getStatus() != null) {
        existing.setStatus(updatedUser.getStatus());
    }

    User savedUser = userRepository.save(existing);
    return ResponseEntity.ok(UserMapper.toDTO(savedUser));
}

    // ✅ Xóa user
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {
        User existing = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        userRepository.delete(existing);
        return ResponseEntity.ok("User deleted successfully!");
    }
}
