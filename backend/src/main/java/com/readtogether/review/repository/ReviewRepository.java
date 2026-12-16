package com.readtogether.review.repository;

import com.readtogether.review.entity.Review;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    @Override
    @EntityGraph(attributePaths = {"user", "book"})
    Page<Review> findAll(Pageable pageable);

    @EntityGraph(attributePaths = {"user", "book"})
    Page<Review> findByBookId(Long bookId, Pageable pageable);

    @EntityGraph(attributePaths = {"user", "book"})
    Page<Review> findByUserId(Long userId, Pageable pageable);

    Optional<Review> findByUserIdAndBookId(Long userId, Long bookId);

    List<Review> findByUserIdAndBookIdIn(Long userId, Collection<Long> bookIds);

    boolean existsByUserIdAndBookId(Long userId, Long bookId);

    long countByBookId(Long bookId);

    long countByUserId(Long userId);

    @Query("select coalesce(avg(r.rating), 0.0) from Review r where r.book.id = :bookId")
    Double averageRatingByBookId(@Param("bookId") Long bookId);

    @Query("select r.book.id, count(r), coalesce(avg(r.rating), 0.0) from Review r where r.book.id in :bookIds group by r.book.id")
    List<Object[]> getStatsByBookIds(@Param("bookIds") Collection<Long> bookIds);
}