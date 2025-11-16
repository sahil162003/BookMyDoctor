package com.sc.entity.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class UserAppointmentDto {
    private String doctorName;
    private String specialization;
    private String location;   // doctor city
    private LocalDate appointmentDate;
    private String appointmentTime;
}
