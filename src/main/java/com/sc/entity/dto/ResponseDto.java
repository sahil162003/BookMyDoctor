package com.sc.entity.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ResponseDto {
 private  String status_Code;
 private  String status_Msg;
 private Object object;

}
