package com.sc.service.impl;

import com.sc.entity.Users;
import com.sc.entity.dto.ExceptionResponseDto;
import com.sc.entity.dto.LoginResponseDto;
import com.sc.entity.dto.UserLoginDto;
import com.sc.entity.dto.UserRegisterDto;
import com.sc.entity.dto.UserResponseDto;
import com.sc.exception.InvalidCredentialsException;
import com.sc.exception.UserAlreadyExistsException;
import com.sc.exception.UserNotFoundException;
import com.sc.reposistory.UserReposistory;
import com.sc.service.UserService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserReposistory userReposistory;
    private final ModelMapper modelMapper;

    @Override
    public void registerUser(UserRegisterDto userRegisterDto) {

        if (userReposistory.existsByEmail(userRegisterDto.getEmail())) {
            throw new UserAlreadyExistsException("Email already registered");
        }
        else if (userReposistory.existsByPhoneNumber(userRegisterDto.getPhoneNumber())) {
            throw new UserAlreadyExistsException("Phone number already used");
        }
       else if (userRegisterDto.getPhoneNumber() == null) {
            throw new UserAlreadyExistsException("Phone number cannot be null");
        }
       else {
            Users user = modelMapper.map(userRegisterDto, Users.class);
            userReposistory.save(user);
        }
    }

    @Override
    public LoginResponseDto loginuser(UserLoginDto userLoginDto) {
        Users user = userReposistory.findByEmail(userLoginDto.getEmail());
        if (user == null) {
            throw new UserNotFoundException("User not found with this email: " + userLoginDto.getEmail());
        }
        // Check password
        if (!user.getPassword().equals(userLoginDto.getPassword())) {
            throw new InvalidCredentialsException("Incorrect password");
        }

        return new LoginResponseDto(user.getUserId(), user.getUserName(), "Login successful");
    }
}
