package com.sc.service.impl;

import com.sc.entity.Appointment;
import com.sc.entity.Doctor;
import com.sc.entity.Users;
import com.sc.entity.dto.AppointmentRegisterDto;

import com.sc.entity.dto.DoctorAppointmentDto;
import com.sc.entity.dto.UserAppointmentDto;
import com.sc.exception.InvalidException;
import com.sc.exception.ResourceNotFoundException;
import com.sc.reposistory.AppoinmentReposistory;
import com.sc.reposistory.DoctorReposistory;
import com.sc.reposistory.LeaveRequestReposistory;
import com.sc.reposistory.UserReposistory;
import com.sc.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AppoinmentServiceImpl  implements AppointmentService {
    private final AppoinmentReposistory appointmentRepository;
    private final UserReposistory userRepository;
    private final DoctorReposistory doctorRepository;
    private final LeaveRequestReposistory leaveRequestRepository;
    private final ModelMapper modelMapper;

    // Valid time slots: 9 AM to 7 PM in 2-hour intervals
    private static final List<String> VALID_TIME_SLOTS = Arrays.asList("09:00", "11:00", "13:00", "15:00", "17:00");

    @Override
    public String bookAppointment(Integer doctorId, Integer userId,
                                  AppointmentRegisterDto dto) {

        // Validate appointment date is not in the past
        if (dto.getAppointmentDate() != null && dto.getAppointmentDate().isBefore(LocalDate.now())) {
            throw new InvalidException("Appointment date cannot be in the past. Please select today or a future date.");
        }

        // Validate appointment time is within allowed slots (9 AM to 7 PM, 2-hour intervals)
        if (dto.getAppointmentTime() != null && !VALID_TIME_SLOTS.contains(dto.getAppointmentTime())) {
            throw new InvalidException("Invalid appointment time. Please select a valid time slot between 9:00 AM and 7:00 PM (2-hour intervals).");
        }

        // Check doctor exists
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with ID: " + doctorId));

        // Check user exists
        Users user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        // Check if doctor is on approved leave for the appointment date
        if (dto.getAppointmentDate() != null) {
            List<com.sc.entity.LeaveRequest> approvedLeaves = leaveRequestRepository
                    .findByDoctorAndStatusAndStartDateLessThanEqualAndEndDateGreaterThanEqual(
                            doctor, "APPROVED", dto.getAppointmentDate(), dto.getAppointmentDate());
            if (!approvedLeaves.isEmpty()) {
                throw new InvalidException("Doctor is on approved leave on this date. Please select a different date.");
            }
        }

        // Check if appointment slot is already booked for this doctor
        if (dto.getAppointmentDate() != null && dto.getAppointmentTime() != null) {
            appointmentRepository.findByDoctorAndAppointmentDateAndAppointmentTime(
                    doctor, dto.getAppointmentDate(), dto.getAppointmentTime()
            ).ifPresent(existingAppointment -> {
                throw new InvalidException("This appointment slot is already booked. Please select a different date or time.");
            });
        }

        Appointment appointment = modelMapper.map(dto, Appointment.class);
        appointment.setDoctor(doctor);
        appointment.setUser(user);

        appointmentRepository.save(appointment);

        return "Appointment booked successfully";
    }

    @Override
    public List<DoctorAppointmentDto> getAppointmentsByDoctorId(Integer doctorId) {

        // Check doctor exists
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with ID: " + doctorId));

        List<Appointment> appointments = appointmentRepository.findByDoctor(doctor);

        return appointments.stream().map(app -> {
            DoctorAppointmentDto dto = new DoctorAppointmentDto();
            dto.setPatientName(app.getPatientName());
            dto.setPatientEmail(app.getPatientEmail());
            dto.setPatientPhone(app.getPatientPhone());
            // Get user's registered phone number
            if (app.getUser() != null && app.getUser().getPhoneNumber() != null) {
                dto.setUserPhoneNumber(String.valueOf(app.getUser().getPhoneNumber()));
            }
            dto.setPatientSex(app.getPatientSex());
            dto.setAppointmentDate(app.getAppointmentDate());
            dto.setAppointmentTime(app.getAppointmentTime());
            return dto;
        }).toList();
    }


    @Override
    public List<UserAppointmentDto> getAppointmentsForUser(Integer userId) {

        // Validate user exists
        Users user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + userId));

        List<Appointment> appointments = appointmentRepository.findByUser(user);

        return appointments.stream().map(app -> {
            UserAppointmentDto dto = new UserAppointmentDto();
            dto.setDoctorName(app.getDoctor().getDoctorName());
            dto.setSpecialization(app.getDoctor().getSpecialization());
            dto.setLocation(app.getDoctor().getCity());
            dto.setAppointmentDate(app.getAppointmentDate());
            dto.setAppointmentTime(app.getAppointmentTime());
            return dto;
        }).toList();
    }

    @Override
    public List<String> getBookedTimeSlots(Integer doctorId, LocalDate appointmentDate) {
        // Check doctor exists
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with ID: " + doctorId));

        // Check if doctor is on approved leave for this date
        List<com.sc.entity.LeaveRequest> approvedLeaves = leaveRequestRepository
                .findByDoctorAndStatusAndStartDateLessThanEqualAndEndDateGreaterThanEqual(
                        doctor, "APPROVED", appointmentDate, appointmentDate);
        
        // If doctor is on leave, return all time slots as "booked" (unavailable)
        if (!approvedLeaves.isEmpty()) {
            return Arrays.asList("09:00", "11:00", "13:00", "15:00", "17:00");
        }

        // Get all appointments for this doctor on the specified date
        List<Appointment> appointments = appointmentRepository.findByDoctorAndAppointmentDate(doctor, appointmentDate);

        // Extract and return the booked time slots
        return appointments.stream()
                .map(Appointment::getAppointmentTime)
                .filter(time -> time != null && !time.isEmpty())
                .toList();
    }
}