package com.readtogether.user.service;

import com.readtogether.user.dto.UserGetResponseDto;
import com.readtogether.user.dto.UserPostRequestDto;
import com.readtogether.user.dto.UserPutRequestDto;
import com.readtogether.user.dto.UserSummaryGetResponseDto;
import com.readtogether.user.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface UserIService {
    Long requireAuthenticated(Long meId);
    User findEntityById(Long id);
    User findEntityByUsername(String username);
    UserGetResponseDto toResponseDto(User user, Long meId, boolean includeEmail);
    UserSummaryGetResponseDto toSummaryDto(User user);

    UserGetResponseDto save(UserPostRequestDto dto);
    UserSummaryGetResponseDto findSummaryByUsername(String username);
    UserGetResponseDto findMe(Long meId);
    UserGetResponseDto updateMe(Long meId, UserPutRequestDto dto);
    UserGetResponseDto findByUsername(String username, Long meId);
    Page<UserGetResponseDto> findAll(String search, Pageable pageable, Long meId);
    Page<UserGetResponseDto> findFollowing(String username, Pageable pageable, Long meId);
    UserGetResponseDto follow(Long meId, Long targetId);
    UserGetResponseDto unfollow(Long meId, Long targetId);
}