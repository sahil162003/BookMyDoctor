package com.sc.entity.dto;

import jakarta.validation.constraints.*;
import lombok.Data;


@Data
public class UserRegisterDto {
//    private  Integer userId;

@NotBlank(message = "User name is required")
private String userName;

    @NotNull(message = "Phone number is required")
    @Digits(integer = 10, fraction = 0, message = "Phone number must be 10 digits")
    private Long phoneNumber;

    @NotNull(message = "Age is required")
    @Min(value = 1, message = "Age must be positive")
    private Integer age;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password cannot be empty")
    @Size(min = 4, message = "Password must be at least 4 characters")
    private String password;
    @NotBlank(message = "Role is required")
    private String role;
}


