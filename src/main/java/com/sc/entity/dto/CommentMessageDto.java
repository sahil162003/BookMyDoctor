package com.sc.entity.dto;

import lombok.Data;

@Data
public class CommentMessageDto {
    private Integer commentId;
    private Integer userId;
    private String userName;
    private Integer doctorId;
    private String doctorName;
    private String message;
}
