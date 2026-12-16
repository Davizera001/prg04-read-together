package com.readtogether.book.service;

import com.readtogether.book.dto.BookGetResponseDto;
import com.readtogether.book.dto.BookPostRequestDto;
import com.readtogether.book.dto.StatsGetResponseDto;
import com.readtogether.book.entity.Book;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface BookIService {
    Book findEntityById(Long id);
    BookGetResponseDto toResponseDto(Book book, Long meId);

    Page<BookGetResponseDto> findAll(String search, String category, Pageable pageable, Long meId);
    BookGetResponseDto findById(Long id, Long meId);
    BookGetResponseDto createBook(Long meId, BookPostRequestDto request);
    StatsGetResponseDto getStats();
    Page<BookGetResponseDto> findMyLibrary(Long meId, Pageable pageable);
    BookGetResponseDto addToLibrary(Long meId, Long bookId);
    BookGetResponseDto removeFromLibrary(Long meId, Long bookId);
}