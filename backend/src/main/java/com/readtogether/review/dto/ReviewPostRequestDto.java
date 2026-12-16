package com.readtogether.review.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class ReviewPostRequestDto {

    @NotNull(message = "A nota deve ser de 1 a 5 estrelas.")
    @Min(value = 1, message = "A nota deve ser de 1 a 5 estrelas.")
    @Max(value = 5, message = "A nota deve ser de 1 a 5 estrelas.")
    private Integer rating;

    @Size(max = 1000, message = "O comentário pode ter no máximo 1000 caracteres.")
    private String comment;

    public ReviewPostRequestDto() {}

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}