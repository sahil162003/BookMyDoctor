package com.sc.controller;

import com.sc.constants.UserConstant;
import com.sc.entity.Doctor;
import com.sc.entity.dto.*;
import com.sc.service.AppointmentService;
import com.sc.service.DoctorService;
import com.sc.service.UserService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping(path = "/api/userController",produces = MediaType.APPLICATION_JSON_VALUE)
public class UserController {
    private final UserService userService;
    private  final DoctorService doctorService;
private final AppointmentService appointmentService;

    @PostMapping("/register")
    public ResponseEntity<ResponseDto> registerUser(@RequestBody UserRegisterDto userRegisterDto){
        userService.registerUser(userRegisterDto);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new ResponseDto(UserConstant.Status_200,UserConstant.Status_Register,null));
    }
@PostMapping("/login")
    public ResponseEntity<ResponseDto> loginuser(@RequestBody UserLoginDto userLoginDto){
       var response = userService.loginuser(userLoginDto);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new ResponseDto(UserConstant.Status_201,UserConstant.Status_Login,response));
}
    @GetMapping("/search")
    public ResponseEntity<ResponseDto> searchDoctor(@RequestParam String keyword) {
        List<Doctor> doctors = doctorService.searchDoctors(keyword);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new ResponseDto(UserConstant.Status_200, UserConstant.Status_Register, doctors));
    }

    @GetMapping("/doctors/all")
    public ResponseEntity<ResponseDto> getAllDoctors() {
        List<Doctor> doctors = doctorService.getAllDoctors();
        return ResponseEntity
                .status(HttpStatus.OK)
                .body(new ResponseDto(UserConstant.Status_200, "All Doctors Fetched", doctors));
    }

    @GetMapping("/user/{userId}/appointments")
    public ResponseEntity<?> getMyAppointments(@PathVariable Integer userId) {

        List<UserAppointmentDto> list = appointmentService.getAppointmentsForUser(userId);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ResponseDto(UserConstant.Status_200, UserConstant.Status_Fetch, list));
    }
}
