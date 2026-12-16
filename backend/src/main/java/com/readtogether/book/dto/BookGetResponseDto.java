package com.readtogether.book.dto;

import java.time.LocalDateTime;
import java.util.Set;

public class BookGetResponseDto {

    private Long id;
    private String title;
    private String author;
    private String isbn;
    private String description;
    private String coverUrl;
    private Integer year;
    private Integer pages;
    private Set<String> categories;
    private LocalDateTime createdAt;
    private double averageRating;
    private long reviewsCount;
    private long readersCount;
    private boolean inLibrary;
    private BookUserReviewSummaryDto userReview;

    public BookGetResponseDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getCoverUrl() { return coverUrl; }
    public void setCoverUrl(String coverUrl) { this.coverUrl = coverUrl; }
    public Integer getYear() { return year; }
    public void setYear(Integer year) { this.year = year; }
    public Integer getPages() { return pages; }
    public void setPages(Integer pages) { this.pages = pages; }
    public Set<String> getCategories() { return categories; }
    public void setCategories(Set<String> categories) { this.categories = categories; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public double getAverageRating() { return averageRating; }
    public void setAverageRating(double averageRating) { this.averageRating = averageRating; }
    public long getReviewsCount() { return reviewsCount; }
    public void setReviewsCount(long reviewsCount) { this.reviewsCount = reviewsCount; }
    public long getReadersCount() { return readersCount; }
    public void setReadersCount(long readersCount) { this.readersCount = readersCount; }
    public boolean isInLibrary() { return inLibrary; }
    public void setInLibrary(boolean inLibrary) { this.inLibrary = inLibrary; }
    public BookUserReviewSummaryDto getUserReview() { return userReview; }
    public void setUserReview(BookUserReviewSummaryDto userReview) { this.userReview = userReview; }
}