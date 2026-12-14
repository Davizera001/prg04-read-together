package com.readtogether.dto;

import java.time.LocalDateTime;
import java.util.Set;

public record BookResponse(
        Long id,
        String title,
        String author,
        String isbn,
        String description,
        String coverUrl,
        Integer year,
        Integer pages,
        Set<String> categories,
        LocalDateTime createdAt,
        double averageRating,
        long reviewsCount,
        long readersCount,
        boolean inLibrary,
        UserReviewSummary userReview) {

    /** Avaliação do usuário autenticado sobre este livro (ou null). */
    public record UserReviewSummary(Long id, Integer rating, String comment) {}
}
