package com.readtogether.dto;

import java.time.LocalDateTime;

/** O frontend exibe o campo "message". */
public record ErrorResponse(int status, String error, String message, LocalDateTime timestamp) {}
