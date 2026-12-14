package com.readtogether.service;

import com.readtogether.dto.LoginRequest;
import com.readtogether.dto.LoginResponse;
import com.readtogether.exception.ApiException;
import com.readtogether.model.User;
import com.readtogether.repository.UserRepository;
import com.readtogether.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final Mapper mapper;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                       JwtService jwtService, Mapper mapper) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest req) {
        User user = userRepository.findByEmail(req.email().trim().toLowerCase())
                .filter(u -> passwordEncoder.matches(req.password(), u.getPassword()))
                .orElseThrow(() -> ApiException.unauthorized("E-mail ou senha incorretos."));
        return new LoginResponse(mapper.user(user, user.getId(), true), jwtService.generateToken(user.getId()));
    }
}
