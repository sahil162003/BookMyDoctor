package com.sc.service;

import com.sc.entity.dto.AdminLeaveResponseDto;
import com.sc.entity.dto.LeaveRequestDto;
import com.sc.entity.dto.LeaveResponseDto;

import java.util.List;

public interface LeaveService {
    String applyLeave(Integer doctorId, LeaveRequestDto dto);

    List<LeaveResponseDto> getDoctorLeaves(Integer doctorId);

    List<AdminLeaveResponseDto> getAllLeaves();

    String approveLeave(Integer leaveId);

    String rejectLeave(Integer leaveId);
}
