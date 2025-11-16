package com.sc.controller;

import com.sc.constants.UserConstant;
import com.sc.entity.Comment;
import com.sc.entity.dto.AdminLeaveResponseDto;
import com.sc.entity.dto.AdminLoginDto;
import com.sc.entity.dto.CommentMessageDto;
import com.sc.entity.dto.ResponseDto;
import com.sc.entity.Doctor;
import com.sc.service.AdminService;
import com.sc.service.CommentService;
import com.sc.service.DoctorService;
import com.sc.service.LeaveService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping(path = "/api/admincontroller",produces = MediaType.APPLICATION_JSON_VALUE)

public class AdminController {
    private final AdminService adminService;
    private final LeaveService leaveService;
    private final CommentService commentService;
    private final DoctorService doctorService;

    @PostMapping("/login")
    public ResponseEntity<ResponseDto> loginAdmin(@Valid @RequestBody AdminLoginDto dto) {

        String response = adminService.loginAdmin(dto);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ResponseDto(UserConstant.Status_200, UserConstant.Status_Login, response));
    }


    @PutMapping("/leaves/{leaveId}/approve")
    public ResponseEntity<ResponseDto> approveLeave(@PathVariable Integer leaveId) {

        String msg = leaveService.approveLeave(leaveId);

        return ResponseEntity.status(HttpStatus.CREATED).body(new ResponseDto("200", "Leave Approved", msg));
    }

    @PutMapping("/leaves/{leaveId}/reject")
    public ResponseEntity<ResponseDto> rejectLeave(@PathVariable Integer leaveId) {

        String msg = leaveService.rejectLeave(leaveId);

        return ResponseEntity.status(HttpStatus.CREATED).body(new ResponseDto("200", "Leave Rejected", msg));
    }

    @GetMapping("/leaves/all")
    public ResponseEntity<ResponseDto> getAllLeaves() {

        List<AdminLeaveResponseDto> leaves = leaveService.getAllLeaves();

        return ResponseEntity.status(HttpStatus.OK)
                .body(new ResponseDto(UserConstant.Status_200, "All Leaves Fetched", leaves));
    }

    @GetMapping("/doctor/{doctorId}/comments")
    public ResponseEntity<ResponseDto> getCommentsForDoctor(@PathVariable Integer doctorId) {

        List<Comment> comments = commentService.getCommentsForDoctor(doctorId);

        return ResponseEntity.status(HttpStatus.OK)
                .body(new ResponseDto(UserConstant.Status_200, "Comments Fetched", comments));
    }
    @GetMapping("/admin/all")
    public ResponseEntity<ResponseDto> getAllComments() {

        List<CommentMessageDto> comments = commentService.getAllComments();

        return ResponseEntity.status(HttpStatus.OK)
                .body(new ResponseDto(UserConstant.Status_200,
                        UserConstant.Status_Fetch, comments));
    }

    @DeleteMapping("/comments/{commentId}/delete")
    public ResponseEntity<ResponseDto> deleteComment(@PathVariable Integer commentId) {

        String msg = commentService.deleteComment(commentId);

        return ResponseEntity.status(HttpStatus.OK)
                .body(new ResponseDto(UserConstant.Status_200, "Comment Deleted", msg));
    }

    @GetMapping("/doctors/all")
    public ResponseEntity<ResponseDto> getAllDoctors() {

        List<Doctor> doctors = doctorService.getAllDoctors();

        return ResponseEntity.status(HttpStatus.OK)
                .body(new ResponseDto(UserConstant.Status_200, "All Doctors Fetched", doctors));
    }
}
