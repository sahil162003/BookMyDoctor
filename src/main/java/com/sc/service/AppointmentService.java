package com.sc.service;

import com.sc.entity.Appointment;
import com.sc.entity.dto.AppointmentRegisterDto;
import com.sc.entity.dto.DoctorAppointmentDto;
import com.sc.entity.dto.UserAppointmentDto;

import java.util.List;

public interface AppointmentService {

    String bookAppointment(Integer doctorId, Integer userId, AppointmentRegisterDto dto);

    List<DoctorAppointmentDto> getAppointmentsByDoctorId(Integer doctorId);

    List<UserAppointmentDto> getAppointmentsForUser(Integer userId);

    List<String> getBookedTimeSlots(Integer doctorId, java.time.LocalDate appointmentDate);
}
