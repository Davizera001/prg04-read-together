package com.readtogether.service;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

/** Utilitário para montar PageRequest com limites seguros. */
final class Pages {

    private Pages() {}

    static PageRequest of(int page, int size) {
        return PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100));
    }

    static PageRequest newestFirst(int page, int size) {
        return PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 100),
                Sort.by(Sort.Direction.DESC, "createdAt").and(Sort.by(Sort.Direction.DESC, "id")));
    }
}
