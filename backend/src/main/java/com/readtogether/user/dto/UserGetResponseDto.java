package com.readtogether.user.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

import java.time.LocalDateTime;

public class UserGetResponseDto {

    private Long id;
    private String username;
    private String name;
    private String avatarUrl;
    private LocalDateTime createdAt;
    private String bio;
    private long booksCount;
    private long reviewsCount;
    private long followingCount;
    private long followersCount;
    private boolean followedByCurrentUser;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String email;

    public UserGetResponseDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    public long getBooksCount() { return booksCount; }
    public void setBooksCount(long booksCount) { this.booksCount = booksCount; }
    public long getReviewsCount() { return reviewsCount; }
    public void setReviewsCount(long reviewsCount) { this.reviewsCount = reviewsCount; }
    public long getFollowingCount() { return followingCount; }
    public void setFollowingCount(long followingCount) { this.followingCount = followingCount; }
    public long getFollowersCount() { return followersCount; }
    public void setFollowersCount(long followersCount) { this.followersCount = followersCount; }
    public boolean isFollowedByCurrentUser() { return followedByCurrentUser; }
    public void setFollowedByCurrentUser(boolean followedByCurrentUser) { this.followedByCurrentUser = followedByCurrentUser; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}