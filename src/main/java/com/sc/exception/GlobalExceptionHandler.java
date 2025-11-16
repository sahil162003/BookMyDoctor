package com.sc.exception;

import com.sc.entity.dto.ExceptionResponseDto;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.context.request.WebRequest;

import java.time.LocalDateTime;

@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(UserAlreadyExistsException.class)
    public ResponseEntity<ExceptionResponseDto> UserAlreadyExists(UserAlreadyExistsException userAlreadyExistsException, WebRequest webRequest){

        ExceptionResponseDto exceptionResponseDto =new ExceptionResponseDto(
                webRequest.getDescription(true),
                HttpStatus.BAD_REQUEST,
                userAlreadyExistsException.getMessage(),
                LocalDateTime.now());

        return new ResponseEntity<>(exceptionResponseDto, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ExceptionResponseDto> handleUserNotFound(
            UserNotFoundException ex,
            WebRequest request) {

        ExceptionResponseDto response = new ExceptionResponseDto(
                request.getDescription(false),
                HttpStatus.NOT_FOUND,
                ex.getMessage(),
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }
    @ExceptionHandler(InvalidCredentialsException.class)
    public ResponseEntity<ExceptionResponseDto> handleInvalidCredentials(
            InvalidCredentialsException ex,
            WebRequest request) {

        ExceptionResponseDto response = new ExceptionResponseDto(
                request.getDescription(false),
                HttpStatus.UNAUTHORIZED,
                ex.getMessage(),
                LocalDateTime.now()
        );

        return new ResponseEntity<>(response, HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(InvalidException.class)
    public ResponseEntity<ExceptionResponseDto> handleInvalidException(
            InvalidException ex,
            WebRequest request
    ) {
        ExceptionResponseDto dto = new ExceptionResponseDto(
                request.getDescription(false),
                HttpStatus.BAD_REQUEST,
                ex.getMessage(),
                LocalDateTime.now()
        );

        return new ResponseEntity<>(dto, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ExceptionResponseDto> handleResourceNotFound(ResourceNotFoundException ex,
                                                                       WebRequest webRequest) {

        ExceptionResponseDto dto = new ExceptionResponseDto(
                webRequest.getDescription(false),
                HttpStatus.NOT_FOUND,
                ex.getMessage(),
                LocalDateTime.now()
        );

        return new ResponseEntity<>(dto, HttpStatus.NOT_FOUND);
    }
    @ExceptionHandler(DoctorLoginException.class)
    public ResponseEntity<ExceptionResponseDto> handleDoctorLoginException(
            DoctorLoginException ex,
            WebRequest request
    ) {
        ExceptionResponseDto dto = new ExceptionResponseDto(
                request.getDescription(false),
                HttpStatus.BAD_REQUEST,
                ex.getMessage(),
                LocalDateTime.now()
        );

        return new ResponseEntity<>(dto, HttpStatus.BAD_REQUEST);
    }

}
