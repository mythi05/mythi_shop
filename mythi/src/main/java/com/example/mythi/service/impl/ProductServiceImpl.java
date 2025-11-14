package com.example.mythi.service.impl;

import com.example.mythi.dto.ProductColorDto;
import com.example.mythi.dto.ProductDto;
import com.example.mythi.dto.ProductMaterialDto;
import com.example.mythi.entity.*;
import com.example.mythi.exception.ResourceNotFoundException;
import com.example.mythi.mapper.ProductMapper;
import com.example.mythi.repository.*;
import com.example.mythi.service.CloudinaryService;
import com.example.mythi.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.io.OutputStream;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final CloudinaryService cloudinaryService;
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final BrandRepository brandRepository;
    private final ProductColorRepository colorRepository;
    private final ProductMaterialRepository materialRepository;

    @Override
    public ProductDto addProduct(ProductDto dto, MultipartFile file) throws Exception {
        Product product = ProductMapper.toEntity(dto);

        // set category
        if (dto.getCategoryId() != null) {
            Category category = categoryRepository.findById(dto.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
            product.setCategory(category);
        }

        // set brand
        if (dto.getBrandId() != null) {
            Brand brand = brandRepository.findById(dto.getBrandId())
                    .orElseThrow(() -> new ResourceNotFoundException("Brand not found"));
            product.setBrand(brand);
        }

        // upload image Cloudinary
        if (file != null && !file.isEmpty()) {
            String imageUrl = cloudinaryService.uploadFile(file);
            product.setImage(imageUrl);
        }

        Product saved = productRepository.save(product);

        // set colors
        if (dto.getColors() != null) {
            for (ProductColorDto c : dto.getColors()) {
                ProductColor color = ProductColor.builder().color(c.getColorName()).product(saved).build();
                colorRepository.save(color);
                saved.getColors().add(color);
            }
        }

        // set materials
        if (dto.getMaterials() != null) {
            for (ProductMaterialDto m : dto.getMaterials()) {
                ProductMaterial mat = ProductMaterial.builder().material(m.getMaterialName()).product(saved).build();
                materialRepository.save(mat);
                saved.getMaterials().add(mat);
            }
        }

        return ProductMapper.toDto(saved);
    }

    @Override
    public ProductDto updateProduct(Integer id, ProductDto dto, MultipartFile file) throws Exception {
        Product existing = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        if (dto.getName() != null)
            existing.setName(dto.getName());
        existing.setDescription(dto.getDescription());
        existing.setPrice(dto.getPrice());
        existing.setQuantity(dto.getQuantity());
        existing.setSalePrice(dto.getSalePrice());

        if (dto.getCategoryId() != null)
            existing.setCategory(categoryRepository.findById(dto.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found")));
        if (dto.getBrandId() != null)
            existing.setBrand(brandRepository.findById(dto.getBrandId())
                    .orElseThrow(() -> new ResourceNotFoundException("Brand not found")));

        // upload image Cloudinary
        if (file != null && !file.isEmpty()) {
            String imageUrl = cloudinaryService.uploadFile(file);
            existing.setImage(imageUrl);
        }

        // update colors
        existing.getColors().clear();
        if (dto.getColors() != null) {
            for (ProductColorDto c : dto.getColors()) {
                ProductColor color = ProductColor.builder().color(c.getColorName()).product(existing).build();
                colorRepository.save(color);
                existing.getColors().add(color);
            }
        }

        // update materials
        existing.getMaterials().clear();
        if (dto.getMaterials() != null) {
            for (ProductMaterialDto m : dto.getMaterials()) {
                ProductMaterial mat = ProductMaterial.builder().material(m.getMaterialName()).product(existing).build();
                materialRepository.save(mat);
                existing.getMaterials().add(mat);
            }
        }

        return ProductMapper.toDto(productRepository.save(existing));
    }

    @Override
    public void deleteProduct(Integer id) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        productRepository.delete(p);
    }

    @Override
    public ProductDto getProductById(Integer id) {
        return productRepository.findById(id).map(ProductMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }

    @Override
    public List<ProductDto> getAllProducts() {
        return productRepository.findAll().stream().map(ProductMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> getRelatedProducts(Long categoryId, Integer excludeId) {
        return productRepository
                .findTop8ByCategoryIdAndIdNot(categoryId, excludeId != null ? excludeId.longValue() : -1L)
                .stream().map(ProductMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> searchByName(String keyword) {
        return productRepository.findByNameContainingIgnoreCase(keyword)
                .stream().map(ProductMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> searchByCategory(Integer categoryId) {
        return productRepository.findByCategoryId(categoryId)
                .stream().map(ProductMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> searchByQuantity(Integer minQuantity) {
        return productRepository.findByQuantityGreaterThan(minQuantity)
                .stream().map(ProductMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> searchByPriceLessThan(Double price) {
        return productRepository.findByPriceLessThan(price)
                .stream().map(ProductMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public List<ProductDto> searchByPriceRange(Double min, Double max) {
        return productRepository.findByPriceBetween(min, max)
                .stream().map(ProductMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public void importProducts(InputStream is) throws Exception {
        Workbook workbook = new XSSFWorkbook(is);
        Sheet sheet = workbook.getSheetAt(0);
        for (int i = 1; i <= sheet.getLastRowNum(); i++) {
            Row row = sheet.getRow(i);
            if (row == null) continue;

            ProductDto dto = new ProductDto();
            dto.setName(row.getCell(0) != null ? row.getCell(0).getStringCellValue().trim() : null);
            dto.setDescription(row.getCell(1) != null ? row.getCell(1).getStringCellValue().trim() : null);
            dto.setPrice(row.getCell(2) != null ? row.getCell(2).getNumericCellValue() : 0);
            dto.setSalePrice(row.getCell(3) != null ? row.getCell(3).getNumericCellValue() : 0);
            dto.setQuantity(row.getCell(4) != null ? (int) row.getCell(4).getNumericCellValue() : 0);
            dto.setCategoryId(row.getCell(5) != null ? (int) row.getCell(5).getNumericCellValue() : null);
            dto.setBrandId(row.getCell(6) != null ? (long) row.getCell(6).getNumericCellValue() : null);

            if (row.getCell(7) != null) {
                String colorsStr = row.getCell(7).getStringCellValue();
                dto.setColors(Arrays.stream(colorsStr.split(","))
                        .map(c -> ProductColorDto.builder().colorName(c.trim()).build())
                        .collect(Collectors.toList()));
            }

            if (row.getCell(8) != null) {
                String matsStr = row.getCell(8).getStringCellValue();
                dto.setMaterials(Arrays.stream(matsStr.split(","))
                        .map(m -> ProductMaterialDto.builder().materialName(m.trim()).build())
                        .collect(Collectors.toList()));
            }

            addProduct(dto, null);
        }
        workbook.close();
    }

    @Override
    public void exportProducts(OutputStream os) throws Exception {
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Products");

        Row header = sheet.createRow(0);
        String[] titles = { "Name", "Description", "Price", "SalePrice", "Quantity", "CategoryId", "BrandId", "Colors", "Materials" };
        for (int i = 0; i < titles.length; i++)
            header.createCell(i).setCellValue(titles[i]);

        List<ProductDto> products = getAllProducts();
        int rowIdx = 1;
        for (ProductDto p : products) {
            Row row = sheet.createRow(rowIdx++);
            row.createCell(0).setCellValue(p.getName());
            row.createCell(1).setCellValue(p.getDescription() != null ? p.getDescription() : "");
            row.createCell(2).setCellValue(p.getPrice() != null ? p.getPrice() : 0);
            row.createCell(3).setCellValue(p.getSalePrice() != null ? p.getSalePrice() : 0);
            row.createCell(4).setCellValue(p.getQuantity() != null ? p.getQuantity() : 0);
            row.createCell(5).setCellValue(p.getCategoryId() != null ? p.getCategoryId() : 0);
            row.createCell(6).setCellValue(p.getBrandId() != null ? p.getBrandId() : 0);
            row.createCell(7)
                    .setCellValue(p.getColors() != null
                            ? p.getColors().stream().map(ProductColorDto::getColorName).collect(Collectors.joining(","))
                            : "");
            row.createCell(8)
                    .setCellValue(p.getMaterials() != null
                            ? p.getMaterials().stream().map(ProductMaterialDto::getMaterialName).collect(Collectors.joining(","))
                            : "");
        }

        workbook.write(os);
        workbook.close();
    }
}
