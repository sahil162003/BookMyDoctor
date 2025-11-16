package com.sc.entity.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class DoctorRegisterDto {
    @NotBlank(message = "Doctor name is required")
    private String doctorName;

    @NotBlank(message = "Specialization is required")
    private String specialization;

    @NotBlank(message = "City is required")
    private String city;

    @NotNull(message = "Experience is required")
    @Min(value = 0, message = "Experience cannot be negative")
    @Max(value = 60, message = "Experience cannot exceed 60 years")
    private Integer experience;

    @NotNull(message = "Fees is required")
    @Min(value = 0, message = "Fees cannot be negative")
    private Integer fees;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 4, message = "Password must be at least 4 characters")
    private String password;
}
