package com.sc.service.impl;

import com.sc.entity.Doctor;
import com.sc.entity.dto.DoctorLoginDto;
import com.sc.entity.dto.DoctorRegisterDto;
import com.sc.entity.dto.LoginResponseDto;
import com.sc.exception.DoctorLoginException;
import com.sc.exception.InvalidException;
import com.sc.exception.UserNotFoundException;
import com.sc.reposistory.DoctorReposistory;
import com.sc.service.DoctorService;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DoctorServiceImpl implements DoctorService {
    private final DoctorReposistory doctorReposistory;
private  final ModelMapper modelMapper;
    @Override
    public List<Doctor> searchDoctors(String keyword) {

        if (keyword == null || keyword.trim().isEmpty()) {
            throw new InvalidException("Search keyword cannot be empty");
        }

        List<Doctor> doctors = doctorReposistory.searchDoctors(keyword);

        if (doctors.isEmpty()) {
            throw new UserNotFoundException("No doctors found for: " + keyword);
        }

        return doctors;
    }

    @Override
    public List<Doctor> getAllDoctors() {
        return doctorReposistory.findAll();
    }

    @Override
    public void addDoctor(DoctorRegisterDto dto) {
        Doctor doctor = modelMapper.map(dto, Doctor.class);
        doctorReposistory.save(doctor);
    }

    @Override
    public LoginResponseDto loginDoctor(DoctorLoginDto dto) {

        Doctor doctor = doctorReposistory.findByEmail(dto.getEmail());

        if (doctor == null) {
            throw new DoctorLoginException("Doctor not found with email: " + dto.getEmail());
        }

        if (!doctor.getPassword().equals(dto.getPassword())) {
            throw new DoctorLoginException("Invalid credentials");
        }

        return new LoginResponseDto(doctor.getDoctorId(), doctor.getDoctorName(), "Doctor Login Successful");
    }
}
