package com.sc.service;

import com.sc.entity.Doctor;
import com.sc.entity.dto.DoctorLoginDto;
import com.sc.entity.dto.DoctorRegisterDto;
import com.sc.entity.dto.LoginResponseDto;

import java.util.List;

public interface DoctorService {
    List<Doctor> searchDoctors(String keyword);

    List<Doctor> getAllDoctors();

    void addDoctor(DoctorRegisterDto dto);

    LoginResponseDto loginDoctor(DoctorLoginDto dto);
}
