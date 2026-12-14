package com.readtogether.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Informe seu nome de exibição.")
        @Size(min = 2, max = 100, message = "O nome deve ter entre 2 e 100 caracteres.")
        String name,

        @NotBlank(message = "Informe um nome de usuário.")
        @Pattern(regexp = "^[A-Za-z0-9_]{3,20}$", message = "Use de 3 a 20 letras, números ou \"_\" no nome de usuário.")
        String username,

        @NotBlank(message = "Informe um e-mail.")
        @Email(message = "Informe um e-mail válido.")
        @Size(max = 150, message = "O e-mail pode ter no máximo 150 caracteres.")
        String email,

        @NotBlank(message = "Informe uma senha.")
        @Size(min = 6, max = 72, message = "A senha deve ter entre 6 e 72 caracteres.")
        String password) {}
