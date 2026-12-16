package com.readtogether.book.repository;

import com.readtogether.book.entity.UserBook;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Set;

public interface UserBookRepository extends JpaRepository<UserBook, Long> {

    boolean existsByUserIdAndBookId(Long userId, Long bookId);

    void deleteByUserIdAndBookId(Long userId, Long bookId);

    long countByUserId(Long userId);

    long countByBookId(Long bookId);

    Page<UserBook> findByUserId(Long userId, Pageable pageable);

    @Query("select ub.book.id, count(ub) from UserBook ub where ub.book.id in :bookIds group by ub.book.id")
    List<Object[]> countReadersByBookIds(@Param("bookIds") Collection<Long> bookIds);

    @Query("select ub.book.id from UserBook ub where ub.user.id = :userId and ub.book.id in :bookIds")
    Set<Long> findBookIdsInLibrary(@Param("userId") Long userId, @Param("bookIds") Collection<Long> bookIds);
}