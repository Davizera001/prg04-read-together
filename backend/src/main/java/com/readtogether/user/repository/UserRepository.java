package com.readtogether.user.repository;

import com.readtogether.user.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    @Query(value = "select u from User u where lower(u.name) like :pattern or lower(u.username) like :pattern order by lower(u.name), u.id",
            countQuery = "select count(u) from User u where lower(u.name) like :pattern or lower(u.username) like :pattern")
    Page<User> search(@Param("pattern") String pattern, Pageable pageable);
}
