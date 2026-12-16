package com.readtogether.user.controller;

import com.readtogether.book.dto.BookGetResponseDto;
import com.readtogether.book.service.BookIService;
import com.readtogether.review.dto.ReviewGetResponseDto;
import com.readtogether.review.service.ReviewIService;
import com.readtogether.user.dto.UserGetResponseDto;
import com.readtogether.user.dto.UserPostRequestDto;
import com.readtogether.user.dto.UserPutRequestDto;
import com.readtogether.user.dto.UserSummaryGetResponseDto;
import com.readtogether.user.service.UserIService;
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
@RequestMapping("/api/users")
public class UserController {

    private final UserIService userService;
    private final BookIService bookService;
    private final ReviewIService reviewService;

    public UserController(UserIService userService, BookIService bookService, ReviewIService reviewService) {
        this.userService = userService;
        this.bookService = bookService;
        this.reviewService = reviewService;
    }

    @PostMapping
    public ResponseEntity<UserGetResponseDto> save(@Valid @RequestBody UserPostRequestDto request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.save(request));
    }

    @GetMapping
    public ResponseEntity<Page<UserGetResponseDto>> findAll(
            @RequestParam(required = false) String search,
            @PageableDefault(size = 10) Pageable pageable,
            @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(userService.findAll(search, pageable, meId));
    }

    @GetMapping("/username/{username}")
    public ResponseEntity<UserSummaryGetResponseDto> usernameLookup(@PathVariable String username) {
        return ResponseEntity.ok(userService.findSummaryByUsername(username));
    }

    @GetMapping("/me")
    public ResponseEntity<UserGetResponseDto> me(@AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(userService.findMe(meId));
    }

    @PutMapping("/me")
    public ResponseEntity<UserGetResponseDto> updateMe(@AuthenticationPrincipal Long meId,
                                                       @Valid @RequestBody UserPutRequestDto request) {
        return ResponseEntity.ok(userService.updateMe(meId, request));
    }

    @GetMapping("/me/reviews")
    public ResponseEntity<Page<ReviewGetResponseDto>> myReviews(
            @AuthenticationPrincipal Long meId,
            @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(reviewService.findMine(meId, pageable));
    }

    @GetMapping("/me/books")
    public ResponseEntity<Page<BookGetResponseDto>> myLibrary(
            @AuthenticationPrincipal Long meId,
            @PageableDefault(size = 12, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(bookService.findMyLibrary(meId, pageable));
    }

    @PutMapping("/me/books/{bookId}")
    public ResponseEntity<BookGetResponseDto> addToLibrary(@AuthenticationPrincipal Long meId,
                                                           @PathVariable Long bookId) {
        return ResponseEntity.ok(bookService.addToLibrary(meId, bookId));
    }

    @DeleteMapping("/me/books/{bookId}")
    public ResponseEntity<BookGetResponseDto> removeFromLibrary(@AuthenticationPrincipal Long meId,
                                                                @PathVariable Long bookId) {
        return ResponseEntity.ok(bookService.removeFromLibrary(meId, bookId));
    }

    @GetMapping("/{username}")
    public ResponseEntity<UserGetResponseDto> getByUsername(@PathVariable String username,
                                                            @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(userService.findByUsername(username, meId));
    }

    @GetMapping("/{username}/reviews")
    public ResponseEntity<Page<ReviewGetResponseDto>> userReviews(
            @PathVariable String username,
            @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable,
            @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(reviewService.findByUsername(username, pageable, meId));
    }

    @GetMapping("/{username}/following")
    public ResponseEntity<Page<UserGetResponseDto>> following(
            @PathVariable String username,
            @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable,
            @AuthenticationPrincipal Long meId) {
        return ResponseEntity.ok(userService.findFollowing(username, pageable, meId));
    }

    @PostMapping("/{userId}/follow")
    public ResponseEntity<UserGetResponseDto> follow(@AuthenticationPrincipal Long meId,
                                                     @PathVariable Long userId) {
        return ResponseEntity.ok(userService.follow(meId, userId));
    }

    @DeleteMapping("/{userId}/follow")
    public ResponseEntity<UserGetResponseDto> unfollow(@AuthenticationPrincipal Long meId,
                                                       @PathVariable Long userId) {
        return ResponseEntity.ok(userService.unfollow(meId, userId));
    }
}