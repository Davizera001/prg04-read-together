package com.readtogether.review.service;

import com.readtogether.review.dto.ReviewGetResponseDto;
import com.readtogether.review.dto.ReviewPostRequestDto;
import com.readtogether.review.dto.ReviewPutRequestDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ReviewIService {
    Page<ReviewGetResponseDto> findAllRecent(Pageable pageable, Long meId);
    Page<ReviewGetResponseDto> findByBook(Long bookId, Pageable pageable, Long meId);
    Page<ReviewGetResponseDto> findByUsername(String username, Pageable pageable, Long meId);
    Page<ReviewGetResponseDto> findMine(Long meId, Pageable pageable);

    ReviewGetResponseDto save(Long meId, Long bookId, ReviewPostRequestDto request);
    ReviewGetResponseDto update(Long meId, Long reviewId, ReviewPutRequestDto request);
    void delete(Long meId, Long reviewId);
    ReviewGetResponseDto like(Long meId, Long reviewId);
    ReviewGetResponseDto unlike(Long meId, Long reviewId);
}