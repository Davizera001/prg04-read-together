package com.readtogether.book.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.Set;

public class BookPostRequestDto {

    @NotBlank(message = "Informe o título do livro.")
    @Size(max = 255, message = "O título pode ter no máximo 255 caracteres.")
    private String title;

    @NotBlank(message = "Informe o autor do livro.")
    @Size(max = 255, message = "O autor pode ter no máximo 255 caracteres.")
    private String author;

    @Size(max = 20, message = "O ISBN pode ter no máximo 20 caracteres.")
    private String isbn;

    @Min(value = 1, message = "Informe um ano válido.")
    @Max(value = 2100, message = "Informe um ano válido.")
    private Integer year;

    @Min(value = 1, message = "O número de páginas deve ser positivo.")
    private Integer pages;

    @Size(max = 500, message = "A URL da capa pode ter no máximo 500 caracteres.")
    private String coverUrl;

    @Size(max = 4000, message = "A sinopse pode ter no máximo 4000 caracteres.")
    private String description;

    private Set<String> categories;

    public BookPostRequestDto() {}

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }
    public Integer getYear() { return year; }
    public void setYear(Integer year) { this.year = year; }
    public Integer getPages() { return pages; }
    public void setPages(Integer pages) { this.pages = pages; }
    public String getCoverUrl() { return coverUrl; }
    public void setCoverUrl(String coverUrl) { this.coverUrl = coverUrl; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Set<String> getCategories() { return categories; }
    public void setCategories(Set<String> categories) { this.categories = categories; }
}