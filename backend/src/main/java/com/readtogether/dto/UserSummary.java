package com.readtogether.dto;

import java.time.LocalDateTime;

public record UserSummary(Long id, String username, String name, String avatarUrl, LocalDateTime createdAt) {}
