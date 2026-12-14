package com.readtogether.service;

import com.readtogether.dto.*;
import com.readtogether.exception.ApiException;
import com.readtogether.model.Follow;
import com.readtogether.model.User;
import com.readtogether.repository.FollowRepository;
import com.readtogether.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final FollowRepository followRepository;
    private final PasswordEncoder passwordEncoder;
    private final Mapper mapper;

    public UserService(UserRepository userRepository, FollowRepository followRepository,
                       PasswordEncoder passwordEncoder, Mapper mapper) {
        this.userRepository = userRepository;
        this.followRepository = followRepository;
        this.passwordEncoder = passwordEncoder;
        this.mapper = mapper;
    }

    // ---------- helpers (usados também por outros services) ----------
    static Long requireMe(Long meId) {
        if (meId == null) throw ApiException.unauthorized("Faça login para continuar.");
        return meId;
    }

    User findById(Long id) {
        return userRepository.findById(id).orElseThrow(() -> ApiException.notFound("Leitor não encontrado."));
    }

    User findByUsername(String username) {
        return userRepository.findByUsername(username.trim().toLowerCase())
                .orElseThrow(() -> ApiException.notFound("Leitor não encontrado."));
    }

    // ---------- cadastro / perfil ----------
    @Transactional
    public UserResponse register(RegisterRequest req) {
        String username = req.username().trim().toLowerCase();
        String email = req.email().trim().toLowerCase();
        if (userRepository.existsByUsername(username)) throw ApiException.conflict("Este nome de usuário já está em uso.");
        if (userRepository.existsByEmail(email)) throw ApiException.conflict("Este e-mail já está cadastrado.");

        User user = new User();
        user.setName(req.name().trim());
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(req.password()));
        user.setBio("");
        userRepository.save(user);
        return mapper.user(user, user.getId());
    }

    /** 200 com dados públicos básicos se o username existe; 404 se está disponível. */
    @Transactional(readOnly = true)
    public UserSummary usernameLookup(String username) {
        return mapper.summary(findByUsername(username));
    }

    @Transactional(readOnly = true)
    public UserResponse me(Long meId) {
        return mapper.user(findById(requireMe(meId)), meId, true);
    }

    @Transactional
    public UserResponse updateMe(Long meId, UpdateProfileRequest req) {
        User user = findById(requireMe(meId));
        user.setName(req.name().trim());
        user.setBio(req.bio() == null ? "" : req.bio().trim());
        userRepository.save(user);
        return mapper.user(user, meId, true);
    }

    @Transactional(readOnly = true)
    public UserResponse getByUsername(String username, Long meId) {
        return mapper.user(findByUsername(username), meId);
    }

    @Transactional(readOnly = true)
    public PageResponse<UserResponse> list(String search, int page, int size, Long meId) {
        String pattern = "%" + (search == null ? "" : search.trim().toLowerCase()) + "%";
        return PageResponse.of(userRepository.search(pattern, Pages.of(page, size)), u -> mapper.user(u, meId));
    }

    // ---------- seguir ----------
    @Transactional(readOnly = true)
    public PageResponse<UserResponse> following(String username, int page, int size, Long meId) {
        User user = findByUsername(username);
        return PageResponse.of(followRepository.findByFollowerId(user.getId(), Pages.newestFirst(page, size)),
                f -> mapper.user(f.getFollowed(), meId));
    }

    @Transactional
    public UserResponse follow(Long meId, Long targetId) {
        requireMe(meId);
        User target = findById(targetId);
        if (target.getId().equals(meId)) throw ApiException.badRequest("Você não pode seguir a si mesmo.");
        if (!followRepository.existsByFollowerIdAndFollowedId(meId, targetId)) {
            followRepository.save(new Follow(findById(meId), target));
        }
        return mapper.user(target, meId);
    }

    @Transactional
    public UserResponse unfollow(Long meId, Long targetId) {
        requireMe(meId);
        User target = findById(targetId);
        followRepository.deleteByFollowerIdAndFollowedId(meId, targetId);
        return mapper.user(target, meId);
    }
}
