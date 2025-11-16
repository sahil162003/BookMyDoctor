package com.sc.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Data
public class Appointment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer appointmentId;

    // link to user
    @ManyToOne
    @JoinColumn(name = "user_id")
    private Users user;

    // link to doctor
    @ManyToOne
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;

    // Patient details (entered manually)
    private String patientName;
    private String patientEmail;
    private String patientPhone;
    private Integer patientAge;
    private String patientSex;

    private LocalDate appointmentDate;
    private String appointmentTime;


}
