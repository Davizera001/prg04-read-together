package com.readtogether.book.dto;

public class BookUserReviewSummaryDto {

    private Long id;
    private Integer rating;
    private String comment;

    public BookUserReviewSummaryDto() {}

    public BookUserReviewSummaryDto(Long id, Integer rating, String comment) {
        this.id = id;
        this.rating = rating;
        this.comment = comment;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}