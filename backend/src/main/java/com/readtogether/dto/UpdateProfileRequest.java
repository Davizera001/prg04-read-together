package com.readtogether.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
        @NotBlank(message = "Informe um nome de exibição com pelo menos 2 caracteres.")
        @Size(min = 2, max = 100, message = "Informe um nome de exibição com pelo menos 2 caracteres.")
        String name,

        @Size(max = 500, message = "A biografia pode ter no máximo 500 caracteres.")
        String bio) {}
