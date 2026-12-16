package com.readtogether.auth.service;

import com.readtogether.auth.dto.AuthLoginPostRequestDto;
import com.readtogether.auth.dto.AuthLoginPostResponseDto;

public interface AuthIService {
    AuthLoginPostResponseDto login(AuthLoginPostRequestDto request);
}