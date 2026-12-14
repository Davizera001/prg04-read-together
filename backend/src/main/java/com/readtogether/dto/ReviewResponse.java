package com.readtogether.dto;

import java.time.LocalDateTime;

public record ReviewResponse(
        Long id,
        UserSummary user,
        Long bookId,
        BookSummary book,
        Integer rating,
        String comment,
        long likesCount,
        boolean likedByCurrentUser,
        LocalDateTime createdAt,
        LocalDateTime updatedAt) {

    public record BookSummary(Long id, String title, String author, String coverUrl) {}
}
