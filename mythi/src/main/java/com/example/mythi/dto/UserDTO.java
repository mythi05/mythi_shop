package com.example.mythi.dto;

import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.example.mythi.entity.UserStatus;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long id;
    private String username;
    private String name;
    private String email;
    private String phoneNumber;
    private String role;
    private UserStatus status;
    private String address;
    private String avatar;
    private LocalDate dateOfBirth;
    private LocalDateTime createdAt;
}
