package com.sc.service.impl;

import com.sc.entity.Admin;
import com.sc.entity.dto.AdminLoginDto;
import com.sc.exception.InvalidException;
import com.sc.reposistory.AdminReposistory;
import com.sc.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {
    private final AdminReposistory adminReposistory;

    @Override
    public String loginAdmin(AdminLoginDto dto) {

        Admin admin = adminReposistory.findByEmail(dto.getEmail());

        if (admin == null) {
            throw new InvalidException("Admin not found with email: " + dto.getEmail());
        }

        if (!admin.getPassword().equals(dto.getPassword())) {
            throw new InvalidException("Invalid admin credentials");
        }

        return "Admin Login Successful";
    }
}
