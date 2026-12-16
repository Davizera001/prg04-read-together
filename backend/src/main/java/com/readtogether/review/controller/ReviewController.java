package com.readtogether.review.controller;

import com.readtogether.review.dto.ReviewGetResponseDto;
import com.readtogether.review.dto.ReviewPostRequestDto;
import com.readtogether.review.dto.ReviewPutRequestDto;
import com.readtogether.review.service.ReviewIService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewIService reviewService;

    public ReviewController(ReviewIService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping
    public ResponseEntity<Page<ReviewGetResponseDto>> findAllRecent(
            @PageableDefault(size = 5, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable,
            @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(reviewService.findAllRecent(pageable, meId));
    }

    @PutMapping("/{reviewId}")
    public ResponseEntity<ReviewGetResponseDto> update(@PathVariable Long reviewId,
                                                       @Valid @RequestBody ReviewPutRequestDto request,
                                                       @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(reviewService.update(meId, reviewId, request));
    }

    @DeleteMapping("/{reviewId}")
    public ResponseEntity<Void> delete(@PathVariable Long reviewId,
                                       @AuthenticationPrincipal Long meId) {
        reviewService.delete(meId, reviewId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{reviewId}/likes")
    public ResponseEntity<ReviewGetResponseDto> like(@PathVariable Long reviewId,
                                                     @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(reviewService.like(meId, reviewId));
    }

    @DeleteMapping("/{reviewId}/likes")
    public ResponseEntity<ReviewGetResponseDto> unlike(@PathVariable Long reviewId,
                                                       @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(reviewService.unlike(meId, reviewId));
    }
}