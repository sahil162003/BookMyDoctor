package com.sc.controller;

import com.sc.constants.UserConstant;
import com.sc.entity.Appointment;
import com.sc.entity.Doctor;
import com.sc.entity.dto.*;
import com.sc.service.AppointmentService;
import com.sc.service.DoctorService;
import com.sc.service.LeaveService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@Validated
@RequestMapping(path = "/api/doctorcontroller",produces = MediaType.APPLICATION_JSON_VALUE)
public class DoctorController {
    private final DoctorService doctorService;
    private final AppointmentService appointmentService;
 private  final LeaveService leaveService;
    @PostMapping("/add")
    public ResponseEntity<ResponseDto> addDoctor(@Valid @RequestBody DoctorRegisterDto dto) {
        doctorService.addDoctor(dto);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new ResponseDto(UserConstant.Status_200, UserConstant.Status_Register, null));
    }
    @GetMapping("/doctor/{doctorId}/appointments")
    public ResponseEntity<ResponseDto> getAppointmentsForDoctor(@PathVariable Integer doctorId) {
        List<DoctorAppointmentDto> appointments = appointmentService.getAppointmentsByDoctorId(doctorId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ResponseDto(UserConstant.Status_200,UserConstant.Status_Fetch,appointments));
    }
    @PostMapping("/login")
    public ResponseEntity<ResponseDto> loginDoctor(@Valid  @RequestBody DoctorLoginDto dto) {

        var response = doctorService.loginDoctor(dto);

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(new ResponseDto(UserConstant.Status_200,
                        UserConstant.Status_Login, response));
    }


    @PostMapping("/doctor/{doctorId}/apply-leave")
    public ResponseEntity<ResponseDto> applyLeave(
            @PathVariable Integer doctorId,
            @Valid @RequestBody LeaveRequestDto dto) {

        String response = leaveService.applyLeave(doctorId, dto);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ResponseDto(UserConstant.Status_200, "Leave Submitted", response));
    }

    @GetMapping("/doctor/{doctorId}/leaves")
    public ResponseEntity<ResponseDto> getLeaves(@PathVariable Integer doctorId) {

        var leaves = leaveService.getDoctorLeaves(doctorId);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ResponseDto(UserConstant.Status_200, "Leaves Fetched", leaves));
    }



}
