package com.sc.entity.dto;

import lombok.Data;

import java.time.LocalDate;
@Data
public class AppointmentRegisterDto {
//    private Integer userId;      // NOT manually entered → frontend sends logged-in user
//    private Integer doctorId;    // NOT manually entered → frontend sends selected doctor

    // manually entered fields
    private String patientName;
    private String patientEmail;
    private String patientPhone;
    private Integer patientAge;
    private String patientSex;

    private LocalDate appointmentDate;
    private String appointmentTime;
}
