package com.readtogether.infrastructure.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.readtogether.book.entity.Book;
import com.readtogether.book.entity.UserBook;
import com.readtogether.book.repository.BookRepository;
import com.readtogether.book.repository.UserBookRepository;
import com.readtogether.review.entity.Review;
import com.readtogether.review.entity.ReviewLike;
import com.readtogether.review.repository.ReviewLikeRepository;
import com.readtogether.review.repository.ReviewRepository;
import com.readtogether.user.entity.Follow;
import com.readtogether.user.entity.User;
import com.readtogether.user.repository.FollowRepository;
import com.readtogether.user.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionTemplate;

import java.io.InputStream;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;

@Component
public class DataLoader implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataLoader.class);

    public record SeedUser(Long id, String name, String username, String email, String bio, LocalDateTime createdAt) {}
    public record SeedBook(Long id, String title, String author, String isbn, String description, String coverUrl,
                           Integer year, Integer pages, List<String> categories, LocalDateTime createdAt) {}
    public record SeedReview(Long id, Long userId, Long bookId, Integer rating, String comment, LocalDateTime createdAt) {}
    public record SeedLike(Long userId, Long reviewId) {}
    public record SeedFollow(Long followerId, Long followedId) {}
    public record SeedLibrary(Long userId, Long bookId) {}
    public record SeedData(List<SeedUser> users, List<SeedBook> books, List<SeedReview> reviews,
                           List<SeedLike> likes, List<SeedFollow> follows, List<SeedLibrary> library) {}

    private final UserRepository userRepository;
    private final BookRepository bookRepository;
    private final ReviewRepository reviewRepository;
    private final ReviewLikeRepository likeRepository;
    private final FollowRepository followRepository;
    private final UserBookRepository userBookRepository;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper objectMapper;
    private final TransactionTemplate tx;
    private final boolean enabled;
    private final String defaultPassword;

    public DataLoader(UserRepository userRepository, BookRepository bookRepository, ReviewRepository reviewRepository,
                      ReviewLikeRepository likeRepository, FollowRepository followRepository,
                      UserBookRepository userBookRepository, PasswordEncoder passwordEncoder,
                      ObjectMapper objectMapper, TransactionTemplate tx,
                      @Value("${app.seed.enabled:true}") boolean enabled,
                      @Value("${app.seed.default-password:123456}") String defaultPassword) {
        this.userRepository = userRepository;
        this.bookRepository = bookRepository;
        this.reviewRepository = reviewRepository;
        this.likeRepository = likeRepository;
        this.followRepository = followRepository;
        this.userBookRepository = userBookRepository;
        this.passwordEncoder = passwordEncoder;
        this.objectMapper = objectMapper;
        this.tx = tx;
        this.enabled = enabled;
        this.defaultPassword = defaultPassword;
    }

    @Override
    public void run(String... args) throws Exception {
        if (!enabled || userRepository.count() > 0 || bookRepository.count() > 0) return;

        SeedData data;
        try (InputStream in = new ClassPathResource("seed/seed.json").getInputStream()) {
            data = objectMapper.readValue(in, SeedData.class);
        }
        tx.executeWithoutResult(status -> load(data));
        log.info("Dados iniciais carregados: {} usuários, {} livros, {} avaliações. Login de teste: lucas@email.com / {}",
                data.users().size(), data.books().size(), data.reviews().size(), defaultPassword);
    }

    private void load(SeedData data) {
        String hash = passwordEncoder.encode(defaultPassword);

        Map<Long, User> users = new HashMap<>();
        for (SeedUser s : data.users()) {
            User u = new User();
            u.setName(s.name());
            u.setUsername(s.username());
            u.setEmail(s.email());
            u.setPassword(hash);
            u.setBio(s.bio() == null ? "" : s.bio());
            u.setCreatedAt(s.createdAt());
            users.put(s.id(), userRepository.save(u));
        }

        Map<Long, Book> books = new HashMap<>();
        for (SeedBook s : data.books()) {
            Book b = new Book();
            b.setTitle(s.title());
            b.setAuthor(s.author());
            b.setIsbn(s.isbn());
            b.setDescription(s.description());
            b.setCoverUrl(s.coverUrl());
            b.setYear(s.year());
            b.setPages(s.pages());
            b.setCategories(new LinkedHashSet<>(s.categories() == null ? List.of() : s.categories()));
            b.setCreatedAt(s.createdAt());
            books.put(s.id(), bookRepository.save(b));
        }

        Map<Long, Review> reviews = new HashMap<>();
        for (SeedReview s : data.reviews()) {
            Review r = new Review();
            r.setUser(users.get(s.userId()));
            r.setBook(books.get(s.bookId()));
            r.setRating(s.rating());
            r.setComment(s.comment());
            r.setCreatedAt(s.createdAt());
            r.setUpdatedAt(s.createdAt());
            reviews.put(s.id(), reviewRepository.save(r));
        }

        for (SeedLike s : data.likes()) {
            likeRepository.save(new ReviewLike(users.get(s.userId()), reviews.get(s.reviewId())));
        }
        for (SeedFollow s : data.follows()) {
            followRepository.save(new Follow(users.get(s.followerId()), users.get(s.followedId())));
        }
        int i = 0;
        for (SeedLibrary s : data.library()) {
            UserBook ub = new UserBook(users.get(s.userId()), books.get(s.bookId()));
            ub.setCreatedAt(LocalDateTime.of(2026, 1, 1, 10, 0).plusMinutes(i++));
            userBookRepository.save(ub);
        }
    }
}