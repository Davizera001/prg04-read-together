package com.readtogether.auth.service;

import com.readtogether.auth.dto.AuthLoginPostRequestDto;
import com.readtogether.auth.dto.AuthLoginPostResponseDto;
import com.readtogether.infrastructure.exception.BusinessException;
import com.readtogether.infrastructure.security.JwtService;
import com.readtogether.user.entity.User;
import com.readtogether.user.repository.UserRepository;
import com.readtogether.user.service.UserIService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService implements AuthIService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final UserIService userService;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       UserIService userService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.userService = userService;
    }

    @Override
    @Transactional(readOnly = true)
    public AuthLoginPostResponseDto login(AuthLoginPostRequestDto request) {
        User user = userRepository.findByEmail(request.getEmail().trim().toLowerCase())
                .filter(u -> passwordEncoder.matches(request.getPassword(), u.getPassword()))
                .orElseThrow(() -> BusinessException.unauthorized("E-mail ou senha incorretos."));

        return new AuthLoginPostResponseDto(
                userService.toResponseDto(user, user.getId(), true),
                jwtService.generateToken(user.getId())
        );
    }
}