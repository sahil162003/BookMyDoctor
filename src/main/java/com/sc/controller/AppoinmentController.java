package com.sc.controller;

import com.sc.constants.UserConstant;
import com.sc.entity.dto.AppointmentRegisterDto;
import com.sc.entity.dto.ResponseDto;
import com.sc.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping(path = "api/appointments",produces = MediaType.APPLICATION_JSON_VALUE)
public class AppoinmentController {
    private final AppointmentService appointmentService;

    @PostMapping("/book/{doctorId}/{userId}")
    public ResponseEntity<ResponseDto> bookAppointment( @PathVariable Integer doctorId, @PathVariable Integer userId, @RequestBody AppointmentRegisterDto dto){
       String msg= appointmentService.bookAppointment(doctorId, userId, dto);
       return ResponseEntity.status(HttpStatus.CREATED)
               .body(new ResponseDto(UserConstant.Status_204,UserConstant.Status_Fetch,msg));
    }

    @GetMapping("/booked-slots/{doctorId}")
    public ResponseEntity<ResponseDto> getBookedTimeSlots(
            @PathVariable Integer doctorId,
            @RequestParam String date) {
        java.time.LocalDate appointmentDate = java.time.LocalDate.parse(date);
        List<String> bookedSlots = appointmentService.getBookedTimeSlots(doctorId, appointmentDate);
        return ResponseEntity.status(HttpStatus.OK)
                .body(new ResponseDto(UserConstant.Status_200, "Booked slots fetched", bookedSlots));
    }

}
