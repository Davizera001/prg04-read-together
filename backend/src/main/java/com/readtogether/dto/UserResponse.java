package com.readtogether.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

import java.time.LocalDateTime;

/** Perfil de usuário. O e-mail só é preenchido para o próprio usuário (login, /me). */
public record UserResponse(
        Long id,
        String username,
        String name,
        String avatarUrl,
        LocalDateTime createdAt,
        String bio,
        long booksCount,
        long reviewsCount,
        long followingCount,
        long followersCount,
        boolean followedByCurrentUser,
        @JsonInclude(JsonInclude.Include.NON_NULL) String email) {}
