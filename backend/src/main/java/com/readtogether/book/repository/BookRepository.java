package com.readtogether.book.repository;

import com.readtogether.book.entity.Book;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface BookRepository extends JpaRepository<Book, Long> {

    String FILTER = "(lower(b.title) like :pattern or lower(b.author) like :pattern or coalesce(b.isbn, '') like :pattern)"
            + " and (:category = '' or exists (select 1 from Book bc join bc.categories c where bc = b and c = :category))";

    String AVG = "(select coalesce(avg(r.rating), 0.0) from Review r where r.book = b)";
    String CNT = "(select count(r2) from Review r2 where r2.book = b)";

    /** Ordenação por propriedade (title, createdAt...) vem do Pageable. */
    @Query(value = "select b from Book b where " + FILTER,
            countQuery = "select count(b) from Book b where " + FILTER)
    Page<Book> search(@Param("pattern") String pattern, @Param("category") String category, Pageable pageable);

    @Query(value = "select b from Book b where " + FILTER + " order by " + AVG + " desc, " + CNT + " desc, b.id asc",
            countQuery = "select count(b) from Book b where " + FILTER)
    Page<Book> searchByRatingDesc(@Param("pattern") String pattern, @Param("category") String category, Pageable pageable);

    @Query(value = "select b from Book b where " + FILTER + " order by " + AVG + " asc, " + CNT + " asc, b.id asc",
            countQuery = "select count(b) from Book b where " + FILTER)
    Page<Book> searchByRatingAsc(@Param("pattern") String pattern, @Param("category") String category, Pageable pageable);
}
