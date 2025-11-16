package com.sc.service;

import com.sc.entity.dto.LoginResponseDto;
import com.sc.entity.dto.UserLoginDto;
import com.sc.entity.dto.UserRegisterDto;
import com.sc.entity.dto.UserResponseDto;

public interface UserService {

    void registerUser(UserRegisterDto userRegisterDto);

    LoginResponseDto loginuser(UserLoginDto userLoginDto);
}
