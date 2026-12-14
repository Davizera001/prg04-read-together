package com.readtogether.controller;

import com.readtogether.dto.*;
import com.readtogether.service.BookService;
import com.readtogether.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class BookController {

    private final BookService bookService;
    private final ReviewService reviewService;

    public BookController(BookService bookService, ReviewService reviewService) {
        this.bookService = bookService;
        this.reviewService = reviewService;
    }

    /** GET /api/books?search=&category=&sort=&page=&size= */
    @GetMapping("/books")
    public PageResponse<BookResponse> list(@RequestParam(required = false) String search,
                                           @RequestParam(required = false) String category,
                                           @RequestParam(required = false) String sort,
                                           @RequestParam(defaultValue = "0") int page,
                                           @RequestParam(defaultValue = "12") int size,
                                           @AuthenticationPrincipal Long meId) {
        return bookService.list(search, category, sort, page, size, meId);
    }

    @GetMapping("/books/{id}")
    public BookResponse get(@PathVariable Long id, @AuthenticationPrincipal Long meId) {
        return bookService.get(id, meId);
    }

    @GetMapping("/books/{id}/reviews")
    public PageResponse<ReviewResponse> reviews(@PathVariable Long id,
                                                @RequestParam(defaultValue = "0") int page,
                                                @RequestParam(defaultValue = "5") int size,
                                                @AuthenticationPrincipal Long meId) {
        return reviewService.byBook(id, page, size, meId);
    }

    /** POST /api/books/{id}/reviews — { rating, comment } */
    @PostMapping("/books/{id}/reviews")
    public ResponseEntity<ReviewResponse> createReview(@PathVariable Long id,
                                                       @Valid @RequestBody ReviewRequest request,
                                                       @AuthenticationPrincipal Long meId) {
        return ResponseEntity.status(HttpStatus.CREATED).body(reviewService.create(meId, id, request));
    }

    /** Extra (usado na faixa de números da página Início): GET /api/stats */
    @GetMapping("/stats")
    public StatsResponse stats() {
        return bookService.stats();
    }
}
