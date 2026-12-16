package com.readtogether.book.dto;

public class StatsGetResponseDto {

    private long books;
    private long readers;
    private long reviews;

    public StatsGetResponseDto() {}

    public StatsGetResponseDto(long books, long readers, long reviews) {
        this.books = books;
        this.readers = readers;
        this.reviews = reviews;
    }

    public long getBooks() { return books; }
    public void setBooks(long books) { this.books = books; }
    public long getReaders() { return readers; }
    public void setReaders(long readers) { this.readers = readers; }
    public long getReviews() { return reviews; }
    public void setReviews(long reviews) { this.reviews = reviews; }
}