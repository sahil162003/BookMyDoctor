package com.sc.service;

import com.sc.entity.dto.AdminLoginDto;
import jakarta.validation.Valid;

public interface AdminService {
    String loginAdmin(@Valid AdminLoginDto dto);
}
