package com.sc.entity.dto;

import lombok.Data;

import java.time.LocalDate;
@Data
public class DoctorAppointmentDto {
    private String patientName;
    private String patientEmail;
    private String patientPhone;
    private String userPhoneNumber;
    private String patientSex;
    private LocalDate appointmentDate;
    private String appointmentTime;
}
