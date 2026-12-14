package com.readtogether.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ReviewRequest(
        @NotNull(message = "A nota deve ser de 1 a 5 estrelas.")
        @Min(value = 1, message = "A nota deve ser de 1 a 5 estrelas.")
        @Max(value = 5, message = "A nota deve ser de 1 a 5 estrelas.")
        Integer rating,

        @Size(max = 1000, message = "O comentário pode ter no máximo 1000 caracteres.")
        String comment) {}
