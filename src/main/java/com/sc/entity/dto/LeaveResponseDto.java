package com.sc.entity.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class LeaveResponseDto {
    private Integer leaveId;
    private LocalDate startDate;
    private LocalDate endDate;
    private String reason;
    private String status;
}
