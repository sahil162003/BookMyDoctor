package com.sc.reposistory;

import com.sc.entity.Appointment;
import com.sc.entity.Doctor;
import com.sc.entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository

public interface AppoinmentReposistory extends JpaRepository<Appointment,Integer> {
    List<Appointment> findByDoctorDoctorId(Integer doctorId);

    List<Appointment> findByUserUserId(Integer userId);

    List<Appointment> findByDoctor_DoctorId(Integer doctorId);

    List<Appointment> findByDoctor(Doctor doctor);

    List<Appointment> findByUser(Users user);

    // Check if appointment already exists for a doctor at the same date and time
    Optional<Appointment> findByDoctorAndAppointmentDateAndAppointmentTime(Doctor doctor, LocalDate appointmentDate, String appointmentTime);

    // Get all appointments for a doctor on a specific date
    List<Appointment> findByDoctorAndAppointmentDate(Doctor doctor, LocalDate appointmentDate);
}
