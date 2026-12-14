package com.readtogether.service;

import com.readtogether.dto.BookResponse;
import com.readtogether.dto.PageResponse;
import com.readtogether.dto.StatsResponse;
import com.readtogether.exception.ApiException;
import com.readtogether.model.Book;
import com.readtogether.model.UserBook;
import com.readtogether.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookService {

    private final BookRepository bookRepository;
    private final UserBookRepository userBookRepository;
    private final UserRepository userRepository;
    private final ReviewRepository reviewRepository;
    private final Mapper mapper;

    public BookService(BookRepository bookRepository, UserBookRepository userBookRepository,
                       UserRepository userRepository, ReviewRepository reviewRepository, Mapper mapper) {
        this.bookRepository = bookRepository;
        this.userBookRepository = userBookRepository;
        this.userRepository = userRepository;
        this.reviewRepository = reviewRepository;
        this.mapper = mapper;
    }

    Book findById(Long id) {
        return bookRepository.findById(id).orElseThrow(() -> ApiException.notFound("Livro não encontrado."));
    }

    // ---------- catálogo ----------
    /** sort: "createdAt,desc" (padrão) | "title,asc" | "averageRating,desc" */
    @Transactional(readOnly = true)
    public PageResponse<BookResponse> list(String search, String category, String sort, int page, int size, Long meId) {
        String pattern = "%" + (search == null ? "" : search.trim().toLowerCase()) + "%";
        String cat = category == null ? "" : category.trim();

        String[] parts = (sort == null || sort.isBlank() ? "createdAt,desc" : sort).split(",");
        String field = parts[0].trim();
        boolean asc = parts.length > 1 && parts[1].trim().equalsIgnoreCase("asc");
        Sort.Direction dir = asc ? Sort.Direction.ASC : Sort.Direction.DESC;

        PageRequest plain = Pages.of(page, size);
        Page<Book> result = switch (field) {
            case "averageRating" -> asc
                    ? bookRepository.searchByRatingAsc(pattern, cat, plain)
                    : bookRepository.searchByRatingDesc(pattern, cat, plain);
            case "title" -> bookRepository.search(pattern, cat,
                    PageRequest.of(plain.getPageNumber(), plain.getPageSize(), Sort.by(dir, "title").and(Sort.by("id"))));
            default -> bookRepository.search(pattern, cat,
                    PageRequest.of(plain.getPageNumber(), plain.getPageSize(), Sort.by(dir, "createdAt").and(Sort.by(dir, "id"))));
        };
        return PageResponse.of(result, b -> mapper.book(b, meId));
    }

    @Transactional(readOnly = true)
    public BookResponse get(Long id, Long meId) {
        return mapper.book(findById(id), meId);
    }

    @Transactional(readOnly = true)
    public StatsResponse stats() {
        return new StatsResponse(bookRepository.count(), userRepository.count(), reviewRepository.count());
    }

    // ---------- biblioteca pessoal ----------
    @Transactional(readOnly = true)
    public PageResponse<BookResponse> myLibrary(Long meId, int page, int size) {
        UserService.requireMe(meId);
        return PageResponse.of(userBookRepository.findByUserId(meId, Pages.newestFirst(page, size)),
                ub -> mapper.book(ub.getBook(), meId));
    }

    @Transactional
    public BookResponse addToLibrary(Long meId, Long bookId) {
        UserService.requireMe(meId);
        Book book = findById(bookId);
        if (!userBookRepository.existsByUserIdAndBookId(meId, bookId)) {
            userBookRepository.save(new UserBook(userRepository.getReferenceById(meId), book));
        }
        return mapper.book(book, meId);
    }

    @Transactional
    public BookResponse removeFromLibrary(Long meId, Long bookId) {
        UserService.requireMe(meId);
        Book book = findById(bookId);
        userBookRepository.deleteByUserIdAndBookId(meId, bookId);
        return mapper.book(book, meId);
    }
}
