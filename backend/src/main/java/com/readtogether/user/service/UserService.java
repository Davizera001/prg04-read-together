package com.readtogether.user.service;

import com.readtogether.book.repository.UserBookRepository;
import com.readtogether.infrastructure.exception.BusinessException;
import com.readtogether.infrastructure.mapper.ObjectMapperUtil;
import com.readtogether.review.repository.ReviewRepository;
import com.readtogether.user.dto.UserGetResponseDto;
import com.readtogether.user.dto.UserPostRequestDto;
import com.readtogether.user.dto.UserPutRequestDto;
import com.readtogether.user.dto.UserSummaryGetResponseDto;
import com.readtogether.user.entity.Follow;
import com.readtogether.user.entity.User;
import com.readtogether.user.repository.FollowRepository;
import com.readtogether.user.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService implements UserIService {

    private final UserRepository userRepository;
    private final FollowRepository followRepository;
    private final UserBookRepository userBookRepository;
    private final ReviewRepository reviewRepository;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapperUtil objectMapperUtil;

    public UserService(UserRepository userRepository,
                       FollowRepository followRepository,
                       UserBookRepository userBookRepository,
                       ReviewRepository reviewRepository,
                       PasswordEncoder passwordEncoder,
                       ObjectMapperUtil objectMapperUtil) {
        this.userRepository = userRepository;
        this.followRepository = followRepository;
        this.userBookRepository = userBookRepository;
        this.reviewRepository = reviewRepository;
        this.passwordEncoder = passwordEncoder;
        this.objectMapperUtil = objectMapperUtil;
    }

    @Override
    public Long requireAuthenticated(Long meId) {
        if (meId == null) {
            throw BusinessException.unauthorized("Faça login para continuar.");
        }
        return meId;
    }

    @Override
    public User findEntityById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("Leitor não encontrado."));
    }

    @Override
    public User findEntityByUsername(String username) {
        return userRepository.findByUsername(username.trim().toLowerCase())
                .orElseThrow(() -> BusinessException.notFound("Leitor não encontrado."));
    }

    @Override
    public UserSummaryGetResponseDto toSummaryDto(User user) {
        return objectMapperUtil.map(user, UserSummaryGetResponseDto.class);
    }

    @Override
    public UserGetResponseDto toResponseDto(User user, Long meId, boolean includeEmail) {
        UserGetResponseDto dto = objectMapperUtil.map(user, UserGetResponseDto.class);
        dto.setBio(user.getBio() == null ? "" : user.getBio());
        dto.setBooksCount(userBookRepository.countByUserId(user.getId()));
        dto.setReviewsCount(reviewRepository.countByUserId(user.getId()));
        dto.setFollowingCount(followRepository.countByFollowerId(user.getId()));
        dto.setFollowersCount(followRepository.countByFollowedId(user.getId()));
        dto.setFollowedByCurrentUser(meId != null && followRepository.existsByFollowerIdAndFollowedId(meId, user.getId()));
        dto.setEmail(includeEmail ? user.getEmail() : null);
        return dto;
    }

    @Override
    @Transactional
    public UserGetResponseDto save(UserPostRequestDto dto) {
        String username = dto.getUsername().trim().toLowerCase();
        String email = dto.getEmail().trim().toLowerCase();
        if (userRepository.existsByUsername(username)) {
            throw BusinessException.conflict("Este nome de usuário já está em uso.");
        }
        if (userRepository.existsByEmail(email)) {
            throw BusinessException.conflict("Este e-mail já está cadastrado.");
        }

        User user = objectMapperUtil.map(dto, User.class);
        user.setName(dto.getName().trim());
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setBio("");

        User saved = userRepository.save(user);
        return toResponseDto(saved, saved.getId(), false);
    }

    @Override
    @Transactional(readOnly = true)
    public UserSummaryGetResponseDto findSummaryByUsername(String username) {
        return toSummaryDto(findEntityByUsername(username));
    }

    @Override
    @Transactional(readOnly = true)
    public UserGetResponseDto findMe(Long meId) {
        return toResponseDto(findEntityById(requireAuthenticated(meId)), meId, true);
    }

    @Override
    @Transactional
    public UserGetResponseDto updateMe(Long meId, UserPutRequestDto dto) {
        User user = findEntityById(requireAuthenticated(meId));
        user.setName(dto.getName().trim());
        user.setBio(dto.getBio() == null ? "" : dto.getBio().trim());
        if (dto.getAvatarUrl() != null) {
            String trimmedAvatar = dto.getAvatarUrl().trim();
            user.setAvatarUrl(trimmedAvatar.isEmpty() ? null : trimmedAvatar);
        }
        userRepository.save(user);
        return toResponseDto(user, meId, true);
    }

    @Override
    @Transactional(readOnly = true)
    public UserGetResponseDto findByUsername(String username, Long meId) {
        return toResponseDto(findEntityByUsername(username), meId, false);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<UserGetResponseDto> findAll(String search, Pageable pageable, Long meId) {
        String pattern = "%" + (search == null ? "" : search.trim().toLowerCase()) + "%";
        return userRepository.search(pattern, pageable)
                .map(u -> toResponseDto(u, meId, false));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<UserGetResponseDto> findFollowing(String username, Pageable pageable, Long meId) {
        User user = findEntityByUsername(username);
        return followRepository.findByFollowerId(user.getId(), pageable)
                .map(f -> toResponseDto(f.getFollowed(), meId, false));
    }

    @Override
    @Transactional
    public UserGetResponseDto follow(Long meId, Long targetId) {
        requireAuthenticated(meId);
        User target = findEntityById(targetId);
        if (target.getId().equals(meId)) {
            throw BusinessException.badRequest("Você não pode seguir a si mesmo.");
        }
        if (!followRepository.existsByFollowerIdAndFollowedId(meId, targetId)) {
            followRepository.save(new Follow(findEntityById(meId), target));
        }
        return toResponseDto(target, meId, false);
    }

    @Override
    @Transactional
    public UserGetResponseDto unfollow(Long meId, Long targetId) {
        requireAuthenticated(meId);
        User target = findEntityById(targetId);
        followRepository.deleteByFollowerIdAndFollowedId(meId, targetId);
        return toResponseDto(target, meId, false);
    }
}