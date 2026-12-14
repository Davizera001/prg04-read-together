package com.readtogether.repository;

import com.readtogether.model.UserBook;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserBookRepository extends JpaRepository<UserBook, Long> {

    boolean existsByUserIdAndBookId(Long userId, Long bookId);

    void deleteByUserIdAndBookId(Long userId, Long bookId);

    long countByUserId(Long userId);

    long countByBookId(Long bookId);

    Page<UserBook> findByUserId(Long userId, Pageable pageable);
}
