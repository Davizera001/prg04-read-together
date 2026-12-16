package com.readtogether.auth.dto;

import com.readtogether.user.dto.UserGetResponseDto;

public class AuthLoginPostResponseDto {

    private UserGetResponseDto user;
    private String token;

    public AuthLoginPostResponseDto() {}

    public AuthLoginPostResponseDto(UserGetResponseDto user, String token) {
        this.user = user;
        this.token = token;
    }

    public UserGetResponseDto getUser() { return user; }
    public void setUser(UserGetResponseDto user) { this.user = user; }
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
}