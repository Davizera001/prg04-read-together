package com.readtogether.auth.controller;

import com.readtogether.auth.dto.AuthLoginPostRequestDto;
import com.readtogether.auth.dto.AuthLoginPostResponseDto;
import com.readtogether.auth.service.AuthIService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthIService authService;

    public AuthController(AuthIService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthLoginPostResponseDto> login(@Valid @RequestBody AuthLoginPostRequestDto request) {
        return ResponseEntity.ok(authService.login(request));
    }
}