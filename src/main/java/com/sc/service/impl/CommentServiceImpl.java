package com.sc.service.impl;

import com.sc.entity.Comment;
import com.sc.entity.Doctor;
import com.sc.entity.Users;
import com.sc.entity.dto.CommentDto;
import com.sc.entity.dto.CommentMessageDto;
import com.sc.exception.ResourceNotFoundException;
import com.sc.reposistory.CommentReposistory;
import com.sc.reposistory.DoctorReposistory;
import com.sc.reposistory.UserReposistory;
import com.sc.service.CommentService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CommentServiceImpl implements CommentService {

    private final CommentReposistory commentReposistory;
    private final UserReposistory userReposistory;
    private final DoctorReposistory doctorReposistory;
    private final ModelMapper modelMapper;

    @Override
    public String addComment(CommentDto dto) {

        Users user = userReposistory.findById(dto.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Doctor doctor = doctorReposistory.findById(dto.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));

        Comment comment = new Comment();
        comment.setUser(user);
        comment.setDoctor(doctor);
        comment.setMessage(dto.getMessage());

        commentReposistory.save(comment);

        return "Comment Added Successfully";
    }


    @Override
    public List<Comment> getCommentsForDoctor(Integer doctorId) {
        Doctor doctor = doctorReposistory.findById(doctorId)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found"));

        return commentReposistory.findByDoctor(doctor);
    }

    @Override
    public List<CommentMessageDto> getAllComments() {
        return commentReposistory.findAll()
                .stream()
                .map(comment -> {
                    CommentMessageDto dto = new CommentMessageDto();
                    dto.setCommentId(comment.getCommentId());
                    dto.setUserId(comment.getUser().getUserId());
                    dto.setUserName(comment.getUser().getUserName());
                    dto.setDoctorId(comment.getDoctor().getDoctorId());
                    dto.setDoctorName(comment.getDoctor().getDoctorName());
                    dto.setMessage(comment.getMessage());
                    return dto;
                }).toList();
    }

    @Override
    public String deleteComment(Integer commentId) {
        Comment comment = commentReposistory.findById(commentId)
                .orElseThrow(() -> new ResourceNotFoundException("Comment not found with ID: " + commentId));
        
        commentReposistory.delete(comment);
        
        return "Comment deleted successfully";
    }

}
