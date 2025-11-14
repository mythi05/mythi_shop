package com.example.mythi.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private String name;

    // Quan hệ parent
    @ManyToOne
    @JoinColumn(name = "parent_id")
    private Category parent;

    // Quan hệ con
    @OneToMany(mappedBy = "parent")
    @JsonIgnore
    private List<Category> children;

    @OneToMany(mappedBy = "category")
    @JsonIgnore
    private List<Product> products;
}
