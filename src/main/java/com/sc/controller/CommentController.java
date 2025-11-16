package com.sc.controller;

import com.sc.entity.dto.CommentDto;
import com.sc.service.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping(value = "/api/commentcontroller",produces = MediaType.APPLICATION_JSON_VALUE)
public class CommentController {
   private final CommentService commentService;

    @PostMapping("/add")
    public ResponseEntity<?> addComment(@RequestBody CommentDto dto) {

        String message = commentService.addComment(dto);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(message);
    }
}
