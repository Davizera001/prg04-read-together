package com.readtogether.controller;

import com.readtogether.dto.*;
import com.readtogether.service.BookService;
import com.readtogether.service.ReviewService;
import com.readtogether.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

/**
 * Usuários, perfil, biblioteca pessoal e "seguir".
 * {@code meId} é o id do usuário autenticado (null para visitantes).
 */
@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final BookService bookService;
    private final ReviewService reviewService;

    public UserController(UserService userService, BookService bookService, ReviewService reviewService) {
        this.userService = userService;
        this.bookService = bookService;
        this.reviewService = reviewService;
    }

    // ---------- cadastro e listagem ----------
    /** POST /api/users — { name, username, email, password } */
    @PostMapping
    public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.register(request));
    }

    /** GET /api/users?search=&page=&size= */
    @GetMapping
    public PageResponse<UserResponse> list(@RequestParam(required = false) String search,
                                           @RequestParam(defaultValue = "0") int page,
                                           @RequestParam(defaultValue = "10") int size,
                                           @AuthenticationPrincipal Long meId) {
        return userService.list(search, page, size, meId);
    }

    /** GET /api/users/username/{username} — 200 = em uso | 404 = disponível */
    @GetMapping("/username/{username}")
    public UserSummary usernameLookup(@PathVariable String username) {
        return userService.usernameLookup(username);
    }

    // ---------- o próprio usuário ----------
    @GetMapping("/me")
    public UserResponse me(@AuthenticationPrincipal Long meId) {
        return userService.me(meId);
    }

    /** PUT /api/users/me — { name, bio } */
    @PutMapping("/me")
    public UserResponse updateMe(@AuthenticationPrincipal Long meId, @Valid @RequestBody UpdateProfileRequest request) {
        return userService.updateMe(meId, request);
    }

    @GetMapping("/me/reviews")
    public PageResponse<ReviewResponse> myReviews(@AuthenticationPrincipal Long meId,
                                                  @RequestParam(defaultValue = "0") int page,
                                                  @RequestParam(defaultValue = "10") int size) {
        return reviewService.mine(meId, page, size);
    }

    // ---------- biblioteca ----------
    @GetMapping("/me/books")
    public PageResponse<BookResponse> myLibrary(@AuthenticationPrincipal Long meId,
                                                @RequestParam(defaultValue = "0") int page,
                                                @RequestParam(defaultValue = "12") int size) {
        return bookService.myLibrary(meId, page, size);
    }

    @PutMapping("/me/books/{bookId}")
    public BookResponse addToLibrary(@AuthenticationPrincipal Long meId, @PathVariable Long bookId) {
        return bookService.addToLibrary(meId, bookId);
    }

    @DeleteMapping("/me/books/{bookId}")
    public BookResponse removeFromLibrary(@AuthenticationPrincipal Long meId, @PathVariable Long bookId) {
        return bookService.removeFromLibrary(meId, bookId);
    }

    // ---------- perfil público ----------
    @GetMapping("/{username}")
    public UserResponse getByUsername(@PathVariable String username, @AuthenticationPrincipal Long meId) {
        return userService.getByUsername(username, meId);
    }

    @GetMapping("/{username}/reviews")
    public PageResponse<ReviewResponse> userReviews(@PathVariable String username,
                                                    @RequestParam(defaultValue = "0") int page,
                                                    @RequestParam(defaultValue = "10") int size,
                                                    @AuthenticationPrincipal Long meId) {
        return reviewService.byUsername(username, page, size, meId);
    }

    @GetMapping("/{username}/following")
    public PageResponse<UserResponse> following(@PathVariable String username,
                                                @RequestParam(defaultValue = "0") int page,
                                                @RequestParam(defaultValue = "10") int size,
                                                @AuthenticationPrincipal Long meId) {
        return userService.following(username, page, size, meId);
    }

    // ---------- seguir ----------
    @PostMapping("/{userId}/follow")
    public UserResponse follow(@AuthenticationPrincipal Long meId, @PathVariable Long userId) {
        return userService.follow(meId, userId);
    }

    @DeleteMapping("/{userId}/follow")
    public UserResponse unfollow(@AuthenticationPrincipal Long meId, @PathVariable Long userId) {
        return userService.unfollow(meId, userId);
    }
}
