package com.sc.entity;

import com.sc.enums.UserRole;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Users {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private  Integer userId;
    private String userName;
    private Long phoneNumber;
    private Integer age;
    private String email;
    private  String password;

    @Enumerated(EnumType.STRING)

    private UserRole role;

}
