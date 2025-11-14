package com.example.mythi.service;

import org.springframework.web.multipart.MultipartFile;

public interface CloudinaryService {
    // Upload file và trả về URL ảnh trên Cloudinary
    String uploadFile(MultipartFile file) throws Exception;
}
