package com.example.mythi.dto;

public class CartItemDto {
    private Long id;
    private Long userId;
    private Integer productId;
    private Integer quantity;

    // Thông tin hiển thị cho frontend
    private String productName;
    private Double price;
    private String image;

    // getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Integer getProductId() { return productId; }
    public void setProductId(Integer productId) { this.productId = productId; }
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
    private Long colorId;
private String colorName;
private Long materialId;
private String materialName;

// getters & setters
public Long getColorId() { return colorId; }
public void setColorId(Long colorId) { this.colorId = colorId; }
public String getColorName() { return colorName; }
public void setColorName(String colorName) { this.colorName = colorName; }
public Long getMaterialId() { return materialId; }
public void setMaterialId(Long materialId) { this.materialId = materialId; }
public String getMaterialName() { return materialName; }
public void setMaterialName(String materialName) { this.materialName = materialName; }

}
