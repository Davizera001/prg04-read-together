package com.readtogether.book.controller;

import com.readtogether.book.dto.BookGetResponseDto;
import com.readtogether.book.dto.BookPostRequestDto;
import com.readtogether.book.dto.StatsGetResponseDto;
import com.readtogether.book.service.BookIService;
import com.readtogether.review.dto.ReviewGetResponseDto;
import com.readtogether.review.dto.ReviewPostRequestDto;
import com.readtogether.review.service.ReviewIService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class BookController {

    private final BookIService bookService;
    private final ReviewIService reviewService;

    public BookController(BookIService bookService, ReviewIService reviewService) {
        this.bookService = bookService;
        this.reviewService = reviewService;
    }

    @GetMapping("/books")
    public ResponseEntity<Page<BookGetResponseDto>> findAll(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category,
            @PageableDefault(size = 12, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable,
            @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(bookService.findAll(search, category, pageable, meId));
    }

    @PostMapping("/books")
    public ResponseEntity<BookGetResponseDto> createBook(@Valid @RequestBody BookPostRequestDto request,
                                                         @AuthenticationPrincipal Long meId) {
        return ResponseEntity.status(HttpStatus.CREATED).body(bookService.createBook(meId, request));
    }

    @GetMapping("/books/{id}")
    public ResponseEntity<BookGetResponseDto> findById(@PathVariable Long id,
                                                       @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(bookService.findById(id, meId));
    }

    @GetMapping("/books/{id}/reviews")
    public ResponseEntity<Page<ReviewGetResponseDto>> findBookReviews(
            @PathVariable Long id,
            @PageableDefault(size = 5, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable,
            @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(reviewService.findByBook(id, pageable, meId));
    }

    @PostMapping("/books/{id}/reviews")
    public ResponseEntity<ReviewGetResponseDto> saveReview(@PathVariable Long id,
                                                           @Valid @RequestBody ReviewPostRequestDto request,
                                                           @AuthenticationPrincipal Long meId) {
        return ResponseEntity.status(HttpStatus.CREATED).body(reviewService.save(meId, id, request));
    }

    @GetMapping("/stats")
    public ResponseEntity<StatsGetResponseDto> stats() {
        return ResponseEntity.ok(bookService.getStats());
    }
}