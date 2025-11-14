package com.example.mythi.service;

import com.example.mythi.dto.BrandDto;
import java.util.List;

public interface BrandService {
    List<BrandDto> getAll();
    BrandDto getById(Long id);
    BrandDto create(BrandDto dto);
    BrandDto update(Long id, BrandDto dto);
    void delete(Long id);
}
