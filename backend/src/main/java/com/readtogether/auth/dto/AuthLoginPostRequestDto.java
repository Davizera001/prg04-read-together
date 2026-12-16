package com.readtogether.auth.dto;

import jakarta.validation.constraints.NotBlank;

public class AuthLoginPostRequestDto {

    @NotBlank(message = "Informe o e-mail.")
    private String email;

    @NotBlank(message = "Informe a senha.")
    private String password;

    public AuthLoginPostRequestDto() {}

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}