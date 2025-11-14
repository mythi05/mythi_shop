package com.example.mythi.mapper;

import com.example.mythi.dto.UserDTO;
import com.example.mythi.entity.User;

public class UserMapper {

    public static UserDTO toDTO(User entity) {
        if (entity == null) return null;

        return UserDTO.builder()
                .id(entity.getId())
                .username(entity.getUsername())
                .name(entity.getName())
                .email(entity.getEmail())
                .phoneNumber(entity.getPhoneNumber())
                .role(entity.getRole())
                .status(entity.getStatus()) 
                .address(entity.getAddress())
                .avatar(entity.getAvatar())
                .dateOfBirth(entity.getDateOfBirth())
                .createdAt(entity.getCreatedAt())
                .build();
    }
}
