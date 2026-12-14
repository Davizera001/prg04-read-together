package com.readtogether.service;

import com.readtogether.dto.BookResponse;
import com.readtogether.dto.ReviewResponse;
import com.readtogether.dto.UserResponse;
import com.readtogether.dto.UserSummary;
import com.readtogether.model.Book;
import com.readtogether.model.Review;
import com.readtogether.model.User;
import com.readtogether.repository.*;
import org.springframework.stereotype.Component;

/**
 * Converte entidades em DTOs (o formato que o frontend consome).
 * Deve ser chamado dentro de uma transação (relacionamentos LAZY).
 * meId = id do usuário autenticado, ou null para visitantes.
 */
@Component
public class Mapper {

    private final ReviewRepository reviewRepository;
    private final UserBookRepository userBookRepository;
    private final FollowRepository followRepository;
    private final ReviewLikeRepository reviewLikeRepository;

    public Mapper(ReviewRepository reviewRepository, UserBookRepository userBookRepository,
                  FollowRepository followRepository, ReviewLikeRepository reviewLikeRepository) {
        this.reviewRepository = reviewRepository;
        this.userBookRepository = userBookRepository;
        this.followRepository = followRepository;
        this.reviewLikeRepository = reviewLikeRepository;
    }

    public UserSummary summary(User u) {
        return new UserSummary(u.getId(), u.getUsername(), u.getName(), u.getAvatarUrl(), u.getCreatedAt());
    }

    public UserResponse user(User u, Long meId) {
        return user(u, meId, false);
    }

    public UserResponse user(User u, Long meId, boolean includeEmail) {
        return new UserResponse(
                u.getId(), u.getUsername(), u.getName(), u.getAvatarUrl(), u.getCreatedAt(),
                u.getBio() == null ? "" : u.getBio(),
                userBookRepository.countByUserId(u.getId()),
                reviewRepository.countByUserId(u.getId()),
                followRepository.countByFollowerId(u.getId()),
                followRepository.countByFollowedId(u.getId()),
                meId != null && followRepository.existsByFollowerIdAndFollowedId(meId, u.getId()),
                includeEmail ? u.getEmail() : null);
    }

    public BookResponse book(Book b, Long meId) {
        long reviewsCount = reviewRepository.countByBookId(b.getId());
        double avg = 0;
        if (reviewsCount > 0) {
            Double raw = reviewRepository.averageRatingByBookId(b.getId());
            avg = raw == null ? 0 : Math.round(raw * 10.0) / 10.0;
        }
        boolean inLibrary = false;
        BookResponse.UserReviewSummary mine = null;
        if (meId != null) {
            inLibrary = userBookRepository.existsByUserIdAndBookId(meId, b.getId());
            mine = reviewRepository.findByUserIdAndBookId(meId, b.getId())
                    .map(r -> new BookResponse.UserReviewSummary(r.getId(), r.getRating(), r.getComment()))
                    .orElse(null);
        }
        return new BookResponse(
                b.getId(), b.getTitle(), b.getAuthor(), b.getIsbn(), b.getDescription(), b.getCoverUrl(),
                b.getYear(), b.getPages(), b.getCategories(), b.getCreatedAt(),
                avg, reviewsCount, userBookRepository.countByBookId(b.getId()), inLibrary, mine);
    }

    public ReviewResponse review(Review r, Long meId) {
        Book b = r.getBook();
        return new ReviewResponse(
                r.getId(), summary(r.getUser()), b.getId(),
                new ReviewResponse.BookSummary(b.getId(), b.getTitle(), b.getAuthor(), b.getCoverUrl()),
                r.getRating(), r.getComment() == null ? "" : r.getComment(),
                reviewLikeRepository.countByReviewId(r.getId()),
                meId != null && reviewLikeRepository.existsByUserIdAndReviewId(meId, r.getId()),
                r.getCreatedAt(), r.getUpdatedAt());
    }
}
