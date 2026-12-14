package com.readtogether.controller;

import com.readtogether.dto.PageResponse;
import com.readtogether.dto.ReviewRequest;
import com.readtogether.dto.ReviewResponse;
import com.readtogether.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    /** GET /api/reviews?page=&size= — avaliações mais recentes */
    @GetMapping
    public PageResponse<ReviewResponse> recent(@RequestParam(defaultValue = "0") int page,
                                               @RequestParam(defaultValue = "5") int size,
                                               @AuthenticationPrincipal Long meId) {
        return reviewService.recent(page, size, meId);
    }

    /** PUT /api/reviews/{id} — somente o dono */
    @PutMapping("/{reviewId}")
    public ReviewResponse update(@PathVariable Long reviewId, @Valid @RequestBody ReviewRequest request,
                                 @AuthenticationPrincipal Long meId) {
        return reviewService.update(meId, reviewId, request);
    }

    /** DELETE /api/reviews/{id} — somente o dono */
    @DeleteMapping("/{reviewId}")
    public ResponseEntity<Void> delete(@PathVariable Long reviewId, @AuthenticationPrincipal Long meId) {
        reviewService.delete(meId, reviewId);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{reviewId}/likes")
    public ReviewResponse like(@PathVariable Long reviewId, @AuthenticationPrincipal Long meId) {
        return reviewService.like(meId, reviewId);
    }

    @DeleteMapping("/{reviewId}/likes")
    public ReviewResponse unlike(@PathVariable Long reviewId, @AuthenticationPrincipal Long meId) {
        return reviewService.unlike(meId, reviewId);
    }
}
