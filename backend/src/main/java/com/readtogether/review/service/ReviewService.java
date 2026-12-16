package com.readtogether.review.service;

import com.readtogether.book.entity.Book;
import com.readtogether.book.service.BookIService;
import com.readtogether.infrastructure.exception.BusinessException;
import com.readtogether.infrastructure.mapper.ObjectMapperUtil;
import com.readtogether.review.dto.ReviewBookSummaryDto;
import com.readtogether.review.dto.ReviewGetResponseDto;
import com.readtogether.review.dto.ReviewPostRequestDto;
import com.readtogether.review.dto.ReviewPutRequestDto;
import com.readtogether.review.entity.Review;
import com.readtogether.review.entity.ReviewLike;
import com.readtogether.review.repository.ReviewLikeRepository;
import com.readtogether.review.repository.ReviewRepository;
import com.readtogether.user.entity.User;
import com.readtogether.user.repository.UserRepository;
import com.readtogether.user.service.UserIService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
public class ReviewService implements ReviewIService {

    private final ReviewRepository reviewRepository;
    private final ReviewLikeRepository likeRepository;
    private final UserRepository userRepository;
    private final BookIService bookService;
    private final UserIService userService;
    private final ObjectMapperUtil objectMapperUtil;

    public ReviewService(ReviewRepository reviewRepository,
                         ReviewLikeRepository likeRepository,
                         UserRepository userRepository,
                         BookIService bookService,
                         UserIService userService,
                         ObjectMapperUtil objectMapperUtil) {
        this.reviewRepository = reviewRepository;
        this.likeRepository = likeRepository;
        this.userRepository = userRepository;
        this.bookService = bookService;
        this.userService = userService;
        this.objectMapperUtil = objectMapperUtil;
    }

    private Review findEntityById(Long id) {
        return reviewRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("Avaliação não encontrada."));
    }

    private ReviewGetResponseDto toResponseDto(Review review, Long meId) {
        return toResponseDtoList(List.of(review), meId).get(0);
    }

    private List<ReviewGetResponseDto> toResponseDtoList(List<Review> reviews, Long meId) {
        if (reviews.isEmpty()) return List.of();

        List<Long> reviewIds = reviews.stream().map(Review::getId).toList();

        Map<Long, Long> likeCounts = new HashMap<>();
        for (Object[] row : likeRepository.countLikesByReviewIds(reviewIds)) {
            likeCounts.put((Long) row[0], ((Number) row[1]).longValue());
        }

        Set<Long> likedIds = meId != null
                ? likeRepository.findLikedReviewIds(meId, reviewIds)
                : Collections.emptySet();

        return reviews.stream().map(review -> {
            Book book = review.getBook();
            ReviewGetResponseDto dto = objectMapperUtil.map(review, ReviewGetResponseDto.class);
            dto.setUser(userService.toSummaryDto(review.getUser()));
            dto.setBookId(book.getId());
            dto.setBook(objectMapperUtil.map(book, ReviewBookSummaryDto.class));
            dto.setComment(review.getComment() == null ? "" : review.getComment());
            dto.setLikesCount(likeCounts.getOrDefault(review.getId(), 0L));
            dto.setLikedByCurrentUser(likedIds.contains(review.getId()));
            return dto;
        }).toList();
    }

    private Page<ReviewGetResponseDto> toPage(Page<Review> page, Long meId) {
        return new PageImpl<>(toResponseDtoList(page.getContent(), meId), page.getPageable(), page.getTotalElements());
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ReviewGetResponseDto> findAllRecent(Pageable pageable, Long meId) {
        return toPage(reviewRepository.findAll(pageable), meId);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ReviewGetResponseDto> findByBook(Long bookId, Pageable pageable, Long meId) {
        bookService.findEntityById(bookId);
        return toPage(reviewRepository.findByBookId(bookId, pageable), meId);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ReviewGetResponseDto> findByUsername(String username, Pageable pageable, Long meId) {
        User user = userService.findEntityByUsername(username);
        return toPage(reviewRepository.findByUserId(user.getId(), pageable), meId);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ReviewGetResponseDto> findMine(Long meId, Pageable pageable) {
        userService.requireAuthenticated(meId);
        return toPage(reviewRepository.findByUserId(meId, pageable), meId);
    }

    @Override
    @Transactional
    public ReviewGetResponseDto save(Long meId, Long bookId, ReviewPostRequestDto request) {
        userService.requireAuthenticated(meId);
        Book book = bookService.findEntityById(bookId);
        if (reviewRepository.existsByUserIdAndBookId(meId, bookId)) {
            throw BusinessException.conflict("Você já avaliou este livro. Edite a avaliação existente.");
        }

        Review review = objectMapperUtil.map(request, Review.class);
        review.setUser(userRepository.getReferenceById(meId));
        review.setBook(book);
        review.setComment(request.getComment() == null ? "" : request.getComment().trim());

        Review saved = reviewRepository.save(review);
        return toResponseDto(saved, meId);
    }

    @Override
    @Transactional
    public ReviewGetResponseDto update(Long meId, Long reviewId, ReviewPutRequestDto request) {
        userService.requireAuthenticated(meId);
        Review review = findEntityById(reviewId);
        if (!review.getUser().getId().equals(meId)) {
            throw BusinessException.forbidden("Você só pode editar as suas próprias avaliações.");
        }
        review.setRating(request.getRating());
        review.setComment(request.getComment() == null ? "" : request.getComment().trim());
        review.setUpdatedAt(LocalDateTime.now());
        reviewRepository.save(review);
        return toResponseDto(review, meId);
    }

    @Override
    @Transactional
    public void delete(Long meId, Long reviewId) {
        userService.requireAuthenticated(meId);
        Review review = findEntityById(reviewId);
        if (!review.getUser().getId().equals(meId)) {
            throw BusinessException.forbidden("Você só pode excluir as suas próprias avaliações.");
        }
        likeRepository.deleteByReviewId(reviewId);
        reviewRepository.delete(review);
    }

    @Override
    @Transactional
    public ReviewGetResponseDto like(Long meId, Long reviewId) {
        userService.requireAuthenticated(meId);
        Review review = findEntityById(reviewId);
        if (review.getUser().getId().equals(meId)) {
            throw BusinessException.badRequest("Você não pode curtir a sua própria avaliação.");
        }
        if (!likeRepository.existsByUserIdAndReviewId(meId, reviewId)) {
            likeRepository.save(new ReviewLike(userRepository.getReferenceById(meId), review));
        }
        return toResponseDto(review, meId);
    }

    @Override
    @Transactional
    public ReviewGetResponseDto unlike(Long meId, Long reviewId) {
        userService.requireAuthenticated(meId);
        Review review = findEntityById(reviewId);
        likeRepository.deleteByUserIdAndReviewId(meId, reviewId);
        return toResponseDto(review, meId);
    }
}