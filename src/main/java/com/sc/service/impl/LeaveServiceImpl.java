package com.sc.service.impl;

import com.sc.entity.Doctor;
import com.sc.entity.LeaveRequest;
import com.sc.entity.dto.AdminLeaveResponseDto;
import com.sc.entity.dto.LeaveRequestDto;
import com.sc.entity.dto.LeaveResponseDto;
import com.sc.exception.InvalidException;
import com.sc.exception.ResourceNotFoundException;
import com.sc.reposistory.DoctorReposistory;
import com.sc.reposistory.LeaveRequestReposistory;

import com.sc.service.LeaveService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LeaveServiceImpl implements LeaveService {

    private final LeaveRequestReposistory leaveRequestRepository;
    private final DoctorReposistory doctorRepository;
    private final ModelMapper modelMapper;

    @Override
    public String applyLeave(Integer doctorId, LeaveRequestDto dto) {

        // Validate start date is not in the past
        if (dto.getStartDate() != null && dto.getStartDate().isBefore(LocalDate.now())) {
            throw new InvalidException("Leave start date cannot be in the past. Please select today or a future date.");
        }

        // Validate end date is not before start date
        if (dto.getStartDate() != null && dto.getEndDate() != null && dto.getEndDate().isBefore(dto.getStartDate())) {
            throw new InvalidException("End date cannot be before start date.");
        }

        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with ID " + doctorId));

        LeaveRequest leave = modelMapper.map(dto, LeaveRequest.class);
        leave.setDoctor(doctor);

        leaveRequestRepository.save(leave);

        return "Leave Request Submitted Successfully";
    }

    @Override
    public List<LeaveResponseDto> getDoctorLeaves(Integer doctorId) {

        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with ID: " + doctorId));

        List<LeaveRequest> leaves = leaveRequestRepository.findByDoctor(doctor);

        return leaves.stream().map(leave -> {
            LeaveResponseDto dto = new LeaveResponseDto();
            dto.setLeaveId(leave.getLeaveId());
            dto.setStartDate(leave.getStartDate());
            dto.setEndDate(leave.getEndDate());
            dto.setReason(leave.getReason());
            dto.setStatus(leave.getStatus());
            return dto;
        }).toList();
    }

    @Override
    public List<AdminLeaveResponseDto> getAllLeaves() {
        List<LeaveRequest> leaves = leaveRequestRepository.findAll();

        return leaves.stream().map(leave -> {
            AdminLeaveResponseDto dto = new AdminLeaveResponseDto();
            dto.setLeaveId(leave.getLeaveId());
            dto.setDoctorId(leave.getDoctor().getDoctorId());
            dto.setDoctorName(leave.getDoctor().getDoctorName());
            dto.setDoctorEmail(leave.getDoctor().getEmail());
            dto.setStartDate(leave.getStartDate());
            dto.setEndDate(leave.getEndDate());
            dto.setReason(leave.getReason());
            dto.setStatus(leave.getStatus());
            return dto;
        }).toList();
    }

    @Override
    public String approveLeave(Integer leaveId) {

        LeaveRequest leave = leaveRequestRepository.findById(leaveId)
                .orElseThrow(() -> new ResourceNotFoundException("Leave not found"));

        leave.setStatus("APPROVED");
        leaveRequestRepository.save(leave);

        return "Leave approved successfully";
    }

    @Override
    public String rejectLeave(Integer leaveId) {

        LeaveRequest leave = leaveRequestRepository.findById(leaveId)
                .orElseThrow(() -> new ResourceNotFoundException("Leave not found"));

        leave.setStatus("REJECTED");
        leaveRequestRepository.save(leave);

        return "Leave rejected successfully";
    }
}

