package com.readtogether.review.dto;

import com.readtogether.user.dto.UserSummaryGetResponseDto;

import java.time.LocalDateTime;

public class ReviewGetResponseDto {

    private Long id;
    private UserSummaryGetResponseDto user;
    private Long bookId;
    private ReviewBookSummaryDto book;
    private Integer rating;
    private String comment;
    private long likesCount;
    private boolean likedByCurrentUser;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public ReviewGetResponseDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public UserSummaryGetResponseDto getUser() { return user; }
    public void setUser(UserSummaryGetResponseDto user) { this.user = user; }
    public Long getBookId() { return bookId; }
    public void setBookId(Long bookId) { this.bookId = bookId; }
    public ReviewBookSummaryDto getBook() { return book; }
    public void setBook(ReviewBookSummaryDto book) { this.book = book; }
    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
    public long getLikesCount() { return likesCount; }
    public void setLikesCount(long likesCount) { this.likesCount = likesCount; }
    public boolean isLikedByCurrentUser() { return likedByCurrentUser; }
    public void setLikedByCurrentUser(boolean likedByCurrentUser) { this.likedByCurrentUser = likedByCurrentUser; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}