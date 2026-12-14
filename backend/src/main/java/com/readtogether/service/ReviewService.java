package com.readtogether.service;

import com.readtogether.dto.PageResponse;
import com.readtogether.dto.ReviewRequest;
import com.readtogether.dto.ReviewResponse;
import com.readtogether.exception.ApiException;
import com.readtogether.model.Review;
import com.readtogether.model.ReviewLike;
import com.readtogether.model.User;
import com.readtogether.repository.ReviewLikeRepository;
import com.readtogether.repository.ReviewRepository;
import com.readtogether.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final ReviewLikeRepository likeRepository;
    private final UserRepository userRepository;
    private final BookService bookService;
    private final UserService userService;
    private final Mapper mapper;

    public ReviewService(ReviewRepository reviewRepository, ReviewLikeRepository likeRepository,
                         UserRepository userRepository, BookService bookService,
                         UserService userService, Mapper mapper) {
        this.reviewRepository = reviewRepository;
        this.likeRepository = likeRepository;
        this.userRepository = userRepository;
        this.bookService = bookService;
        this.userService = userService;
        this.mapper = mapper;
    }

    private Review findById(Long id) {
        return reviewRepository.findById(id).orElseThrow(() -> ApiException.notFound("Avaliação não encontrada."));
    }

    // ---------- listagens (mais recentes primeiro) ----------
    @Transactional(readOnly = true)
    public PageResponse<ReviewResponse> recent(int page, int size, Long meId) {
        return PageResponse.of(reviewRepository.findAll(Pages.newestFirst(page, size)), r -> mapper.review(r, meId));
    }

    @Transactional(readOnly = true)
    public PageResponse<ReviewResponse> byBook(Long bookId, int page, int size, Long meId) {
        bookService.findById(bookId);
        return PageResponse.of(reviewRepository.findByBookId(bookId, Pages.newestFirst(page, size)),
                r -> mapper.review(r, meId));
    }

    @Transactional(readOnly = true)
    public PageResponse<ReviewResponse> byUsername(String username, int page, int size, Long meId) {
        User user = userService.findByUsername(username);
        return PageResponse.of(reviewRepository.findByUserId(user.getId(), Pages.newestFirst(page, size)),
                r -> mapper.review(r, meId));
    }

    @Transactional(readOnly = true)
    public PageResponse<ReviewResponse> mine(Long meId, int page, int size) {
        UserService.requireMe(meId);
        return PageResponse.of(reviewRepository.findByUserId(meId, Pages.newestFirst(page, size)),
                r -> mapper.review(r, meId));
    }

    // ---------- escrita ----------
    @Transactional
    public ReviewResponse create(Long meId, Long bookId, ReviewRequest req) {
        UserService.requireMe(meId);
        var book = bookService.findById(bookId);
        if (reviewRepository.existsByUserIdAndBookId(meId, bookId)) {
            throw ApiException.conflict("Você já avaliou este livro. Edite a avaliação existente.");
        }
        Review review = new Review();
        review.setUser(userRepository.getReferenceById(meId));
        review.setBook(book);
        review.setRating(req.rating());
        review.setComment(req.comment() == null ? "" : req.comment().trim());
        reviewRepository.save(review);
        return mapper.review(review, meId);
    }

    @Transactional
    public ReviewResponse update(Long meId, Long reviewId, ReviewRequest req) {
        UserService.requireMe(meId);
        Review review = findById(reviewId);
        if (!review.getUser().getId().equals(meId)) {
            throw ApiException.forbidden("Você só pode editar as suas próprias avaliações.");
        }
        review.setRating(req.rating());
        review.setComment(req.comment() == null ? "" : req.comment().trim());
        review.setUpdatedAt(LocalDateTime.now());
        reviewRepository.save(review);
        return mapper.review(review, meId);
    }

    @Transactional
    public void delete(Long meId, Long reviewId) {
        UserService.requireMe(meId);
        Review review = findById(reviewId);
        if (!review.getUser().getId().equals(meId)) {
            throw ApiException.forbidden("Você só pode excluir as suas próprias avaliações.");
        }
        likeRepository.deleteByReviewId(reviewId);
        reviewRepository.delete(review);
    }

    // ---------- curtidas ----------
    @Transactional
    public ReviewResponse like(Long meId, Long reviewId) {
        UserService.requireMe(meId);
        Review review = findById(reviewId);
        if (review.getUser().getId().equals(meId)) {
            throw ApiException.badRequest("Você não pode curtir a sua própria avaliação.");
        }
        if (!likeRepository.existsByUserIdAndReviewId(meId, reviewId)) {
            likeRepository.save(new ReviewLike(userRepository.getReferenceById(meId), review));
        }
        return mapper.review(review, meId);
    }

    @Transactional
    public ReviewResponse unlike(Long meId, Long reviewId) {
        UserService.requireMe(meId);
        Review review = findById(reviewId);
        likeRepository.deleteByUserIdAndReviewId(meId, reviewId);
        return mapper.review(review, meId);
    }
}
