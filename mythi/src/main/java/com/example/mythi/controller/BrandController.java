package com.example.mythi.controller;

import com.example.mythi.dto.BrandDto;
import com.example.mythi.service.BrandService;
import lombok.RequiredArgsConstructor;
import org.springframework.hateoas.CollectionModel;
import org.springframework.hateoas.EntityModel;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.*;

@RestController
@RequestMapping("/api/brands")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class BrandController {
    private final BrandService brandService;

    // === HATEOAS endpoint ===
    @GetMapping
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<CollectionModel<EntityModel<BrandDto>>> getAllBrands() {
        List<EntityModel<BrandDto>> brands = brandService.getAll()
                .stream()
                .map(b -> EntityModel.of(b,
                        linkTo(methodOn(BrandController.class).getById(b.getId())).withSelfRel(),
                        linkTo(methodOn(BrandController.class).getAllBrands()).withRel("all-brands")
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(
                CollectionModel.of(brands,
                        linkTo(methodOn(BrandController.class).getAllBrands()).withSelfRel()
                )
        );
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<EntityModel<BrandDto>> getById(@PathVariable Long id) {
        BrandDto brand = brandService.getById(id);
        EntityModel<BrandDto> model = EntityModel.of(brand,
                linkTo(methodOn(BrandController.class).getById(id)).withSelfRel(),
                linkTo(methodOn(BrandController.class).getAllBrands()).withRel("all-brands")
        );
        return ResponseEntity.ok(model);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<EntityModel<BrandDto>> create(@RequestBody BrandDto dto) {
        BrandDto created = brandService.create(dto);
        EntityModel<BrandDto> model = EntityModel.of(created,
                linkTo(methodOn(BrandController.class).getById(created.getId())).withSelfRel(),
                linkTo(methodOn(BrandController.class).getAllBrands()).withRel("all-brands")
        );
        return ResponseEntity.ok(model);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<EntityModel<BrandDto>> update(@PathVariable Long id, @RequestBody BrandDto dto) {
        BrandDto updated = brandService.update(id, dto);
        EntityModel<BrandDto> model = EntityModel.of(updated,
                linkTo(methodOn(BrandController.class).getById(id)).withSelfRel(),
                linkTo(methodOn(BrandController.class).getAllBrands()).withRel("all-brands")
        );
        return ResponseEntity.ok(model);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        brandService.delete(id);
        return ResponseEntity.noContent().build();
    }

    // === Simple list endpoint cho React map() ===
    @GetMapping("/list")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public ResponseEntity<List<BrandDto>> getAllBrandsSimple() {
        return ResponseEntity.ok(brandService.getAll());
    }
}
