package com.sc.entity.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class AdminLeaveResponseDto {
    private Integer leaveId;
    private Integer doctorId;
    private String doctorName;
    private String doctorEmail;
    private LocalDate startDate;
    private LocalDate endDate;
    private String reason;
    private String status;
}
