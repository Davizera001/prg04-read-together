package com.readtogether.book.service;

import com.readtogether.book.dto.BookGetResponseDto;
import com.readtogether.book.dto.BookPostRequestDto;
import com.readtogether.book.dto.BookUserReviewSummaryDto;
import com.readtogether.book.dto.StatsGetResponseDto;
import com.readtogether.book.entity.Book;
import com.readtogether.book.entity.UserBook;
import com.readtogether.book.repository.BookRepository;
import com.readtogether.book.repository.UserBookRepository;
import com.readtogether.infrastructure.exception.BusinessException;
import com.readtogether.infrastructure.mapper.ObjectMapperUtil;
import com.readtogether.review.repository.ReviewRepository;
import com.readtogether.user.entity.User;
import com.readtogether.user.repository.UserRepository;
import com.readtogether.user.service.UserIService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class BookService implements BookIService {

    private static final String ADMIN_USERNAME = "davichan";
    private static final String ADMIN_EMAIL = "20242ireads0015@ifba.edu.br";

    private final BookRepository bookRepository;
    private final UserBookRepository userBookRepository;
    private final UserRepository userRepository;
    private final ReviewRepository reviewRepository;
    private final UserIService userService;
    private final ObjectMapperUtil objectMapperUtil;

    public BookService(BookRepository bookRepository,
                       UserBookRepository userBookRepository,
                       UserRepository userRepository,
                       ReviewRepository reviewRepository,
                       UserIService userService,
                       ObjectMapperUtil objectMapperUtil) {
        this.bookRepository = bookRepository;
        this.userBookRepository = userBookRepository;
        this.userRepository = userRepository;
        this.reviewRepository = reviewRepository;
        this.userService = userService;
        this.objectMapperUtil = objectMapperUtil;
    }

    @Override
    public Book findEntityById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("Livro não encontrado."));
    }

    @Override
    public BookGetResponseDto toResponseDto(Book book, Long meId) {
        return toResponseDtoList(List.of(book), meId).get(0);
    }

    private List<BookGetResponseDto> toResponseDtoList(List<Book> books, Long meId) {
        if (books.isEmpty()) return List.of();

        List<Long> bookIds = books.stream().map(Book::getId).toList();

        Map<Long, Long> reviewCounts = new HashMap<>();
        Map<Long, Double> avgRatings = new HashMap<>();
        for (Object[] row : reviewRepository.getStatsByBookIds(bookIds)) {
            Long id = (Long) row[0];
            long count = ((Number) row[1]).longValue();
            double avg = row[2] == null ? 0.0 : Math.round(((Number) row[2]).doubleValue() * 10.0) / 10.0;
            reviewCounts.put(id, count);
            avgRatings.put(id, avg);
        }

        Map<Long, Long> readerCounts = new HashMap<>();
        for (Object[] row : userBookRepository.countReadersByBookIds(bookIds)) {
            readerCounts.put((Long) row[0], ((Number) row[1]).longValue());
        }

        Set<Long> inLibraryIds = meId != null
                ? userBookRepository.findBookIdsInLibrary(meId, bookIds)
                : Collections.emptySet();

        Map<Long, BookUserReviewSummaryDto> userReviews = meId != null
                ? reviewRepository.findByUserIdAndBookIdIn(meId, bookIds).stream()
                .collect(Collectors.toMap(
                        r -> r.getBook().getId(),
                        r -> new BookUserReviewSummaryDto(r.getId(), r.getRating(), r.getComment())))
                : Collections.emptyMap();

        return books.stream().map(book -> {
            BookGetResponseDto dto = objectMapperUtil.map(book, BookGetResponseDto.class);
            long count = reviewCounts.getOrDefault(book.getId(), 0L);
            dto.setReviewsCount(count);
            dto.setAverageRating(count > 0 ? avgRatings.getOrDefault(book.getId(), 0.0) : 0.0);
            dto.setReadersCount(readerCounts.getOrDefault(book.getId(), 0L));
            dto.setInLibrary(inLibraryIds.contains(book.getId()));
            dto.setUserReview(userReviews.get(book.getId()));
            return dto;
        }).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public Page<BookGetResponseDto> findAll(String search, String category, Pageable pageable, Long meId) {
        String pattern = "%" + (search == null ? "" : search.trim().toLowerCase()) + "%";
        String cat = category == null ? "" : category.trim();

        Sort.Order ratingOrder = pageable.getSort().getOrderFor("averageRating");
        Page<Book> result;
        if (ratingOrder != null) {
            Pageable unsorted = PageRequest.of(pageable.getPageNumber(), pageable.getPageSize());
            result = ratingOrder.isAscending()
                    ? bookRepository.searchByRatingAsc(pattern, cat, unsorted)
                    : bookRepository.searchByRatingDesc(pattern, cat, unsorted);
        } else {
            result = bookRepository.search(pattern, cat, pageable);
        }
        List<BookGetResponseDto> dtos = toResponseDtoList(result.getContent(), meId);
        return new PageImpl<>(dtos, result.getPageable(), result.getTotalElements());
    }

    @Override
    @Transactional(readOnly = true)
    public BookGetResponseDto findById(Long id, Long meId) {
        return toResponseDto(findEntityById(id), meId);
    }

    @Override
    @Transactional
    public BookGetResponseDto createBook(Long meId, BookPostRequestDto request) {
        User currentUser = userService.findEntityById(userService.requireAuthenticated(meId));
        boolean isAdmin = ADMIN_USERNAME.equalsIgnoreCase(currentUser.getUsername())
                || ADMIN_EMAIL.equalsIgnoreCase(currentUser.getEmail());
        if (!isAdmin) {
            throw BusinessException.forbidden("Apenas o administrador pode cadastrar novos livros.");
        }

        Book book = new Book();
        book.setTitle(request.getTitle().trim());
        book.setAuthor(request.getAuthor().trim());
        String isbn = request.getIsbn() == null ? null : request.getIsbn().trim();
        book.setIsbn(isbn != null && !isbn.isEmpty() ? isbn : null);
        book.setYear(request.getYear());
        book.setPages(request.getPages());
        String cover = request.getCoverUrl() == null ? null : request.getCoverUrl().trim();
        book.setCoverUrl(cover != null && !cover.isEmpty() ? cover : null);
        String desc = request.getDescription() == null ? null : request.getDescription().trim();
        book.setDescription(desc != null && !desc.isEmpty() ? desc : null);
        if (request.getCategories() != null && !request.getCategories().isEmpty()) {
            book.setCategories(new LinkedHashSet<>(request.getCategories()));
        }

        Book saved = bookRepository.save(book);
        return toResponseDto(saved, meId);
    }

    @Override
    @Transactional(readOnly = true)
    public StatsGetResponseDto getStats() {
        return new StatsGetResponseDto(bookRepository.count(), userRepository.count(), reviewRepository.count());
    }

    @Override
    @Transactional(readOnly = true)
    public Page<BookGetResponseDto> findMyLibrary(Long meId, Pageable pageable) {
        userService.requireAuthenticated(meId);
        Page<UserBook> page = userBookRepository.findByUserId(meId, pageable);
        List<Book> books = page.getContent().stream().map(UserBook::getBook).toList();
        return new PageImpl<>(toResponseDtoList(books, meId), page.getPageable(), page.getTotalElements());
    }

    @Override
    @Transactional
    public BookGetResponseDto addToLibrary(Long meId, Long bookId) {
        userService.requireAuthenticated(meId);
        Book book = findEntityById(bookId);
        if (!userBookRepository.existsByUserIdAndBookId(meId, bookId)) {
            userBookRepository.save(new UserBook(userRepository.getReferenceById(meId), book));
        }
        return toResponseDto(book, meId);
    }

    @Override
    @Transactional
    public BookGetResponseDto removeFromLibrary(Long meId, Long bookId) {
        userService.requireAuthenticated(meId);
        Book book = findEntityById(bookId);
        userBookRepository.deleteByUserIdAndBookId(meId, bookId);
        return toResponseDto(book, meId);
    }
}