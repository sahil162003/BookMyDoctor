package com.sc.entity.dto;

import lombok.Data;

@Data
public class CommentDto {
    private Integer userId;
    private Integer doctorId;
    private String message;
}
