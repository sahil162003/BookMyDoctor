package com.sc.exception;

public class DoctorLoginException extends RuntimeException{
    public DoctorLoginException(String message) {
        super(message);
    }
}
