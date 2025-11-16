package com.sc.service;

import com.sc.entity.dto.CommentDto;
import com.sc.entity.Comment;
import com.sc.entity.dto.CommentMessageDto;

import java.util.List;

public interface CommentService {

    String addComment(CommentDto dto);

    List<Comment> getCommentsForDoctor(Integer doctorId);

    List<CommentMessageDto> getAllComments();

    String deleteComment(Integer commentId);
}
