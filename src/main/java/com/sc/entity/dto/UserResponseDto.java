package com.sc.entity.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.RequiredArgsConstructor;


@AllArgsConstructor
@RequiredArgsConstructor
@Data
public class UserResponseDto {
    private  Integer userId;
    private String userName;
    private Long phoneNumber;
    private Integer age;
    private String role;
}
