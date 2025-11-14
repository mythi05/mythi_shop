package com.example.mythi.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String username;

    private String name;
    private String email;
    private String password;
    private String role;
    private String address;
    private String phoneNumber;
    @Enumerated(EnumType.STRING) // ✅ Lưu dưới dạng STRING trong DB
    private UserStatus status;
    private String avatar;

    private LocalDate dateOfBirth;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

}
